import { createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { isIP } from 'node:net';
import { SubmissionFieldsSchema, SubmissionFormSchema, IntakePayloadSchema } from './submission-schema.mjs';
import { forwardShadowrootSubmission, logSubmissionFailure, SUBMISSION_ERROR } from './shadowroot-intake.mjs';

/**
 * @typedef {AsyncIterable<Uint8Array> & {method?: string, headers: import('node:http').IncomingHttpHeaders, socket: {remoteAddress?: string}}} SubmissionRequest
 * @typedef {{setHeader(key: string, value: string): unknown, writeHead(status: number, headers: Record<string, string>): SubmissionResponse, end(body: string): unknown}} SubmissionResponse
 */

const WINDOW_MS = 600_000, MAX_BODY_BYTES = 32_768, RETRY_AGE_MS = 86_400_000;
const retryCookie = 'sr_submission_retry';
const uuidV4 = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;
/** @type {Record<string, string>} */
const fieldMessages = {
  submissionType: 'Choose an enquiry type.', fullName: 'Enter your full name (2–120 characters).',
  email: 'Enter a valid email address (up to 254 characters).', company: 'Use up to 160 characters for your company.',
  phone: 'Use up to 40 characters for your phone number.', subject: 'Enter a subject (3–200 characters).',
  message: 'Enter a message (10–5,000 characters).', consent: 'Please agree to be contacted about this enquiry.',
};
/** @param {string} ip */
function normalizeIP(ip) { return ip.startsWith('::ffff:') && isIP(ip.slice(7)) === 4 ? ip.slice(7) : ip.toLowerCase(); }
/** @param {SubmissionRequest} request @param {Set<string>} trustedProxies */
function clientIP(request, trustedProxies) {
  const peer = normalizeIP(request.socket.remoteAddress || 'unknown');
  const forwarded = request.headers['x-forwarded-for'];
  if (!trustedProxies.has(peer) || typeof forwarded !== 'string' || forwarded.length > 500) return peer;
  const hops = forwarded.split(',').map(value => normalizeIP(value.trim()));
  if (hops.length > 10 || hops.some(ip => !isIP(ip))) return peer;
  // Walk away from the actual socket peer. Never use arbitrary leftmost spoofed headers.
  return hops.reverse().find(ip => !trustedProxies.has(ip)) || peer;
}
/** @param {string} a @param {string} b */
function equalHex(a, b) { return /^[a-f0-9]{64}$/.test(a) && timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex')); }

/**
 * The website has no database client. Only this private handler can call the configured OS endpoint.
 * @param {NodeJS.ProcessEnv} [env]
 * @param {{ fetcher?: typeof fetch, now?: () => number, logger?: typeof logSubmissionFailure }} [options]
 */
export function createSubmissionHandler(env = process.env, { fetcher = fetch, now = Date.now, logger = logSubmissionFailure } = {}) {
  /** @type {{ endpoint: URL, secret: string, origin: string, trustedProxies: Set<string> } | undefined} */
  let config;
  try {
    const baseText = env.SHADOWROOT_OS_BASE_URL || '', base = new URL(baseText);
    const originText = env.SITE_ORIGIN || '', origin = new URL(originText);
    /** @param {URL} url */
    const local = (url) => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (baseText.endsWith('/') || base.pathname !== '/' || base.search || base.hash || base.username || base.password || (base.protocol !== 'https:' && !(base.protocol === 'http:' && local(base)))) throw Error();
    if (originText !== origin.origin || (origin.protocol !== 'https:' && !(origin.protocol === 'http:' && local(origin)))) throw Error();
    const secret = env.SHADOWROOT_WEBSITE_INTAKE_SECRET || '';
    if (!/^[a-fA-F0-9]{64}$/.test(secret)) throw Error();
    const proxyIPs = (env.TRUSTED_PROXY_IPS || '').split(',').map(ip => ip.trim()).filter(Boolean);
    if (proxyIPs.some(ip => !isIP(ip))) throw Error();
    config = { endpoint: new URL('/api/v1/intake/website-submissions', base), secret, origin: origin.origin, trustedProxies: new Set(proxyIPs.map(normalizeIP)) };
  } catch { /* Missing configuration fails closed with the same safe browser error. */ }
  /** @type {Map<string, { until: number, attempts: number, tokens: number }>} */
  const buckets = new Map();
  /** @param {string} value */
  const mac = value => createHmac('sha256', (config?.secret || '')).update(value).digest('hex');

  /** @param {SubmissionRequest} request @param {SubmissionResponse} response @param {string} pathname */
  return async function submissions(request, response, pathname) {
    const requestId = randomUUID();
    /** @param {number} status @param {object} body @param {Record<string, string>} [extra] */
    const send = (status, body, extra = {}) => {
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra }).end(JSON.stringify(body));
    };
    if (!config) {
      logger({ event: 'website_submission.unavailable', reason: 'configuration', requestId });
      send(503, { ok: false, error: SUBMISSION_ERROR }); return;
    }
    if ((request.headers.origin && request.headers.origin !== config.origin) || request.headers['sec-fetch-site'] === 'cross-site') { send(403, { ok: false, error: SUBMISSION_ERROR }); return; }
    const time = now(), ip = clientIP(request, config.trustedProxies);
    for (const [key, bucket] of buckets) if (bucket.until <= time) buckets.delete(key);
    if (!buckets.has(ip) && buckets.size >= 5000) { send(429, { ok: false, error: SUBMISSION_ERROR }, { 'Retry-After': '600' }); return; }
    const rate = buckets.get(ip) || { until: time + WINDOW_MS, attempts: 0, tokens: 0 }; buckets.set(ip, rate);
    if (pathname === '/api/submissions/token' && request.method === 'GET') {
      if (++rate.tokens > 30) { send(429, { ok: false, error: SUBMISSION_ERROR }, { 'Retry-After': '600' }); return; }
      const value = `${time}.${randomBytes(16).toString('hex')}`;
      send(200, { token: `${value}.${mac('form.' + value)}` }); return;
    }
    if (pathname !== '/api/submissions' || request.method !== 'POST') { send(405, { ok: false, error: SUBMISSION_ERROR }, { Allow: pathname.endsWith('/token') ? 'GET' : 'POST' }); return; }
    if (request.headers.origin !== config.origin) { send(403, { ok: false, error: SUBMISSION_ERROR }); return; }
    if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers['content-type'] || '')) { send(415, { ok: false, error: SUBMISSION_ERROR }); return; }
    /** @type {unknown} */
    let body;
    try {
      const chunks = []; let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size > MAX_BODY_BYTES) { send(413, { ok: false, error: SUBMISSION_ERROR }); return; }
        chunks.push(chunk);
      }
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch { send(400, { ok: false, error: SUBMISSION_ERROR }); return; }
    // A filled trap gets an indistinguishable acknowledgement, without forwarding or storing it.
    if (typeof body === 'object' && body !== null && 'website' in body && typeof body.website === 'string' && body.website.trim()) { send(200, { ok: true }); return; }
    if (++rate.attempts > 5) { send(429, { ok: false, error: SUBMISSION_ERROR }, { 'Retry-After': String(Math.ceil((rate.until - time) / 1000)) }); return; }
    const parsed = SubmissionFormSchema.safeParse(body);
    if (!parsed.success) {
      /** @type {Record<string, string>} */
      const fields = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && Object.hasOwn(fieldMessages, key)) fields[key] = fieldMessages[key];
      }
      send(400, { ok: false, error: 'Please check your enquiry details.', fields }); return;
    }
    const { token } = parsed.data, parts = token.split('.');
    if (parts.length !== 3 || !/^\d{13}$/.test(parts[0]) || !/^[a-f0-9]{32}$/.test(parts[1]) || !equalHex(parts[2], mac('form.' + parts[0] + '.' + parts[1])) || time - Number(parts[0]) < 1500 || time - Number(parts[0]) > 3_600_000) { send(400, { ok: false, error: 'Please refresh the form and try again.' }); return; }
    // Strip form-only fields explicitly; no visitor-selected IDs or tenant identifiers are accepted.
    const { consent: _consent, website: _website, token: _token, ...submission } = parsed.data;
    const fields = SubmissionFieldsSchema.parse(submission);
    const fingerprint = mac('brief.' + JSON.stringify(fields));
    const cookies = request.headers.cookie || '';
    const existing = cookies.split(';').map(value => value.trim()).find(value => value.startsWith(retryCookie + '='))?.slice(retryCookie.length + 1)?.split('.') || [];
    /** @type {string} */
    let idempotencyKey = randomUUID();
    let submittedMs = time;
    if (existing.length === 4 && uuidV4.test(existing[0]) && /^\d{13}$/.test(existing[1]) && time - Number(existing[1]) >= 0 && time - Number(existing[1]) <= RETRY_AGE_MS && existing[2] === fingerprint && equalHex(existing[3], mac('retry.' + existing.slice(0, 3).join('.')))) {
      idempotencyKey = existing[0]; submittedMs = Number(existing[1]);
    }
    const retryValue = `${idempotencyKey}.${submittedMs}.${fingerprint}`;
    const cookieFlags = `; HttpOnly; SameSite=Strict; Path=/api/submissions${config.origin.startsWith('https:') ? '; Secure' : ''}`;
    response.setHeader('Set-Cookie', `${retryCookie}=${retryValue}.${mac('retry.' + retryValue)}; Max-Age=86400${cookieFlags}`);
    const payload = IntakePayloadSchema.parse({ idempotencyKey, ...fields, submittedAt: new Date(submittedMs).toISOString() });
    const result = await forwardShadowrootSubmission(payload, config, { requestId, fetcher, now, logger });
    if (result.body.ok) response.setHeader('Set-Cookie', `${retryCookie}=; Max-Age=0${cookieFlags}`);
    send(result.status, result.body);
  };
}
