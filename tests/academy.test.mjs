import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matchesResource,recommendPathway,learningGoals} from '../academy/learning.mjs';
import {academyPilot,academyResources,pathwayServices,academyPilotPage} from '../scripts/academy-pilot.mjs';
import {services} from '../content.mjs';
import catalogue from '../commercial/catalogue.json' with {type:'json'};

test('Learning suggestions stay within the planned pathways and real service catalogue',()=>{
  for(const goal of learningGoals){const result=recommendPathway(goal.id);assert(academyPilot.some(course=>course.id===result.course));assert(result.reason);}
  assert.equal(recommendPathway('unknown'),null);
  assert.equal(recommendPathway(''),null);
  assert.deepEqual(new Set(Object.values(pathwayServices).flat()),new Set(services.map(service=>service.id)));
  const membership=catalogue.packages.find(item=>item.id==='academy-membership');
  for(const course of academyPilot)assert.equal(course.fee*100,membership.minMinor);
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
