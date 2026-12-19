import {estimate, money} from './estimate.mjs';

export const billingLabel = {ONCE:'once-off', MONTHLY:'month', ANNUAL:'year', HOURLY:'hour'};
export const categoryLabel = {website:'Website development', software:'Software & e-commerce', enterprise:'Enterprise', security:'Cybersecurity', automation:'AI & automation', care:'Maintenance', cloud:'Hosting', email:'Business email', consulting:'Consulting', academy:'Academy'};
export const serviceForCategory = {website:'software-engineering', software:'software-engineering', enterprise:'software-engineering', security:'cybersecurity', automation:'ai-automation', care:'cloud-infrastructure', cloud:'cloud-infrastructure', email:'cloud-infrastructure', consulting:'consulting-creative', academy:'academy'};
/** @param {string} value */
export function amountToMinor(value) {
  return /^\d+(?:\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : NaN;
}

/** @param {import('./types').Catalogue} catalogue @param {import('./types').QuoteSelection} input */
export function resolvePayment(catalogue, input) {
  let priced;
  try { priced = estimate(catalogue, {...input, paymentPlan:'FULL'}); }
  catch (error) { return {input, changed:false, result:null, error:error instanceof Error ? error.message : 'Check your selections.'}; }
  const custom = input.paymentPlan === 'CUSTOM' && priced.selected.category === 'enterprise';
  const policy = catalogue.paymentPlans.find(plan => plan.id === input.paymentPlan);
  const changed = !custom && (!policy || priced.totalMinor < policy.minimumMinor);
  const selection = changed ? {...input, paymentPlan:'SPLIT'} : input;
  return {input:selection, changed, result:estimate(catalogue, selection), error:''};
}

/** @param {import('./types').Catalogue} catalogue @param {import('./types').QuoteSelection} input */
export function estimateSummary(catalogue, input) {
  const result = estimate(catalogue, input);
  return [
    'Indicative estimate · catalogue v' + catalogue.version,
    'Package: ' + result.selected.name,
    'Starting scope: ' + result.selected.scope,
    ...result.lines.map(line => line.name + ': ' + money(line.amountMinor) + ' / ' + billingLabel[/** @type {keyof typeof billingLabel} */ (line.billing)]),
    'Initial estimate: ' + money(result.totalMinor),
    'Payment preference: ' + result.plan.name,
    ...result.instalments.map(part => part.label + ': ' + money(part.amountMinor)),
    'Later renewals: ' + (result.renewals.map(line => line.name + ' ' + money(line.amountMinor) + ' / ' + billingLabel[/** @type {keyof typeof billingLabel} */ (line.billing)]).join('; ') || 'none selected.'),
    input.domain ? 'Domain requested: price pending; excluded from estimate.' : 'Domain registration not included.',
    'Subject to scope, cost and administrator approval. Taxes and unpriced third-party costs to confirm within the K20,000 initial quotation cap.'
  ].join('\n');
}
