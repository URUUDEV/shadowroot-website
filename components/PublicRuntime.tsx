'use client';
import {useEffect} from 'react';

// A bounded bridge for the already-verified enquiry, estimate and motion controllers.
// Native document navigation preserves their current lifecycle during this first migration.
const loads=new Map<string,Promise<void>>();
function loadScript(source:string){
 let promise=loads.get(source);
 if(!promise){promise=new Promise<void>((resolve,reject)=>{
  const script=document.createElement('script');script.src=source;script.async=false;
  script.onload=()=>resolve();script.onerror=()=>{loads.delete(source);reject(new Error('Public feature asset did not load'));};
  document.body.append(script);
 });loads.set(source,promise);}
 return promise;
}
export function PublicRuntime({sources}:{sources:string[]}){
 useEffect(()=>{
  let cancelled=false;
  async function initialize(){for(const source of sources){if(cancelled)return;await loadScript(source);}if(!cancelled){document.documentElement.dataset.publicRuntime='ready';document.dispatchEvent(new Event('shadowroot-ready'));}}
  void initialize().catch(()=>console.error('Website features could not initialize.'));
  return()=>{cancelled=true;};
 },[sources]);
 return null;
}
