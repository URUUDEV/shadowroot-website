(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const contact = { email: 'shadowrootsec@gmail.com', whatsapp: '260979501830' };
  const menuButton = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');

  function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mobileNav.hidden = true;
  }
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    mobileNav.hidden = !opening;
  });
  $$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });
  const desktopSize = window.matchMedia('(min-width: 851px)');
  desktopSize.addEventListener('change', event => { if (event.matches) closeMenu(); });

  // A restrained response to the pointer; disabled on touch and reduced motion.
  const art = $('.hero-art');
  if (window.matchMedia('(pointer: fine)').matches) {
    $('.hero').addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      art.style.setProperty('--art-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 10}px`);
      art.style.setProperty('--art-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 8}px`);
    });
    $('.hero').addEventListener('pointerleave', () => {
      art.style.setProperty('--art-x', '0px');
      art.style.setProperty('--art-y', '0px');
    });
  }

  // Keep the expertise section focused while retaining native details controls.
  $$('.service').forEach(detail => detail.addEventListener('toggle', () => {
    if (detail.open) $$('.service').forEach(other => { if (other !== detail) other.open = false; });
  }));

  if ('IntersectionObserver' in window) {
    const activeSections = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => activeSections.set(entry.target.id, entry.isIntersecting));
      const active = ['expertise', 'possibilities', 'approach', 'studio'].find(id => activeSections.get(id));
      $$('.desktop-nav a').forEach(link => {
        const isActive = link.getAttribute('href') === `#${active}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-15% 0px -55% 0px' });
    ['expertise', 'possibilities', 'approach', 'studio'].forEach(id => observer.observe(document.getElementById(id)));
  }

  const demoButton = $('#workflow-demo');
  const flowNodes = $$('[data-flow-node]');
  const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
  demoButton.addEventListener('click', async () => {
    if (demoButton.disabled) return;
    demoButton.disabled = true;
    flowNodes.forEach(node => node.classList.remove('is-running', 'is-done'));
    $('span:last-child', demoButton).textContent = 'Following the flow…';
    $('#workflow-status').textContent = 'Illustrative workflow started.';
    for (const node of flowNodes) {
      node.classList.add('is-running');
      await wait(reducedMotion.matches ? 0 : 650);
      node.classList.remove('is-running');
      node.classList.add('is-done');
    }
    $('#workflow-status').textContent = 'Concept complete: enquiry captured, organised, then ready for human review. No enquiry was sent.';
    $('span:last-child', demoButton).textContent = 'Play it again';
    demoButton.disabled = false;
  });

  const briefDialog = $('#brief-dialog');
  const privacyDialog = $('#privacy-dialog');
  const form = $('#project-form');
  let lastOpener;
  let briefText = '';

  function openDialog(dialog, opener) {
    lastOpener = opener;
    closeMenu();
    dialog.showModal();
    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
  }
  function closeDialog(dialog) { dialog.close(); }
  $$('[data-open-brief]').forEach(button => button.addEventListener('click', () => {
    $('#brief-form-view').hidden = false;
    $('#brief-result').hidden = true;
    briefDialog.setAttribute('aria-labelledby', 'brief-title');
    if (button.dataset.service) form.elements.service.value = button.dataset.service;
    openDialog(briefDialog, button);
  }));
  $$('[data-open-privacy]').forEach(button => button.addEventListener('click', () => openDialog(privacyDialog, button)));
  $$('dialog').forEach(dialog => {
    $('[data-close-dialog]', dialog).addEventListener('click', () => closeDialog(dialog));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(dialog);
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      lastOpener?.focus();
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    for (const key of Object.keys(data)) data[key] = String(data[key]).trim();
    // Native required validation allows spaces; reject those before preparing links.
    for (const key of ['name', 'message']) {
      const field = form.elements[key];
      field.setCustomValidity(data[key] ? '' : 'Please enter a few details.');
      if (!data[key]) { field.reportValidity(); return; }
    }
    briefText = [
      'Hello Shadowroot, I’d like to discuss a project.',
      '', `Name: ${data.name}`,
      ...(data.business ? [`Business: ${data.business}`] : []),
      `Email: ${data.email}`, `Interested in: ${data.service}`, '', data.message
    ].join('\n');
    $('#brief-preview').textContent = briefText;
    $('#brief-whatsapp').href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(briefText)}`;
    $('#brief-email').href = `mailto:${contact.email}?subject=${encodeURIComponent(`Project enquiry — ${data.service}`)}&body=${encodeURIComponent(briefText)}`;
    $('#brief-form-view').hidden = true;
    $('#brief-result').hidden = false;
    briefDialog.setAttribute('aria-labelledby', 'brief-result-title');
    briefDialog.scrollTop = 0;
    $('#brief-whatsapp').focus();
  });
  ['name', 'message'].forEach(name => form.elements[name].addEventListener('input', () => form.elements[name].setCustomValidity('')));
  $('#edit-brief').addEventListener('click', () => {
    $('#brief-result').hidden = true;
    $('#brief-form-view').hidden = false;
    briefDialog.setAttribute('aria-labelledby', 'brief-title');
    briefDialog.scrollTop = 0;
    form.elements.name.focus();
  });
  $('#download-brief').addEventListener('click', () => {
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shadowroot-project-brief.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $('#year').textContent = new Date().getFullYear();
})();
