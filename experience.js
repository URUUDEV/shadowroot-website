(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const model=JSON.parse($('#experience-data').textContent);
  // Keep exploration controls in the page's navigation stack, so they do not
  // float over business content or the contact controls.
  $('#mobile-nav').after($('.explorer-dock'));
  const areas=new Map(model.areas.map(area=>[area.id,area]));
  const modeKey='shadowroot.presentation.v1',progressKey='shadowroot.exploration.v1';
  let persistent=true,mode='professional',visited=new Set();
  function read(key){try{return localStorage.getItem(key);}catch{persistent=false;return null;}}
  function save(key,value){try{localStorage.setItem(key,value);}catch{persistent=false;}}
  function remove(key){try{localStorage.removeItem(key);}catch{persistent=false;}}
  mode=read(modeKey)==='explorer'?'explorer':'professional';
  try{const stored=JSON.parse(read(progressKey)||'[]');if(Array.isArray(stored))visited=new Set(stored.filter(id=>areas.has(id)));}catch{/* Corrupt local preferences do not block the site. */}
  const announce=text=>{$('#experience-announcement').textContent=text;};
  const updateLock=()=>document.body.classList.toggle('dialog-open',Boolean(document.querySelector('dialog[open]'))||!$('#mobile-nav').hidden);
  function updateProgress(){
    $$('[data-progress-text]').forEach(label=>{label.textContent=`${visited.size} of ${areas.size} areas explored`;});
    $$('[data-exploration-progress]').forEach(progress=>{progress.max=areas.size;progress.value=visited.size;});
    $$('[data-area]').forEach(button=>button.classList.toggle('is-visited',visited.has(button.dataset.area)));
    $$('[data-storage-note]').forEach(note=>{note.textContent=persistent?'Preferences stay in this browser. Nothing is reported to Shadowroot.':'Browser storage is unavailable. Preferences last for this page visit.';});
  }
  function markArea(id){if(mode!=='explorer'||!areas.has(id)||visited.has(id))return;visited.add(id);save(progressKey,JSON.stringify([...visited]));updateProgress();}
  function setMode(next,{remember=true,notify=true}={}){
    mode=next==='explorer'?'explorer':'professional';
    document.body.dataset.experience=mode;
    $$('[data-mode-toggle]').forEach(button=>{button.setAttribute('aria-pressed',String(mode==='explorer'));button.setAttribute('aria-label',mode==='explorer'?'Switch to Professional mode':'Switch to Explorer mode');button.title=mode==='explorer'?'Professional mode: conventional business presentation':'Explorer mode: public map, commands and local exploration';});
    $$('[data-toggle-mode]').forEach(button=>{button.textContent=mode==='explorer'?'Switch to Professional mode':'Switch to Explorer mode';});
    if(remember)save(modeKey,mode);
    if(mode==='explorer')markArea(model.currentArea);
    updateProgress();
    if(notify)announce(mode==='explorer'?'Explorer mode enabled. The same public content, with ecosystem discovery and optional commands.':'Professional mode enabled. Conventional business navigation and enquiries.');
  }
  $$('[data-mode-toggle],[data-toggle-mode]').forEach(button=>button.addEventListener('click',()=>setMode(mode==='explorer'?'professional':'explorer')));
  $$('[data-reset-progress]').forEach(button=>button.addEventListener('click',()=>{visited.clear();remove(progressKey);updateProgress();announce('Local exploration has been reset.');}));
  $$('[data-reset-experience]').forEach(button=>button.addEventListener('click',()=>{visited.clear();remove(progressKey);remove(modeKey);setMode('professional',{remember:false});announce('Local experience preferences reset. Professional mode is active.');}));

  $$('[data-ecosystem]').forEach(map=>{
    const section=map.closest('.ecosystem-section'),viewButton=$('[data-map-view]',section);
    function setView(list){map.dataset.view=list?'list':'diagram';viewButton.setAttribute('aria-pressed',String(list));viewButton.textContent=list?'Use diagram view':'Use list view';}
    setView(matchMedia('(prefers-reduced-motion: reduce)').matches);
    viewButton.addEventListener('click',()=>setView(map.dataset.view!=='list'));
    $$('[data-area]',map).forEach(button=>button.addEventListener('click',()=>{
      const area=areas.get(button.dataset.area);if(!area)return;
      $$('[data-area]',map).forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
      $$('[data-edge]',map).forEach(edge=>edge.classList.toggle('is-active',edge.dataset.edge===area.id));
      $('[data-map-kind]',map).textContent=area.kind;
      $('[data-map-title]',map).textContent=area.name;
      $('[data-map-description]',map).textContent=area.description;
      $('[data-map-link]',map).href=area.url;
      $('[data-map-link]',map).textContent='Explore '+(area.id==='academy'?'the Academy':area.id==='labs'?'Labs':area.id==='shadowroot-os'?'the product direction':'the service');
      markArea(area.id);
    }));
  });

  const terminal=$('#terminal-dialog'),input=$('#terminal-input'),log=$('[data-terminal-log]',terminal);
  let terminalOpener,history=[],historyIndex=0;
  function makeText(tag,text,className){const element=document.createElement(tag);element.textContent=text;if(className)element.className=className;return element;}
  function addEntry(title,description,items=[]){
    const entry=document.createElement('div');entry.className='terminal-entry';
    entry.append(makeText('span',title,'terminal-prompt'),makeText('p',description));
    if(items.length){const list=document.createElement('ul');for(const item of items){const li=document.createElement('li'),link=makeText('a',item.label);link.href=item.url;if(item.url.startsWith('https://')){link.target='_blank';link.rel='noopener noreferrer';}li.append(link);list.append(li);}entry.append(list);}
    log.append(entry);while(log.children.length>20)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;
  }
  function runCommand(raw){
    const command=String(raw).trim().toLowerCase();
    if(command==='/clear'){log.replaceChildren();addEntry('PUBLIC TERMINAL','Results cleared. Try /help.');return;}
    if(command==='/help'){
      const entry=document.createElement('div');entry.className='terminal-entry';entry.append(makeText('span','PUBLIC COMMANDS','terminal-prompt'),makeText('p','Choose a command. Results only contain approved public information and links.'));
      const commands=document.createElement('div');commands.className='terminal-command-list';
      for(const name of [...Object.keys(model.commands),'/clear']){const button=makeText('button',name);button.type='button';button.dataset.runCommand=name;commands.append(button);}entry.append(commands);log.append(entry);while(log.children.length>20)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;
    }else if(Object.hasOwn(model.commands,command)){
      const result=model.commands[command];addEntry(result.title,result.description,result.items);
    }else{addEntry('COMMAND NOT RECOGNISED','Use /help to choose a public navigation command. This interface does not execute code, run scans or connect to systems.');return;}
    history.push(command);history=history.slice(-20);historyIndex=history.length;
  }
  function openTerminal(opener){
    if(document.querySelector('dialog[open]'))return;
    if(!$('#mobile-nav').hidden)$('.menu-toggle').click();
    $('#services-menu').open=false;
    terminalOpener=opener||document.activeElement;
    terminal.showModal();updateLock();input.focus();
  }
  $$('[data-open-terminal]').forEach(button=>button.addEventListener('click',()=>openTerminal(button)));
  $('[data-close-terminal]',terminal).addEventListener('click',()=>terminal.close());
  terminal.addEventListener('close',()=>{updateLock();terminalOpener?.focus();});
  terminal.addEventListener('click',event=>{if(event.target!==terminal)return;const rect=terminal.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)terminal.close();});
  $('.terminal-form',terminal).addEventListener('submit',event=>{event.preventDefault();if(!input.value.trim())return;runCommand(input.value);input.value='';input.focus();});
  terminal.addEventListener('click',event=>{const command=event.target.closest('[data-run-command]');if(command){runCommand(command.dataset.runCommand);input.focus();}});
  input.addEventListener('keydown',event=>{if(!history.length)return;if(event.key==='ArrowUp'){event.preventDefault();historyIndex=Math.max(0,historyIndex-1);input.value=history[historyIndex]||'';}else if(event.key==='ArrowDown'){event.preventDefault();historyIndex=Math.min(history.length,historyIndex+1);input.value=history[historyIndex]||'';}});
  document.addEventListener('keydown',event=>{if(mode!=='explorer'||event.key!=='/'||event.ctrlKey||event.metaKey||event.altKey||document.querySelector('dialog[open]')||event.target.closest('input,textarea,select,[contenteditable]'))return;event.preventDefault();openTerminal(document.activeElement);input.value='/';});

  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const lightweight=Boolean(navigator.connection?.saveData)||(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=2);
  function updateMotion(){document.body.dataset.visuals=motion.matches||lightweight?'static':'standard';}
  updateMotion();motion.addEventListener('change',updateMotion);
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('experience-in-view',entry.isIntersecting)));$$('.hero,.ecosystem-section').forEach(section=>observer.observe(section));}
  document.addEventListener('visibilitychange',()=>document.body.classList.toggle('experience-paused',document.hidden));
  setMode(mode,{remember:false,notify:false});
})();
