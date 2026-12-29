import {rootPracticeFeedback} from './root-practice.mjs';

// All state stays in this document. No storage, requests, code execution or grades.
export function initRootPreview(scope){
 const preview=scope.querySelector('[data-root-preview]');
 if(!preview)return;
 const controls=preview.querySelector('[data-root-controls]');
 const missions=[...preview.querySelectorAll('[data-root-mission]')];
 const select=controls.querySelector('[data-root-select]');
 const previous=controls.querySelector('[data-root-previous]'),next=controls.querySelector('[data-root-next]');
 const status=controls.querySelector('[data-root-status]');
 let index=0;
 function show(nextIndex,{focus=false,cleared=false}={}){
  index=nextIndex;
  missions.forEach((mission,i)=>{mission.hidden=i!==index;});
  const mission=missions[index],heading=mission.querySelector('h4');
  select.value=mission.dataset.rootMission;
  previous.disabled=index===0;next.disabled=index===missions.length-1;
  status.textContent=`${cleared?'Preview notes and choices cleared. ':''}Mission ${index+1} of ${missions.length}: ${heading.textContent}. All missions are available.`;
  if(focus){heading.focus({preventScroll:true});heading.scrollIntoView({block:'nearest',behavior:'auto'});}
 }
 function clear(){
  preview.querySelectorAll('[data-root-choice]').forEach(input=>{input.checked=false;});
  preview.querySelectorAll('[data-root-note]').forEach(input=>{input.value='';});
  preview.querySelectorAll('[data-root-feedback]').forEach(feedback=>{feedback.textContent='';});
 }
 clear();
 preview.querySelectorAll('[data-root-interaction]').forEach(element=>{element.hidden=false;});
 controls.hidden=false;preview.classList.add('is-guided');show(0);
 select.addEventListener('change',()=>{const nextIndex=missions.findIndex(mission=>mission.dataset.rootMission===select.value);if(nextIndex>=0)show(nextIndex);});
 previous.addEventListener('click',()=>{if(index>0)show(index-1,{focus:true});});
 next.addEventListener('click',()=>{if(index<missions.length-1)show(index+1,{focus:true});});
 controls.querySelector('[data-root-clear]').addEventListener('click',()=>{clear();show(0,{cleared:true});});
 preview.addEventListener('change',event=>{
  const input=event.target;if(!input.matches('[data-root-choice]'))return;
  const mission=input.closest('[data-root-mission]');
  mission.querySelector('[data-root-feedback]').textContent=rootPracticeFeedback(mission.dataset.rootMission,input.value)??'';
 });
}
