import { createSubmissionHandler } from './server/submissions.mjs';
import http from 'node:http';
import { readFile, stat, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 4173);
/** @type {Record<string, string>} */
const types = { '.pdf': 'application/pdf', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
/** @type {Array<{file: string}>} */
const manifest = JSON.parse(await readFile(path.join(root, 'build-manifest.json'), 'utf8'));
const publicFiles = new Set([...manifest.map(page => page.file), 'interactive-bits.min.js','cubes.min.js','interactive-bits.min.css','quote.min.js','commercial.min.css','site.min.css','site.min.js','starters.min.js','styles.css', 'enhancements.css', 'experience.css', 'compact.css', 'reactbits.css', 'decisions.css', 'starters.css','identity.css','cinematic.css','cinematic.js','atmosphere.css','backgrounds.css', 'site.js', 'experience.js', 'compact.js', 'reactbits.js', 'decisions.js', 'starters.js', 'robots.txt', 'sitemap.xml']);
const publicAssets = new Set((await readdir(path.join(root, 'dist/assets'))).map(file => 'assets/' + file));
const handleSubmission = createSubmissionHandler();
export const server = http.createServer(async (request, response) => {
  const headers = {
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cache-Control': 'no-cache',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Frame-Options': 'DENY',
  };
  let apiPath;
  try { apiPath = new URL(request.url || '/', 'http://localhost').pathname; }
  catch { response.writeHead(400, {'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({ok:false,error:'Unable to submit right now. Please try again shortly.'})); return; }
  if (apiPath === '/api/submissions' || apiPath === '/api/submissions/token' || apiPath === '/api/submissions/status') {
    try { await handleSubmission(request, response, apiPath); }
    catch { console.error(JSON.stringify({event:'website_submission.unexpected_failure'})); if(!response.headersSent)response.writeHead(503,{'Content-Type':'application/json','Cache-Control':'no-store'}); response.end(JSON.stringify({ok:false,error:'Unable to submit right now. Please try again shortly.'})); }
    return;
  }
  if (!['GET', 'HEAD'].includes(request.method || '')) {
    response.writeHead(405, { ...headers, Allow: 'GET, HEAD' }).end('Method not allowed');
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    let relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    if (relative.endsWith('/')) relative += 'index.html';
    else if (!path.extname(relative)) relative += '/index.html';
    const target = path.resolve(root, relative);
    if (target !== root && !target.startsWith(root + path.sep)) {
      response.writeHead(403, headers).end('Forbidden');
      return;
    }
    // Serve only public website assets, never tooling or dotfiles.
    if (!publicFiles.has(relative) && !publicAssets.has(relative)) {
      response.writeHead(404, headers).end('Not found');
      return;
    }
    if (!(await stat(target)).isFile()) throw new Error('Not a file');
    const content = await readFile(target);
    response.writeHead(200, { ...headers, 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'Content-Length': content.length });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    response.writeHead(404, headers).end('Not found');
  }
});
server.requestTimeout = 15_000;
server.headersTimeout = 10_000;
server.listen(port, process.env.HOST || '127.0.0.1', () => console.log(`Shadowroot preview: http://127.0.0.1:${port}`));
