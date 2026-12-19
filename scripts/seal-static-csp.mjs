import {createHash} from 'node:crypto';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export function pagePolicy(html){
 const hashes=new Set();
 for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
  const attrs=match[1];if(/\bsrc\s*=/.test(attrs)||/\btype\s*=\s*["']application\/(?:ld\+)?json["']/.test(attrs))continue;
  hashes.add("'sha256-"+createHash('sha256').update(match[2],'utf8').digest('base64')+"'");
 }
 return "default-src 'self'; script-src 'self' "+[...hashes].join(' ')+"; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
}

async function seal(){
 const root=fileURLToPath(new URL('../',import.meta.url)),build=path.join(root,'.next');
 const nextVersion=JSON.parse(await readFile(path.join(root,'node_modules','next','package.json'),'utf8')).version;
 if(nextVersion!=='16.5.3')throw Error('Review the static CSP build adapter before upgrading Next.js. See docs/NEXTJS-MIGRATION-4.0.md.');
 const manifestPath=path.join(build,'routes-manifest.json'),manifest=JSON.parse(await readFile(manifestPath,'utf8'));
 const prerender=JSON.parse(await readFile(path.join(build,'prerender-manifest.json'),'utf8'));
 const policies=new Map(),locations=new Map(),candidates=[];
 async function collect(base,kind){
  async function walk(directory){let entries;try{entries=await readdir(directory,{withFileTypes:true});}catch(error){if(error.code==='ENOENT')return;throw error;}
   for(const item of entries){const file=path.join(directory,item.name);if(item.isDirectory()){if(item.name!=='node_modules'&&!item.name.endsWith('.func'))await walk(file);continue;}
    if(!item.name.endsWith('.html')||(kind==='functions'&&!item.name.endsWith('.prerender-fallback.html')))continue;
    let relative=path.relative(base,file).split(path.sep).join('/');if(kind==='cache')relative=relative.replace(/^[^/]+\/[a-f0-9]+\/\$\/?/,'');const route=outputRoute(relative);candidates.push(file);
    if(!Object.hasOwn(prerender.routes,route)&&!['/_not-found','/_global-error'].includes(route))continue;
    const policy=pagePolicy(await readFile(file,'utf8'));if(policy.length>12000)throw Error('Static page CSP exceeds its header budget: '+route);
    policies.set(route,policy);locations.set(route,path.relative(root,file).split(path.sep).join('/'));
   }
  }await walk(base);
 }
 await collect(path.join(build,'server','app'),'next');await collect(path.join(build,'server','pages'),'next');
 await collect(path.join(build,'server','route-cache'),'cache');
 const deployments=[path.join(root,'.vercel','output')];
 if(process.env.VERCEL==='1'&&root.startsWith('/vercel/'))deployments.push('/vercel/output');
 for(const deployment of deployments){await collect(path.join(deployment,'static'),'static');await collect(path.join(deployment,'functions'),'functions');}
 const fallback=policies.get('/_not-found');if(!fallback)throw Error('Missing prerendered fallback CSP. Located routes: '+[...policies.keys()].join(', '));
 if(process.argv.includes('--verify'))for(const route of Object.keys(prerender.routes)){const source=route==='/'?'/':route+'/';const actual=manifest.headers.find(rule=>rule.source===source)?.headers.find(header=>header.key.toLowerCase()==='content-security-policy')?.value;if(actual!==policies.get(route))throw Error('Packaged CSP does not match the final page: '+route);}
 manifest.headers=manifest.headers.map(rule=>({...rule,headers:rule.headers.filter(header=>header.key.toLowerCase()!=='content-security-policy')})).filter(rule=>rule.headers.length);
 manifest.headers.push({source:'/(.*)',regex:'^/.*$',headers:[{key:'Content-Security-Policy',value:fallback}]});
 for(const route of Object.keys(prerender.routes)){
  const policy=policies.get(route);if(!policy)throw Error('Missing static page policy: '+route+'. HTML candidates: '+candidates.slice(0,40).join(', '));
  const source=route==='/'?'/':route+'/';const escaped=route.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  manifest.headers.push({source,regex:route==='/'?'^/$':'^'+escaped+'/?$',headers:[{key:'Content-Security-Policy',value:policy}]});
 }
 await writeFile(manifestPath,JSON.stringify(manifest));
 let deployed=false;
 for(const deployment of deployments){const configPath=path.join(deployment,'config.json');
 try{
  const config=JSON.parse(await readFile(configPath,'utf8'));if(config.version!==3)throw Error('Unsupported Vercel output version');
  for(const rule of config.routes||[])if(rule.headers)for(const key of Object.keys(rule.headers))if(key.toLowerCase()==='content-security-policy')delete rule.headers[key];
  const rules=[{src:'^/.*$',headers:{'Content-Security-Policy':fallback},continue:true}];
  for(const route of Object.keys(prerender.routes)){const escaped=route.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');rules.push({src:route==='/'?'^/$':'^'+escaped+'/?$',headers:{'Content-Security-Policy':policies.get(route)},continue:true});}
  config.routes=[...rules,...(config.routes||[])];await writeFile(configPath,JSON.stringify(config));deployed=true;
 }catch(error){if(error.code!=='ENOENT')throw error;}}
 const buildId=(await readFile(path.join(build,'BUILD_ID'),'utf8')).trim();
 await writeFile(path.join(root,'.generated','csp-report.json'),JSON.stringify({version:3,buildId,nextVersion,deployed,pages:Object.keys(prerender.routes).length,maxHeaderBytes:Math.max(...[...policies.values()].map(value=>Buffer.byteLength(value))),policies:Object.fromEntries(policies),files:Object.fromEntries(locations)},null,2));
 console.log(`Sealed CSP for ${Object.keys(prerender.routes).length} prerendered routes without unsafe-inline.`);
}
export function outputRoute(relative){let route=relative.replace(/\.prerender-fallback\.html$|\.html$/,'').replace(/\/index$/,'');if(route==='index')route='';if(['404','_not-found'].includes(route))return '/_not-found';if(['500','_global-error'].includes(route))return '/_global-error';return '/'+route;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await seal();
