'use client';
import {useEffect} from 'react';
import {mountAurora} from '../aurora.js';

export default function AuroraEffect(){
 useEffect(()=>{const host=document.querySelector<HTMLElement>('.refined-hero');return host?mountAurora(host):undefined;},[]);
 return null;
}
