import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectSubmissionConfiguration, readSubmissionConfiguration } from '../server/submission-config.mjs';

const configured = { SITE_ORIGIN: 'https://website.example.invalid', SHADOWROOT_OS_BASE_URL: 'https://private-os.example.invalid', SHADOWROOT_WEBSITE_INTAKE_SECRET: 'd'.repeat(64) };

test('Private readiness diagnostics never include keys, URLs or credentials', () => {
  const result = inspectSubmissionConfiguration(configured);
  assert.deepEqual(result, { ready: true, checks: { siteOrigin: true, osDestination: true, signingKey: true, trustedProxies: true } });
  for (const value of Object.values(configured)) assert(!JSON.stringify(result).includes(value));
  assert.equal(readSubmissionConfiguration(configured).endpoint.pathname, '/api/v1/intake/website-submissions');
});

test('Invalid or incomplete configuration never enables online sending', () => {
  for (const invalid of [
    { SITE_ORIGIN: undefined }, { SITE_ORIGIN: 'https://website.example.invalid/' },
    { SHADOWROOT_OS_BASE_URL: undefined }, { SHADOWROOT_OS_BASE_URL: 'https://private-os.example.invalid/' },
    { SHADOWROOT_OS_BASE_URL: 'http://private-os.example.invalid' }, { SHADOWROOT_OS_BASE_URL: 'https://user:password@private-os.example.invalid' },
    { SHADOWROOT_WEBSITE_INTAKE_SECRET: undefined }, { SHADOWROOT_WEBSITE_INTAKE_SECRET: 'not-a-secret' },
    { TRUSTED_PROXY_IPS: 'invalid-ip' },
  ]) {
    const env = { ...configured, ...invalid };
    assert.equal(inspectSubmissionConfiguration(env).ready, false);
    assert.equal(readSubmissionConfiguration(env), undefined);
  }
});
