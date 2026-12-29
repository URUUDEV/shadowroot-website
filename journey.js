import {matchesResource,recommendPathway} from './academy/learning.mjs';
import {initRootPreview} from './academy/root-preview-client.mjs';

// Page-local presentation only; no contact data, storage, or network requests.
(() => {
  initRootPreview(document);
  const finder=document.querySelector('[data-learning-finder]');
  if(finder){
    const goal=finder.querySelector('[data-learning-goal]'),result=finder.querySelector('[data-learning-result]'),link=finder.querySelector('[data-learning-link]');
    finder.hidden=false;
    goal.addEventListener('change',()=>{
      const suggestion=recommendPathway(goal.value);
      document.querySelectorAll('.pilot-card').forEach(card=>card.classList.toggle('is-suggested',card.id==='pathway-'+suggestion?.course));
      link.hidden=!suggestion;
      if(suggestion){
        const course=document.getElementById('pathway-'+suggestion.course);
        result.textContent=course.querySelector('h3').textContent+'. '+suggestion.reason;
        link.setAttribute('href','#'+course.id);
      }else{result.textContent='Choose a goal to see a suggested pathway.';link.removeAttribute('href');}
    });
    link.addEventListener('click',()=>{const target=document.querySelector(link.getAttribute('href'));target?.focus({preventScroll:true});});
  }
  const courseTools=document.querySelector('[data-course-tools]');
  if(courseTools){
    const select=courseTools.querySelector('[data-course-filter]'),outlines=[...document.querySelectorAll('[data-course-topic]')],count=document.querySelector('[data-course-count]');
    courseTools.hidden=false;
    select.addEventListener('change',()=>{let visible=0;for(const course of outlines){course.hidden=select.value!=='all'&&course.dataset.courseTopic!==select.value;if(!course.hidden)visible++;}count.textContent=`${visible} proposed course outlines · ${select.selectedOptions[0].textContent}`;});
  }
  const tools=document.querySelector('[data-resource-tools]');
  if(!tools)return;
  const search=tools.querySelector('[data-resource-search]'),buttons=[...tools.querySelectorAll('[data-resource-filter]')],cards=[...document.querySelectorAll('[data-resource-topic]')];
  const status=document.querySelector('[data-resource-count]'),empty=document.querySelector('[data-resource-empty]');
  let topic='all';
  tools.hidden=false;
  function update(){
    let count=0;
    for(const card of cards){card.hidden=!matchesResource({title:card.dataset.resourceTitle,owner:card.dataset.resourceOwner,note:card.dataset.resourceNote,topic:card.dataset.resourceTopic},topic,search.value);if(!card.hidden)count++;}
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.resourceFilter===topic));
    status.textContent=`${count} of ${cards.length} independent resources · ${buttons.find(button=>button.dataset.resourceFilter===topic).textContent.trim()}`;
    empty.hidden=count!==0;
  }
  buttons.forEach(button=>button.addEventListener('click',()=>{topic=button.dataset.resourceFilter;update();}));
  search.addEventListener('input',update);
  tools.querySelector('[data-resource-reset]').addEventListener('click',()=>{search.value='';topic='all';update();search.focus();});
})();
