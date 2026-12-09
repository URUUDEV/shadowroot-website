import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const html = await readFile(new URL('index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('styles.css', import.meta.url), 'utf8');
const script = await readFile(new URL('app.js', import.meta.url), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML IDs must be unique');
const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(match => match[1]);
for (const reference of references) {
  if (reference.startsWith('#')) assert(ids.includes(reference.slice(1)), `Missing anchor: ${reference}`);
  else if (!/^(https?:|mailto:)/.test(reference)) await access(new URL(reference, import.meta.url));
}
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'One main page heading');
assert(html.includes('shadowrootsec@gmail.com'), 'Approved enquiry email');
assert(html.includes('https://wa.me/260979501830'), 'Zambian WhatsApp link');
for (const match of html.matchAll(/<a\b([^>]+)>/g)) {
  if (match[1].includes('target="_blank"')) assert(match[1].includes('noopener noreferrer'), 'External links must be isolated');
}
assert(css.includes('prefers-reduced-motion'), 'Respect reduced-motion preference');
assert(css.includes('@media(max-width:560px)'), 'Phone layout exists');
assert(script.includes('encodeURIComponent(briefText)'), 'Encode enquiry message');
assert(script.includes('.textContent = briefText'), 'Render user input as plain text');
assert(!/\b(fetch|XMLHttpRequest)\s*\(/.test(script), 'Enquiry drafts remain local');
assert(!script.includes('innerHTML'), 'No HTML injection from form input');
console.log(`Passed: ${ids.length} unique IDs, ${references.length} references, assets, contact links, privacy and responsive safeguards.`);
