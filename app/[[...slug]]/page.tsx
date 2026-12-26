import type {Metadata} from 'next';
import {getPage,routes} from '../../lib/site-content';
import {ContentTree} from '../../components/ContentTree';
import {QuoteBuilder} from '../../components/QuoteBuilder';

type Props={params:Promise<{slug?:string[]}>};
export const dynamicParams=false;
export function generateStaticParams(){return routes.map(({route})=>({slug:route?route.split('/'):[]}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug=[]}=await params;const page=await getPage(slug.join('/'));
 const origin=process.env.SITE_URL||'https://shadowroot-website.vercel.app';
 return {title:page.title,description:page.description,metadataBase:new URL(origin),alternates:{canonical:'/'+(page.route?page.route+'/':'')},openGraph:{title:page.title,description:page.description,type:'website',images:[{url:'/assets/social-v3.png'}]}};
}
export default async function Page({params}:Props){
 const {slug=[]}=await params;const page=await getPage(slug.join('/'));
 if(page.route==='quote')return <main id="main" tabIndex={-1}><section className="section-shell section-space commercial-intro"><span className="eyebrow">YOUR PROJECT, CONSIDERED</span><h1>A clear scope.<br/><em>A practical next step.</em></h1><p>Choose a starting package, shape the extras and explore a payment plan. Bring your estimate to the team for an official quotation.</p></section><QuoteBuilder/></main>;
 return <ContentTree tree={page.main}/>;
}
