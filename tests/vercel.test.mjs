import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, randomUUID } from 'node:crypto';

test('Vercel web-standard routes preserve bounded raw JSON, signed forwarding and per-client IP limits', async () => {
  const original = { ...process.env }, originalFetch = globalThis.fetch, originalNow = Date.now;
  let time = Date.parse('2026-12-09T10:00:00Z');
  const secret = 'c'.repeat(64), forwarded = [];
  try {
    process.env.SITE_ORIGIN = 'https://shadowroot-website.vercel.app';
    process.env.SHADOWROOT_OS_BASE_URL = 'https://os.example.invalid';
    process.env.SHADOWROOT_WEBSITE_INTAKE_SECRET = secret;
    process.env.VERCEL = '1';
    Date.now = () => time;
    globalThis.fetch = async (url, options) => {
      assert.equal(url.href, 'https://os.example.invalid/api/v1/intake/website-submissions');
      assert.equal(options.headers['X-Shadowroot-Signature'], 'v1=' + createHmac('sha256', secret).update(options.headers['X-Shadowroot-Timestamp'] + '.' + options.body).digest('hex'));
      forwarded.push(JSON.parse(options.body));
      return Response.json({ received: true, submissionId: randomUUID(), reference: 'SUB-VERCEL-TEST' }, { status: 201 });
    };
    const tokenRoute = {fetch:(await import('../app/api/submissions/token/route.ts')).GET};
    const submissionRoute = {fetch:(await import('../app/api/submissions/route.ts')).POST};
    const statusRoute = {fetch:(await import('../app/api/submissions/status/route.ts')).GET};
    const status = await statusRoute.fetch(new Request('https://shadowroot-website.vercel.app/api/submissions/status'));
    assert.equal(status.status, 200); assert.deepEqual(await status.json(), { onlineSubmissionEnabled: true });
    assert.equal(forwarded.length, 0);
    const response = await tokenRoute.fetch(new Request('https://shadowroot-website.vercel.app/api/submissions/token', { headers: { 'x-vercel-forwarded-for': '198.51.100.2' } }));
    assert.equal(response.status, 200); const { token } = await response.json(); time += 2000;
    const body = { submissionType: 'GENERAL_INQUIRY', fullName: 'Test Visitor', email: 'test@example.invalid', subject: 'Vercel adapter test', message: 'This is a controlled test of raw Unicode: é 🌱.', sourcePath: '/contact/', consent: true, website: '', token };
    const submit = ip => submissionRoute.fetch(new Request('https://shadowroot-website.vercel.app/api/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://shadowroot-website.vercel.app', 'x-vercel-forwarded-for': ip }, body: JSON.stringify(body) }));
    for (let i = 0; i < 5; i++) { const result = await submit('198.51.100.2'); assert.equal(result.status, 201); assert.deepEqual(await result.json(), { ok: true, reference: 'SUB-VERCEL-TEST' }); }
    assert.equal((await submit('198.51.100.2')).status, 429);
    assert.equal((await submit('198.51.100.3')).status, 201);
    assert.equal(forwarded.length, 6); assert.equal(forwarded[0].message, body.message);
    assert(!('tenantId' in forwarded[0])); assert(!('token' in forwarded[0]));
  } finally {
    globalThis.fetch = originalFetch; Date.now = originalNow;
    for (const key of Object.keys(process.env)) if (!(key in original)) delete process.env[key];
    Object.assign(process.env, original);
  }
});
