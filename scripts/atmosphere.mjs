// Shadowroot's shared cinematic composition. Content stays visible without JS.
const sceneControl = `<button class="cinema-control" type="button" data-scene-toggle aria-pressed="false" aria-label="Cinematic background motion" hidden><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path class="cinema-pause-icon" d="M5 3v10M11 3v10"/><path class="cinema-play-icon" d="m5 3 7 5-7 5V3Z"/></svg><span data-scene-label>Play motion</span></button>`;
const backdrop = `<div class="cinema-background" aria-hidden="true"><div class="cinema-depth"></div><div class="cinema-haze haze-cyan" data-scene-haze></div><div class="cinema-haze haze-warm" data-scene-haze></div><div class="cinema-light" data-scene-light></div><div class="cinema-grain"></div><div class="cinema-vignette"></div></div>`;
const sceneImages = {
  services: ['precision-plates', 'Layered charcoal precision plates', 'Material study · illustrative concept'],
  'services/software-engineering': ['precision-plates', 'Layered charcoal precision plates', 'Material study · illustrative concept'],
  'services/cloud-infrastructure': ['network-engineer', 'An engineer working beside a network switch', 'Generated illustrative concept'],
  'services/consulting-creative': ['team-collaboration', 'Colleagues exploring ideas together on a laptop', 'Generated illustrative concept'],
  about: ['team-collaboration', 'Colleagues exploring ideas together on a laptop', 'Generated illustrative concept'],
  contact: ['team-collaboration', 'Colleagues exploring ideas together on a laptop', 'Generated illustrative concept'],
  academy: ['academy-classroom', 'A mentor supporting an adult learner in a classroom', 'Academy vision · generated illustrative concept'],
  'academy/programmes/secure-builder-foundations': ['academy-mentorship', 'A mentor guiding an adult learner through a laptop exercise', 'Academy vision · generated illustrative concept'],
};
function figure(p, [image, alt, caption]) {
  return `<figure class="page-masthead-image cinema-figure"><img src="${p.asset(image + '-cinema.webp')}" alt="${alt}" width="1280" height="720" decoding="async" fetchpriority="high"><figcaption>${caption}</figcaption></figure>`;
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
    section = section.replace('</section>', `<div class="cinema-scene-tools">${sceneControl}</div></section>`);
    html = html.slice(0, sectionStart) + section + html.slice(closing + 10);
    html = html.replace('</head>', `<link rel="stylesheet" href="${p.file('cinematic.css')}"><script src="${p.file('cinematic.js')}" defer></script></head>`);
  } else {
    html = html.replace('<section class="academy-feature section-space">', '<section class="academy-feature section-space cinema-academy" data-cinematic data-scene-kind="interior" data-scene-state="static">' + backdrop);
    html = html.replace(/<div class="academy-visual">[\s\S]*?<\/div>/, `<figure class="academy-visual cinema-academy-photo"><img src="${p.asset('academy-classroom-cinema.webp')}" alt="A mentor supporting an adult learner at a laptop" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Academy vision · generated illustrative concept</figcaption></figure>`);
    html = html.replace('<span class="academy-availability">Programme in planning · Register interest</span>', '<span class="academy-availability">Programmes in planning · Register interest</span>' + sceneControl);
  }
  return html.replace('</head>', `<link rel="stylesheet" href="${p.file('atmosphere.css')}"></head>`);
}
