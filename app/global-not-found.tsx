import type {Metadata} from 'next';
import packageInfo from '../package.json';
import {NotFoundContent} from './not-found';

export const metadata:Metadata={title:'Page not found — Shadowroot',description:'Find your way back to Shadowroot services, project estimates and contact options.',robots:{index:false,follow:false}};

// The public root layout lives under a dynamic segment. Unmatched URLs need
// their own complete document so its language and styles do not rely on it.
export default function GlobalNotFound(){
 return <html lang="en"><head>
  <link rel="icon" href="/assets/shadowroot-favicon.png" type="image/png"/>
  <link rel="stylesheet" href={'/site.min.css?v='+packageInfo.version}/>
  <link rel="preload" href="/assets/ubuntu-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
 </head><body><NotFoundContent/></body></html>;
}
