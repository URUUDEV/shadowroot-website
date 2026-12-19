import packageInfo from '../package.json';

export default function NotFound(){
 return <>
  <title>Page not found — Shadowroot</title>
  <link rel="stylesheet" href={'/site.min.css?v='+packageInfo.version} precedence="default"/>
  <main id="main" className="section-shell section-space">
   <p className="eyebrow">SHADOWROOT · 404</p>
   <h1>That page has<br/><em>moved out of reach.</em></h1>
   <p>The link may have changed. Return to Shadowroot to explore our services or start a conversation.</p>
   <a className="button button-lime" href="/">Return to Shadowroot <span aria-hidden="true">↗</span></a>
  </main>
 </>;
}
