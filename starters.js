(() => {
  'use strict';
  const source = document.querySelector('#starter-data'); if (!source) return;
  const starters = new Map(JSON.parse(source.textContent).map(starter => [starter.id, starter]));
  const cards = [...document.querySelectorAll('[data-starter-card]')];
  if (!cards.length) return;
  let activeId = cards[0].dataset.starterCard;
  function updateCard(card) {
    const starter = starters.get(card.dataset.starterCard);
    const selected = [...card.querySelectorAll('[data-scope-option]:checked')].map(input => input.dataset.scopeOption).filter(id => starter.options.some(option => option.id === id));
    card.querySelector('[data-starter-option-count]').textContent = `${selected.length} scope ${selected.length === 1 ? 'idea' : 'ideas'} selected`;
    const action = card.querySelector('[data-project-starter]'); action.hidden = false; action.dataset.starterOptions = selected.join(',');
    if (card.dataset.starterCard === activeId) {
      const mobileAction = document.querySelector('.mobile-contact-bar [data-open-brief]');
      if (mobileAction) { mobileAction.dataset.projectStarter = starter.id; mobileAction.dataset.starterOptions = selected.join(','); mobileAction.textContent = 'Use this outline'; }
    }
    const link = card.querySelector('[data-starter-link]'), url = new URL(link.getAttribute('href'), location.href); url.search = ''; url.searchParams.set('starter', starter.id); url.searchParams.set('scope', selected.join(',')); link.href = url.href;
    card.querySelector('[data-starter-share-url]').value = url.href;
    const options = starter.options.filter(option => selected.includes(option.id));
    card.querySelector('[data-starter-outline]').textContent = starter.objective + (options.length ? '\n\nScope ideas:\n' + options.map(option => '• ' + option.text).join('\n') : '');
  }
  function select(id) {
    if (!starters.has(id)) return;
    activeId = id;
    cards.forEach(card => { card.hidden = card.dataset.starterCard !== id; });
    document.querySelectorAll('[data-select-starter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.selectStarter === id)));
    updateCard(cards.find(card => card.dataset.starterCard === id));
  }
  cards.forEach(card => {
    card.querySelector('[data-starter-options]').hidden = false; card.querySelector('[data-starter-static-options]').hidden = true; card.querySelector('[data-copy-starter-link]').hidden = false;
    card.addEventListener('change', event => { if (event.target.matches('[data-scope-option]')) updateCard(card); });
    card.querySelector('[data-copy-starter-link]').addEventListener('click', async () => {
      const input = card.querySelector('[data-starter-share-url]'), status = card.querySelector('[data-starter-share-status]');
      try { await navigator.clipboard.writeText(input.value); status.textContent = 'Outline link copied. It contains only the starting point and scope choices.'; }
      catch { card.querySelector('[data-starter-share-fallback]').hidden = false; input.focus(); input.select(); status.textContent = 'Copy the selected link above.'; }
    });
    updateCard(card);
  });
  document.querySelector('[data-starter-navigation]').hidden = false;
  document.querySelectorAll('[data-select-starter]').forEach(button => button.addEventListener('click', () => select(button.dataset.selectStarter)));
  const requested = new URL(location.href).searchParams.get('starter'); select(starters.has(requested) ? requested : cards[0].dataset.starterCard);
})();
