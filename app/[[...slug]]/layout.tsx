import type {ReactNode} from 'react';
import type {Viewport} from 'next';
import {getPage} from '../../lib/site-content';
import {ContentTree,PageData} from '../../components/ContentTree';
import {PublicRuntime} from '../../components/PublicRuntime';
import {Graphics} from '../../components/Graphics';
import packageInfo from '../../package.json';

export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#0B1014'};
export default async function RootLayout({children,params}:{children:ReactNode;params:Promise<{slug?:string[]}>}){
 const {version}=packageInfo;
 const {slug=[]}=await params;const page=await getPage(slug.join('/'));
 return <html lang="en"><head>
  <link rel="icon" href="/assets/shadowroot-favicon.png" type="image/png"/>
  <link rel="stylesheet" href={'/site.min.css?v='+version}/>
  {['','services','labs'].includes(page.route)?<link rel="stylesheet" href={'/interactive-bits.min.css?v='+version}/>:null}
  {['pricing','quote','payment-plans','services'].includes(page.route)?<link rel="stylesheet" href={'/commercial.min.css?v='+version}/>:null}
  <link rel="preload" href="/assets/ubuntu-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
  {page.sources.map(source=><link key={source} rel="preload" as="script" href={source} fetchPriority="low"/>)}
 </head><body {...page.attributes}>
  <ContentTree tree={page.before}/>{children}<ContentTree tree={page.after}/>
  {Object.entries(page.datasets).map(([id,value])=><PageData key={id} id={id} value={value}/>)}
  <PublicRuntime sources={page.sources}/>
  {page.route===''?<Graphics route={page.route}/>:null}
 </body></html>;
}
