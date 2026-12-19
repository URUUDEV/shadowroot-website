import {handleVercelSubmission} from '../../../server/vercel-submissions.mjs';
export const runtime='nodejs';
export const maxDuration=30;
export const dynamic='force-dynamic';
export function POST(request:Request){return handleVercelSubmission(request,'/api/submissions');}
