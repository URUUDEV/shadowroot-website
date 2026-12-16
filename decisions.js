(() => {
  'use strict';
  const data = document.querySelector('#decision-data');
  if (!data) return;
  const catalogue = new Map(JSON.parse(data.textContent).map(service => [service.id, service]));
  const storageKey = 'shadowroot.shortlist.v1';
  let selection = [], stored = true, filter = 'all';
  const normalise = value => Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string' && catalogue.has(id)))].slice(0, 3) : [];
  function read() { let value; try { value = sessionStorage.getItem(storageKey); } catch { stored = false; return []; } try { return normalise(JSON.parse(value || '[]')); } catch { return []; } }
  selection = read();
  const announcement = document.createElement('p'); announcement.className = 'sr-only'; announcement.setAttribute('role', 'status'); announcement.setAttribute('aria-live', 'polite'); document.body.append(announcement);
  const say = message => { announcement.textContent = message; };
  function save() { try { if (selection.length) sessionStorage.setItem(storageKey, JSON.stringify(selection)); else sessionStorage.removeItem(storageKey); stored = true; } catch { stored = false; } }
  function render() {
    document.querySelectorAll('[data-shortlist-service]').forEach(button => {
      const selected = selection.includes(button.dataset.shortlistService), service = catalogue.get(button.dataset.shortlistService);
      button.hidden = false; button.setAttribute('aria-pressed', String(selected)); button.setAttribute('aria-label', `${selected ? 'Remove' : 'Add'} ${service.name} ${selected ? 'from' : 'to'} your shortlist`);
      button.querySelector('[data-shortlist-label]').textContent = selected ? 'Shortlisted' : selection.length === 3 ? 'Shortlist full' : 'Shortlist service'; button.querySelector('[data-shortlist-glyph]').textContent = selected ? '✓' : '+'; button.setAttribute('aria-label',button.querySelector('[data-shortlist-label]').textContent+': '+service.name+(selected?' — remove from shortlist':''));
    });
    document.querySelectorAll('[data-shortlist-count]').forEach(element => { element.textContent = String(selection.length); });
    document.querySelectorAll('[data-shortlist-link-count]').forEach(element => { element.textContent = selection.length ? ` (${selection.length})` : ''; });
    const mobileAction = document.querySelector('.mobile-contact-bar [data-open-brief]');
    if (mobileAction && document.body.dataset.page === 'services/compare') {
      if (selection.length) { mobileAction.setAttribute('data-use-shortlist', ''); mobileAction.textContent = 'Discuss shortlist'; }
      else { mobileAction.removeAttribute('data-use-shortlist'); mobileAction.removeAttribute('data-services'); mobileAction.removeAttribute('data-service'); mobileAction.disabled = false; mobileAction.textContent = 'Start a project'; }
    } else if (mobileAction) {
      const currentService = document.body.dataset.page?.split('/')[1]; if (catalogue.has(currentService)) mobileAction.dataset.service = currentService;
    }
    document.querySelectorAll('[data-use-shortlist]').forEach(button => { button.hidden = false; button.disabled = !selection.length; button.dataset.services = selection.join(','); button.dataset.service = selection[0] || ''; });
    const heading = document.querySelector('[data-shortlist-heading]'); if (heading) heading.textContent = selection.length ? `${selection.length} of 3 areas selected.` : 'A clearer starting point.';
    const note = document.querySelector('[data-shortlist-note]'); if (note) note.textContent = selection.length ? 'Discuss these services together, or show only your shortlist to compare their scope.' : 'Read the service scopes below. Choose up to three areas to discuss together.';
    document.querySelectorAll('[data-shortlist-storage]').forEach(element => { element.hidden = false; element.textContent = stored ? 'Only service choices are kept in this tab. Your brief and contact details are not stored.' : 'Storage is unavailable. These service choices last while this page is open.'; });
    document.querySelectorAll('[data-clear-shortlist]').forEach(button => { button.hidden = !selection.length; });
    document.querySelectorAll('[data-shortlist-pills]').forEach(container => {
      container.replaceChildren();
      selection.forEach(id => { const button = document.createElement('button'); button.type = 'button'; button.dataset.removeShortlist = id; button.className = 'shortlist-pill'; button.setAttribute('aria-label', 'Remove ' + catalogue.get(id).name + ' from shortlist'); button.textContent = catalogue.get(id).name; const mark = document.createElement('span'); mark.textContent = '×'; mark.setAttribute('aria-hidden', 'true'); button.append(mark); container.append(button); });
    });
    if (filter === 'selected' && !selection.length) filter = 'all';
    document.querySelectorAll('[data-service-filter]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.serviceFilter === filter)); if (button.dataset.serviceFilter === 'selected') button.disabled = !selection.length; });
    let count = 0;
    document.querySelectorAll('[data-compare-service]').forEach(card => { const selected = selection.includes(card.dataset.compareService); card.classList.toggle('is-shortlisted', selected); card.hidden = !(filter === 'all' || filter === 'selected' && selected || card.dataset.serviceGroup === filter); if (!card.hidden) count++; });
    const countLabel = document.querySelector('[data-comparison-count]'); if (countLabel) countLabel.textContent = `${count} ${count === 1 ? 'service' : 'services'}`;
    const grid = document.querySelector('.comparison-grid'); if (grid) grid.dataset.visibleCount = String(count);
  }
  function update(next, message, control) {
    selection = normalise(next); save(); render(); say(message);
    if (control && (!control.isConnected || control.closest('[hidden]') || control.hidden)) (document.querySelector('[data-remove-shortlist]') || document.querySelector('[data-service-filter="all"]'))?.focus();
  }
  document.querySelectorAll('[data-shortlist-service]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.shortlistService, service = catalogue.get(id); if (!service) return;
    if (selection.includes(id)) update(selection.filter(value => value !== id), service.name + ' removed from your shortlist.', button);
    else if (selection.length === 3) say('Your shortlist has three services. Remove one before adding another.');
    else update([...selection, id], service.name + ' added to your shortlist.', button);
  }));
  document.querySelectorAll('[data-shortlist-pills]').forEach(container => container.addEventListener('click', event => { const button = event.target.closest('[data-remove-shortlist]'); if (!button) return; const id = button.dataset.removeShortlist; update(selection.filter(value => value !== id), catalogue.get(id).name + ' removed from your shortlist.', button); }));
  document.querySelectorAll('[data-clear-shortlist]').forEach(button => button.addEventListener('click', () => update([], 'Your shortlist has been cleared.', button)));
  document.querySelectorAll('[data-service-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.serviceFilter; render(); say(document.querySelector('[data-comparison-count]').textContent + ' shown.'); }));
  document.querySelectorAll('[data-comparison-toolbar]').forEach(element => { element.hidden = false; });
  window.addEventListener('pageshow', event => { if (event.persisted) { selection = read(); save(); render(); } });
  save(); render();
})();
