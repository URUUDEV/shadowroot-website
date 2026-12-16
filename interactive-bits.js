/* React Bits PinCluster and DecryptedText, adapted for this static site.
 * Copyright 2026 David Haz. Licence: assets/react-bits-license.txt.
 * Supported subset: six service pins; single in-view scramble, no looping. */
(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-pin-cluster]').forEach(cluster=>{
  const pins=[...cluster.querySelectorAll('[data-goal]')],labels=['Build','Secure','Automate','Cloud','Advise','Learn'];
  const trigger=document.createElement('button');trigger.type='button';trigger.className='pin-trigger';trigger.setAttribute('aria-expanded','true');trigger.textContent='Choose a need';
  const hint=document.createElement('p');hint.className='pin-hint';hint.textContent='Six starting points. One connected team.';
  cluster.append(trigger,hint);cluster.classList.add('pin-ready');cluster.dataset.open='true';
  function open(value,restore=false){cluster.dataset.open=String(value);trigger.setAttribute('aria-expanded',String(value));trigger.textContent=value?'Choose a need':'Explore six needs';pins.forEach(pin=>{pin.disabled=!value;});if(restore)trigger.focus();}
  pins.forEach((pin,i)=>{
   const angle=(i*60-90)*Math.PI/180;
   pin.style.setProperty('--pin-x',Math.round(Math.cos(angle)*119)+'px');pin.style.setProperty('--pin-y',Math.round(Math.sin(angle)*119)+'px');
   const copy=[...pin.querySelectorAll('span')].find(span=>!span.classList.contains('mission-id')&&!span.classList.contains('selection-mark'));copy.classList.add('pin-goal-copy');pin.setAttribute('aria-label',labels[i]+': '+copy.textContent);
   const label=document.createElement('span');label.textContent=labels[i];label.setAttribute('aria-hidden','true');pin.append(label);
   pin.addEventListener('click',()=>{trigger.textContent=labels[i]+' selected';});
  });
  trigger.addEventListener('click',()=>open(cluster.dataset.open!=='true'));
  cluster.addEventListener('keydown',event=>{
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();open(false,true);return;}
   const i=pins.indexOf(document.activeElement);if(i<0)return;
   let next=i;
   if(['ArrowRight','ArrowDown'].includes(event.key))next=(i+1)%pins.length;
   else if(['ArrowLeft','ArrowUp'].includes(event.key))next=(i+pins.length-1)%pins.length;
   else if(event.key==='Home')next=0;else if(event.key==='End')next=pins.length-1;else return;
   event.preventDefault();pins[next].focus();
  });
 });
 document.querySelectorAll('[data-decrypted]').forEach(node=>{
  if(reduced.matches||navigator.connection?.saveData)return;
  const text=node.textContent,accessible=document.createElement('span'),visual=document.createElement('span'),ghost=document.createElement('span'),glyphs=document.createElement('span');
  accessible.className='sr-only';accessible.textContent=text;visual.className='decrypted-visual';visual.setAttribute('aria-hidden','true');ghost.className='decrypted-ghost';ghost.textContent=text;glyphs.className='decrypted-glyphs';glyphs.textContent=text;visual.append(ghost,glyphs);node.replaceChildren(accessible,visual);
  let timer=0,played=false;
  const finish=()=>{clearInterval(timer);timer=0;glyphs.textContent=text;glyphs.classList.remove('is-decoding');};
  const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting)){finish();return;}if(played)return;played=true;observer.disconnect();if(reduced.matches||document.hidden||document.querySelector('[data-scene-toggle][aria-pressed="false"]'))return;let iteration=0;glyphs.classList.add('is-decoding');const pool='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';timer=setInterval(()=>{if(document.hidden||reduced.matches){finish();return;}iteration++;glyphs.textContent=[...text].map((c,i)=>c===' '||i<text.length*iteration/12?c:pool[Math.floor(Math.random()*pool.length)]).join('');if(iteration>=12)finish();},40);},{threshold:.6});
  observer.observe(node);reduced.addEventListener('change',finish);document.addEventListener('visibilitychange',finish);document.addEventListener('shadowroot-motion-change',finish);window.addEventListener('pagehide',()=>{finish();observer.disconnect();},{once:true});
 });
})();
