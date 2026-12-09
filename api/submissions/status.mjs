import { handleVercelSubmission } from '../../server/vercel-submissions.mjs';

export default {
  /** @param {Request} request */
  fetch(request) { return handleVercelSubmission(request, '/api/submissions/status'); },
};
