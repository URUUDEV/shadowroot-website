import {test} from 'node:test';
import assert from 'node:assert/strict';
import catalogue from '../commercial/catalogue.json' with {type:'json'};
import {estimate} from '../commercial/estimate.mjs';
import {readQuoteSelection,quoteSelectionUrl} from '../commercial/quote-state.mjs';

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
