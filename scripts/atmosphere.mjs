// Shadowroot's shared cinematic composition. Content stays visible without JS.
const backdrop = `<div class="cinema-background" aria-hidden="true"><div class="cinema-depth"></div><div class="cinema-haze haze-cyan" data-scene-haze></div><div class="cinema-haze haze-warm" data-scene-haze></div><div class="cinema-light" data-scene-light></div><div class="cinema-grain"></div><div class="cinema-vignette"></div></div>`;
const sceneImages = {
  services: ['studio-build-system.svg', 'A modular digital workspace', 'Digital foundations'],
  'services/software-engineering': ['studio-build-system.svg', 'A modular digital workspace', 'Digital foundations'],
  'services/cloud-infrastructure': ['studio-build-system.svg', 'Connected infrastructure and a digital workspace', 'Connected systems'],
  'services/consulting-creative': ['studio-workflow.svg', 'Connected planning sheets and a production board', 'A considered workflow'],
  about: ['studio-workflow.svg', 'Connected planning sheets and a production board', 'A considered workflow'],
  contact: ['studio-workflow.svg', 'Connected planning sheets and a production board', 'A considered workflow'],
  academy: ['academy-workbench.svg', 'A laptop, exercise pages and books', 'Practical learning'],
  'academy/programmes/secure-builder-foundations': ['academy-workbench.svg', 'A laptop, exercise pages and books', 'Practical learning'],
};
function figure(p, [image, alt, caption]) {
  return `<figure class="page-masthead-image cinema-figure"><img src="${p.asset(image.endsWith('.svg')?image:image+'-cinema.webp')}" alt="${alt}" width="1440" height="900" decoding="async" fetchpriority="high"><figcaption>${caption}</figcaption></figure>`;
}
function navigation(html) {
  // Application-specific Pill Nav adaptation: rolling faces and rising fill.
  // React Bits (c) 2026 David Haz, MIT + Commons Clause; full licence in assets/.
  html = html.replace(/<header class="site-header header-v2">([\s\S]*?)<\/header>/, (_, header) => {
    const face = label => `<span class="nav-face">${label}</span><span class="nav-face-alt" aria-hidden="true">${label}</span>`;
    header = header.replace('Services<span class="nav-chevron"', `${face('Services')}<span class="nav-chevron"`);
    header = header.replace(/>(Work|Labs|Academy|Company|Contact)<\/a>/g, (_, label) => `>${face(label)}</a>`);
    return `<header class="site-header header-v2 header-cinema">${header}</header>`;
  });
  html = html.replace('<nav id="mobile-nav" class="mobile-nav"', '<nav id="mobile-nav" class="mobile-nav mobile-cinema"');
  html = html.replace('aria-label="Mobile navigation" hidden>', 'aria-label="Mobile navigation" hidden><div class="mobile-menu-intro" aria-hidden="true"><span>SHADOWROOT / EXPLORE</span><strong>Find your next<br><em>possibility.</em></strong></div>');
  return html;
}
export function enhanceAtmosphere(html, route, p) {
  html = navigation(html);
  if (route) {
    // Only the first content section receives an ambient scene on inner pages.
    // Long forms, legal copy and the remaining page content stay static.
    const main = html.indexOf('<main id="main">');
    const sectionStart = html.indexOf('<section', main);
    const openingEnd = html.indexOf('>', sectionStart);
    const closing = html.indexOf('</section>', openingEnd);
    if (main < 0 || sectionStart < 0 || closing < 0) throw new Error(`Missing scene section: ${route}`);
    let section = html.slice(sectionStart, closing + 10);
    section = section.replace('<section ', '<section data-cinematic data-scene-kind="interior" data-scene-state="static" ');
    section = section.replace('class="', 'class="cinema-interior ');
    section = section.replace('>', '>' + backdrop);
    if (sceneImages[route]) {
      const art = figure(p, sceneImages[route]);
      if (/<div class="page-masthead-image">[\s\S]*?<\/div>/.test(section)) section = section.replace(/<div class="page-masthead-image">[\s\S]*?<\/div>/, art);
      else if (section.includes('page-masthead')) section = section.replace('</section>', art + '</section>');
    }
    html = html.slice(0, sectionStart) + section + html.slice(closing + 10);
    html = html.replace('</head>', `<link rel="stylesheet" href="${p.file('cinematic.css')}"><script src="${p.file('cinematic.js')}" defer></script></head>`);
  } else {
    html = html.replace('<section class="academy-feature section-space">', '<section class="academy-feature section-space cinema-academy" data-cinematic data-scene-kind="interior" data-scene-state="static">' + backdrop);
    html = html.replace(/<div class="academy-visual">[\s\S]*?<\/div>/, `<figure class="academy-visual cinema-academy-photo"><img src="${p.asset('academy-classroom-cinema.webp')}" alt="A mentor supporting an adult learner at a laptop" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Academy vision · generated illustrative concept</figcaption></figure>`);
    html = html.replace('<span class="academy-availability">Programme in planning · Register interest</span>', '<span class="academy-availability">Programmes in planning · Register interest</span>');
  }
  return html.replace('</head>', `<link rel="stylesheet" href="${p.file('atmosphere.css')}"></head>`);
}
