import packageInfo from '../package.json';

export default function NotFound(){
 return <>
  <title>Page not found — Shadowroot</title>
  <meta name="description" content="Find your way back to Shadowroot services, project estimates and contact options."/>
  <link rel="stylesheet" href={'/site.min.css?v='+packageInfo.version} precedence="default"/>
  <NotFoundContent/>
 </>;
}

export function NotFoundContent(){
 return (
  <div className="notfound-screen">
  <a className="skip-link" href="#main">Skip to content</a>
  <header className="notfound-header section-shell"><a href="/" aria-label="Shadowroot home"><img src="/assets/shadowroot-wordmark-ui.webp" alt="Shadowroot Security Technology" width="2026" height="375"/></a><a href="/contact/">Contact the team <span aria-hidden="true">↗</span></a></header>
  <main id="main" tabIndex={-1} className="section-shell notfound-main">
   <img className="notfound-art" src="/assets/root-system.svg" alt="" width="700" height="760"/>
   <div className="notfound-copy">
   <p className="eyebrow">SHADOWROOT · 404</p>
   <h1>A different route.<br/><em>The same possibilities.</em></h1>
   <p>We couldn’t find that page. The link may have changed. Pick up where you left off, or tell us what you’re looking for.</p>
   <a className="button button-lime" href="/">Return to the homepage <span aria-hidden="true">↗</span></a>
   <nav className="notfound-routes" aria-label="Helpful next steps"><a href="/services/">Explore services <span aria-hidden="true">↗</span></a><a href="/quote/">Build an estimate <span aria-hidden="true">↗</span></a><a href="/work/">See our work <span aria-hidden="true">↗</span></a></nav>
   </div>
  </main>
  <footer className="notfound-footer section-shell"><a href="mailto:shadowrootsec@gmail.com">shadowrootsec@gmail.com</a><a href="https://wa.me/260979501830" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span><span aria-hidden="true">↗</span></a></footer>
  </div>
 );
}
