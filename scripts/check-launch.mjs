import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {publicSite} from '../config/public-site.mjs';
import {inspectPublicPage} from '../launch/audit.mjs';

// Operator-only public GET checks. This command does not send a test enquiry.
const {origin}=publicSite({...process.env,SITE_URL:process.argv[2]||process.env.SITE_URL,VERCEL_ENV:'production'});
const canonicalOrigin=publicSite({SITE_URL:process.argv[3]||origin,VERCEL_ENV:'production'}).origin;
const routes=JSON.parse(await readFile(new URL('../.generated/routes.json',import.meta.url),'utf8'));
const report={scope:'public-website-read-only',origin,canonicalOrigin,pages:[],checks:[],onlineSubmissionConfigured:false,liveDeliveryVerified:false,realSubmissionsSent:0};
async function get(path){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(origin+path,{signal:controller.signal,redirect:'error'}),reader=response.body?.getReader();let size=0;const chunks=[];
  if(reader)try{while(true){const{done,value}=await reader.read();if(done)break;size+=value.length;if(size>2000000)throw Error('Public response exceeds the check limit');chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
  return {status:response.status,headers:response.headers,body:Buffer.concat(chunks)};
 }finally{clearTimeout(timeout);}
}
try{
 // Three simultaneous reads keep this bounded and avoid a burst at the host.
 for(let offset=0;offset<routes.length;offset+=3){
  const batch=await Promise.allSettled(routes.slice(offset,offset+3).map(async({route})=>{const r=await get('/'+(route?route+'/':''));assert.equal(r.status,200,'Page returned an error');return inspectPublicPage(r.body.toString('utf8'),{route,origin:canonicalOrigin});}));
  for(const r of batch){if(r.status==='rejected')throw r.reason;report.pages.push(r.value);}
 }
 assert(report.pages.every(page=>page.issues.length===0),'Page metadata checks failed');
 const robots=await get('/robots.txt');assert.equal(robots.status,200);assert(robots.body.toString().includes('Sitemap: '+canonicalOrigin+'/sitemap.xml'));assert(!robots.body.toString().includes('Disallow: /\n'));report.checks.push('Production robots and sitemap discovery');
 const sitemap=await get('/sitemap.xml');assert.equal(sitemap.status,200);const urls=[...sitemap.body.toString().matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);assert.equal(new Set(urls).size,routes.length);for(const{route}of routes)assert(urls.includes(canonicalOrigin+'/'+(route?route+'/':'')));report.checks.push('Every public route in the canonical sitemap');
 const image=await get('/assets/social-v3.png');assert.equal(image.status,200);assert.equal(image.body.toString('ascii',1,4),'PNG');report.checks.push('Public sharing image');
 const missing=await get('/launch-check-page-not-found/');assert.equal(missing.status,404);assert(missing.body.toString().includes('noindex'));assert(missing.body.toString().includes('notfound-routes'));report.checks.push('Useful 404 response with noindex');
 const status=await get('/api/submissions/status');assert.equal(status.status,200);const body=JSON.parse(status.body.toString());assert.deepEqual(Object.keys(body),['onlineSubmissionEnabled']);assert.equal(typeof body.onlineSubmissionEnabled,'boolean');report.onlineSubmissionConfigured=body.onlineSubmissionEnabled;report.checks.push('Intake configuration status; delivery not tested');
 report.readOnlyChecksPassed=true;console.log(JSON.stringify(report,null,2));
}catch(error){report.readOnlyChecksPassed=false;report.error=error instanceof Error?error.message:'Public website check failed';console.log(JSON.stringify(report,null,2));process.exitCode=1;}
