import {estimate} from './estimate.mjs';

// Shared URLs contain priced selections only. Free text and contact details stay out.
/** @param {import('./types').Catalogue} catalogue @param {string} search */
export function readQuoteSelection(catalogue, search) {
  const defaults = {packageId: 'digital-starter', baseMinor: 100000, quantity: 1, addons: [], paymentPlan: 'SPLIT', domain: false};
  const params = new URLSearchParams(search);
  const selected = catalogue.packages.find(p => p.id === params.get('package') && p.visible);
  if (!selected) return {input: defaults, restored: false, invalid: params.has('package')};
  const input = {
    packageId: selected.id,
    baseMinor: params.has('base') ? Number(params.get('base')) : selected.minMinor,
    quantity: params.has('units') ? Number(params.get('units')) : 1,
    addons: params.getAll('add').map(value => {
      const [id, quantity] = value.split(':');
      return {id, quantity: Number(quantity)};
    }),
    paymentPlan: params.get('plan') || 'SPLIT',
    domain: params.get('domain') === '1',
  };
  try {
    if (search.length > 2000 || input.addons.length > catalogue.addons.length) throw Error('Invalid selection');
    estimate(catalogue, input);
    return {input, restored: params.has('plan'), invalid: false};
  } catch {
    return {input: {...defaults, packageId: selected.id, baseMinor: selected.minMinor}, restored: false, invalid: true};
  }
}

/** @param {import('./types').Catalogue} catalogue @param {import('./types').QuoteSelection} input @param {string} origin */
export function quoteSelectionUrl(catalogue, input, origin) {
  estimate(catalogue, input);
  const url = new URL('/quote/', origin);
  url.searchParams.set('package', input.packageId);
  url.searchParams.set('base', String(input.baseMinor));
  url.searchParams.set('units', String(input.quantity));
  url.searchParams.set('plan', input.paymentPlan);
  for (const addon of input.addons) url.searchParams.append('add', `${addon.id}:${addon.quantity}`);
  if (input.domain) url.searchParams.set('domain', '1');
  return url.href;
}
