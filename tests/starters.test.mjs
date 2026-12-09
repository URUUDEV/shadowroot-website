import { test } from 'node:test';
import assert from 'node:assert/strict';
import { services } from '../content.mjs';
import { projectStarters, resolveProjectStarter } from '../project-starters.mjs';

test('Every starting point maps to bounded existing service IDs and unique scope choices', () => {
  const catalogue = new Set(services.map(service => service.id));
  assert.equal(new Set(projectStarters.map(starter => starter.id)).size, projectStarters.length);
  for (const starter of projectStarters) {
    assert(starter.services.length > 0 && starter.services.length <= 3);
    assert(starter.services.every(id => catalogue.has(id)));
    assert(starter.subject.length >= 3 && starter.subject.length <= 200);
    assert(starter.objective.length >= 10 && starter.objective.length <= 1800);
    assert.equal(new Set(starter.options.map(option => option.id)).size, starter.options.length);
    assert(starter.defaults.every(id => starter.options.some(option => option.id === id)));
  }
});
test('Missing option input uses defaults, while an explicit empty list keeps no scope ideas', () => {
  assert.deepEqual(resolveProjectStarter('business-website').selectedOptions.map(option => option.id), ['structure', 'enquiries']);
  assert.deepEqual(resolveProjectStarter('business-website', []).selectedOptions, []);
});
test('Unknown starting points, markup, duplicate choices and prototype keys cannot become outline content', () => {
  assert.equal(resolveProjectStarter('__proto__'), undefined);
  assert.equal(resolveProjectStarter('<img onerror=alert(1)>'), undefined);
  const result = resolveProjectStarter('business-website', ['enquiries', 'enquiries', 'unknown', '__proto__', '<script>', 42]);
  assert.deepEqual(result.selectedOptions.map(option => option.id), ['enquiries']);
  assert(!JSON.stringify(result.selectedOptions).includes('<script>'));
});
test('Every available scope combination remains small enough for the existing enquiry message', () => {
  for (const starter of projectStarters) {
    const resolved = resolveProjectStarter(starter.id, starter.options.map(option => option.id));
    const message = [starter.objective, ...resolved.selectedOptions.map(option => option.text)].join('\n');
    assert(message.length < 2500);
  }
});
