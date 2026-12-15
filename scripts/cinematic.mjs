import { readFile } from 'node:fs/promises';

// Trace the actual sculpture rather than inventing an unrelated network.
// The source asset stays unchanged; six of its own root paths supply the light.
const source = await readFile(new URL('../assets/root-system.svg', import.meta.url), 'utf8');
const rootGroup = source.match(/<g stroke-linecap="round">([\s\S]*?)<\/g>/)?.[1] || '';
const paths = [...rootGroup.matchAll(/<path d="([^"]+)"/g)].map(match => match[1]);
if (paths.length < 60) throw new Error('The cinematic scene needs the original root geometry.');

export function enhanceCinematicHome(html, p) {
  const backdrop = `<div class="cinema-background" aria-hidden="true"><div class="cinema-depth"></div><div class="cinema-haze haze-cyan" data-scene-haze></div><div class="cinema-haze haze-warm" data-scene-haze></div><div class="cinema-light" data-scene-light></div><div class="cinema-floor"></div><div class="cinema-grain"></div><div class="cinema-vignette"></div></div>`;
  const traces = `<svg class="cinema-root-light" viewBox="0 0 700 760" fill="none" aria-hidden="true" focusable="false"><g stroke-linecap="round">${[0, 11, 22, 35, 47, 59].map(index => `<path class="cinema-root-signal" data-scene-signal d="${paths[index]}" pathLength="1"/>`).join('')}</g><ellipse class="cinema-ground-light" cx="375" cy="652" rx="160" ry="25"/></svg>`;
  const control = `<button class="cinema-control" type="button" data-scene-toggle aria-pressed="false" aria-label="Cinematic background motion" hidden><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path class="cinema-pause-icon" d="M5 3v10M11 3v10"/><path class="cinema-play-icon" d="m5 3 7 5-7 5V3Z"/></svg><span data-scene-label>Play motion</span></button>`;
  const opening = '<section class="hero section-shell" id="home" aria-labelledby="hero-title">';
  if (!html.includes(opening)) throw new Error('Expected homepage hero is missing.');
  html = html.replace(opening, opening.replace('>', ' data-cinematic data-scene-state="static">') + backdrop);
  html = html.replace(/<img class="root-sculpture"[^>]*>/, image => `<div class="cinema-sculpture">${image}${traces}<div class="cinema-rim" data-scene-rim aria-hidden="true"></div></div>`);
  html = html.replace('<div class="hero-bottom"><span>Good things grow from the right foundation.</span>', '<div class="hero-bottom"><span>Good things grow from the right foundation.</span>' + control);
  return html.replace('</head>', `<link rel="stylesheet" href="${p.file('cinematic.css')}"><script src="${p.file('cinematic.js')}" defer></script></head>`);
}
