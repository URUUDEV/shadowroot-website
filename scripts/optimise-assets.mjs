import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
import {build,transform} from 'esbuild';

const styles=['styles.css','enhancements.css','experience.css','compact.css','reactbits.css','decisions.css','starters.css','identity.css','cinematic.css','atmosphere.css','backgrounds.css','journey.css','open-space.css','refined-interface.css','pill-nav.css','artwork.css','quote-experience.css','enquiry-experience.css','showcase-services.css'];
styles.push('academy-experience.css');
styles.push('academy-catalogue.css');
styles.push('launch-polish.css');
const scripts=['site.js','experience.js','compact.js','reactbits.js','decisions.js','cinematic.js','journey.js'];
const banner='/* Shadowroot Security Technology. Includes React Bits adaptations, copyright 2026 David Haz; MIT + Commons Clause licence: assets/react-bits-license.txt. Font licences retained in assets/. */\n';
const assetVersion=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8')).version;
export const optimisedFiles=['site.min.css','site.min.js','starters.min.js','interactive-bits.min.js','cubes.min.js','interactive-bits.min.css','quote.min.js','commercial.min.css'];
export async function buildOptimisedAssets(root){
 const css=(await Promise.all(styles.map(file=>readFile(new URL(file,root),'utf8')))).join('\n');
 const js=(await Promise.all(scripts.map(file=>readFile(new URL(file,root),'utf8')))).join('\n;\n');
 const [cssResult,jsResult,starterResult]=await Promise.all([
  transform(css,{loader:'css',minify:true,target:['chrome110','safari16'],legalComments:'inline'}),
  build({stdin:{contents:js,resolveDir:fileURLToPath(root),sourcefile:'public-runtime.js'},bundle:true,write:false,minify:true,format:'iife',platform:'browser',target:'es2022',legalComments:'inline'}),
  transform(await readFile(new URL('starters.js',root),'utf8'),{loader:'js',minify:true,target:'es2022',legalComments:'inline'}),
 ]);
 for(const name of ['interactive-bits','cubes']){const result=await transform(await readFile(new URL(name+'.js',root),'utf8'),{loader:'js',minify:true,target:'es2022',legalComments:'inline'});await writeFile(new URL(name+'.min.js',root),banner+result.code);}
 await build({entryPoints:[fileURLToPath(new URL('quote.js',root))],bundle:true,minify:true,format:'iife',platform:'browser',target:'es2022',outfile:fileURLToPath(new URL('quote.min.js',root))});
 const commercialCss=await transform(await readFile(new URL('commercial.css',root),'utf8'),{loader:'css',minify:true,target:['chrome110','safari16']});await writeFile(new URL('commercial.min.css',root),commercialCss.code);
 const bitsCss=await transform(await readFile(new URL('interactive-bits.css',root),'utf8'),{loader:'css',minify:true,target:['chrome110','safari16']});await writeFile(new URL('interactive-bits.min.css',root),banner+bitsCss.code);
 await writeFile(new URL('site.min.css',root),banner+cssResult.code);
 await writeFile(new URL('site.min.js',root),banner+jsResult.outputFiles[0].text);
 await writeFile(new URL('starters.min.js',root),starterResult.code);
}
export function optimiseDocument(html,route,p){
 let styleAdded=false,scriptAdded=false;
 html=html.replace(/<link rel="stylesheet" href="[^"]+">/g,()=>{if(styleAdded)return '';styleAdded=true;return `<link rel="stylesheet" href="${p.file('site.min.css')}">`;});
 html=html.replace(/<script src="[^"]+" defer><\/script>/g,()=>{if(scriptAdded)return '';scriptAdded=true;return `<script src="${p.file('site.min.js')}" defer></script>`;});
 if(route)html=html.replace(/<link rel="preload" href="[^"]*sankofa-display-latin\.woff2"[^>]*>/,'');
 if(['','services','labs'].includes(route))html=html.replace('</head>',`<link rel="stylesheet" href="${p.file('interactive-bits.min.css')}">${route==='labs'?`<script src="${p.file('cubes.min.js')}" defer></script>`:`<script src="${p.file('interactive-bits.min.js')}" defer></script>`}</head>`);
 if(['pricing','quote','payment-plans','services'].includes(route))html=html.replace('</head>',`<link rel="stylesheet" href="${p.file('commercial.min.css')}">${route==='pricing'?`<script src="${p.file('quote.min.js')}" defer></script>`:''}</head>`);
 html=html.replace('</head>',`${route==='start-a-project/ideas'?`<script src="${p.file('starters.min.js')}" defer></script>`:''}</head>`);
 return html.replace(/((?:href|src)="[^"]+\.min\.(?:css|js))"/g,`$1?v=${encodeURIComponent(assetVersion)}"`);
}
