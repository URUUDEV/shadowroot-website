import { inspectSubmissionConfiguration } from '../server/submission-config.mjs';

// Local/operator command only. Its output contains no URL, key, token or visitor data.
const result = inspectSubmissionConfiguration();
console.log(JSON.stringify({ scope: 'website-configuration-only', ...result, liveDeliveryVerified: false }, null, 2));
process.exitCode = result.ready ? 0 : 1;
