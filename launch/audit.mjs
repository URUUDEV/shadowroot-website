import {fromHtml} from 'hast-util-from-html';
import {canonicalPageURL} from '../config/public-site.mjs';

// Read-only checks for public HTML. No submission, authentication or OS requests.
export function inspectPublicPage(html,{route,origin,indexable=true}){
 const document=fromHtml(html),elements=[];
 function visit(node){if(node.type==='element')elements.push(node);node.children?.forEach(visit);}visit(document);
 const text=node=>(node.children||[]).map(child=>child.value||text(child)).join('');
 const metas=name=>elements.filter(node=>node.tagName==='meta'&&(node.properties.name===name||node.properties.property===name)).map(node=>node.properties.content||'');
 const issue=[],expect=(condition,message)=>{if(!condition)issue.push(message);};
 const title=elements.find(node=>node.tagName==='title');
 expect(Boolean(title&&text(title).trim()),'Missing page title');
 expect(elements.filter(node=>node.tagName==='h1').length===1,'Expected one main heading');
 expect(metas('description').length===1&&metas('description')[0].length>=20,'Missing useful page description');
 const canonical=elements.filter(node=>node.tagName==='link'&&node.properties.rel?.includes('canonical')).map(node=>node.properties.href);
 const expected=canonicalPageURL(origin,route);
 expect(canonical.length===1&&canonical[0]===expected,'Canonical URL differs from the public page URL');
 expect(metas('og:url').length===1&&metas('og:url')[0]===expected,'Sharing URL differs from the canonical URL');
 expect(metas('og:image').some(url=>url===origin+'/assets/social-v3.png'),'Missing public sharing image');
 expect(metas('og:image:width').includes('1200')&&metas('og:image:height').includes('630'),'Missing sharing image dimensions');
 expect(metas('twitter:card').includes('summary_large_image'),'Missing large sharing card');
 const robots=metas('robots').join(',').toLowerCase().split(/\s*,\s*/);
 expect(indexable?!robots.includes('noindex'):robots.includes('noindex'),'Page indexing policy differs from the deployment environment');
 return {route,issues:issue,htmlBytes:Buffer.byteLength(html)};
}
