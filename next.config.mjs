import {readFileSync} from 'node:fs';
import {publicSite} from './config/public-site.mjs';
const publishing=publicSite();
const csp="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
const version=JSON.parse(readFileSync(new URL('./package.json',import.meta.url),'utf8')).version;
const buildId=process.env.VERCEL_GIT_COMMIT_SHA||'shadowroot-'+version;
function policies(){try{const report=JSON.parse(readFileSync(new URL('./.generated/csp-report.json',import.meta.url),'utf8'));return report.buildId===buildId?Object.entries(report.policies).map(([route,value])=>({source:route==='/'?'/':route+'/',headers:[{key:'Content-Security-Policy',value}]})):[];}catch{return [];}}
/** @type {import('next').NextConfig} */
const config={
 experimental:{globalNotFound:true},
 poweredByHeader:false,trailingSlash:true,skipTrailingSlashRedirect:true,
 generateBuildId:()=>buildId,
 images:{formats:['image/avif','image/webp']},
 async redirects(){return [{source:'/index.html',destination:'/',permanent:true},{source:'/:path+/index.html',destination:'/:path+/',permanent:true}];},
 async headers(){const pagePolicies=policies();const fallback=pagePolicies.find(p=>p.source==='/_not-found/')?.headers[0].value||csp;return [{source:'/(.*)',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'no-referrer'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},{key:'Content-Security-Policy',value:fallback}]},{source:'/api/(.*)',headers:[{key:'Cache-Control',value:'no-store'}]},{source:'/:file.min.:extension(js|css)',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},{source:'/assets/:font.woff2',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},...pagePolicies];},
};
// Preview/development deployments must not become search results. This header
// complements page metadata and robots.txt; it is not an access-control boundary.
if(!publishing.indexable){const existingHeaders=config.headers;config.headers=async()=>[...await existingHeaders(),{source:'/(.*)',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}];}
export default config;
