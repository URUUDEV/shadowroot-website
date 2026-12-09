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
  if(art&&hero&&matchMedia('(pointer: fine)').matches){hero.addEventListener('pointermove',e=>{if(reducedMotion.matches)return;const b=hero.getBoundingClientRect();art.style.setProperty('--art-x',`${((e.clientX-b.left)/b.width-.5)*10}px`);art.style.setProperty('--art-y',`${((e.clientY-b.top)/b.height-.5)*8}px`);});hero.addEventListener('pointerleave',()=>{art.style.setProperty('--art-x','0px');art.style.setProperty('--art-y','0px');});}
  $$('.solution-finder').forEach(finder=>{$$('[data-goal]',finder).forEach(button=>button.addEventListener('click',()=>{const service=serviceMap.get(button.dataset.goal);if(!service)return;$$('[data-goal]',finder).forEach(option=>{const selected=option===button;option.setAttribute('aria-pressed',String(selected));$('.selection-mark',option).textContent=selected?'✓':'+';});$('[data-finder-title]',finder).textContent=service.name;$('[data-finder-description]',finder).textContent=service.description;$('[data-finder-icon]',finder).src=service.icon;$('[data-finder-link]',finder).href=service.url;$('[data-finder-link]',finder).textContent=service.id==='academy'?'Explore the programme':'Explore the service';$('[data-finder-enquiry]',finder).dataset.service=service.id;$('[data-finder-enquiry]',finder).textContent=service.id==='academy'?'Register your interest':'Discuss your needs';}));});
  const discovery=$('[data-discovery]'),form=$('.discovery-form',discovery),fields=$$('[data-wizard-step]',discovery);
  const lastStep=fields.length-1,reviewStep=lastStep;
  let step=0,briefText='',draftReference='',lastOpener,token='',tokenLoaded=0,loadingToken=null,received=false,sending=false;
  let relatedServices=[];
  const selectedServiceIds=value=>Array.isArray(value)?[...new Set(value.filter(id=>serviceMap.has(id)&&id!=='academy'))].slice(0,3):[];
  const serviceContext=d=>[`Service: ${labelForService(d.service)}`,...(relatedServices.length?[`Related services: ${relatedServices.map(labelForService).join('; ')}`]:[])];
  const submissionLabels={GENERAL_INQUIRY:'General enquiry',SECURITY_ASSESSMENT:'Security assessment enquiry',INCIDENT_RESPONSE:'Incident response enquiry',PARTNERSHIP:'Partnership enquiry'};
  const genericError='Unable to submit right now. Please try again shortly.';
  let availability='checking',checkingAvailability=null;
  function showAvailability(state){
    availability=state;const online=state==='online',checking=state==='checking';
    $('[data-availability]',discovery).dataset.availability=state;
    $('[data-availability-note]',discovery).textContent=checking?'Checking your sending options…':online?'Send your enquiry here, or choose WhatsApp or email.':state==='direct'?'Online sending is unavailable right now. You can prepare your brief and send it through WhatsApp or email.':'Online sending could not be checked. You can still prepare your brief and use WhatsApp or email.';
    const button=$('[data-submit-enquiry]',discovery),retry=$('[data-check-online]',discovery);
    if(!received){button.hidden=!online&&!sending;button.disabled=checking||!online||sending;retry.hidden=online;retry.disabled=checking;retry.textContent=checking?'Checking sending options…':'Check online sending';$('[data-submit-help]',discovery).hidden=!online;$('[data-send-legend]',discovery).textContent=online?'Send your enquiry':'Choose how to send';$('[data-send-intro]',discovery).textContent=online?'Your brief is ready. Send it here for review, or continue through your preferred app.':'Your brief is ready. Choose WhatsApp or email below, then review and send it in your app.';}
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
  function prepareBrief(){if(!draftReference){const suffix=Array.from(crypto.getRandomValues(new Uint8Array(3)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();draftReference=`SR-DRAFT-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${suffix}`;}const d=getData(),academy=d.service==='academy';briefText=[academy?'Hello Shadowroot Academy, I’d like to register interest.':'Hello Shadowroot, I’d like to discuss a project.','',`Draft reference: ${draftReference}`,`Enquiry type: ${submissionLabels[d.submissionType]}`,`Subject: ${d.subject}`,...serviceContext(d),`Name: ${d.name}`,`Email: ${d.email}`,...(d.phone?[`Phone: ${d.phone}`]:[]),...(d.business?[`Organisation: ${d.business}`]:[]),...(d.industry?[`Industry: ${d.industry}`]:[]),`Preferred contact: ${d.channel==='email'?'Email':'WhatsApp'}`,'','Objective:',d.objective,...(d.existing?['','Current systems / experience:',d.existing]:[]),...(d.requirements?['','Requirements / goals:',d.requirements]:[]),'',`Timeline: ${d.timeline}`,...(d.budget?[`Budget / constraints: ${d.budget}`]:[])].join('\n');$('[data-brief-preview]',discovery).textContent=briefText;$('[data-brief-whatsapp]',discovery).href=`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(briefText)}`;$('[data-brief-email]',discovery).href=`mailto:${contact.email}?subject=${encodeURIComponent(`${academy?'Academy interest':'Project enquiry'} — ${draftReference}`)}&body=${encodeURIComponent(briefText)}`;$('[data-brief-whatsapp]',discovery).classList.toggle('is-preferred',d.channel==='whatsapp');$('[data-brief-email]',discovery).classList.toggle('is-preferred',d.channel==='email');}
  function showStep(next,{focus=true}={}){step=next;discovery.dataset.step=String(step);fields.forEach((f,i)=>{f.hidden=i!==step;});$$('[data-progress]',discovery).forEach((item,i)=>{item.classList.toggle('is-complete',i<step);if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});$('[data-wizard-back]',discovery).hidden=step===0||received;$('[data-wizard-next]',discovery).hidden=step===lastStep;$('[data-wizard-next]',discovery).textContent=step===reviewStep-1?'Review your brief':'Continue';$('[data-step-label]',discovery).textContent=`Step ${step+1} of ${fields.length}`;$('.discovery-announcement',discovery).textContent=`Step ${step+1} of ${fields.length}: ${$('legend',fields[step]).textContent}`;if((step===reviewStep||step===lastStep)&&!received){prepareBrief();$('[data-handoff-reference]',discovery).textContent=`Draft reference: ${draftReference}`;}if(focus){const legend=$('legend',fields[step]);legend.tabIndex=-1;legend.focus({preventScroll:true});if(dialog?.open)dialog.scrollTop=0;else discovery.scrollIntoView({block:'start',behavior:'instant'});}}
  function validateStep(){for(const field of $$('input,select,textarea',fields[step])){field.setCustomValidity('');if(field.required&&!field.value.trim())field.setCustomValidity('Please add the required details.');if(!field.checkValidity()){const details=field.closest('details');if(details)details.open=true;field.reportValidity();return false;}}return true;}
  $$('input,select,textarea',form).forEach(field=>field.addEventListener('input',()=>{field.setCustomValidity('');field.removeAttribute('aria-invalid');}));
  form.addEventListener('submit',e=>{e.preventDefault();if(step<lastStep&&validateStep())showStep(step+1);});

  function submissionBody(){
    const d=getData(),search=new URLSearchParams(location.search),utm={};
    for(const key of ['source','medium','campaign']){const value=search.get('utm_'+key);if(value)utm[key]=value.slice(0,200);}
    const message=[d.objective,'',...serviceContext(d),...(d.industry?[`Industry: ${d.industry}`]:[]),...(d.existing?['','Current systems / experience:',d.existing]:[]),...(d.requirements?['','Requirements / goals:',d.requirements]:[]),'',`Timeline: ${d.timeline}`,...(d.budget?[`Budget / constraints: ${d.budget}`]:[]),`Preferred contact: ${d.channel==='email'?'Email':'WhatsApp'}`].join('\n');
    return {submissionType:d.submissionType,fullName:d.name,email:d.email,...(d.business?{company:d.business}:{}),...(d.phone?{phone:d.phone}:{}),subject:d.subject,message,sourcePath:location.pathname,utm,consent:form.elements.consent.checked,website:d.website,token};
  }
  function markFieldErrors(errors){
    const map={fullName:'name',company:'business',message:'objective'};
    for(const control of $$('input,select,textarea',form)){control.removeAttribute('aria-invalid');control.removeAttribute('aria-describedby');}
    for(const [key,message] of Object.entries(errors)){const field=form.elements[map[key]||key];if(field){field.setCustomValidity(message);field.setAttribute('aria-invalid','true');}}
    const first=Object.keys(errors).map(key=>form.elements[map[key]||key]).find(Boolean);
    if(first){const index=fields.findIndex(fieldset=>fieldset.contains(first));if(index>=0)showStep(index);const details=first.closest('details');if(details)details.open=true;first.reportValidity();}
  }
  $('[data-submit-enquiry]',discovery).addEventListener('click',async()=>{
    if(sending||received)return;
    if(availability!=='online'){await refreshAvailability();if(availability!=='online')return;}
    const status=$('[data-submission-status]',discovery),button=$('[data-submit-enquiry]',discovery),back=$('[data-wizard-back]',discovery);
    if(!form.elements.consent.checked){showStep(reviewStep);form.elements.consent.reportValidity();return;}
    const payload=submissionBody();
    if(payload.message.length>5000){status.dataset.state='error';status.textContent='Please shorten the brief to 5,000 characters in total.';status.focus();return;}
    sending=true;button.disabled=true;back.disabled=true;form.setAttribute('aria-busy','true');button.textContent='Sending…';status.dataset.state='sending';status.textContent='Connecting securely. Please keep this page open.';
    try{
      if(!token||Date.now()-tokenLoaded>3_300_000)await loadToken();
      const wait=1600-(Date.now()-tokenLoaded);if(wait>0)await new Promise(resolve=>setTimeout(resolve,wait));
      payload.token=token;
      const response=await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify(payload),signal:AbortSignal.timeout(18_000)});
      const result=await response.json();
      if(!response.ok||result.ok!==true){
        if(response.status===400&&result.fields&&typeof result.fields==='object'){markFieldErrors(result.fields);button.textContent='Send enquiry to Shadowroot';status.dataset.state='error';status.textContent='Please check your enquiry details.';return;}
        throw Error(genericError);
      }
      if(result.reference!==undefined&&!/^SUB-[A-Za-z0-9-]{1,120}$/.test(result.reference))throw Error(genericError);
      received=true;status.dataset.state='received';
      const confirmation=result.reference?'Reference: '+result.reference:result.submissionId?'Confirmation ID: '+result.submissionId:'';
      status.textContent='Enquiry received. Thank you.'+(confirmation?'\n'+confirmation:'')+'\nThe Shadowroot team will review your enquiry and respond using your contact details.';
      button.textContent='Enquiry received';back.hidden=true;$('[data-submit-help]',discovery).hidden=true;$('.wizard-privacy',discovery).firstChild.textContent='Your enquiry has been sent to the Shadowroot team. ';if(confirmation)briefText=confirmation+'\n\n'+briefText;$('[data-send-intro]',discovery).textContent='Your enquiry has been received by Shadowroot.';status.focus({preventScroll:true});
    }catch{status.dataset.state='error';status.textContent=genericError+' Your brief is still here. WhatsApp and email are also available.';button.textContent='Retry submission';token='';status.focus({preventScroll:true});}
    finally{sending=false;button.disabled=received||availability!=='online';back.disabled=false;form.setAttribute('aria-busy','false');}
  });
  $$('[data-brief-whatsapp],[data-brief-email]',discovery).forEach(link=>link.addEventListener('click',event=>{if(!form.elements.consent.checked){event.preventDefault();form.elements.consent.reportValidity();}}));
  $('[data-wizard-back]',discovery).addEventListener('click',()=>showStep(Math.max(0,step-1)));
  $('[data-download-brief]',discovery).addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([briefText],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${draftReference.toLowerCase()}.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);});
  $('[data-copy-brief]',discovery).addEventListener('click',async event=>{const button=event.currentTarget;try{await navigator.clipboard.writeText(briefText);button.textContent='Brief copied';}catch{button.textContent='Use Download to save your brief';}});
  function refreshEnquiryContext(){const d=getData();relatedServices=selectedServiceIds(relatedServices).filter(id=>id!==d.service);renderRelatedServices();$('[data-enquiry-context]',discovery).textContent=d.service&&d.service!=='not-sure'?'Your starting point: '+labelForService(d.service)+(relatedServices.length?' + '+relatedServices.length+' related '+(relatedServices.length===1?'area':'areas'):''):'';if(!form.elements.subject.value.trim()||form.elements.subject.dataset.generated==='true'){form.elements.subject.value=(d.service==='academy'?'Academy interest':submissionLabels[d.submissionType]+' — '+labelForService(d.service)+(relatedServices.length?' + '+relatedServices.length+' related '+(relatedServices.length===1?'area':'areas'):'')).slice(0,200);form.elements.subject.dataset.generated='true';}$('[data-incident-note]',discovery).hidden=d.submissionType!=='INCIDENT_RESPONSE';}
  function renderRelatedServices(){const panel=$('[data-brief-related]',discovery),list=$('[data-brief-related-list]',discovery);panel.hidden=!relatedServices.length;list.replaceChildren();for(const id of relatedServices){const button=document.createElement('button');button.type='button';button.className='brief-related-pill';button.dataset.removeBriefService=id;button.setAttribute('aria-label','Remove '+labelForService(id)+' from this enquiry');button.textContent=labelForService(id);const mark=document.createElement('span');mark.textContent='×';mark.setAttribute('aria-hidden','true');button.append(mark);list.append(button);}}
  $('[data-brief-related-list]',discovery).addEventListener('click',event=>{const button=event.target.closest('[data-remove-brief-service]');if(!button)return;relatedServices=relatedServices.filter(id=>id!==button.dataset.removeBriefService);refreshEnquiryContext();($('[data-remove-brief-service]',discovery)||form.elements.service).focus();});
  $('[data-clear-brief-related]',discovery).addEventListener('click',()=>{relatedServices=[];refreshEnquiryContext();form.elements.service.focus();});
  form.elements.subject.addEventListener('input',()=>{form.elements.subject.dataset.generated='false';});
  form.elements.submissionType.addEventListener('change',refreshEnquiryContext);
  form.elements.service.addEventListener('change',refreshEnquiryContext);
  function applyContext(service,product){if(service==='not-sure'||serviceMap.has(service)){form.elements.service.value=service;form.elements.submissionType.value=service==='cybersecurity'?'SECURITY_ASSESSMENT':'GENERAL_INQUIRY';}if(product&&!form.elements.objective.value.trim())form.elements.objective.value=`I’d like to know more about ${product}.`;refreshEnquiryContext();}
  $$('[data-open-brief]').forEach(button=>button.addEventListener('click',()=>{lastOpener=button;if(!received)refreshAvailability();closeMenu();servicesMenu.open=false;if(!received&&!sending){const ids=button.hasAttribute('data-use-shortlist')?selectedServiceIds((button.dataset.services||'').split(',')):null;if(button.dataset.service||ids)relatedServices=[];applyContext(button.dataset.service,button.dataset.product);if(ids){relatedServices=ids.filter(id=>id!==form.elements.service.value);refreshEnquiryContext();}}showStep(received||sending?lastStep:0,{focus:false});if(dialog){dialog.showModal();dialog.scrollTop=0;lockScroll();(received||sending?$('[data-submission-status]',discovery):form.elements.submissionType).focus();}else{discovery.scrollIntoView({block:'start',behavior:'instant'});form.elements.service.focus();}}));
  if(dialog){$('[data-close-dialog]',dialog).addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();});dialog.addEventListener('close',()=>{lockScroll();lastOpener?.focus();});}
  const queryService=new URL(location.href).searchParams.get('service');if(queryService)applyContext(queryService);const queryServices=selectedServiceIds((new URL(location.href).searchParams.get('services')||'').split(','));if(queryServices.length){applyContext(queryServices[0]);relatedServices=queryServices.slice(1);}const queryType=new URL(location.href).searchParams.get('type');if(Object.hasOwn(submissionLabels,queryType))form.elements.submissionType.value=queryType;refreshEnquiryContext();showStep(0,{focus:false});if(!dialog)refreshAvailability();
  const demo=$('#workflow-demo');if(demo){const nodes=$$('[data-flow-node]');demo.addEventListener('click',async()=>{if(demo.disabled)return;demo.disabled=true;nodes.forEach(n=>n.classList.remove('is-running','is-done'));for(const node of nodes){node.classList.add('is-running');await new Promise(resolve=>setTimeout(resolve,reducedMotion.matches?0:500));node.classList.remove('is-running');node.classList.add('is-done');}$('#workflow-status').textContent='Illustrative workflow complete. No information was submitted.';demo.textContent='Play it again';demo.disabled=false;});}
  $('#year').textContent=new Date().getFullYear();
})();
