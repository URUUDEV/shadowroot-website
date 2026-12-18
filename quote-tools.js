import {estimate} from './commercial/estimate.mjs';
import {readQuoteSelection, quoteSelectionUrl} from './commercial/quote-state.mjs';

export function installQuoteTools({root, catalogue, get, calculate, resetPackage, options, goToStep}) {
  const $ = selector => root.querySelector(selector);
  const form = root.querySelector('form');
  const selection = () => ({
    packageId: get('packageId').value,
    baseMinor: Math.round(Number(get('baseAmount').value) * 100),
    quantity: Number(get('quantity').value),
    addons: [...form.querySelectorAll('[name=addon]:checked')].map(node => ({id:node.value, quantity:Number(get('quantity-' + node.value).value)})),
    paymentPlan: get('paymentPlan').value,
    domain: get('domain').checked,
  });

  function update() {
    $('[data-share-result]').hidden = true;
    $('[data-copy-status]').textContent = '';
    for (const checkbox of form.querySelectorAll('[name=addon]')) get('quantity-' + checkbox.value).disabled = !checkbox.checked;
    $('[data-quote-requirements]').textContent = get('requirements').value.trim() || 'Add your business goal in step 3.';
    let result;
    try { result = estimate(catalogue, selection()); } catch { /* Original calculator supplies the validation message. */ }
    for (const selector of ['[data-share-estimate]', '[data-print-estimate]']) $(selector).disabled = !result;
    if (!result) return;
    $('[data-review-scope]').textContent = result.selected.scope;
  }

  root.querySelectorAll('[data-quote-jump]').forEach(button => button.addEventListener('click', () => goToStep(Number(button.dataset.quoteJump))));
  $('[data-share-estimate]').addEventListener('click', async () => {
    const field = $('[data-share-link]');
    field.value = quoteSelectionUrl(catalogue, selection(), location.origin);
    $('[data-share-result]').hidden = false;
    try {
      await navigator.clipboard.writeText(field.value);
      $('[data-copy-status]').textContent = 'Selection link copied. Written requirements and contact details are not included.';
    } catch {
      field.focus(); field.select();
      $('[data-copy-status]').textContent = 'Copy the selection link below. Written requirements and contact details are not included.';
    }
  });
  $('[data-print-estimate]').addEventListener('click', () => {
    update();
    const result = estimate(catalogue, selection()), print = selector => document.querySelector(selector);
    print('[data-print-package]').textContent = result.selected.name;
    print('[data-print-scope]').textContent = result.selected.scope;
    print('[data-print-total]').textContent = format(result.totalMinor);
    print('[data-print-plan]').textContent = result.plan.name;
    print('[data-print-lines]').replaceChildren();
    for (const line of result.lines) {
      const row = document.createElement('tr');
      for (const value of [line.name, ({ONCE:'Once-off',MONTHLY:'Monthly',ANNUAL:'Annual',HOURLY:'Hourly'})[line.billing], format(line.amountMinor)]) {
        const cell = document.createElement('td'); cell.textContent = value; row.append(cell);
      }
      print('[data-print-lines]').append(row);
    }
    print('[data-print-payments]').replaceChildren();
    for (const part of result.instalments) {
      const item = document.createElement('li'); item.textContent = `${part.label}: ${format(part.amountMinor)}`;
      print('[data-print-payments]').append(item);
    }
    if (!result.instalments.length) print('[data-print-payments]').textContent = 'Custom milestones and due dates to agree with an administrator.';
    print('[data-print-renewals]').textContent = 'Later renewals: ' + (result.renewals.map(line => `${line.name} ${format(line.amountMinor)} / ${periodLabel(line.billing)}`).join('; ') || 'none selected.');
    print('[data-print-domain]').textContent = selection().domain ? 'Domain requested; cost to confirm and excluded from this estimate.' : 'Domain registration is not included.';
    document.querySelector('[data-print-requirements]').textContent = get('requirements').value.trim() || 'To discuss with the Shadowroot team.';
    document.querySelector('[data-print-estimate-date]').textContent = new Intl.DateTimeFormat('en-ZM', {dateStyle:'long', timeZone:'Africa/Lusaka'}).format(new Date());
    document.body.classList.add('printing-estimate');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-estimate'));
  form.addEventListener('input', update);
  form.addEventListener('change', update);

  const initial = readQuoteSelection(catalogue, location.search), input = initial.input;
  get('category').value = catalogue.packages.find(p => p.id === input.packageId).category;
  options(); get('packageId').value = input.packageId; resetPackage();
  get('baseAmount').value = String(input.baseMinor / 100);
  get('quantity').value = String(input.quantity); get('paymentPlan').value = input.paymentPlan;
  get('domain').checked = input.domain;
  for (const addon of input.addons) {
    [...form.querySelectorAll('[name=addon]')].find(node => node.value === addon.id).checked = true;
    get('quantity-' + addon.id).value = String(addon.quantity);
  }
  if (initial.invalid) $('[data-quote-notice]').textContent = 'Some shared settings could not be used. Review the current starting scope and prices.';
  else if (initial.restored) $('[data-quote-notice]').textContent = 'Shared selections loaded at current prices. Add your own requirements before enquiring.';
  $('[data-quote-breakdown]').open = !matchMedia('(max-width:700px)').matches;
  calculate(); update();
}

const format = minor => new Intl.NumberFormat('en-ZM', {style:'currency', currency:'ZMW'}).format(minor / 100);
const periodLabel = billing => ({ONCE:'once-off',MONTHLY:'month',ANNUAL:'year',HOURLY:'hour'})[billing];
