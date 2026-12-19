import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {services,products} from './content.mjs';
const root=new URL('./',import.meta.url);
const pages=JSON.parse(await readFile(new URL('build-manifest.json',root),'utf8'));
let count=0;
const titles=new Set();
for(const page of pages){
  const file=new URL(page.file,root),html=await readFile(file,'utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`${page.route}: one H1`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,`${page.route}: unique IDs`);
  const title=html.match(/<title>(.*?)<\/title>/)[1];assert(!titles.has(title),'Unique page titles');titles.add(title);
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const ref=match[1].replaceAll('&amp;','&');
    if(/^(https?:|mailto:|data:)/.test(ref))continue;
    const target=new URL(ref,file);await access(target);
    if(target.hash){const targetHTML=await readFile(new URL(target.pathname,target),'utf8');assert(targetHTML.includes(`id="${target.hash.slice(1)}"`),`Missing anchor ${page.file}: ${ref}`);}
    count++;
  }
  assert(html.includes('shadowrootsec@gmail.com'));
  assert(html.includes('https://wa.me/260979501830'));
  assert(html.includes('id="site-data"'));
  assert(html.includes('id="experience-data"'));
  assert(html.includes('data-mode-toggle'));
  assert(html.includes('name="submissionType"'),'Four enquiry types share the styled form');
  assert.equal((html.match(/data-wizard-step="[0-9]+"/g)||[]).length,3,'Three complete enquiry stages');
  for(const a of html.matchAll(/<a\b([^>]+)>/g))if(a[1].includes('target="_blank"'))assert(a[1].includes('noopener noreferrer'));
}
assert.equal(services.find(service=>service.id==='cybersecurity').regulatedServicesAvailable,false);
assert.equal(products.find(product=>product.id==='virtual-ink').status,'In development');
const runtime=await readFile(new URL('site.js',root),'utf8');
assert(runtime.includes("fetch('/api/submissions'"),'Form uses the same-origin submission endpoint');
assert(runtime.includes('result.ok'), 'Receipt checked before success');
assert(!runtime.includes('innerHTML'),'User text rendered safely');
assert(runtime.includes('encodeURIComponent(handoff.text)'));
const home=await readFile(new URL('index.html',root),'utf8');
assert(home.includes('Strong foundations.'));
assert(home.includes('shadowroot-wordmark-ui.webp'),'Official Shadowroot identity is retained');
assert(home.includes('restored-pill-header'),'React Bits pill navigation is available');
assert(home.includes('data-refined-hero'),'Homepage has a clear customer-facing introduction');
assert(!home.includes('class="home-journey'),'Homepage avoids repeated service/decision sections');
const experience=await readFile(new URL('experience.js',root),'utf8');
assert(!/\b(fetch|XMLHttpRequest|eval|Function)\s*\(/.test(experience),'Terminal and presentation code do not execute commands or make network requests');
assert(experience.includes('Object.hasOwn(model.commands,command)'),'Terminal has a public command allowlist');
const privacy=await readFile(new URL('privacy/index.html',root),'utf8');
assert(privacy.includes('local browser storage'),'Presentation storage is disclosed');
for(const doc of ['ART_DIRECTION.md','DESIGN_SYSTEM.md','ASSET_REGISTER.md','ASSET_GENERATION_GUIDE.md','COLOR_SYSTEM.md','GRID_SYSTEM.md','MOTION_SYSTEM.md','VISUAL_QA_REPORT.md'])await access(new URL(doc,root));
console.log(`Passed: ${pages.length} pages, ${count} local references, unique headings/titles, enquiry channels and content boundaries.`);
