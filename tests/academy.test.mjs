import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matchesResource,recommendPathway,learningGoals} from '../academy/learning.mjs';
import {academyPilot,academyResources,pathwayServices,academyPilotPage} from '../scripts/academy-pilot.mjs';
import {services} from '../content.mjs';
import catalogue from '../commercial/catalogue.json' with {type:'json'};
import {academyCourses,plannedCourses,academyPolicy} from '../academy/catalogue.mjs';
import {academyInterestLines} from '../academy/interest.mjs';
import {renderDiscovery} from '../scripts/enquiry.mjs';
import {academyProgrammePage} from '../scripts/academy-page.mjs';
import {skillTree} from '../scripts/experience.mjs';
import {rootTeaching} from '../academy/teaching.mjs';
import {rootPractice,rootPracticeFeedback} from '../academy/root-practice.mjs';
import {rootMissionPreview} from '../scripts/root-preview.mjs';

test('ROOT retains the Academy teaching cycle and six fictional introductory missions',()=>{
 assert.deepEqual(rootTeaching.steps.map(step=>step.letter),['R','O','O','T']);
 assert.deepEqual(rootTeaching.steps.map(step=>step.name),['Recognize','Observe','Operate','Test & Transfer']);
 assert.deepEqual(rootTeaching.missions.map(mission=>mission.id),['recognize','observe','operate','secure','test','transfer']);
 assert(rootTeaching.missions[2].description.includes('HTML'));
 assert(rootTeaching.missions[4].description.includes('working storage'));
 assert(rootTeaching.missions[5].description.includes('fictional book-lending'));
});

test('Every practice outline links to one shared ROOT section without adding enrolment or grading',()=>{
 const p={link:path=>'/'+path+'/',asset:name=>'/assets/'+name};
 const helpers={masthead:()=>'',briefButton:()=>'',textLink:()=>'',cta:()=>''};
 const overview=academyPilotPage(p,helpers),programme=academyProgrammePage(p,helpers);
 for(const[html,count]of [[overview,10],[programme,1]]){
  assert.equal((html.match(/id="academy-root-method"/g)||[]).length,1);
  assert.equal((html.match(/class="course-root-link"/g)||[]).length,count);
  assert.equal((html.match(/class="root-teaching-letter"/g)||[]).length,4);
  assert.equal((html.match(/<h4\b/g)||[]).length,6);
  assert(html.includes('not an official assessment, grade or learning record'));
  assert(!html.includes('Applications open'));
  assert(!html.includes('31 Dec'));
  assert(!html.includes('Free cohort seats'));
 }
 assert(overview.includes('DRAFT PDF / 5 PAGES'));
});

test('All six preview exercises have explanations and unknown choices yield no feedback',()=>{
 assert.deepEqual(Object.keys(rootPractice),rootTeaching.missions.map(mission=>mission.id));
 for(const mission of rootTeaching.missions){
  const practice=rootPractice[mission.id];assert(practice.example&&practice.question&&practice.notePrompt);
  assert.equal(practice.options.length,3);assert.equal(new Set(practice.options.map(option=>option.id)).size,3);
  for(const option of practice.options){assert(option.label);assert.equal(rootPracticeFeedback(mission.id,option.id),option.feedback);assert(option.feedback.length>40);}
  assert.equal(rootPracticeFeedback(mission.id,'<script>'),null);
 }
 for(const id of ['unknown','__proto__','constructor'])assert.equal(rootPracticeFeedback(id,'need'),null);
});

test('The preview renders a readable guide, bounded optional notes and escaped inert code',()=>{
 const html=rootMissionPreview();
 assert.equal((html.match(/data-root-mission=/g)||[]).length,6);
 assert.equal((html.match(/data-root-choice/g)||[]).length,18);
 assert.equal((html.match(/maxlength="600"/g)||[]).length,6);
 assert(html.includes('data-root-controls hidden'));
 assert.equal((html.match(/data-root-interaction hidden/g)||[]).length,6);
 assert(html.includes('&lt;h1&gt;Club tasks&lt;/h1&gt;'));
 assert(!/<(?:script|iframe|form|h1)\b/.test(html));
 assert(html.includes('clear when you reload'));assert(html.includes('not an official assessment'));
});

test('Learning suggestions stay within the planned pathways and real service catalogue',()=>{
  for(const goal of learningGoals){const result=recommendPathway(goal.id);assert(academyPilot.some(course=>course.id===result.course));assert(result.reason);}
  assert.equal(recommendPathway('unknown'),null);
  assert.equal(recommendPathway(''),null);
  assert.deepEqual(new Set(Object.values(pathwayServices).flat()),new Set(services.map(service=>service.id)));
  const membership=catalogue.packages.find(item=>item.id==='academy-membership');
  for(const course of academyPilot)assert.equal(course.fee*100,membership.minMinor);
});

test('Ten proposed course outlines retain explicit preparation, practice and known service links',()=>{
 assert.equal(academyCourses.length,10);assert.equal(plannedCourses.length,7);assert.equal(new Set(academyCourses.map(course=>course.id)).size,10);
 assert.match(academyPolicy.audience,/18\+/);assert.match(academyPolicy.delivery,/Hybrid/);assert.match(academyPolicy.offer,/still being defined/);
 for(const course of academyCourses){assert.equal(course.modules.length,4);assert(course.project&&course.preparation&&course.equipment);for(const id of course.services)assert(services.some(service=>service.id===id));if(course.stage==='planned')assert.equal(course.fee,undefined,'A draft course must not invent a tuition price');}
});

test('Programme choices and enquiry context include future outlines without promising enrolment or monthly inclusion',()=>{
 const p={link:path=>'/'+path+'/',asset:name=>'/assets/'+name};const html=renderDiscovery(p);
 for(const course of academyCourses){assert(html.includes('value="'+course.id+'"'));const lines=academyInterestLines({name:course.name,stage:course.stage,monthlyFee:99}).join('\n');assert(lines.includes(course.name));assert(lines.includes('course inclusion are still being defined'));assert(lines.includes('interest registration only'));assert(!lines.includes('undefined'));if(course.stage==='planned')assert(lines.includes('Proposed future course outline'));}
 assert.deepEqual(academyInterestLines({}),[]);assert(!html.includes('data-course-fee='),'Programme options must not present the monthly offer as individual tuition');
});

test('The existing specialist programme uses the shared hybrid course outline',()=>{
 const p={link:path=>'/'+path+'/',asset:name=>'/assets/'+name};const course=academyCourses.find(item=>item.id==='secure-builder-foundations');
 const html=academyProgrammePage(p,{masthead:()=>'',textLink:()=>''});assert(html.includes('Hybrid online and in-person'));assert(html.includes(course.project));for(const[title]of course.modules)assert(html.includes(title));assert(html.includes('data-academy-course="secure-builder-foundations"'));
});

test('The retained specialist learning view stays scoped to its four modules as the catalogue grows',()=>{
 const html=skillTree();assert.equal((html.match(/class="skill-module"/g)||[]).length,4);assert(html.includes('TaskHub'));assert(!html.includes('undefined'));
});

test('Resource search combines all query words and the selected topic without interpreting markup',()=>{
  const search=(topic,query)=>academyResources.filter(resource=>matchesResource(resource,topic,query));
  assert.equal(search('all','').length,4);
  assert.equal(search('all','  MICROSOFT   web ').length,1);
  assert.equal(search('security','Microsoft').length,0);
  assert.equal(search('ai','provider costs').length,1);
  assert.equal(search('all','<script>').length,0);
  assert.equal(search('unknown','').length,0);
});

test('Academy stays usable without scripts and does not offer enrolment or checkout',()=>{
  const p={link:path=>'/'+path+'/',asset:name=>'/assets/'+name};
  const html=academyPilotPage(p,{masthead:()=>'',briefButton:()=>'',textLink:()=>'',cta:()=>''});
  for(const course of academyPilot)assert(html.includes('id="pathway-'+course.id+'"'));
  assert(html.includes('data-learning-finder hidden'));
  assert(html.includes('data-resource-tools hidden'));
  assert(!/data-resource-topic="[^"]+"[^>]*\shidden/.test(html));
  assert(html.includes('Registering interest does not reserve a place'));
  assert(html.includes('No formal academic accreditation'));
  assert.equal((html.match(/ download>/g)||[]).length,2);
  assert(!/<(?:iframe|form)\b/.test(html));
  for(const resource of academyResources){assert.equal(new URL(resource.url).origin,'https://github.com');assert(html.includes(resource.url));}
});
