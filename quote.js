// Pricing display only; the estimate builder is a native React component.
import {money} from './commercial/estimate.mjs';
document.querySelector('[data-billing-display]')?.addEventListener('change',event=>{
 document.querySelectorAll('[data-recurring-minor]').forEach(node=>{
  const amount=Number(node.dataset.recurringMinor),period=node.dataset.period,display=event.target.value;
  node.textContent=['MONTHLY','ANNUAL'].includes(period)&&display!=='native'
   ?money(display==='annual'?(period==='MONTHLY'?amount*12:amount):(period==='ANNUAL'?Math.round(amount/12):amount))+(display==='annual'?' / year equivalent':' / month equivalent')
   :money(amount)+' / '+({ONCE:'once-off',MONTHLY:'month',ANNUAL:'year',HOURLY:'hour'})[period];
 });
});
