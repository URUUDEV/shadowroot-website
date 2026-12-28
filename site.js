import {academyInterestLines} from './academy/interest.mjs';
import {contactPreferenceError,enquiryMessage,enquiryBrief,enquiryHandoff,submissionLabels} from './enquiry/brief.mjs';
(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const contact={email:'shadowrootsec@gmail.com',whatsapp:'260979501830'};
  const serviceMap=new Map(JSON.parse($('#site-data').textContent).map(s=>[s.id,s]));
  const menuButton=$('.menu-toggle'),mobileNav=$('#mobile-nav'),servicesMenu=$('#services-menu'),dialog=$('#brief-dialog');
  const lockScroll=()=>document.body.classList.toggle('dialog-open',!mobileNav.hidden||Boolean(document.querySelector('dialog[open]')));
  function closeMenu(restore=false){const wasOpen=!mobileNav.hidden;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');mobileNav.hidden=true;lockScroll();if(restore&&wasOpen)menuButton.focus();}
  menuButton.addEventListener('click',()=>{if(!mobileNav.hidden){closeMenu();return;}servicesMenu.open=false;mobileNav.hidden=false;menuButton.setAttribute('aria-expanded','true');menuButton.setAttribute('aria-label','Close navigation');lockScroll();$('a',mobileNav).focus();});
  $$('a',mobileNav).forEach(a=>a.addEventListener('click',()=>closeMenu()));
  matchMedia('(min-width: 1101px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
  document.addEventListener('click',e=>{if(!servicesMenu.contains(e.target))servicesMenu.open=false;if(!mobileNav.hidden&&!mobileNav.contains(e.target)&&!menuButton.contains(e.target))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!mobileNav.hidden)closeMenu(true);if(servicesMenu.open){servicesMenu.open=false;$('summary',servicesMenu).focus();}}if(e.key==='Tab'&&!mobileNav.hidden){const links=$$('a',mobileNav),first=links[0],last=links.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();menuButton.focus();}else if(e.shiftKey&&document.activeElement===menuButton){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();menuButton.focus();}}});
  $$('a',servicesMenu).forEach(a=>a.addEventListener('click',()=>{servicesMenu.open=false;}));
  const art=$('.hero-art'),hero=$('.hero');
  if(art&&hero&&!hero.hasAttribute('data-cinematic')&&matchMedia('(pointer: fine)').matches){hero.addEventListener('pointermove',e=>{if(reducedMotion.matches)return;const b=hero.getBoundingClientRect();art.style.setProperty('--art-x',`${((e.clientX-b.left)/b.width-.5)*10}px`);art.style.setProperty('--art-y',`${((e.clientY-b.top)/b.height-.5)*8}px`);});hero.addEventListener('pointerleave',()=>{art.style.setProperty('--art-x','0px');art.style.setProperty('--art-y','0px');});}
  $$('.solution-finder').forEach(finder=>{$$('[data-goal]',finder).forEach(button=>button.addEventListener('click',()=>{const service=serviceMap.get(button.dataset.goal);if(!service)return;$$('[data-goal]',finder).forEach(option=>{const selected=option===button;option.setAttribute('aria-pressed',String(selected));$('.selection-mark',option).textContent=selected?'✓':'+';});$('[data-finder-title]',finder).textContent=service.name;$('[data-finder-description]',finder).textContent=service.description;$('[data-finder-icon]',finder).src=service.icon;$('[data-finder-link]',finder).href=service.url;$('[data-finder-link]',finder).textContent=service.id==='academy'?'Explore the programme':'Explore the service';$('[data-finder-enquiry]',finder).dataset.service=service.id;$('[data-finder-enquiry]',finder).textContent=service.id==='academy'?'Register your interest':'Discuss your needs';}));});
  const discovery=$('[data-discovery]'),form=$('.discovery-form',discovery),fields=$$('[data-wizard-step]',discovery);
  const lastStep=fields.length-1,reviewStep=lastStep;
  let step=0,briefText='',draftReference='',lastOpener,token='',tokenLoaded=0,loadingToken=null,received=false,sending=false;
  const enquiryGuidance=JSON.parse($('#enquiry-guidance').textContent);let receiptReference='';
  let relatedServices=[],activeStarter=null,pendingStarter=null,starterSnapshot=null,attachedEstimate=null,budgetBeforeEstimate='',estimateBudget='';
  const starterMap=new Map(JSON.parse($('#starter-data').textContent).map(starter=>[starter.id,starter]));
  const selectedServiceIds=value=>Array.isArray(value)?[...new Set(value.filter(id=>serviceMap.has(id)&&id!=='academy'))].slice(0,3):[];
  const academyContext=d=>{const option=form.elements.academyCourse.selectedOptions[0];return d.service==='academy'?academyInterestLines({name:option?.dataset.courseName,stage:option?.dataset.courseStage,monthlyFee:form.querySelector('[data-academy-choice]').dataset.membershipFee}):[];};
  const serviceContext=d=>[...academyContext(d),...(activeStarter?[`Starting point: ${activeStarter.title}`]:[]),`Service: ${labelForService(d.service)}`,...(relatedServices.length?[`Related services: ${relatedServices.map(labelForService).join('; ')}`]:[]),...(attachedEstimate?['','Attached planning estimate:',attachedEstimate.summary,...(d.objective!==attachedEstimate.requirements?['Estimate business goal: '+attachedEstimate.requirements]:[])]:[])];
  const genericError='Unable to submit right now. Please try again shortly.';
  let availability='checking',checkingAvailability=null;
  function showAvailability(state){
    availability=state;const online=state==='online',checking=state==='checking';
    $('[data-availability]',discovery).dataset.availability=state;
    $('[data-availability-note]',discovery).textContent=checking?'Checking your sending options…':online?'Submit your brief to Shadowroot OS for team review, or choose WhatsApp or email.':state==='direct'?'Online sending is unavailable right now. You can prepare your brief and send it through WhatsApp or email.':'Online sending could not be checked. You can still prepare your brief and use WhatsApp or email.';
    const button=$('[data-submit-enquiry]',discovery),retry=$('[data-check-online]',discovery);
    if(!received){$('[data-os-intake-option]',discovery).hidden=!online&&!sending;button.hidden=!online&&!sending;button.disabled=checking||!online||sending||form.dataset.briefTooLong==='true';retry.hidden=online;retry.disabled=checking;retry.textContent=checking?'Checking sending options…':'Check online sending';$('[data-submit-help]',discovery).hidden=!online;$('[data-send-legend]',discovery).textContent=online?'Submit to Shadowroot OS or use your app':'Choose how to send';$('[data-send-intro]',discovery).textContent=online?'Choose how you’d like your enquiry to reach us.':'Your brief is ready. Choose WhatsApp or email below, then review and send it in your app.';}
  }
  async function refreshAvailability(){
    if(checkingAvailability)return checkingAvailability;
    showAvailability('checking');
    checkingAvailability=(async()=>{
      if(!/^https?:$/.test(location.protocol)){showAvailability('direct');return false;}
      try{const response=await fetch('/api/submissions/status',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(5000)});if(!response.ok)throw Error();const result=await response.json();if(typeof result.onlineSubmissionEnabled!=='boolean')throw Error();showAvailability(result.onlineSubmissionEnabled?'online':'direct');if(result.onlineSubmissionEnabled&&!token&&!loadingToken)loadToken().catch(()=>{});return result.onlineSubmissionEnabled;}catch{showAvailability('unknown');return false;}
    })();
    try{return await checkingAvailability;}finally{checkingAvailability=null;}
  }
  async function loadToken(){if(loadingToken)return loadingToken;loadingToken=(async()=>{if(!/^https?:$/.test(location.protocol))throw Error('Online submission needs the hosted website. Use WhatsApp or email from this preview.');const response=await fetch('/api/submissions/token',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(5000)});if(!response.ok)throw Error('Online submission is not connected yet. Please use WhatsApp or email.');const data=await response.json();if(typeof data.token!=='string')throw Error('Could not open the secure form.');token=data.token;tokenLoaded=Date.now();})();try{await loadingToken;}finally{loadingToken=null;}}
  discovery.addEventListener('focusin',()=>refreshAvailability(),{once:true});
  $('[data-check-online]',discovery).addEventListener('click',()=>refreshAvailability());
  const labelForService=id=>serviceMap.get(id)?.name||'Let’s work it out together';
  const getData=()=>Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,String(value).trim()]));
  function refreshMessageBudget(){
    const d=getData(),length=enquiryMessage(d,serviceContext(d)).length,tooLong=length>5000;
    form.dataset.briefTooLong=String(tooLong);
    const text=tooLong?'Your brief is '+(length-5000).toLocaleString('en-ZM')+' characters over the online limit. Shorten your goal or optional notes before submitting.': 'You’re close to the online brief limit. '+(5000-length).toLocaleString('en-ZM')+' characters remain.';
    for(const node of [$('[data-message-budget]',discovery),$('[data-review-message-budget]',discovery)]){node.hidden=length<4200;node.textContent=text;node.dataset.state=tooLong?'error':'notice';}
    if(!received)$('[data-submit-enquiry]',discovery).disabled=sending||availability!=='online'||tooLong;
    return length;
  }
  function prepareBrief(){
    if(!draftReference){const suffix=Array.from(crypto.getRandomValues(new Uint8Array(3)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();draftReference='SR-DRAFT-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+suffix;}
    const d=getData();briefText=enquiryBrief(d,serviceContext(d),draftReference,received?receiptReference:'');
    $('[data-brief-preview]',discovery).textContent=briefText;
    const values={...d,service:labelForService(d.service)+(relatedServices.length?' + '+relatedServices.map(labelForService).join(', '):''),channel:d.channel==='whatsapp'?'WhatsApp':'Email'};
    for(const node of $$('[data-review-value]',discovery)){const value=values[node.dataset.reviewValue]||'';node.textContent=value;node.closest('[data-review-row]').hidden=!value;}
    const handoff=enquiryHandoff(d,briefText,draftReference,received,receiptReference);
    $('[data-brief-whatsapp]',discovery).href='https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent(handoff.text);
    $('[data-brief-email]',discovery).href='mailto:'+contact.email+'?subject='+encodeURIComponent(handoff.subject)+'&body='+encodeURIComponent(handoff.text);
    $('[data-brief-whatsapp]',discovery).classList.toggle('is-preferred',d.channel==='whatsapp');$('[data-brief-email]',discovery).classList.toggle('is-preferred',d.channel==='email');
    refreshMessageBudget();
  }
  function showStep(next,{focus=true}={}){step=next;discovery.dataset.step=String(step);fields.forEach((f,i)=>{f.hidden=i!==step;});renderErrorSummary();$$('[data-progress]',discovery).forEach((item,i)=>{item.classList.toggle('is-complete',i<step);if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});$('[data-wizard-back]',discovery).hidden=step===0||received;$('[data-wizard-next]',discovery).hidden=step===lastStep;$('[data-wizard-next]',discovery).textContent=step===reviewStep-1?'Review your brief':'Continue';$('[data-step-label]',discovery).textContent=`Step ${step+1} of ${fields.length}`;$('.discovery-announcement',discovery).textContent=`Step ${step+1} of ${fields.length}: ${$('legend',fields[step]).textContent}`;if((step===reviewStep||step===lastStep)&&!received){prepareBrief();$('[data-handoff-reference]',discovery).textContent=`Draft reference: ${draftReference}`;}if(focus){const legend=$('legend',fields[step]);legend.tabIndex=-1;legend.focus({preventScroll:true});if(dialog?.open)dialog.scrollTop=0;else discovery.scrollIntoView({block:'start',behavior:'instant'});}}
  const fieldErrors=new Map();
  const fieldLabels={service:'Service',subject:'Subject',objective:'Business goal',name:'Your name',email:'Email address',phone:'WhatsApp number',business:'Organisation',industry:'Industry',existing:'Current systems',requirements:'Requirements',budget:'Budget',consent:'Permission to send'};
  const controls=$$('input,select,textarea',form).filter(field=>field.name&&field.name!=='website');
  for(const field of controls){
    if(!field.id)field.id='enquiry-field-'+field.name;
    const error=document.createElement('span');error.id=field.id+'-error';error.className='enquiry-field-error';error.hidden=true;field.insertAdjacentElement('afterend',error);
    fieldErrors.set(field,{node:error,description:field.getAttribute('aria-describedby')||'',message:''});
  }
  function clearFieldError(field){const record=fieldErrors.get(field);if(!record)return;field.setCustomValidity('');field.removeAttribute('aria-invalid');record.node.hidden=true;record.node.textContent='';record.message='';if(record.description)field.setAttribute('aria-describedby',record.description);else field.removeAttribute('aria-describedby');}
  function setFieldError(field,message){const record=fieldErrors.get(field);if(!record)return;record.message=message;record.node.textContent=message;record.node.hidden=false;field.setCustomValidity(message);field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',[record.description,record.node.id].filter(Boolean).join(' '));}
  function renderErrorSummary(focus=false){
    const summary=$('[data-enquiry-errors]',discovery),list=$('[data-enquiry-error-list]',discovery);list.replaceChildren();
    const errors=[...fieldErrors].filter(([field,record])=>record.message&&fields[step].contains(field));summary.hidden=!errors.length;
    for(const [field,record]of errors){const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=(fieldLabels[field.name]||'Check this field')+': '+record.message;button.addEventListener('click',()=>{const details=field.closest('details');if(details)details.open=true;field.focus();});li.append(button);list.append(li);}
    if(focus&&errors.length){summary.focus({preventScroll:true});summary.scrollIntoView({block:'nearest',behavior:'instant'});}
  }
  function updateContactPreference(){const whatsapp=form.elements.channel.value==='whatsapp';form.elements.phone.required=whatsapp;$('[data-phone-label]',discovery).textContent=whatsapp?'WhatsApp number':'Phone';$('[data-phone-optional]',discovery).hidden=whatsapp;$('[data-phone-help]',discovery).textContent=whatsapp?'Add the number the team should use on WhatsApp. Email is still required for your enquiry.':'Choose how you’d prefer the team to contact you. Email is required for every enquiry.';if(!whatsapp)clearFieldError(form.elements.phone);}
  function validateStage(index){
    let valid=true;
    for(const field of controls.filter(field=>fields[index].contains(field))){
      clearFieldError(field);if(field.disabled)continue;
      const value=field.value.trim(),label=fieldLabels[field.name]||'This field';let error='';
      if(field.required&&(field.type==='checkbox'?!field.checked:!value))error=field.name==='consent'?'Please confirm your permission before sending.':'Please complete this field.';
      else if(field.name==='phone')error=contactPreferenceError(getData());
      else if(value&&field.minLength>0&&value.length<field.minLength)error=label+' needs at least '+field.minLength+' characters.';
      else if(!field.checkValidity())error=field.type==='email'?'Enter a valid email address.':'Check this value and try again.';
      if(error){setFieldError(field,error);valid=false;}
    }
    return valid;
  }
  function validateStep(){const valid=validateStage(step);renderErrorSummary(!valid);return valid;}
  function validateBeforeSend(){for(let index=0;index<fields.length;index++){if(!validateStage(index)){showStep(index,{focus:false});renderErrorSummary(true);return false;}}return true;}
  for(const field of controls){const changed=()=>{if(received||sending)return;clearFieldError(field);if(field.name!=='consent')form.elements.consent.checked=false;if(field.name==='channel')updateContactPreference();renderErrorSummary();refreshMessageBudget();};field.addEventListener('input',changed);field.addEventListener('change',changed);}
  updateContactPreference();
  form.addEventListener('submit',e=>{e.preventDefault();if(step<lastStep&&validateStep())showStep(step+1);});

  function submissionBody(){
    const d=getData(),search=new URLSearchParams(location.search),utm={};
    for(const key of ['source','medium','campaign']){const value=search.get('utm_'+key);if(value)utm[key]=value.slice(0,200);}
    const message=enquiryMessage(d,serviceContext(d));
    return {submissionType:d.submissionType,fullName:d.name,email:d.email,...(d.business?{company:d.business}:{}),...(d.phone?{phone:d.phone}:{}),subject:d.subject,message,sourcePath:location.pathname,utm,consent:form.elements.consent.checked,website:d.website,token};
  }
  function markFieldErrors(errors){
    const map={fullName:'name',company:'business',message:'objective'};controls.forEach(clearFieldError);let first;
    for(const [key,message]of Object.entries(errors)){const field=form.elements[map[key]||key];if(!fieldErrors.has(field)||typeof message!=='string')continue;setFieldError(field,message.slice(0,250));first??=field;}
    if(first){const index=fields.findIndex(fieldset=>fieldset.contains(first));if(index>=0)showStep(index,{focus:false});renderErrorSummary(true);}
  }
  $('[data-submit-enquiry]',discovery).addEventListener('click',async()=>{
    if(sending||received)return;
    if(availability!=='online'){await refreshAvailability();if(availability!=='online')return;}
    const status=$('[data-submission-status]',discovery),button=$('[data-submit-enquiry]',discovery),back=$('[data-wizard-back]',discovery);
    if(!validateBeforeSend())return;
    const payload=submissionBody();
    if(payload.message.length>5000){status.dataset.state='error';status.textContent='Please shorten the brief to 5,000 characters in total.';status.focus();return;}
    sending=true;$('[data-remove-enquiry-estimate]',discovery).disabled=true;$$('[data-edit-step]',discovery).forEach(b=>b.disabled=true);button.disabled=true;back.disabled=true;form.setAttribute('aria-busy','true');button.textContent='Submitting to Shadowroot OS…';status.dataset.state='sending';status.textContent='Sending your enquiry for team review. Please keep this page open.';
    try{
      if(!token||Date.now()-tokenLoaded>3_300_000)await loadToken();
      const wait=1600-(Date.now()-tokenLoaded);if(wait>0)await new Promise(resolve=>setTimeout(resolve,wait));
      payload.token=token;
      const response=await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify(payload),signal:AbortSignal.timeout(18_000)});
      const result=await response.json();
      if(!response.ok||result.ok!==true){
        if(response.status===400&&result.fields&&typeof result.fields==='object'){markFieldErrors(result.fields);button.textContent='Submit to Shadowroot OS';status.dataset.state='error';status.textContent='Please check your enquiry details.';return;}
        throw Error(genericError);
      }
      if(result.reference!==undefined&&!/^SUB-[A-Za-z0-9-]{1,120}$/.test(result.reference))throw Error(genericError);
      if(result.submissionId!==undefined&&!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(result.submissionId))throw Error(genericError);
      received=true;discovery.dataset.state='received';status.dataset.state='received';status.classList.add('sr-only');if(dialog)dialog.setAttribute('aria-labelledby','enquiry-confirmation-title');receiptReference=result.reference||result.submissionId||'';
      $('[data-review-edits]',discovery).hidden=true;$('[data-enquiry-next]',discovery).hidden=false;$('[data-copy-reference]',discovery).hidden=!receiptReference;
      $('[data-copy-reference]',discovery).textContent=result.reference?'Copy enquiry reference':'Copy confirmation ID';
      $('[data-review-intro]',discovery).textContent='A copy of the submitted information is below.';form.elements.consent.disabled=true;form.elements.consent.closest('label').hidden=true;
      $('[data-handoff-help]',discovery).textContent='Download your brief for your records, or use the follow-up links to contact the team about this enquiry.';
      $('[data-enquiry-confirmation]',discovery).hidden=false;
      const d=getData();$('[data-confirmation-contact]',discovery).textContent='Thank you, '+d.name+'. The team can follow up '+(d.channel==='whatsapp'?'on WhatsApp using '+d.phone:'by email at '+d.email)+'.';
      $('[data-confirmation-reference-group]',discovery).hidden=!receiptReference;$('[data-confirmation-reference]',discovery).textContent=receiptReference;$('[data-confirmation-reference-label]',discovery).textContent=result.reference?'Enquiry reference':'Confirmation ID';
      status.textContent='Enquiry received by Shadowroot OS.'+(receiptReference?' Confirmation: '+receiptReference:'');
      button.textContent='Submitted to Shadowroot OS';$('[data-os-intake-option]',discovery).dataset.state='received';$('.os-intake-heading h3',discovery).textContent='Received by Shadowroot OS';back.hidden=true;$('[data-submit-help]',discovery).hidden=true;
      $('.wizard-privacy',discovery).firstChild.textContent='Your enquiry has been saved in Shadowroot OS for our team to review. ';$('[data-send-intro]',discovery).textContent='Keep your confirmation for follow-up.';
      $('[data-brief-whatsapp]',discovery).textContent='Follow up on WhatsApp';$('[data-brief-email]',discovery).textContent='Email about this enquiry';$('[data-full-brief-label]',discovery).textContent='Read the submitted brief';$('[data-handoff-reference]',discovery).hidden=true;
      prepareBrief();const confirmation=$('[data-enquiry-confirmation]',discovery);confirmation.tabIndex=-1;confirmation.focus({preventScroll:true});if(dialog?.open)dialog.scrollTop=0;else confirmation.scrollIntoView({block:'start',behavior:'instant'});
    }catch{$('[data-review-intro]',discovery).textContent='Your draft is still here. Review it before retrying if you need to make a change.';status.dataset.state='error';status.textContent=genericError+' Your brief is still here. WhatsApp and email are also available.';button.textContent='Retry submission';token='';status.focus({preventScroll:true});}
    finally{sending=false;$('[data-remove-enquiry-estimate]',discovery).disabled=received;$$('[data-edit-step]',discovery).forEach(b=>b.disabled=received);button.disabled=received||availability!=='online'||form.dataset.briefTooLong==='true';back.disabled=false;form.setAttribute('aria-busy','false');}
  });
  $$('[data-brief-whatsapp],[data-brief-email]',discovery).forEach(link=>link.addEventListener('click',event=>{if(sending){event.preventDefault();return;}if(!received&&!validateBeforeSend())event.preventDefault();}));
  $$('[data-edit-step]',discovery).forEach(button=>button.addEventListener('click',()=>{if(sending||received)return;form.elements.consent.checked=false;showStep(Number(button.dataset.editStep));}));
  $('[data-copy-reference]',discovery).addEventListener('click',async()=>{if(!received||!receiptReference)return;try{await navigator.clipboard.writeText(receiptReference);$('[data-reference-copy-status]',discovery).textContent='Enquiry reference copied.';}catch{$('[data-reference-copy-status]',discovery).textContent='You can select the reference in your confirmation or download your brief.';}});
  $('[data-wizard-back]',discovery).addEventListener('click',()=>{if(sending||received)return;form.elements.consent.checked=false;showStep(Math.max(0,step-1));});
  $('[data-download-brief]',discovery).addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([briefText],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${draftReference.toLowerCase()}.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);});
  $('[data-copy-brief]',discovery).addEventListener('click',async event=>{const button=event.currentTarget;try{await navigator.clipboard.writeText(briefText);button.textContent='Brief copied';}catch{button.textContent='Use Download to save your brief';}});

  function resolveStarter(id,options){const starter=starterMap.get(id);if(!starter)return null;const requested=options===undefined?starter.defaults:Array.isArray(options)?options:[];return {...starter,selected:starter.options.filter(option=>requested.includes(option.id))};}
  const projectOutline=()=>JSON.stringify({service:form.elements.service.value,related:relatedServices,subject:form.elements.subject.value,objective:form.elements.objective.value,requirements:form.elements.requirements.value});
  function hasProjectDraft(){if(starterSnapshot&&starterSnapshot===projectOutline())return false;return Boolean(form.elements.service.value||relatedServices.length||form.elements.objective.value.trim()||form.elements.requirements.value.trim()||form.elements.subject.dataset.generated==='false'&&form.elements.subject.value.trim());}
  function applyStarter(starter){activeStarter=starter;pendingStarter=null;form.elements.service.value=starter.services[0];relatedServices=starter.services.slice(1);form.elements.subject.value=starter.subject;form.elements.subject.dataset.generated='false';form.elements.objective.value=starter.objective;form.elements.requirements.value=starter.selected.map(option=>'• '+option.text).join('\n');form.elements.requirements.closest('details').open=starter.selected.length>0;form.elements.consent.checked=false;const label=$('[data-active-starter]',discovery);label.hidden=false;label.textContent='Outline started from '+starter.title+'. Edit anything before you send.';$('[data-starter-review]',discovery).hidden=true;refreshEnquiryContext();starterSnapshot=projectOutline();}
  function requestStarter(id,options){const starter=resolveStarter(id,options);if(!starter)return;if(!hasProjectDraft()){applyStarter(starter);return;}pendingStarter=starter;const panel=$('[data-starter-review]',discovery);panel.hidden=false;$('[data-starter-review-title]',discovery).textContent='Use the '+starter.title+' outline?';$('[data-starter-review-description]',discovery).textContent=starter.objective+(starter.selected.length?' Scope ideas: '+starter.selected.map(option=>option.label).join(', ')+'.':'');}
  $('.starter-quick',discovery).hidden=false;
  $$('[data-choose-starter]',discovery).forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{requestStarter(button.dataset.chooseStarter);(pendingStarter?$('[data-starter-review-title]',discovery):form.elements.objective).focus();});});
  $('[data-apply-starter]',discovery).addEventListener('click',()=>{if(pendingStarter)applyStarter(pendingStarter);form.elements.objective.focus();});
  $('[data-keep-starter-draft]',discovery).addEventListener('click',()=>{pendingStarter=null;$('[data-starter-review]',discovery).hidden=true;form.elements.objective.focus();});
  function refreshEnquiryContext(){const d=getData();const guidance=enquiryGuidance[d.service]||enquiryGuidance.default;$('[data-objective-label]',discovery).textContent=guidance.label;$('[data-objective-help]',discovery).textContent=guidance.help;form.elements.objective.placeholder=guidance.example;form.elements.existing.placeholder=guidance.existing;form.elements.requirements.placeholder=guidance.requirements;$('[data-academy-choice]',discovery).hidden=d.service!=='academy';relatedServices=selectedServiceIds(relatedServices).filter(id=>id!==d.service);renderRelatedServices();$('[data-enquiry-context]',discovery).textContent=d.service&&d.service!=='not-sure'?'Your starting point: '+labelForService(d.service)+(relatedServices.length?' + '+relatedServices.length+' related '+(relatedServices.length===1?'area':'areas'):''):'';if(!form.elements.subject.value.trim()||form.elements.subject.dataset.generated==='true'){form.elements.subject.value=(d.service==='academy'?'Academy interest':submissionLabels[d.submissionType]+' — '+labelForService(d.service)+(relatedServices.length?' + '+relatedServices.length+' related '+(relatedServices.length===1?'area':'areas'):'')).slice(0,200);form.elements.subject.dataset.generated='true';}$('[data-incident-note]',discovery).hidden=d.submissionType!=='INCIDENT_RESPONSE';}
  function renderRelatedServices(){const panel=$('[data-brief-related]',discovery),list=$('[data-brief-related-list]',discovery);panel.hidden=!relatedServices.length;list.replaceChildren();for(const id of relatedServices){const button=document.createElement('button');button.type='button';button.className='brief-related-pill';button.dataset.removeBriefService=id;button.setAttribute('aria-label','Remove '+labelForService(id)+' from this enquiry');button.textContent=labelForService(id);const mark=document.createElement('span');mark.textContent='×';mark.setAttribute('aria-hidden','true');button.append(mark);list.append(button);}}
  $('[data-brief-related-list]',discovery).addEventListener('click',event=>{const button=event.target.closest('[data-remove-brief-service]');if(!button)return;relatedServices=relatedServices.filter(id=>id!==button.dataset.removeBriefService);refreshEnquiryContext();($('[data-remove-brief-service]',discovery)||form.elements.service).focus();});
  $('[data-clear-brief-related]',discovery).addEventListener('click',()=>{relatedServices=[];refreshEnquiryContext();form.elements.service.focus();});
  form.elements.subject.addEventListener('input',()=>{form.elements.subject.dataset.generated='false';});
  form.elements.submissionType.addEventListener('change',refreshEnquiryContext);
  form.elements.service.addEventListener('change',refreshEnquiryContext);
  form.elements.academyCourse.addEventListener('change',()=>{form.elements.consent.checked=false;refreshEnquiryContext();});
  function applyContext(service,product,course){if(service==='academy'&&[...form.elements.academyCourse.options].some(o=>o.value===course)){form.elements.academyCourse.value=course;form.elements.consent.checked=false;}if(service==='not-sure'||serviceMap.has(service)){form.elements.service.value=service;form.elements.submissionType.value=service==='cybersecurity'?'SECURITY_ASSESSMENT':'GENERAL_INQUIRY';}if(product&&!form.elements.objective.value.trim())form.elements.objective.value=`I’d like to know more about ${product}.`;refreshEnquiryContext();}
  $$('[data-open-brief]').forEach(button=>button.addEventListener('click',()=>{lastOpener=button;if(!received)refreshAvailability();closeMenu();servicesMenu.open=false;if(!received&&!sending){const ids=button.hasAttribute('data-use-shortlist')?selectedServiceIds((button.dataset.services||'').split(',')):null;if(button.dataset.service||ids)relatedServices=[];applyContext(button.dataset.service,button.dataset.product,button.dataset.academyCourse);if(ids){relatedServices=ids.filter(id=>id!==form.elements.service.value);refreshEnquiryContext();}if(button.dataset.projectStarter)requestStarter(button.dataset.projectStarter,button.hasAttribute('data-starter-options')?(button.dataset.starterOptions||'').split(','):undefined);}showStep(received||sending?lastStep:0,{focus:false});if(dialog){dialog.showModal();dialog.scrollTop=0;lockScroll();(received||sending?$('[data-submission-status]',discovery):pendingStarter?$('[data-starter-review-title]',discovery):form.elements.submissionType).focus();}else{discovery.scrollIntoView({block:'start',behavior:'instant'});form.elements.service.focus();}}));
  if(dialog){$('[data-close-dialog]',dialog).addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();});dialog.addEventListener('close',()=>{lockScroll();lastOpener?.focus();});}
  $('[data-remove-enquiry-estimate]',discovery).addEventListener('click',()=>{if(sending||received)return;attachedEstimate=null;delete discovery.dataset.quoteAttached;$('[data-enquiry-estimate]',discovery).hidden=true;if(form.elements.budget.value===estimateBudget)form.elements.budget.value=budgetBeforeEstimate;form.elements.consent.checked=false;showStep(0);});
  document.addEventListener('shadowroot-quote',event=>{
    const quote=event.detail,transfer=document.querySelector('[data-quote-transfer]');
    if(sending||received){if(transfer)transfer.textContent=received?'This enquiry has already been received. Contact the team with your reference to discuss a revised estimate.':'Your enquiry is being sent. Wait for confirmation before making changes.';return;}
    if(!quote||typeof quote.summary!=='string'||quote.summary.length>2400||typeof quote.requirements!=='string'||quote.requirements.trim().length<10||quote.requirements.length>700||!serviceMap.has(quote.service)||!Number.isInteger(quote.totalMinor)||quote.totalMinor<50000||quote.totalMinor>2000000)return;
    const previous=attachedEstimate,hasDraft=hasProjectDraft();
    if(!previous)budgetBeforeEstimate=form.elements.budget.value;
    if(!form.elements.objective.value.trim()||form.elements.objective.value===previous?.requirements)form.elements.objective.value=quote.requirements;
    if(!hasDraft){relatedServices=[];applyContext(quote.service);}else if(form.elements.service.value!==quote.service){relatedServices=selectedServiceIds([...relatedServices,quote.service]);}
    attachedEstimate={summary:quote.summary,requirements:quote.requirements,totalMinor:quote.totalMinor};discovery.dataset.quoteAttached='true';pendingStarter=null;$('[data-starter-review]',discovery).hidden=true;
    estimateBudget='Indicative initial estimate: ZMW '+(quote.totalMinor/100).toFixed(2)+'; subject to team review';
    if(!form.elements.budget.value.trim()||form.elements.budget.value===budgetBeforeEstimate||form.elements.budget.value.startsWith('Indicative initial estimate: ZMW '))form.elements.budget.value=estimateBudget;
    form.elements.consent.checked=false;refreshEnquiryContext();
    $('[data-enquiry-estimate]',discovery).hidden=false;$('[data-enquiry-estimate-title]',discovery).textContent=(typeof quote.packageName==='string'?quote.packageName.slice(0,120):'Project estimate')+' · ZMW '+(quote.totalMinor/100).toFixed(2);$('[data-enquiry-estimate-text]',discovery).textContent=quote.summary+'\nBusiness goal: '+quote.requirements;
    $('[data-enquiry-estimate-status]',discovery).textContent=hasDraft?'Your existing notes have been kept. Review the full brief before sending.':'';
    if(transfer)transfer.textContent='Estimate attached. Add contact details and review your enquiry before sending.';
    closeMenu();servicesMenu.open=false;refreshAvailability();showStep(0,{focus:false});
    const needsValid=$$('input,select,textarea',fields[0]).every(field=>field.checkValidity());showStep(needsValid?1:0,{focus:false});
    if(dialog){dialog.showModal();dialog.scrollTop=0;lockScroll();}else discovery.scrollIntoView({block:'start',behavior:'instant'});
    const legend=$('legend',fields[step]);legend.tabIndex=-1;legend.focus({preventScroll:true});lastOpener=document.querySelector('[data-quote-enquiry]');
  });
  const queryService=new URL(location.href).searchParams.get('service');if(queryService)applyContext(queryService,undefined,new URL(location.href).searchParams.get('course'));const queryServices=selectedServiceIds((new URL(location.href).searchParams.get('services')||'').split(','));if(queryServices.length){applyContext(queryServices[0]);relatedServices=queryServices.slice(1);}const queryType=new URL(location.href).searchParams.get('type');if(Object.hasOwn(submissionLabels,queryType))form.elements.submissionType.value=queryType;refreshEnquiryContext();showStep(0,{focus:false});const starterParams=new URL(location.href).searchParams;if(starterParams.has('starter'))requestStarter(starterParams.get('starter'),starterParams.has('scope')?(starterParams.get('scope')||'').split(','):undefined);if(!dialog)refreshAvailability();
  const demo=$('#workflow-demo');if(demo){const nodes=$$('[data-flow-node]');demo.addEventListener('click',async()=>{if(demo.disabled)return;demo.disabled=true;nodes.forEach(n=>n.classList.remove('is-running','is-done'));for(const node of nodes){node.classList.add('is-running');await new Promise(resolve=>setTimeout(resolve,reducedMotion.matches?0:500));node.classList.remove('is-running');node.classList.add('is-done');}$('#workflow-status').textContent='Illustrative workflow complete. No information was submitted.';demo.textContent='Play it again';demo.disabled=false;});}
  $('#year').textContent=new Date().getFullYear();
})();
