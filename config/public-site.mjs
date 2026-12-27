export const defaultPublicOrigin='https://shadowroot-website.vercel.app';

// Publishing configuration only. Never derive canonical URLs from request headers,
// preview hostnames, SITE_ORIGIN, or any private OS configuration.
/** @param {NodeJS.ProcessEnv} [env] */
export function publicSite(env=process.env){
  let url;
  try{url=new URL(env.SITE_URL||defaultPublicOrigin);}catch{throw Error('SITE_URL must be a valid public website origin.');}
  const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  if((url.protocol!=='https:'&&!(url.protocol==='http:'&&local))||url.username||url.password||url.pathname!=='/'||url.search||url.hash)throw Error('SITE_URL must be an HTTPS origin without credentials, a path, query or fragment.');
  const indexable=env.VERCEL_ENV?env.VERCEL_ENV==='production':env.NODE_ENV!=='development';
  return {origin:url.origin,indexable};
}

/** @param {string} origin @param {string} route */
export function canonicalPageURL(origin,route){
  if(route!==''&&!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route))throw Error('A canonical route must be a known public page path.');
  return new URL(route?'/'+route+'/':'/',origin).href;
}

/** @param {{origin:string,indexable:boolean}} site */
export function robotsDocument(site){
  return site.indexable?`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${site.origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n';
}
