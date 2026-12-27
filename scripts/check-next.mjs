import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {pagePolicy} from './seal-static-csp.mjs';
import {publicSite,robotsDocument} from '../config/public-site.mjs';
import {inspectPublicPage} from '../launch/audit.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const readJSON=async file=>JSON.parse(await readFile(path.join(root,file),'utf8'));
const routes=await readJSON('.generated/routes.json'),prerender=await readJSON('.next/prerender-manifest.json'),manifest=await readJSON('.next/routes-manifest.json');
assert.equal(routes.length,28,'All accepted public pages are included');
const report=await readJSON('.generated/csp-report.json');
const publishing=publicSite();
assert.equal(await readFile(path.join(root,'public/robots.txt'),'utf8'),robotsDocument(publishing),'Crawler policy matches the deployment environment');
const pages=new Map(),ids=new Map();let references=0;
function walk(node,callback){callback(node);node.children?.forEach(child=>walk(child,callback));}
for(const {route,key} of routes){
 const page=await readJSON('.generated/pages/'+key+'.json');const pathname='/'+(route?route+'/':'');pages.set(pathname,page);
 const identifiers=new Set();for(const tree of [page.before,page.main,page.after])walk(tree,node=>{if(node.properties?.id)identifiers.add(node.properties.id);});ids.set(pathname,identifiers);
 const buildPath=route?'/'+route:'/';assert(prerender.routes[buildPath],'Prerendered: '+pathname);
 const html=await readFile(path.join(root,report.files[buildPath]),'utf8');
 const audit=inspectPublicPage(html,{route,origin:publishing.origin,indexable:publishing.indexable});assert.deepEqual(audit.issues,[],'Publication metadata: '+pathname);
 assert(!/data-scene-toggle|data-cube-toggle/.test(html),'No playback controls');
 const policy=manifest.headers.find(rule=>rule.source===pathname)?.headers.find(header=>header.key==='Content-Security-Policy')?.value;
 assert.equal(policy,pagePolicy(html),'Exact production script permissions: '+pathname);assert(!policy.includes('unsafe-inline'));assert(!policy.includes('unsafe-eval'));
}
// The native 404 is not in the authored-page manifest. Validate its assets too.
const notFoundHTML=await readFile(path.join(root,report.files['/_not-found']),'utf8');
assert(/<html\b[^>]*\blang="en"/.test(notFoundHTML),'The global 404 declares its document language');
for(const match of notFoundHTML.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
 const target=new URL(match[1].replaceAll('&amp;','&'),'https://shadowroot.local');
 if(pages.has(target.pathname))continue;
 const file=target.pathname.startsWith('/_next/')?path.join(root,'.next',target.pathname.slice(7)):path.join(root,'public',target.pathname);
 await access(file);references++;
}
for(const [pathname,page] of pages){
 for(const tree of [page.before,page.main,page.after]){
  const referencesForTree=[];walk(tree,node=>{for(const field of ['href','src']){const value=node.properties?.[field];if(typeof value==='string'&&value.startsWith('/'))referencesForTree.push(value);}});
  for(const value of referencesForTree){const target=new URL(value,'https://shadowroot.local');if(pages.has(target.pathname)){if(target.hash)assert(ids.get(target.pathname).has(decodeURIComponent(target.hash.slice(1))),pathname+' anchor '+value);}else await access(path.join(root,'public',decodeURIComponent(target.pathname)));references++;}
 }
 for(const source of page.sources)await access(path.join(root,'public',source.split('?')[0]));
}
async function inspect(directory){for(const entry of await readdir(directory,{withFileTypes:true})){const file=path.join(directory,entry.name);if(entry.isDirectory())await inspect(file);else if(entry.name.endsWith('.js')){const js=await readFile(file,'utf8');assert(!js.includes('SHADOWROOT_WEBSITE_INTAKE_SECRET')&&!js.includes('SHADOWROOT_OS_BASE_URL'),'No intake configuration in client chunks');}}}
await inspect(path.join(root,'.next/static'));
console.log(`Passed: ${routes.length} prerendered public pages, ${references} normalized references, exact CSP permissions and server-only intake configuration.`);
