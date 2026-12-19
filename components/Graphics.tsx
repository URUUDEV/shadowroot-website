'use client';
import dynamic from 'next/dynamic';
import {useEffect,useState} from 'react';
const Aurora=dynamic(()=>import('./AuroraEffect'),{ssr:false});

export function Graphics({route}:{route:string}){
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  if(route!=='')return;
  const host=document.querySelector('.refined-hero');if(!host)return;
  const screen=matchMedia('(min-width: 701px) and (hover: hover) and (pointer: fine)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const connection=(navigator as Navigator&{connection?:EventTarget&{saveData?:boolean}}).connection;
  let entered=false,timer:ReturnType<typeof setTimeout>|undefined;
  const sync=()=>{clearTimeout(timer);const eligible=entered&&screen.matches&&!reduce.matches&&!connection?.saveData&&!(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<4);if(eligible)timer=setTimeout(()=>setReady(true),180);else setReady(false);};
  const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)entered=true;sync();},{rootMargin:'80px'});observer.observe(host);
  screen.addEventListener('change',sync);reduce.addEventListener('change',sync);connection?.addEventListener('change',sync);
  return()=>{clearTimeout(timer);observer.disconnect();screen.removeEventListener('change',sync);reduce.removeEventListener('change',sync);connection?.removeEventListener('change',sync);};
 },[route]);
 return ready?<Aurora/>:null;
}
