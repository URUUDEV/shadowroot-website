/*
 * Shadowroot website adaptations of React Bits SpotlightCard, ShinyText,
 * BlurText and GlareHover. Copyright (c) 2026 David Haz.
 * MIT + Commons Clause: assets/react-bits-license.txt.
 * Source snapshot c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3.
 * Integrated website enhancements, not a standalone component distribution.
 */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const precise = matchMedia('(hover: hover) and (pointer: fine)');
  const connection = navigator.connection;
  const constrained = () => Boolean(connection?.saveData) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4);
  const canMove = () => !reduced.matches && !constrained() && !document.hidden;
  const animations = new Map();
  const surfaces = [];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const decorate = className => { const element = document.createElement('span'); element.className = className; element.setAttribute('aria-hidden', 'true'); return element; };
  function animate(element, keyframes, options, kind) {
    if (!canMove() || !element.animate) return null;
    const animation = element.animate(keyframes, options);
    animations.set(animation, { element, kind });
    animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
    return animation;
  }
  // SpotlightCard's soft falloff, retaining its smoothstep/Gaussian blend.
  function falloff(color, softness) {
    const soft = clamp(softness, 0, 1);
    const core = (1 - soft) ** 1.5 * 0.85;
    const stop = (alpha, at) => `color-mix(in srgb, ${color} ${(alpha * 100).toFixed(2)}%, transparent) ${(at * 100).toFixed(2)}%`;
    const list = [stop(1, 0)];
    for (let i = 0; i <= 14; i++) {
      const t = core + ((1 - core) * i) / 14;
      const g = (t - core) / (1 - core);
      const smooth = 1 - g * g * (3 - 2 * g);
      const glow = Math.exp(-4.6 * g * g) * (1 - g ** 6);
      list.push(stop(smooth + (glow - smooth) * soft, t));
    }
    return list.join(', ');
  }
  const fillStops = falloff('#50e8dc', 0.7), edgeStops = falloff('#a5fff4', 1);
  document.querySelectorAll('.capability:not(.capability-academy), .finder-result, .experience-preferences, .compare-service, .project-starter-card').forEach(root => {
    root.classList.add('rb-surface');
    const light = decorate('rb-decoration rb-light'), edge = decorate('rb-decoration rb-edge');
    root.append(light, edge);
    const state = { x: 0, y: 0, tx: 0, ty: 0, presence: 0, target: 0, frame: 0, last: 0 };
    function stop() { cancelAnimationFrame(state.frame); state.frame = 0; state.target = 0; state.presence = 0; light.style.opacity = '0'; edge.style.opacity = '0'; }
    function tick(now) {
      state.frame = 0;
      if (!canMove() || !precise.matches || !root.isConnected) { stop(); return; }
      const dt = Math.min(0.05, Math.max(0.001, (now - state.last) / 1000)); state.last = now;
      const smoothing = 1 - Math.exp(-dt / 0.075);
      state.x += (state.tx - state.x) * smoothing; state.y += (state.ty - state.y) * smoothing;
      state.presence += (state.target - state.presence) * (1 - Math.exp(-dt / (state.target ? 0.1 : 0.24)));
      light.style.background = `radial-gradient(circle 250px at ${state.x.toFixed(1)}px ${state.y.toFixed(1)}px, ${fillStops})`;
      edge.style.background = `radial-gradient(circle 155px at ${state.x.toFixed(1)}px ${state.y.toFixed(1)}px, ${edgeStops})`;
      light.style.opacity = String(state.presence * 0.105); edge.style.opacity = String(state.presence * 0.75);
      if (Math.abs(state.tx - state.x) > 0.2 || Math.abs(state.ty - state.y) > 0.2 || Math.abs(state.target - state.presence) > 0.002) state.frame = requestAnimationFrame(tick);
    }
    function wake() { if (!state.frame) { state.last = performance.now(); state.frame = requestAnimationFrame(tick); } }
    root.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !canMove() || !precise.matches) return;
      const bounds = root.getBoundingClientRect(); state.tx = event.clientX - bounds.left; state.ty = event.clientY - bounds.top;
      if (!state.presence) { state.x = state.tx; state.y = state.ty; }
      state.target = 1; wake();
    }, { passive: true });
    root.addEventListener('pointerleave', () => { state.target = 0; if (state.presence > 0) wake(); });
    root.addEventListener('pointercancel', stop);
    root.addEventListener('focusout', () => { if (!root.matches(':hover')) stop(); });
    surfaces.push({ root, stop });
  });
  // ShinyText's gamma-correct colour blend and smoothstep band, fitted to a
  // short native background-position animation rather than a permanent loop.
  function blend(from, to, amount) {
    const channels = from.map((value, index) => Math.round(Math.pow(Math.pow(value / 255, 2.2) * (1 - amount) + Math.pow(to[index] / 255, 2.2) * amount, 1 / 2.2) * 255));
    return `rgb(${channels.join(' ')})`;
  }
  const shiny = document.querySelector('.hero:not([data-cinematic]) .word-evolve');
  if (shiny && CSS.supports('background-clip', 'text')) {
    const stops = [[0, 0], [30, 0], [40, 0.2], [46, 0.65], [50, 1], [54, 0.65], [60, 0.2], [70, 0], [100, 0]];
    shiny.style.backgroundImage = `linear-gradient(112deg, ${stops.map(([at, value]) => `${blend([80, 232, 220], [242, 255, 255], value * value * (3 - 2 * value))} ${at}%`).join(', ')})`;
    shiny.classList.add('rb-shiny'); shiny.dataset.shine = 'ready';
  }
  const headline = document.querySelector('.hero:not([data-cinematic]) .hero-copy h1, .page-masthead h1');
  const pieces = headline ? [...headline.querySelectorAll('.hero-word')] : [];
  const revealPieces = pieces.length ? pieces : headline ? [headline] : [];
  let headlinePlayed = false, shinePlayed = false;
  function playHeadline() {
    if (headlinePlayed || !canMove()) return;
    headlinePlayed = true; document.body.dataset.reactbits = 'enhanced';
    revealPieces.forEach((piece, index) => animate(piece, [
      { filter: 'blur(6px)', opacity: 0.2, transform: 'translateY(14px)', offset: 0 },
      { filter: 'blur(3px)', opacity: 0.6, transform: 'translateY(-1.4px)', offset: 0.5 },
      { filter: 'blur(0px)', opacity: 1, transform: 'translateY(0px)', offset: 1 },
    ], { duration: 620, delay: index * 110, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'none' }, 'headline'));
    if (shiny && !shinePlayed) {
      shinePlayed = true;
      animate(shiny, [{ backgroundPosition: '160% 0' }, { backgroundPosition: '-60% 0' }], { delay: 750, duration: 1800, iterations: 2, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'none' }, 'shine');
    }
  }
  if (headline) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) playHeadline();
        for (const [animation, record] of animations) if (record.kind === 'shine') {
          if (!entry.isIntersecting && animation.playState === 'running') animation.pause();
          else if (entry.isIntersecting && canMove() && animation.playState === 'paused') animation.play();
        }
      }), { threshold: 0.1 }); observer.observe(headline);
    } else playHeadline();
  }
  document.querySelectorAll('.product-preview-window').forEach(window => {
    const glare = decorate('rb-glare'), band = decorate('rb-glare-band'); glare.append(band); window.append(glare);
    let sweep;
    window.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !precise.matches || !canMove() || sweep?.playState === 'running') return;
      sweep = animate(band, [
        { transform: 'translateX(0) rotate(-24deg)', opacity: 0 },
        { transform: 'translateX(200%) rotate(-24deg)', opacity: 0.12, offset: 0.5 },
        { transform: 'translateX(420%) rotate(-24deg)', opacity: 0 },
      ], { duration: 850, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'none' }, 'glare');
    }, { passive: true });
  });
  function resetMotion() {
    surfaces.forEach(surface => surface.stop());
    for (const animation of animations.keys()) animation.cancel();
    animations.clear();
  }
  reduced.addEventListener('change', resetMotion); precise.addEventListener('change', resetMotion);
  connection?.addEventListener?.('change', resetMotion);
  document.addEventListener('visibilitychange', () => { if (document.hidden) resetMotion(); });
  window.addEventListener('pagehide', resetMotion); window.addEventListener('beforeprint', resetMotion);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) surfaces.find(surface => surface.root === entry.target)?.stop(); }));
    surfaces.forEach(surface => observer.observe(surface.root));
  }
})();
