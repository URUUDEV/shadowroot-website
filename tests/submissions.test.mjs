import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { SubmissionFieldsSchema, SubmissionFormSchema, IntakePayloadSchema } from '../server/submission-schema.mjs';
import { signShadowrootIntakePayload, forwardShadowrootSubmission, SUBMISSION_ERROR, INTAKE_TIMEOUT_MS } from '../server/shadowroot-intake.mjs';
import { createSubmissionHandler } from '../server/submissions.mjs';

const secret = 'b'.repeat(64);
const endpoint = new URL('https://internal-os.example.invalid/api/v1/intake/website-submissions');
const reference = 'SUB-20261208-TEST001';
const submissionId = randomUUID();
const fields = { submissionType: 'GENERAL_INQUIRY', fullName: 'Test Visitor', email: 'visitor@example.invalid', company: 'Test company', phone: '+260000000000', subject: 'Controlled test enquiry', message: 'Please review this controlled test enquiry.', sourcePath: '/contact', utm: { source: 'test', medium: 'referral', campaign: 'website' } };
const payload = { idempotencyKey: randomUUID(), ...fields, submittedAt: '2026-12-08T10:00:00.000Z' };
const received = () => Response.json({ received: true, submissionId, reference }, { status: 201 });

test('Zod accepts all four types, normalizes input and enforces boundary lengths', () => {
  for (const submissionType of ['GENERAL_INQUIRY', 'SECURITY_ASSESSMENT', 'INCIDENT_RESPONSE', 'PARTNERSHIP']) assert.equal(SubmissionFieldsSchema.parse({ ...fields, submissionType }).submissionType, submissionType);
  assert.equal(SubmissionFieldsSchema.parse({ ...fields, fullName: '  Test Visitor  ', email: ' visitor@example.invalid ' }).fullName, 'Test Visitor');
  assert(SubmissionFieldsSchema.safeParse({ ...fields, fullName: 'AB', subject: 'abc', message: '1234567890' }).success);
  const longestEmail = 'a'.repeat(64) + '@' + 'b'.repeat(63) + '.' + 'c'.repeat(63) + '.' + 'd'.repeat(61);
  assert.equal(longestEmail.length, 254);
  assert(SubmissionFieldsSchema.safeParse({ ...fields, fullName: 'x'.repeat(120), email: longestEmail, company: 'x'.repeat(160), phone: 'x'.repeat(40), subject: 'x'.repeat(200), message: 'x'.repeat(5000), sourcePath: '/' + 'x'.repeat(199) }).success);
});

test('Zod rejects invalid fields, missing permission, arbitrary IDs and unknown data', () => {
  for (const invalid of [
    { fullName: 'A' }, { fullName: 'x'.repeat(121) }, { email: 'not an email' }, { email: 'x'.repeat(255) },
    { subject: 'ab' }, { subject: 'x'.repeat(201) }, { message: '123456789' }, { message: 'x'.repeat(5001) },
    { company: 'x'.repeat(161) }, { phone: 'x'.repeat(41) }, { submissionType: 'UNRECOGNIZED' },
    { sourcePath: 'https://elsewhere.invalid' }, { sourcePath: '//elsewhere.invalid' }, { sourcePath: '/contact?email=private' },
    { sourcePath: '/' + 'x'.repeat(200) }, { utm: { source: 'x'.repeat(201) } }, { utm: { tenantId: randomUUID() } },
    { fullName: 'Test\0Visitor' }, { tenantId: randomUUID() }, { idempotencyKey: randomUUID() }, { submittedAt: '2026-01-01T00:00:00Z' },
  ]) assert.equal(SubmissionFieldsSchema.safeParse({ ...fields, ...invalid }).success, false, JSON.stringify(Object.keys(invalid)));
  assert.equal(SubmissionFormSchema.safeParse({ ...fields, website: '', token: 'test', consent: false }).success, false);
  assert.equal(SubmissionFormSchema.safeParse({ ...fields, website: '', token: 'test' }).success, false);
  assert.equal(IntakePayloadSchema.safeParse({ ...payload, tenantId: randomUUID() }).success, false);
  assert.equal(IntakePayloadSchema.safeParse({ ...payload, idempotencyKey: '11111111-1111-1111-8111-111111111111' }).success, false);
});

test('Signature is exactly v1=<lowercase hex> over seconds, dot and unchanged JSON bytes', () => {
  const raw = '{ "message": "Unicode: é 🌱 and a quote \\"", "n": 2 }';
  const timestamp = '1796724000';
  const signature = signShadowrootIntakePayload(raw, secret, timestamp);
  assert.match(signature, /^v1=[a-f0-9]{64}$/);
  assert.equal(signature, 'v1=' + createHmac('sha256', secret).update(timestamp + '.' + raw).digest('hex'));
  assert.notEqual(signature, signShadowrootIntakePayload(raw + ' ', secret, timestamp));
  assert.notEqual(signature, 'v1=' + createHmac('sha256', Buffer.from(secret, 'hex')).update(timestamp + '.' + raw).digest('hex'));
});

test('Forwarder sends exact endpoint, seconds, matching server key, signed serialized body and 201 receipt', async () => {
  let called = false;
  const result = await forwardShadowrootSubmission(payload, { endpoint, secret }, { requestId: randomUUID(), now: () => 1796724000123, logger: () => assert.fail('No success logging of PII'), fetcher: async (url, options) => {
    called = true; assert.equal(url.href, endpoint.href); assert.equal(options.method, 'POST'); assert.equal(options.redirect, 'error');
    assert.equal(options.headers['Content-Type'], 'application/json'); assert.equal(options.headers['X-Shadowroot-Timestamp'], '1796724000');
    const body = JSON.parse(options.body); assert.deepEqual(body, payload);
    assert.equal(options.headers['X-Shadowroot-Idempotency-Key'], body.idempotencyKey);
    assert.equal(options.headers['X-Shadowroot-Signature'], 'v1=' + createHmac('sha256', secret).update('1796724000.' + options.body).digest('hex'));
    assert(!('tenantId' in body)); assert(options.signal instanceof AbortSignal); return received();
  } });
  assert(called); assert.deepEqual(result, { status: 201, body: { ok: true, reference } });
});

test('200 duplicate without reference remains a success without inventing a reference', async () => {
  const result = await forwardShadowrootSubmission(payload, { endpoint, secret }, { requestId: randomUUID(), fetcher: async () => Response.json({ received: true, duplicate: true, submissionId }), logger: () => {} });
  assert.deepEqual(result, { status: 200, body: { ok: true, duplicate: true, submissionId } });
});

for (const status of [400, 401, 429, 500, 503]) test(`Upstream ${status} produces only the generic visitor error and safe structured logs`, async () => {
  const logs = [];
  const result = await forwardShadowrootSubmission(payload, { endpoint, secret }, { requestId: 'safe-correlation', logger: entry => logs.push(entry), fetcher: async () => Response.json({ error: 'SQL stack trace at ' + endpoint.href, email: fields.email, secret }, { status }) });
  assert.deepEqual(result, { status: 503, body: { ok: false, error: SUBMISSION_ERROR } });
  assert.deepEqual(logs, [{ event: 'website_submission.upstream_failure', reason: 'http_error', requestId: 'safe-correlation', upstreamStatus: status }]);
  for (const sensitive of [secret, fields.email, fields.fullName, endpoint.href, 'SQL stack trace']) assert(!JSON.stringify({ result, logs }).includes(sensitive));
});

test('Timeout aborts at exactly 10,000ms and exposes no upstream exception details', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let signal; const logs = [];
  const pending = forwardShadowrootSubmission(payload, { endpoint, secret }, { requestId: 'safe-timeout', logger: entry => logs.push(entry), fetcher: async (_url, options) => {
    signal = options.signal;
    return new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(new Error(endpoint.href + ' ' + secret)), { once: true }));
  } });
  assert.equal(INTAKE_TIMEOUT_MS, 10000); t.mock.timers.tick(9999); assert.equal(signal.aborted, false); t.mock.timers.tick(1);
  assert.deepEqual(await pending, { status: 504, body: { ok: false, error: SUBMISSION_ERROR } });
  assert.deepEqual(logs, [{ event: 'website_submission.upstream_failure', reason: 'timeout', requestId: 'safe-timeout' }]);
});

test('Network and malformed/oversized receipt failures are generic', async () => {
  for (const fetcher of [
    async () => { throw Error(endpoint.href + ' private SQL trace ' + secret); },
    async () => new Response('<html>upstream error</html>', { status: 201 }),
    async () => Response.json({ received: false, submissionId, reference }, { status: 201 }),
    async () => Response.json({ received: true, submissionId }, { status: 201 }),
    async () => Response.json({ received: true, submissionId, reference }),
    async () => new Response('x'.repeat(8193), { status: 201 }),
  ]) {
    const logs = [];
    const result = await forwardShadowrootSubmission(payload, { endpoint, secret }, { requestId: 'safe-error', logger: entry => logs.push(entry), fetcher });
    assert.deepEqual(result, { status: 503, body: { ok: false, error: SUBMISSION_ERROR } });
    assert(!JSON.stringify(logs).includes(endpoint.href)); assert(!JSON.stringify(logs).includes(secret));
  }
});

async function fixture(t, { env = {}, fetcher = async () => received() } = {}) {
  let time = Date.parse('2026-12-08T10:00:00Z'); const calls = [], logs = [];
  const handler = createSubmissionHandler({ SITE_ORIGIN: 'https://public.example.invalid', SHADOWROOT_OS_BASE_URL: 'https://internal-os.example.invalid', SHADOWROOT_WEBSITE_INTAKE_SECRET: secret, ...env }, {
    now: () => time, logger: entry => logs.push(entry), fetcher: async (url, options) => { calls.push({ url, options }); return fetcher(url, options); },
  });
  const server = createServer((req, res) => handler(req, res, new URL(req.url, 'http://localhost').pathname));
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const token = (await (await fetch(base + '/api/submissions/token')).json()).token;
  time += 2000;
  const post = (body, headers = {}) => fetch(base + '/api/submissions', { method: 'POST', headers: { Origin: 'https://public.example.invalid', 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const body = () => ({ ...fields, consent: true, website: '', token });
  return { calls, logs, base, body, post, advance: milliseconds => { time += milliseconds; } };
}

test('Honeypot silently acknowledges even an otherwise invalid form, without forwarding or PII logging', async t => {
  const f = await fixture(t);
  for (let i = 0; i < 7; i++) { const response = await f.post({ website: 'filled by bot', tenantId: 'bot', email: 'invalid' }); assert.equal(response.status, 200); assert.deepEqual(await response.json(), { ok: true }); }
  assert.equal(f.calls.length, 0); assert.deepEqual(f.logs, []);
});

test('Route validates with safe field messages, ignores fake forwarded IPs and rate-limits after five attempts', async t => {
  const f = await fixture(t);
  const invalid = await f.post({ ...f.body(), fullName: 'A' }); assert.equal(invalid.status, 400);
  assert.deepEqual((await invalid.json()).fields, { fullName: 'Enter your full name (2–120 characters).' });
  for (let i = 0; i < 4; i++) assert.equal((await f.post(f.body(), { 'X-Forwarded-For': `198.51.100.${i}` })).status, 201);
  const blocked = await f.post(f.body(), { 'X-Forwarded-For': '198.51.100.100' }); assert.equal(blocked.status, 429); assert(blocked.headers.has('retry-after'));
  f.advance(600_000); assert.equal((await f.post(f.body())).status, 201);
});

test('Server creates fresh UUID v4 keys, ISO UTC timestamps and strips browser-only data', async t => {
  const f = await fixture(t);
  assert.equal((await f.post(f.body())).status, 201); assert.equal((await f.post(f.body())).status, 201);
  const sent = f.calls.map(call => JSON.parse(call.options.body));
  assert.notEqual(sent[0].idempotencyKey, sent[1].idempotencyKey);
  for (const payload of sent) {
    assert.match(payload.idempotencyKey, /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
    assert.equal(payload.submittedAt, '2026-12-08T10:00:02.000Z');
    assert.deepEqual(Object.keys(payload).sort(), ['idempotencyKey', 'submissionType', 'fullName', 'email', 'company', 'phone', 'subject', 'message', 'sourcePath', 'utm', 'submittedAt'].sort());
  }
  for (const extra of [{ tenantId: randomUUID() }, { idempotencyKey: randomUUID() }, { submittedAt: '2020-01-01T00:00:00Z' }]) assert.equal((await f.post({ ...f.body(), ...extra })).status, 400);
});

test('Failed request retry reuses only a server-authenticated key and exact normalized payload', async t => {
  let fail = true;
  const f = await fixture(t, { fetcher: async () => fail ? Response.json({}, { status: 500 }) : received() });
  const first = await f.post(f.body()); assert.equal(first.status, 503);
  const cookie = first.headers.get('set-cookie'); assert.match(cookie, /HttpOnly/); assert.match(cookie, /SameSite=Strict/); assert.match(cookie, /Secure/);
  const retry = cookie.split(';')[0]; fail = false;
  assert.equal((await f.post(f.body(), { Cookie: retry })).status, 201);
  assert.equal(f.calls[0].options.body, f.calls[1].options.body);
  const changed = { ...f.body(), message: 'An entirely different enquiry from the same browser.' };
  assert.equal((await f.post(changed, { Cookie: retry })).status, 201);
  assert.notEqual(JSON.parse(f.calls[0].options.body).idempotencyKey, JSON.parse(f.calls[2].options.body).idempotencyKey);
});

test('Cross-origin, invalid token and expired token never reach OS', async t => {
  const f = await fixture(t);
  assert.equal((await f.post(f.body(), { Origin: 'https://elsewhere.invalid' })).status, 403);
  assert.equal((await f.post({ ...f.body(), token: f.body().token.slice(0, -1) + 'z' })).status, 400);
  f.advance(3_600_000); assert.equal((await f.post(f.body())).status, 400); assert.equal(f.calls.length, 0);
});

test('Missing server config fails closed with the generic response and no upstream URLs in logs', async t => {
  const f = await fixture(t, { env: { SHADOWROOT_WEBSITE_INTAKE_SECRET: undefined } });
  const response = await f.post(f.body()); assert.equal(response.status, 503); assert.deepEqual(await response.json(), { ok: false, error: SUBMISSION_ERROR });
  assert.equal(f.calls.length, 0); assert(f.logs.every(entry => entry.reason === 'configuration')); assert(!JSON.stringify(f.logs).includes('https://'));
});

test('Public sending status returns one boolean with no internal diagnostics, upstream call or failure log', async t => {
  for (const [env, enabled] of [[{}, true], [{ SHADOWROOT_WEBSITE_INTAKE_SECRET: undefined }, false]]) {
    const f = await fixture(t, { env }); f.logs.length = 0;
    const response = await fetch(f.base + '/api/submissions/status');
    assert.equal(response.status, 200); assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), { onlineSubmissionEnabled: enabled });
    assert.equal(f.calls.length, 0); assert.equal(f.logs.length, 0);
    const invalidMethod = await fetch(f.base + '/api/submissions/status', { method: 'POST' });
    assert.equal(invalidMethod.status, 405);
  }
});
