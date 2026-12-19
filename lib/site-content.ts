import 'server-only';
import {cache} from 'react';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {notFound} from 'next/navigation';
import type {Root,Element} from 'hast';
import manifest from '../.generated/routes.json';

export const routes=manifest;
export type PageContent={route:string;title:string;description:string;attributes:Record<string,string>;before:Root;main:Element;after:Root;datasets:Record<string,unknown>;sources:string[]};
export const getPage=cache(async(route:string):Promise<PageContent>=>{
 const entry=routes.find(item=>item.route===route);if(!entry)notFound();
 return JSON.parse(await readFile(path.join(process.cwd(),'.generated','pages',entry.key+'.json'),'utf8')) as PageContent;
});
