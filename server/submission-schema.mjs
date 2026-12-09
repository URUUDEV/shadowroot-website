import { z } from 'zod';

export const SUBMISSION_TYPES = ['GENERAL_INQUIRY', 'SECURITY_ASSESSMENT', 'INCIDENT_RESPONSE', 'PARTNERSHIP'];
/** @param {number} min @param {number} max */
const text = (min, max) => z.string().trim().min(min).max(max).regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/u);
const fields = {
  submissionType: z.enum(['GENERAL_INQUIRY', 'SECURITY_ASSESSMENT', 'INCIDENT_RESPONSE', 'PARTNERSHIP']),
  fullName: text(2, 120),
  email: z.string().trim().max(254).pipe(z.email()),
  company: text(0, 160).optional(),
  phone: text(0, 40).optional(),
  subject: text(3, 200),
  message: text(10, 5000),
  sourcePath: text(1, 200).regex(/^\/(?!\/)[^?#\\\s]*$/u),
  utm: z.strictObject({ source: text(0, 200).optional(), medium: text(0, 200).optional(), campaign: text(0, 200).optional() }).optional(),
};

export const SubmissionFieldsSchema = z.strictObject(fields);
export const SubmissionFormSchema = z.strictObject({ ...fields, consent: z.literal(true), website: z.string().max(200).default(''), token: z.string().min(1).max(240) });
export const IntakePayloadSchema = z.strictObject({ idempotencyKey: z.uuidv4(), ...fields, submittedAt: z.iso.datetime() });
export const IntakeReceiptSchema = z.strictObject({
  received: z.literal(true),
  submissionId: z.uuid(),
  reference: z.string().regex(/^SUB-[A-Za-z0-9-]{1,120}$/).optional(),
  duplicate: z.boolean().optional(),
});

/** @typedef {z.infer<typeof SubmissionFieldsSchema>} SubmissionFields */
/** @typedef {z.infer<typeof IntakePayloadSchema>} IntakePayload */
