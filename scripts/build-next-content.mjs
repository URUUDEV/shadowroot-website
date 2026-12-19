import {fromHtml} from 'hast-util-from-html';
import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Compile the accepted content into React's HTML syntax tree at build time.
// No HTML parser, page source tree, or server configuration is sent to the browser.
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(await readFile(path.join(root,'build-manifest.json'),'utf8'));
const version=JSON.parse(await readFile(path.join(root,'package.json'),'utf8')).version;
const output=path.join(root,'.generated','pages');await mkdir(output,{recursive:true});
const knownRoutes=new Set(manifest.map(p=>'/'+(p.route?p.route+'/':'')));
function localURL(value,route){
 if(!value||value.startsWith('#')||/^(?:[a-z]+:|\/\/)/i.test(value))return value;
 const url=new URL(value,'https://shadowroot.local/'+(route?route+'/':''));
 if(url.pathname.endsWith('/index.html'))url.pathname=url.pathname.slice(0,-10);
 if(url.pathname==='/index.html')url.pathname='/';
 return url.pathname+url.search+url.hash;
}
function jsonLinks(value,route,key=''){
 if(Array.isArray(value))return value.map(v=>jsonLinks(v,route));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,jsonLinks(v,route,k)]));
 return typeof value==='string'&&['url','icon','exploreURL'].includes(key)?localURL(value,route):value;
}
function compact(node,route,datasets){
 delete node.position;
 if(node.type==='comment'||node.type==='doctype')return null;
 if(node.type==='element'){
  if(node.tagName==='script'){
   if(node.properties?.type==='application/json'&&node.properties.id){datasets[node.properties.id]=jsonLinks(JSON.parse(node.children.map(c=>c.value||'').join('')),route);}
   return null;
  }
  const props=node.properties||{};
  for(const key of ['href','src','poster'])if(typeof props[key]==='string')props[key]=localURL(props[key],route);
  for(const key of Object.keys(props))if(/^on/i.test(key))throw Error('Inline event handler is not permitted');
  if(node.tagName==='input'){
   if(Object.hasOwn(props,'value')&&!['button','submit','reset'].includes(props.type)){props.defaultValue=props.value;delete props.value;}
   if(Object.hasOwn(props,'checked')){props.defaultChecked=props.checked;delete props.checked;}
  }
  if(node.tagName==='select'){
   const selected=[];const visit=el=>{if(el.tagName==='option'&&el.properties?.selected){selected.push(el.properties.value??el.children.map(c=>c.value||'').join(''));delete el.properties.selected;}el.children?.forEach(visit);};visit(node);
   if(selected.length)props.defaultValue=props.multiple?selected:selected[0];
  }
  if(node.tagName==='textarea'){props.defaultValue=node.children.map(c=>c.value||'').join('');node.children=[];}
 }
 if(node.children)node.children=node.children.map(c=>compact(c,route,datasets)).filter(Boolean);
 return node;
}
for(const page of manifest){
 const html=await readFile(path.join(root,page.file),'utf8'),document=fromHtml(html,{scriptingEnabled:false});
 const htmlNode=document.children.find(n=>n.tagName==='html'),head=htmlNode.children.find(n=>n.tagName==='head'),body=htmlNode.children.find(n=>n.tagName==='body');
 const datasets={};compact(head,page.route,datasets);compact(body,page.route,datasets);
 const mainIndex=body.children.findIndex(n=>n.tagName==='main');if(mainIndex<0)throw Error('Missing main: '+page.route);
 const sources=['/site.min.js?v='+version];
 if(['','services'].includes(page.route))sources.push('/interactive-bits.min.js?v='+version);
 if(page.route==='labs')sources.push('/cubes.min.js?v='+version);
 if(['pricing','quote'].includes(page.route))sources.push('/quote.min.js?v='+version);
 if(page.route==='start-a-project/ideas')sources.push('/starters.min.js?v='+version);
 const description=head.children.find(n=>n.tagName==='meta'&&n.properties.name==='description')?.properties.content||'';
 const attributes=Object.fromEntries(Object.entries(body.properties).map(([key,value])=>[key.startsWith('data')?key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()):key,value]));
 const data={route:page.route,title:page.title+' — Shadowroot',description,attributes,before:{type:'root',children:body.children.slice(0,mainIndex)},main:body.children[mainIndex],after:{type:'root',children:body.children.slice(mainIndex+1)},datasets,sources};
 await writeFile(path.join(output,(page.route||'home').replaceAll('/','__')+'.json'),JSON.stringify(data));
}
await writeFile(path.join(root,'.generated','routes.json'),JSON.stringify(manifest.map(p=>({route:p.route,key:(p.route||'home').replaceAll('/','__')}))));
await mkdir(path.join(root,'public'),{recursive:true});
await cp(path.join(root,'dist','assets'),path.join(root,'public','assets'),{recursive:true});
for(const name of ['site.min.css','site.min.js','interactive-bits.min.css','interactive-bits.min.js','cubes.min.js','commercial.min.css','quote.min.js','starters.min.js','robots.txt'])await cp(path.join(root,name),path.join(root,'public',name));
try{await cp(path.join(root,'sitemap.xml'),path.join(root,'public','sitemap.xml'));}catch(error){if(error.code!=='ENOENT')throw error;}
console.log(`Compiled ${knownRoutes.size} React content trees and public assets.`);
