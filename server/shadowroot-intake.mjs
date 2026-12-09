import { createHmac } from 'node:crypto';
import { IntakePayloadSchema, IntakeReceiptSchema } from './submission-schema.mjs';

export const INTAKE_TIMEOUT_MS = 10_000;
export const SUBMISSION_ERROR = 'Unable to submit right now. Please try again shortly.';

/**
 * The secret is the configured UTF-8 string, including when it contains hex characters.
 * @param {string} rawBody
 * @param {string} secret
 * @param {string} timestampSeconds
 */
export function signShadowrootIntakePayload(rawBody, secret, timestampSeconds) {
  return 'v1=' + createHmac('sha256', secret).update(`${timestampSeconds}.${rawBody}`, 'utf8').digest('hex');
}

/** @typedef {{ event: string, reason: string, requestId: string, upstreamStatus?: number }} SafeLog */
/** @param {SafeLog} entry */
export function logSubmissionFailure(entry) { console.error(JSON.stringify(entry)); }

/** @param {Response} response */
async function readReceipt(response) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Missing receipt');
  const chunks = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 8192) throw new Error('Invalid receipt');
      chunks.push(value);
    }
  } finally { await reader.cancel().catch(() => {}); }
  return IntakeReceiptSchema.parse(JSON.parse(Buffer.concat(chunks).toString('utf8')));
}

/**
 * @param {import('./submission-schema.mjs').IntakePayload} payload
 * @param {{ endpoint: URL, secret: string }} config
 * @param {{ requestId: string, fetcher?: typeof fetch, now?: () => number, logger?: (entry: SafeLog) => void }} options
 * @returns {Promise<{ status: number, body: { ok: boolean, reference?: string, duplicate?: boolean, submissionId?: string, error?: string } }>}
 */
export async function forwardShadowrootSubmission(payload, config, { requestId, fetcher = fetch, now = Date.now, logger = logSubmissionFailure }) {
  // Serialize exactly once: the signature and HTTP body use this same string.
  const rawJsonBody = JSON.stringify(IntakePayloadSchema.parse(payload));
  const timestampSeconds = Math.floor(now() / 1000).toString();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), INTAKE_TIMEOUT_MS);
  try {
    const response = await fetcher(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shadowroot-Timestamp': timestampSeconds,
        'X-Shadowroot-Idempotency-Key': payload.idempotencyKey,
        'X-Shadowroot-Signature': signShadowrootIntakePayload(rawJsonBody, config.secret, timestampSeconds),
      },
      body: rawJsonBody, signal: controller.signal, redirect: 'error',
    });
    if (response.status !== 201 && response.status !== 200) {
      await response.body?.cancel().catch(() => {});
      logger({ event: 'website_submission.upstream_failure', reason: 'http_error', requestId, upstreamStatus: response.status });
      return { status: 503, body: { ok: false, error: SUBMISSION_ERROR } };
    }
    const receipt = await readReceipt(response);
    if (response.status === 201 && !receipt.reference) throw new Error('Missing reference');
    if (response.status === 200 && receipt.duplicate !== true) throw new Error('Invalid duplicate receipt');
    return response.status === 201
      ? { status: 201, body: { ok: true, reference: receipt.reference } }
      : { status: 200, body: { ok: true, duplicate: true, submissionId: receipt.submissionId, ...(receipt.reference ? { reference: receipt.reference } : {}) } };
  } catch {
    const timedOut = controller.signal.aborted;
    // Never log exception text, upstream URLs, response bodies, visitor data or secrets.
    logger({ event: 'website_submission.upstream_failure', reason: timedOut ? 'timeout' : 'invalid_receipt_or_network_error', requestId });
    return { status: timedOut ? 504 : 503, body: { ok: false, error: SUBMISSION_ERROR } };
  } finally { clearTimeout(timeout); }
}
