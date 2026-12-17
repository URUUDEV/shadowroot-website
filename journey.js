// Local presentation controls only; no learner profiles or contact details stored.
document.querySelectorAll('[data-resource-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const group = button.closest('[role=group]');
    group.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    document.querySelectorAll('[data-resource-topic]').forEach(card => {
      card.hidden = button.dataset.resourceFilter !== 'all' && card.dataset.resourceTopic !== button.dataset.resourceFilter;
      if (!card.hidden) count++;
    });
    document.querySelector('[data-resource-count]').textContent = `${count} independent ${count === 1 ? 'resource' : 'resources'} · ${button.textContent.trim()}`;
  });
});
