const csp="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
/** @type {import('next').NextConfig} */
const config={
 poweredByHeader:false,trailingSlash:true,skipTrailingSlashRedirect:true,
 images:{formats:['image/avif','image/webp']},
 async redirects(){return [{source:'/index.html',destination:'/',permanent:true},{source:'/:path+/index.html',destination:'/:path+/',permanent:true}];},
 async headers(){return [{source:'/(.*)',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'no-referrer'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},{key:'Content-Security-Policy',value:csp}]},{source:'/api/(.*)',headers:[{key:'Cache-Control',value:'no-store'}]},{source:'/:file.min.:extension(js|css)',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},{source:'/assets/:font.woff2',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]}];},
};
export default config;
