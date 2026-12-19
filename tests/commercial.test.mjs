import {test} from 'node:test';
import assert from 'node:assert/strict';
import catalogue from '../commercial/catalogue.json' with {type:'json'};
import {estimate} from '../commercial/estimate.mjs';
import {readQuoteSelection,quoteSelectionUrl} from '../commercial/quote-state.mjs';
import {amountToMinor,estimateSummary,resolvePayment} from '../commercial/quote-flow.mjs';

test('Budget input accepts exact minor units and rejects excess decimals and invalid numbers',()=>{
 assert.equal(amountToMinor('500.01'),50001);assert.equal(amountToMinor('20000'),2000000);
 for(const value of ['', '-1', '1.005', '1e4', 'Infinity', ' 500 ', '.5'])assert(Number.isNaN(amountToMinor(value)),value);
});

test('Scope changes preserve eligible plans and explicitly fall back from ineligible plans',()=>{
 const input={packageId:'professional',baseMinor:500000,quantity:1,addons:[],paymentPlan:'EXTENDED',domain:false};
 assert.equal(resolvePayment(catalogue,input).changed,false);
 const lower=resolvePayment(catalogue,{...input,baseMinor:300000});
 assert.equal(lower.changed,true);assert.equal(lower.input.paymentPlan,'SPLIT');assert.equal(lower.result.totalMinor,300000);
 const custom=resolvePayment(catalogue,{...input,packageId:'enterprise',baseMinor:1500000,paymentPlan:'CUSTOM'});
 assert.equal(custom.changed,false);assert.equal(custom.result.instalments.length,0);
 assert.equal(resolvePayment(catalogue,{...input,paymentPlan:'CUSTOM'}).input.paymentPlan,'SPLIT');
 const capped=resolvePayment(catalogue,{...input,packageId:'enterprise',baseMinor:2000000,addons:[{id:'hosting',quantity:1}]});
 assert.equal(capped.result,null);assert.match(capped.error,/K500/);
});

test('Enquiry estimate attachment stays bounded and includes all costs, scope, renewals and domain caveat',()=>{
 for(const item of catalogue.packages.filter(p=>p.visible)){
  const input={packageId:item.id,baseMinor:Math.max(item.minMinor,50000),quantity:1,addons:catalogue.addons.map(addon=>({id:addon.id,quantity:1})),paymentPlan:'SPLIT',domain:true};
  const summary=estimateSummary(catalogue,input);
  assert(summary.length<2400);assert(summary.includes(item.name));assert(summary.includes(item.scope));
  assert(summary.includes('Later renewals:'));assert(summary.includes('Domain requested: price pending; excluded'));
  const result=resolvePayment(catalogue,input).result;
  assert.equal(result.instalments.reduce((sum,part)=>sum+part.amountMinor,0),result.totalMinor);
 }
});

test('Selection links round-trip priced settings and exclude private text and URL tracking',()=>{
 const input={packageId:'professional',baseMinor:500001,quantity:1,addons:[{id:'hosting',quantity:1}],paymentPlan:'EXTENDED',domain:true,requirements:'PRIVATE GOAL',email:'private@example.invalid'};
 const url=new URL(quoteSelectionUrl(catalogue,input,'https://shadowroot.example/quote/?email=private@example.invalid'));
 assert.equal(url.origin,'https://shadowroot.example');
 assert.equal(url.pathname,'/quote/');
 assert(!url.href.includes('PRIVATE'));assert(!url.href.includes('email'));
 const restored=readQuoteSelection(catalogue,url.search);
 assert.equal(restored.restored,true);assert.equal(restored.invalid,false);
 assert.equal(estimate(catalogue,restored.input).totalMinor,estimate(catalogue,input).totalMinor);
 assert.equal(restored.input.domain,true);
 assert.deepEqual(restored.input.addons,input.addons);
});

test('Untrusted shared settings cannot bypass catalogue limits or payment eligibility',()=>{
 for(const search of ['?package=professional&base=-1','?package=professional&base=99999999','?package=professional&units=1.5','?package=digital-starter&plan=EXTENDED','?package=professional&add=hosting:2&add=hosting:2','?package=professional&add=unknown:1','?package=unknown']){
  const restored=readQuoteSelection(catalogue,search);
  assert.equal(restored.invalid,true,search);
  assert.doesNotThrow(()=>estimate(catalogue,restored.input));
 }
 const plain=readQuoteSelection(catalogue,'?package=business-plus');
 assert.equal(plain.input.packageId,'business-plus');assert.equal(plain.invalid,false);
});
test('Public estimate includes first-period additions and separates renewals',()=>{const r=estimate(catalogue,{packageId:'business-plus',baseMinor:250000,addons:[{id:'email-setup',quantity:1},{id:'hosting',quantity:1},{id:'mailbox',quantity:2}],paymentPlan:'SPLIT'});assert.equal(r.totalMinor,365000);assert.equal(r.instalments[0].amountMinor,182500);assert.deepEqual(r.renewals.map(l=>l.billing),['ANNUAL','MONTHLY']);});
test('Public plans obey eligibility, combined caps and exact rounding',()=>{for(const paymentPlan of ['FULL','SPLIT','MILESTONES','EXTENDED'])for(let n=500000;n<500101;n++){const r=estimate(catalogue,{packageId:'professional',baseMinor:n,paymentPlan});assert.equal(r.instalments.reduce((n,x)=>n+x.amountMinor,0),r.totalMinor);}assert.throws(()=>estimate(catalogue,{packageId:'digital-starter',baseMinor:100000,paymentPlan:'MILESTONES'}),/eligible/);assert.throws(()=>estimate(catalogue,{packageId:'enterprise',baseMinor:2000000,addons:[{id:'seo',quantity:1}],paymentPlan:'FULL'}),/K500/);assert.throws(()=>estimate(catalogue,{packageId:'managed-email',baseMinor:10000,paymentPlan:'FULL'}),/K500/);assert.throws(()=>estimate(catalogue,{packageId:'unknown',baseMinor:100000,paymentPlan:'FULL'}));});
