import { isIP } from 'node:net';
import { createSubmissionHandler } from './submissions.mjs';
import { SUBMISSION_ERROR } from './shadowroot-intake.mjs';

const handleSubmission = createSubmissionHandler();

/** Preserve the raw bounded stream; Vercel's parsed request.body helper is never used.
 * @param {Request} request
 * @param {'/api/submissions' | '/api/submissions/token' | '/api/submissions/status'} pathname
 */
export async function handleVercelSubmission(request, pathname) {
  const headers = new Headers();
  let status = 200;
  /** @type {string | undefined} */
  let body;
  // Only this Vercel-specific adapter trusts the provider-overwritten client IP header.
  const forwardedIP = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || '' : '';
  async function* bytes() {
    const reader = request.body?.getReader();
    if (!reader) return;
    try { while (true) { const {done, value} = await reader.read(); if (done) break; yield value; } }
    finally { await reader.cancel().catch(() => {}); }
  }
  const incoming = Object.assign(bytes(), {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    socket: { remoteAddress: isIP(forwardedIP) ? forwardedIP : 'unknown' },
  });
  const response = {
    /** @param {string} key @param {string} value */
    setHeader(key, value) { headers.set(key, value); },
    /** @param {number} code @param {Record<string, string>} values */
    writeHead(code, values) { status = code; for (const [key, value] of Object.entries(values)) headers.set(key, value); return this; },
    /** @param {string} value */
    end(value) { body = value; return this; },
  };
  try { await handleSubmission(incoming, response, pathname); }
  catch {
    console.error(JSON.stringify({ event: 'website_submission.unexpected_failure' }));
    status = 503; headers.set('Content-Type', 'application/json'); headers.set('Cache-Control', 'no-store');
    body = JSON.stringify({ ok: false, error: SUBMISSION_ERROR });
  }
  return new Response(body, { status, headers });
}
