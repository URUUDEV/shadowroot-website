import { isIP } from 'node:net';

/** @param {string} ip */
export function normalizeIP(ip) { return ip.startsWith('::ffff:') && isIP(ip.slice(7)) === 4 ? ip.slice(7) : ip.toLowerCase(); }

/** Private diagnostics contain labels and booleans only, never configuration values.
 * @param {NodeJS.ProcessEnv} [env]
 */
export function inspectSubmissionConfiguration(env = process.env) {
  let siteOrigin = false, osDestination = false;
  /** @param {URL} url */
  const local = url => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  try {
    const value = env.SITE_ORIGIN || '', url = new URL(value);
    siteOrigin = value === url.origin && (url.protocol === 'https:' || url.protocol === 'http:' && local(url));
  } catch { /* Report only the validation result. */ }
  try {
    const value = env.SHADOWROOT_OS_BASE_URL || '', url = new URL(value);
    osDestination = !value.endsWith('/') && url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password && (url.protocol === 'https:' || url.protocol === 'http:' && local(url));
  } catch { /* Report only the validation result. */ }
  const signingKey = /^[a-fA-F0-9]{64}$/.test(env.SHADOWROOT_WEBSITE_INTAKE_SECRET || '');
  const proxyIPs = (env.TRUSTED_PROXY_IPS || '').split(',').map(ip => ip.trim()).filter(Boolean);
  const trustedProxies = proxyIPs.every(ip => isIP(ip) !== 0);
  return { ready: siteOrigin && osDestination && signingKey && trustedProxies, checks: { siteOrigin, osDestination, signingKey, trustedProxies } };
}

/** @param {NodeJS.ProcessEnv} [env] */
export function readSubmissionConfiguration(env = process.env) {
  if (!inspectSubmissionConfiguration(env).ready) return undefined;
  return {
    endpoint: new URL('/api/v1/intake/website-submissions', env.SHADOWROOT_OS_BASE_URL),
    secret: env.SHADOWROOT_WEBSITE_INTAKE_SECRET || '',
    origin: new URL(env.SITE_ORIGIN || '').origin,
    trustedProxies: new Set((env.TRUSTED_PROXY_IPS || '').split(',').map(ip => ip.trim()).filter(Boolean).map(normalizeIP)),
  };
}
