/** @param {number} minor */
export const money=minor=>new Intl.NumberFormat('en-ZM',{style:'currency',currency:'ZMW'}).format(minor/100);
/** @param {import('./types').Catalogue} catalogue @param {Omit<import('./types').QuoteSelection,'domain'|'quantity'> & {domain?:boolean,quantity?:number}} input */
export function estimate(catalogue,input){
 const selected=catalogue.packages.find(p=>p.id===input.packageId&&p.visible);
 if(!selected)throw new Error('Choose an available package.');
 const base=Number(input.baseMinor),quantity=Number(input.quantity??1);
 if(!Number.isInteger(base)||base<selected.minMinor||base>selected.maxMinor||!Number.isInteger(quantity)||quantity<1||quantity>100)throw new Error('Choose a budget within the package range and a valid quantity.');
 const choices=input.addons??[];if(new Set(choices.map(a=>a.id)).size!==choices.length)throw new Error('Choose each addition once.');
 const lines=[{name:selected.name,billing:selected.billing,amountMinor:base*quantity},...choices.map(a=>{const item=catalogue.addons.find(i=>i.id===a.id);if(!item||!Number.isInteger(a.quantity)||a.quantity<1||a.quantity>100)throw new Error('Check the selected additions.');return{name:item.name,billing:item.billing,amountMinor:item.unitMinor*a.quantity};})];
 const totalMinor=lines.reduce((sum,line)=>sum+line.amountMinor,0);
 if(totalMinor<catalogue.minimumInitialMinor||totalMinor>catalogue.maximumInitialMinor)throw new Error('The combined initial estimate must be K500–K20,000. Adjust the scope or ask us to help.');
 const plan=input.paymentPlan==='CUSTOM'&&selected.category==='enterprise'?{id:'CUSTOM',name:'Custom enterprise milestones — to agree',minimumMinor:50000,shares:[]}:catalogue.paymentPlans.find(p=>p.id===input.paymentPlan);if(!plan||totalMinor<plan.minimumMinor)throw new Error('Choose an eligible payment schedule for this total.');
 let remaining=totalMinor;const instalments=plan.shares.map((share,i)=>{const amountMinor=i===plan.shares.length-1?remaining:Math.floor(totalMinor*share/10000);remaining-=amountMinor;return{amountMinor,label:plan.id==='EXTENDED'?(i===0?'Deposit':`Month ${i}`):i===0?'Commencement':i===plan.shares.length-1?'Before final delivery':`Agreed milestone ${i}`};});
 return{selected,lines,totalMinor,instalments,plan,renewals:lines.filter(l=>['MONTHLY','ANNUAL'].includes(l.billing))};
}
