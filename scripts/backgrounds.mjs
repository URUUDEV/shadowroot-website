// Original Shadowroot wide-scene composition; supplied/generated asset provenance
// remains in cinematic-assets-3.10.json. No new media or business claims.
const chapters = new Set(['capabilities','work-section','labs-section','home-trust','curriculum-section','pilot-future']);
const light = `<div class="cinema-background chapter-background" aria-hidden="true"><div class="chapter-wash"></div><div class="chapter-light"></div><div class="chapter-edge"></div></div>`;

export function enhanceBackgrounds(html, route, p) {
  // Reuse each optimized image once, moving it from a card into the backdrop.
  // Copy and controls remain independent from the moving image plane.
  html = html.replace(/<section ([^>]*data-cinematic[^>]*)>([\s\S]*?)<\/section>/g, (section, attrs, body) => {
    const isHomeAcademy = attrs.includes('cinema-academy');
    const figure = body.match(/<figure class="(?:page-masthead-image cinema-figure|academy-visual cinema-academy-photo)">([\s\S]*?)<\/figure>/);
    if (!figure) return section;
    const image = figure[1].match(/<img [^>]*>/)?.[0];
    const caption = figure[1].match(/<figcaption>([\s\S]*?)<\/figcaption>/)?.[1];
    if (!image || !caption) throw new Error('Wide scene needs an image and its provenance caption.');
    const plane = image.replace('<img ', '<img class="cinema-panorama-image" data-scene-panorama ').replace(/alt="[^"]*"/, 'alt=""');
    body = body.replace(figure[0], '');
    body = body.replace('<div class="cinema-background" aria-hidden="true">', '<div class="cinema-background" aria-hidden="true">' + plane);
    body += `<p class="cinema-panorama-note">${caption}</p>`;
    attrs = attrs.replace('class="', `class="cinema-panorama${isHomeAcademy || route.startsWith('academy') ? ' cinema-warm' : ''} `);
    return `<section ${attrs}>${body}</section>`;
  });
  // Scroll-driven lighting between content sections. No autonomous chapter
  // animation: movement settles when the visitor stops scrolling.
  html = html.replace(/<section class="([^"]+)"([^>]*)>/g, (opening, classes, attrs) => {
    if (attrs.includes('data-cinematic') || !classes.split(' ').some(name => chapters.has(name))) return opening;
    return `<section class="cinema-chapter ${classes}"${attrs} data-cinematic data-scene-kind="chapter" data-scene-state="static">${light}`;
  });
  return html.replace('</head>', `<link rel="stylesheet" href="${p.file('backgrounds.css')}"></head>`);
}
