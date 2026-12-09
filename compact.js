(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const constrained = navigator.connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
  const lock = () => document.body.classList.toggle('dialog-open', Boolean(document.querySelector('dialog[open]')) || !document.querySelector('#mobile-nav').hidden);
  document.querySelectorAll('[data-product-preview]').forEach(preview => {
    const dialog = preview.querySelector('.asset-dialog');
    const opener = preview.querySelector('[data-open-asset]');
    const captions = {
      studio: 'Desktop customisation concept. Product in development; sample prices and dates are illustrative.',
      mobile: 'Mobile journey concept: choosing, personalising and reviewing a print order. Product in development.',
      full: 'The complete supplied design board. Inspect the full-size design to read individual screens.',
    };
    preview.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
      const view = button.dataset.preview;
      if (!Object.hasOwn(captions, view)) return;
      preview.dataset.previewView = view;
      preview.querySelectorAll('[data-preview]').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
      preview.querySelector('[data-preview-caption]').textContent = captions[view];
      const window = preview.querySelector('.product-preview-window');
      window.classList.remove('motion-enter');
      if (!reduced.matches && !constrained) requestAnimationFrame(() => window.classList.add('motion-enter'));
    }));
    opener.addEventListener('click', () => { dialog.showModal(); lock(); dialog.querySelector('[data-close-asset]').focus(); });
    dialog.querySelector('[data-close-asset]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { lock(); opener.focus({ preventScroll: true }); });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
  // Content is visible by default. Enhance only below-fold items and always
  // release them on motion-preference changes or keyboard focus.
  if (!('IntersectionObserver' in window) || constrained || reduced.matches) return;
  const pending = new Set();
  const reveal = element => { element.classList.remove('is-pending'); pending.delete(element); };
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { reveal(entry.target); observer.unobserve(entry.target); }
  }), { rootMargin: '0px 0px 50px 0px', threshold: 0.05 });
  document.querySelectorAll('main .section-intro, main .capability, main .lab-row, main .process-grid article').forEach(element => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('compact-reveal', 'is-pending'); pending.add(element); observer.observe(element);
    element.addEventListener('focusin', () => { reveal(element); observer.unobserve(element); }, { once: true });
  });
  reduced.addEventListener('change', event => { if (event.matches) { pending.forEach(reveal); observer.disconnect(); } });
  window.addEventListener('beforeprint', () => { pending.forEach(reveal); observer.disconnect(); });
})();
