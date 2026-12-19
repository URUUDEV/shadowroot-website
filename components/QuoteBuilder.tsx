'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import catalogue from '../commercial/catalogue.json';
import {money} from '../commercial/estimate.mjs';
import {amountToMinor, billingLabel, categoryLabel, estimateSummary, resolvePayment, serviceForCategory} from '../commercial/quote-flow.mjs';
import {readQuoteSelection, quoteSelectionUrl} from '../commercial/quote-state.mjs';
import type {QuoteSelection} from '../commercial/types';

const steps = ['Scope', 'Extras', 'Payment', 'Review'];
const period = (billing:string) => billingLabel[billing as keyof typeof billingLabel];
const categories = [...new Set(catalogue.packages.filter(item => item.visible).map(item => item.category))];
type Draft = Omit<QuoteSelection, 'baseMinor'|'quantity'> & {base:string;quantity:string};
const selectionOf = (draft:Draft):QuoteSelection => ({...draft, baseMinor:amountToMinor(draft.base), quantity:Number(draft.quantity)});
const toDraft = (input:QuoteSelection):Draft => ({...input, base:String(input.baseMinor / 100), quantity:String(input.quantity)});
const subscribeSearch = (notify:()=>void) => {window.addEventListener('popstate', notify); return () => window.removeEventListener('popstate', notify);};
const subscribeReady = (notify:()=>void) => {document.addEventListener('shadowroot-ready', notify); return () => document.removeEventListener('shadowroot-ready', notify);};
const getSearch = () => location.search;
const getReady = () => document.documentElement.dataset.publicRuntime === 'ready';
const emptySearch = () => '';
const notReady = () => false;

export function QuoteBuilder() {
  const search = useSyncExternalStore(subscribeSearch, getSearch, emptySearch);
  const ready = useSyncExternalStore(subscribeReady, getReady, notReady);
  return <QuoteConfigurator key={search} search={search} ready={ready}/>;
}

function QuoteConfigurator({search, ready}:{search:string;ready:boolean}) {
  const initial = readQuoteSelection(catalogue, search);
  const [draft, setDraft] = useState<Draft>(() => toDraft(initial.input));
  const [goal, setGoal] = useState('');
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [notice, setNotice] = useState(initial.invalid ? 'Some shared settings could not be used. Review the starting scope and current prices.' : initial.restored ? 'Shared selections loaded at current prices. Add your business goal before enquiring.' : '');
  const [stepError, setStepError] = useState('');
  const [toolStatus, setToolStatus] = useState('');
  const [shareLink, setShareLink] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const progress = useRef<HTMLParagraphElement>(null);
  const lastStep = useRef(0);
  const selected = catalogue.packages.find(item => item.id === draft.packageId)!;
  const selection = selectionOf(draft);
  const resolution = resolvePayment(catalogue, selection);
  const result = resolution.result;
  const summary = result ? estimateSummary(catalogue, resolution.input) : '';

  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    progress.current?.focus({preventScroll:true});
    progress.current?.scrollIntoView({block:'start', behavior:'instant'});
  }, [step]);
  useEffect(() => {
    const finish = () => document.body.classList.remove('printing-estimate');
    window.addEventListener('afterprint', finish);
    return () => {window.removeEventListener('afterprint', finish); finish();};
  }, []);

  function update(patch:Partial<Draft>) {
    const next = {...draft, ...patch};
    const resolved = resolvePayment(catalogue, selectionOf(next));
    setDraft(resolved.changed ? {...next, paymentPlan:resolved.input.paymentPlan} : next);
    setNotice(resolved.changed ? 'The previous payment plan is unavailable for this scope. Split payments are selected; review your preference.' : '');
    setStepError(''); setShareLink(''); setToolStatus('');
  }
  function choosePackage(id:string) {
    const item = catalogue.packages.find(item => item.id === id && item.visible);
    if (item) update({packageId:id, base:String(item.minMinor / 100), quantity:'1'});
  }
  function validateCurrent() {
    const panel = form.current?.querySelector(`[data-quote-step="${step}"]`);
    for (const field of panel?.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>('input, select, textarea') || []) {
      if (field.disabled) continue;
      field.setCustomValidity(field.required && !field.value.trim() ? 'Please add the required details.' : '');
      if (!field.reportValidity()) return false;
    }
    if (step > 0 && !result) {setStepError(resolution.error); return false;}
    return true;
  }
  function go(target:number) {
    if (target > step && !validateCurrent()) return;
    if (target > step && target > 1 && !result) {setStepError(resolution.error); return;}
    setStepError(''); setStep(target); setFurthest(Math.max(furthest, target));
  }
  function requestQuote() {
    if (!result || !ready) return;
    if (goal.trim().length < 10) {go(0); setStepError('Add a short business goal before continuing.'); return;}
    document.dispatchEvent(new CustomEvent('shadowroot-quote', {detail:{summary, requirements:goal.trim(), totalMinor:result.totalMinor, service:serviceForCategory[selected.category as keyof typeof serviceForCategory], packageName:selected.name}}));
  }
  async function share() {
    if (!result) return;
    const url = quoteSelectionUrl(catalogue, resolution.input, location.origin);
    setShareLink(url);
    try {await navigator.clipboard.writeText(url); setToolStatus('Selection link copied. Your written goal and contact details are excluded.');}
    catch {setToolStatus('Copy the selection link below. Your written goal and contact details are excluded.');}
  }
  async function copy() {
    try {await navigator.clipboard.writeText(summary + '\nBusiness goal: ' + (goal.trim() || 'To discuss.')); setToolStatus('Estimate copied.');}
    catch {setToolStatus('Copy is unavailable. You can print or save the estimate instead.');}
  }

  return <>
    <section className="section-shell commercial-section quote-experience" aria-label="Project estimate builder">
      <div className="quote-mobile-total" role="status" aria-live="polite"><span>Initial estimate <small>Subject to team approval</small></span><strong>{result ? money(result.totalMinor) : 'Check scope'}</strong></div>
      <div className="quote-layout quote-react" data-quote-builder data-quote-engine="react">
        <div className="quote-workspace">
          <nav className="quote-step-nav" aria-label="Estimate steps"><ol>{steps.map((label, index) => <li key={label}><button type="button" disabled={index > furthest} aria-current={index === step ? 'step' : undefined} onClick={() => go(index)}><span aria-hidden="true">{index + 1}</span>{label}</button></li>)}</ol></nav>
          <p className="quote-progress" ref={progress} tabIndex={-1} data-quote-progress>Step {step + 1} of 4 · {steps[step]}</p>
          <p className="quote-notice" role="status">{notice}</p>
          <form id="quote-config" ref={form} method="post" action="/api/submissions" noValidate onSubmit={event => {event.preventDefault(); if (step < 3) go(step + 1);}}>
            <fieldset data-quote-step="0" hidden={step !== 0}>
              <legend>A starting point for your business.</legend>
              <div className="quote-field-pair"><label>Service area<select name="category" value={selected.category} onChange={event => {const first = catalogue.packages.find(item => item.category === event.target.value && item.visible); if (first) choosePackage(first.id);}}>{categories.map(category => <option key={category} value={category}>{categoryLabel[category as keyof typeof categoryLabel]}</option>)}</select></label>
                <label>Starting package<select name="packageId" value={draft.packageId} onChange={event => choosePackage(event.target.value)}>{catalogue.packages.filter(item => item.visible && item.category === selected.category).map(item => <option key={item.id} value={item.id}>{item.name} · {money(item.minMinor)}{item.maxMinor !== item.minMinor ? '+' : ''}</option>)}</select></label></div>
              <p className="quote-scope" data-package-scope>{selected.scope}</p>
              <details className="quote-scope-adjustment" open={selected.minMinor !== selected.maxMinor || draft.quantity !== '1'}><summary>Budget &amp; units <span>{money(selected.minMinor)}{selected.maxMinor !== selected.minMinor ? '–' + money(selected.maxMinor) : ''} / {period(selected.billing)}</span></summary>
                <div className="quote-field-pair"><label>{selected.minMinor === selected.maxMinor ? 'Fixed package rate (ZMW)' : 'Base package budget (ZMW)'}<input name="baseAmount" type="number" value={draft.base} min={selected.minMinor / 100} max={selected.maxMinor / 100} step="0.01" required readOnly={selected.minMinor === selected.maxMinor} onChange={event => update({base:event.target.value})}/></label>
                  <label>{selected.billing === 'HOURLY' ? 'Hours' : draft.packageId === 'managed-email' ? 'Mailboxes' : 'Initial units'}<input name="quantity" type="number" value={draft.quantity} min="1" max="100" step="1" required onChange={event => update({quantity:event.target.value})}/></label></div>
                <p className="commercial-note">Units multiply the base rate. Recurring services include one billing period per unit; later renewals remain separate.</p>
              </details>
              <label>Your business goal<textarea name="requirements" rows={3} minLength={10} maxLength={700} value={goal} required placeholder="What should this help your business or customers do?" onChange={event => {event.target.setCustomValidity(''); setGoal(event.target.value); setStepError('');}} aria-describedby="quote-goal-help"/></label>
              <p className="commercial-note" id="quote-goal-help">A short explanation is enough. This carries into your enquiry, so you only write it once.</p>
            </fieldset>
            <fieldset data-quote-step="1" hidden={step !== 1}>
              <legend>Add only what you need.</legend>
              <p className="commercial-note">All extras are optional. Recurring extras include their first period in the initial total.</p>
              <div className="quote-addons">{catalogue.addons.map(addon => {const choice = draft.addons.find(item => item.id === addon.id); return <div key={addon.id}><label><input type="checkbox" name="addon" value={addon.id} checked={Boolean(choice)} onChange={event => update({addons:event.target.checked ? [...draft.addons, {id:addon.id, quantity:1}] : draft.addons.filter(item => item.id !== addon.id)})}/><span>{addon.name}<small>{money(addon.unitMinor)} / {period(addon.billing)}</small></span></label><label className="addon-quantity">Units<input name={'quantity-' + addon.id} type="number" min="1" max="100" step="1" required={Boolean(choice)} disabled={!choice} value={choice?.quantity ?? 1} aria-label={addon.name + ' quantity'} onChange={event => update({addons:draft.addons.map(item => item.id === addon.id ? {...item, quantity:Number(event.target.value)} : item)})}/></label></div>;})}</div>
              <label className="quote-domain"><input type="checkbox" name="domain" checked={draft.domain} onChange={event => update({domain:event.target.checked})}/> Include a domain registration enquiry</label>
              <p className="commercial-note">Domain pricing is confirmed separately and is excluded from this estimate. Initial quotations, including agreed extras and costs, must stay within K500–K20,000.</p>
            </fieldset>
            <fieldset data-quote-step="2" hidden={step !== 2}>
              <legend>A payment plan that fits.</legend>
              <div className="quote-plan-options">{catalogue.paymentPlans.map(plan => {const eligible = Boolean(result && result.totalMinor >= plan.minimumMinor); return <label className="quote-plan-option" key={plan.id}><input type="radio" name="paymentPlan" value={plan.id} checked={resolution.input.paymentPlan === plan.id} disabled={!eligible} onChange={() => update({paymentPlan:plan.id})}/><span>{plan.name}<small>{!eligible ? 'Available from ' + money(plan.minimumMinor) : plan.id === 'EXTENDED' ? 'Administrator approval and signed agreement required.' : 'Final milestones and dates agreed in your quotation.'}</small></span></label>;})}
                {selected.category === 'enterprise' ? <label className="quote-plan-option"><input type="radio" name="paymentPlan" checked={draft.paymentPlan === 'CUSTOM'} onChange={() => update({paymentPlan:'CUSTOM'})}/><span>Custom enterprise milestones<small>To agree with an administrator.</small></span></label> : null}
              </div>
              <p className="commercial-note">No payment is taken here. Payment instructions are provided privately with an official invoice.</p>
            </fieldset>
            <fieldset data-quote-step="3" hidden={step !== 3}>
              <legend>Your plan, ready to discuss.</legend>
              <div className="quote-review-section"><div><h3>Starting scope</h3><button className="inline-button" type="button" onClick={() => go(0)}>Edit scope</button></div><p>{selected.name} · {selected.scope}</p><h3>Your business goal</h3><p className="quote-written-goal">{goal}</p></div>
              <div className="quote-review-section"><div><h3>Extras &amp; payment</h3><button className="inline-button" type="button" onClick={() => go(1)}>Edit extras</button><button className="inline-button" type="button" onClick={() => go(2)}>Edit payment</button></div><p>{result?.lines.slice(1).map(line => line.name).join(', ') || 'No priced extras selected.'}{draft.domain ? ' Domain quote requested.' : ''}</p><p>{result?.plan.name}</p></div>
              <p className="commercial-note">Your selections and goal carry into the enquiry. Add contact details, review your brief and choose how to send. The team approves the final scope, costs and terms separately.</p>
              <button className="button button-lime" type="button" data-quote-enquiry disabled={!ready || !result} onClick={requestQuote}>{ready ? 'Continue to enquiry' : 'Preparing enquiry…'} <span aria-hidden="true">↗</span></button>
              {!ready ? <p className="commercial-note">If the form does not become available, email shadowrootsec@gmail.com.</p> : null}
            </fieldset>
            <p className="quote-validation" role="status" aria-live="polite" data-quote-error>{stepError || resolution.error}</p>
            <div className="quote-navigation">{step > 0 ? <button type="button" className="button button-outline" data-quote-back onClick={() => go(step - 1)}>Back</button> : null}{step < 3 ? <button type="submit" className="button button-lime" data-quote-next>{step === 0 ? 'Choose extras' : step === 1 ? 'Choose payment' : 'Review estimate'} <span aria-hidden="true">→</span></button> : null}</div>
          </form>
          <p role="status" aria-live="polite" data-quote-transfer/>
          <p className="quote-exit">Prefer to talk it through? <a href="/start-a-project/">Start a direct enquiry ↗</a></p>
          <noscript><p>The estimate needs JavaScript. Email shadowrootsec@gmail.com or chat on WhatsApp at +260 979 501 830.</p></noscript>
        </div>
        <aside className="quote-summary" aria-labelledby="estimate-summary">
          <span className="eyebrow">INDICATIVE · ZMW</span><h2 id="estimate-summary">Your project estimate</h2><p data-quote-name>{selected.name}</p>
          <strong className="quote-total" data-quote-total aria-live="polite" aria-atomic="true">{result ? money(result.totalMinor) : 'Adjust scope'}</strong>
          <p className="commercial-note">Initial combined estimate. Subject to team approval.</p>
          <details className="quote-breakdown"><summary>See costs, payments &amp; renewals</summary>
            <ul data-quote-lines>{result?.lines.map((line, index) => <li key={index}><span>{line.name} · {period(line.billing)}</span><strong>{money(line.amountMinor)}</strong></li>)}</ul>
            <h3>Payment preference</h3><p>{result?.plan.name}</p><ol className="payment-timeline" data-quote-instalments>{result?.instalments.map(part => <li key={part.label}>{part.label}<strong>{money(part.amountMinor)}</strong></li>)}</ol>
            {result && !result.instalments.length ? <p className="commercial-note">Custom milestones and due dates to agree.</p> : null}
            <p className="commercial-note" data-quote-renewals>{result?.renewals.length ? 'Later renewals: ' + result.renewals.map(line => line.name + ' ' + money(line.amountMinor) + ' / ' + period(line.billing)).join('; ') : 'No recurring renewals selected.'}</p>
          </details>
          {draft.domain ? <p className="commercial-note">Domain price pending; excluded from this estimate.</p> : null}
          <p className="commercial-note">Taxes and unpriced third-party costs need confirmation within the K20,000 initial quotation cap. No payment is collected here.</p>
          <div className="quote-tools"><button type="button" disabled={!result} data-print-estimate onClick={() => {document.body.classList.add('printing-estimate'); window.print();}}>Print / save PDF <span aria-hidden="true">↗</span></button><button type="button" disabled={!result} data-share-estimate onClick={() => void share()}>Share selections <span aria-hidden="true">↗</span></button><button type="button" disabled={!result} data-copy-estimate onClick={() => void copy()}>Copy estimate text</button></div>
          {shareLink ? <div data-share-result><label className="share-link-label">Selection link<input data-share-link readOnly type="url" value={shareLink} onFocus={event => event.target.select()}/></label><p className="commercial-note">Only priced selections are shared. Written goals and contact details stay out. Current prices apply when opened.</p></div> : null}
          <p role="status" aria-live="polite" data-copy-status>{toolStatus}</p>
        </aside>
      </div>
    </section>
    <article className="estimate-print-sheet" aria-label="Printable indicative estimate"><header><div><strong>SHADOWROOT</strong><p>SECURITY TECHNOLOGY</p></div><div><h2 className="estimate-print-title">Project estimate</h2><p>INDICATIVE · ZMW · Catalogue v{catalogue.version}</p></div></header>
      <div className="estimate-print-overview"><div><p>YOUR STARTING POINT</p><h2>{selected.name}</h2><p>{selected.scope}</p></div><div><p>INITIAL ESTIMATE</p><strong>{result ? money(result.totalMinor) : 'Adjust scope'}</strong></div></div>
      <table className="estimate-print-lines"><thead><tr><th>Description</th><th>Billing</th><th>Amount</th></tr></thead><tbody>{result?.lines.map((line, index) => <tr key={index}><td>{line.name}</td><td>{period(line.billing)}</td><td>{money(line.amountMinor)}</td></tr>)}</tbody></table>
      <section><h2>Payment preference</h2><p>{result?.plan.name}</p><ol>{result?.instalments.map(part => <li key={part.label}>{part.label}: {money(part.amountMinor)}</li>)}</ol>{result && !result.instalments.length ? <p>Custom milestones and due dates to agree.</p> : null}<p>Later renewals: {result?.renewals.map(line => line.name + ' ' + money(line.amountMinor) + ' / ' + period(line.billing)).join('; ') || 'none selected.'}</p><p>{draft.domain ? 'Domain requested; price pending and excluded.' : 'Domain registration not included.'}</p></section>
      <section><h2>Your business goal</h2><p>{goal.trim() || 'To discuss with the Shadowroot team.'}</p></section>
      <footer><p>shadowrootsec@gmail.com · +260 979 501 830</p><p>A planning estimate, not an invoice or approved quotation. Scope, taxes, unpriced third-party costs, availability and terms need administrator approval within the K20,000 initial quotation cap. Agree these before any work or payment.</p></footer>
    </article>
  </>;
}
