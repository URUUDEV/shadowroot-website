import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pagePolicy,outputRoute} from '../scripts/seal-static-csp.mjs';

test('Next and Vercel output names map to the same public routes',()=>{
 assert.equal(outputRoute('index.html'),'/');assert.equal(outputRoute('work/index.html'),'/work');
 assert.equal(outputRoute('work.prerender-fallback.html'),'/work');assert.equal(outputRoute('index.prerender-fallback.html'),'/');
 assert.equal(outputRoute('404.html'),'/_not-found');
});

test('Static CSP authorizes executable startup scripts and excludes external/data scripts',()=>{
 const policy=pagePolicy('<script src="/runtime.js"></script><script type="application/json">{"safe":true}</script><script>window.ready=true;</script><script>window.ready=true;</script>');
 assert.equal((policy.match(/sha256-/g)||[]).length,1);
 assert(!policy.includes('unsafe-inline'));assert(!policy.includes('unsafe-eval'));
 assert(policy.includes("frame-ancestors 'none'"));assert(policy.includes("form-action 'none'"));
});

test('Static script permissions preserve exact Unicode and whitespace bytes',()=>{
 const a=pagePolicy('<script>window.title="Zambia 🌱";</script>');
 const b=pagePolicy('<script>window.title="Zambia 🌱";\n</script>');
 assert.notEqual(a,b);assert.equal(pagePolicy('plain content'),pagePolicy('<script type="application/ld+json">{}</script>'));
});
