import 'server-only';
import {toJsxRuntime} from 'hast-util-to-jsx-runtime';
import {Fragment,jsx,jsxs} from 'react/jsx-runtime';
import type {Root,Element} from 'hast';
import type {ReactNode,ComponentPropsWithoutRef} from 'react';
import {getImageProps} from 'next/image';

function ResponsiveImage(props:ComponentPropsWithoutRef<'img'>){
 const width=Number(props.width),height=Number(props.height);
 if(typeof props.src!=='string'||!props.src.startsWith('/assets/')||props.src.endsWith('.svg')||props.src.includes('wordmark')||!width||!height||width<200)return <img {...props} alt={props.alt||''}/>;
 const sizes=props.className?.includes('panorama')?'100vw':props.className?.includes('work-screen-image')?'(max-width: 700px) 100vw, (max-width: 1100px) 90vw, 1280px':props.src.includes('wordmark')?'(max-width: 700px) 145px, 202px':'(max-width: 700px) 100vw, (max-width: 1100px) 75vw, 640px';
 const {props:optimized}=getImageProps({...props,src:props.src,alt:props.alt||'',width,height,sizes});
 return <img {...optimized} style={undefined} alt={optimized.alt}/>;
}

function FocusableMain(props:ComponentPropsWithoutRef<'main'>){
 return <main {...props} tabIndex={-1}/>;
}

export function ContentTree({tree}:{tree:Root|Element}){
 return toJsxRuntime(tree,{Fragment,jsx,jsxs,development:false,components:{img:ResponsiveImage,main:FocusableMain}}) as ReactNode;
}

export function PageData({id,value}:{id:string;value:unknown}){
 const serialized=JSON.stringify(value).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
 return <script id={id} type="application/json" dangerouslySetInnerHTML={{__html:serialized}}/>;
}
