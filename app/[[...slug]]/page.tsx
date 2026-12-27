import type {Metadata} from 'next';
import {getPage,routes} from '../../lib/site-content';
import {ContentTree} from '../../components/ContentTree';
import {QuoteBuilder} from '../../components/QuoteBuilder';
import {publicSite,canonicalPageURL} from '../../config/public-site.mjs';

type Props={params:Promise<{slug?:string[]}>};
export const dynamicParams=false;
export function generateStaticParams(){return routes.map(({route})=>({slug:route?route.split('/'):[]}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug=[]}=await params;const page=await getPage(slug.join('/'));
 const site=publicSite(),url=canonicalPageURL(site.origin,page.route);
 return {title:page.title,description:page.description,metadataBase:new URL(site.origin),alternates:{canonical:url},robots:{index:site.indexable,follow:site.indexable},openGraph:{title:page.title,description:page.description,type:'website',siteName:'Shadowroot Security Technology',locale:'en_ZM',url,images:[{url:'/assets/social-v3.png',width:1200,height:630,alt:'Shadowroot Security Technology — strong foundations, new possibilities.'}]},twitter:{card:'summary_large_image',title:page.title,description:page.description,images:[{url:'/assets/social-v3.png',alt:'Shadowroot Security Technology'}]}};
}
export default async function Page({params}:Props){
 const {slug=[]}=await params;const page=await getPage(slug.join('/'));
 if(page.route==='quote')return <main id="main" tabIndex={-1}><section className="section-shell section-space commercial-intro"><span className="eyebrow">YOUR PROJECT, CONSIDERED</span><h1>A clear scope.<br/><em>A practical next step.</em></h1><p>Choose a starting package, shape the extras and explore a payment plan. Bring your estimate to the team for an official quotation.</p></section><QuoteBuilder/></main>;
 return <ContentTree tree={page.main}/>;
}
