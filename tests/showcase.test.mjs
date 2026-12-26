import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile,stat} from 'node:fs/promises';
import {services,products,engagements} from '../content.mjs';import catalogue from '../commercial/catalogue.json' with {type:'json'};
import {showcaseProjects,workShowcasePage} from '../scripts/work-showcase.mjs';import {serviceRoutes} from '../scripts/service-upgrades.mjs';

test('Product showcase points to the four known products and keeps client names separate from unreviewed claims',()=>{
 const p={link:path=>'/'+path+'/',asset:name=>'/assets/'+name};const html=workShowcasePage(p);
 assert.deepEqual(new Set(showcaseProjects.map(project=>project.id)),new Set(products.map(product=>product.id)));
 assert(showcaseProjects.find(project=>project.id==='uruu-os').url==='https://uruu.enterprises');
 assert(!/<(?:form|iframe|script)\b/.test(html),'Showcase cannot run scanner forms, embedded services or scripts');
 for(const name of engagements)assert(html.includes(name));
 assert(html.includes('Project scope, delivery status and outcomes will be shared after review.'));
 for(const project of showcaseProjects){assert(project.status);if(project.image){assert(project.caption);assert(project.alt);}}
});

test('Every service references available catalogue entries and related products',()=>{
 for(const service of services){const route=serviceRoutes[service.id];assert(route);assert.equal(route.steps.length,3);
  for(const id of route.packages)assert(catalogue.packages.some(item=>item.id===id&&item.visible),id);
  for(const id of route.products)assert(showcaseProjects.some(project=>project.id===id),id);
 }
});

test('Original interface images stay within the public screenshot budget and use WebP files',async()=>{
 const images=showcaseProjects.flatMap(project=>[project.image,project.secondary?.image].filter(Boolean));let total=0;
 for(const name of images){const file=new URL('../assets/'+name,import.meta.url);const bytes=await readFile(file);assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');const info=await stat(file);assert(info.size<=200000,name+' exceeds screenshot budget');total+=info.size;}
 assert(total<=400000,'Combined source screenshots exceed 400 KB');
});
