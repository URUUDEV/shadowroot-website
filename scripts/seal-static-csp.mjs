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
 const files=[];
 async function walk(directory){for(const item of await readdir(directory,{withFileTypes:true})){const file=path.join(directory,item.name);if(item.isDirectory())await walk(file);else if(item.name.endsWith('.html'))files.push(file);}}
 const app=path.join(build,'server','app');await walk(app);
 const policies=new Map();
 for(const file of files){const relative=path.relative(app,file).split(path.sep).join('/');const route=relative==='index.html'?'/':'/'+relative.slice(0,-5).replace(/\/index$/,'');const html=await readFile(file,'utf8');const policy=pagePolicy(html);if(policy.length>12000)throw Error('Static page CSP exceeds its header budget: '+route);policies.set(route,policy);}
 // Next's production server and Vercel adapter consume this versioned build manifest.
 // Keep content static; authorize only scripts emitted for each prerendered page.
 const fallback=policies.get('/_not-found');if(!fallback)throw Error('Missing prerendered fallback CSP. Generated app HTML: '+files.map(file=>path.relative(app,file)).join(', '));
 for(const rule of manifest.headers)for(const header of rule.headers)if(header.key.toLowerCase()==='content-security-policy')header.value=fallback;
 for(const route of Object.keys(prerender.routes)){
  const policy=policies.get(route);if(!policy)throw Error('Missing static page policy: '+route);
  const source=route==='/'?'/':route+'/';const escaped=route.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  manifest.headers.push({source,regex:route==='/'?'^/$':'^'+escaped+'/?$',headers:[{key:'Content-Security-Policy',value:policy}]});
 }
 await writeFile(manifestPath,JSON.stringify(manifest));
 await writeFile(path.join(root,'.generated','csp-report.json'),JSON.stringify({version:1,nextVersion,pages:Object.keys(prerender.routes).length,maxHeaderBytes:Math.max(...[...policies.values()].map(value=>Buffer.byteLength(value))),policies:Object.fromEntries(policies)},null,2));
 console.log(`Sealed CSP for ${Object.keys(prerender.routes).length} prerendered routes without unsafe-inline.`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await seal();
