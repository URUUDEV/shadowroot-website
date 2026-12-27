import {test} from 'node:test';
import assert from 'node:assert/strict';
import {publicSite,canonicalPageURL,robotsDocument,defaultPublicOrigin} from '../config/public-site.mjs';
import {inspectPublicPage} from '../launch/audit.mjs';

test('Publishing uses one public origin and never infers it from private or request configuration',()=>{
 assert.equal(publicSite({}).origin,defaultPublicOrigin);
 assert.equal(publicSite({SITE_ORIGIN:'https://private.example.invalid',SHADOWROOT_OS_BASE_URL:'https://internal.example.invalid',VERCEL_URL:'preview.example.invalid'}).origin,defaultPublicOrigin);
 assert.equal(publicSite({SITE_URL:'https://shadowroot.example.com/'}).origin,'https://shadowroot.example.com');
 assert.equal(publicSite({SITE_URL:'http://127.0.0.1:4246'}).origin,'http://127.0.0.1:4246');
 for(const value of ['invalid','javascript:alert(1)','http://public.example.com','https://user:password@example.com','https://example.com/path','https://example.com/?contact=private','https://example.com/#section'])assert.throws(()=>publicSite({SITE_URL:value}));
});

test('Only production pages are indexable on a named deployment environment',()=>{
 for(const VERCEL_ENV of ['preview','development','staging']){const site=publicSite({VERCEL_ENV});assert.equal(site.indexable,false);assert.equal(robotsDocument(site),'User-agent: *\nDisallow: /\n');}
 assert.equal(publicSite({NODE_ENV:'development'}).indexable,false);
 const site=publicSite({VERCEL_ENV:'production'});assert.equal(site.indexable,true);assert(robotsDocument(site).includes('Sitemap: '+defaultPublicOrigin+'/sitemap.xml'));assert(robotsDocument(site).includes('Disallow: /api/'));
});

test('Canonical links identify public routes without query data or cross-origin paths',()=>{
 assert.equal(canonicalPageURL(defaultPublicOrigin,''),defaultPublicOrigin+'/');
 assert.equal(canonicalPageURL(defaultPublicOrigin,'quote'),defaultPublicOrigin+'/quote/');
 assert.equal(canonicalPageURL(defaultPublicOrigin,'services/software-engineering'),defaultPublicOrigin+'/services/software-engineering/');
 for(const route of ['//elsewhere.example','https://elsewhere.example','../private','quote?email=a@example.com','quote#private','/quote/'])assert.throws(()=>canonicalPageURL(defaultPublicOrigin,route));
});

test('Read-only launch audit detects indexing and sharing inconsistencies',()=>{
 const html=`<html lang="en"><head><title>Useful public page</title><meta name="description" content="A practical public website description."><link rel="canonical" href="${defaultPublicOrigin}/quote/"><meta property="og:url" content="${defaultPublicOrigin}/quote/"><meta property="og:image" content="${defaultPublicOrigin}/assets/social-v3.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="robots" content="index, follow"></head><body><h1>Build an estimate</h1></body></html>`;
 const config={route:'quote',origin:defaultPublicOrigin};assert.deepEqual(inspectPublicPage(html,config).issues,[]);
 assert(inspectPublicPage(html,{...config,indexable:false}).issues.some(issue=>issue.includes('indexing')));
 assert(inspectPublicPage(html.replace('property="og:url"','property="unused"'),config).issues.some(issue=>issue.includes('Sharing URL')));
 assert(inspectPublicPage(html.replace('/quote/','/quote/?email=private@example.com'),config).issues.some(issue=>issue.includes('Canonical URL')));
});
