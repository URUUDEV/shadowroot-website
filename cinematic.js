/* Original Shadowroot cinematic scene: no video, WebGL, external services or tracking. */
(() => {
  'use strict';
  const scenes = [...document.querySelectorAll('[data-cinematic]')];
  if (!scenes.length) return;
  const controls = [...document.querySelectorAll('[data-scene-toggle]')];
  let requested = true;
  controls.forEach(button => button.addEventListener('click', () => {
    requested = !requested;
    document.dispatchEvent(new Event('shadowroot-motion-change'));
  }));
  scenes.forEach(initScene);
  function initScene(hero) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width: 701px) and (hover: hover) and (pointer: fine)');
  const connection = navigator.connection;
  const constrained = () => Boolean(connection?.saveData) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4);
  const allowed = () => !reduced.matches && !constrained() && typeof hero.animate === 'function';
  const animations = new Map();
  const initialBox = hero.getBoundingClientRect();
  let inView = initialBox.bottom > 0 && initialBox.top < innerHeight, introPlayed = false, frame = 0, pointerX = 0, pointerY = 0, active = false, printing = false;
  function track(element, keyframes, options, kind) {
    if (!element?.animate) return;
    const animation = element.animate(keyframes, options);
    animations.set(animation, kind);
    if (kind === 'intro') animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
    if (!active) animation.pause();
    return animation;
  }
  function cancelIntro() {
    for (const [animation, kind] of animations) if (kind === 'intro') { animation.cancel(); animations.delete(animation); }
  }
  function buildAmbient() {
    if (hero.dataset.sceneKind === 'chapter') return;
    if (animations.size) return;
    hero.querySelectorAll('[data-scene-haze]').forEach((layer, index) => {
      if (!desktop.matches && index > 0) return;
      track(layer, [{ transform: 'translate3d(-16px,0,0) scale(.97)', opacity: .45 }, { transform: 'translate3d(22px,15px,0) scale(1.06)', opacity: .8 }], { duration: desktop.matches ? 16000 + index * 3000 : 19000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }, 'ambient');
    });
    const beam = hero.querySelector('[data-scene-light]');
    track(beam, [{ transform: 'rotate(-32deg) translateX(-16px)', opacity: .35 }, { transform: 'rotate(-25deg) translateX(22px)', opacity: .75 }], { duration: 20000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }, 'ambient');
    hero.querySelectorAll('[data-scene-signal]').forEach((path, index) => {
      if (!desktop.matches && index > 2) return;
      track(path, [{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .88, opacity: .55, offset: .18 }, { strokeDashoffset: .18, opacity: .45, offset: .78 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 7200 + index * 330, delay: index * 850, iterations: Infinity, easing: 'linear' }, 'ambient');
    });
    if (desktop.matches) track(hero.querySelector('[data-scene-rim]'), [{ opacity: .2 }, { opacity: .65 }, { opacity: .2 }], { duration: 11000, iterations: Infinity, easing: 'ease-in-out' }, 'ambient');
    if (desktop.matches) track(hero.querySelector('[data-scene-panorama]'), [{ scale: '1.08' }, { scale: '1.12' }], { duration: 24000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }, 'ambient');
  }
  function intro() {
    if (introPlayed || !active) return;
    introPlayed = true;
    const easing = 'cubic-bezier(.2,.7,.2,1)';
    track(hero.querySelector('.cinema-sculpture'), [{ opacity: .5, scale: '.975' }, { opacity: 1, scale: '1' }], { duration: 1800, easing, fill: 'none' }, 'intro');
    hero.querySelectorAll('.hero-word').forEach((word, index) => track(word, [{ opacity: .5, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 760, delay: 350 + index * 150, easing, fill: 'none' }, 'intro'));
    track(hero.querySelector('.hero-copy>p'), [{ opacity: .6, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 700, delay: 800, easing, fill: 'none' }, 'intro');
  }
  function resetPan() {
    cancelAnimationFrame(frame); frame = 0; pointerX = 0; pointerY = 0;
    hero.style.setProperty('--scene-x', '0px'); hero.style.setProperty('--scene-y', '0px'); hero.style.setProperty('--scene-scroll', '0px');
  }
  function updatePan() {
    frame = 0;
    if (!active || !desktop.matches) return;
    const scroll = Math.max(-18, Math.min(18, -hero.getBoundingClientRect().top * .035));
    hero.style.setProperty('--scene-x', pointerX.toFixed(2) + 'px'); hero.style.setProperty('--scene-y', pointerY.toFixed(2) + 'px'); hero.style.setProperty('--scene-scroll', scroll.toFixed(2) + 'px');
  }
  function schedulePan() { if (active && desktop.matches && !frame) frame = requestAnimationFrame(updatePan); }
  function sync() {
    const eligible = allowed(), blocked = document.hidden || !inView || document.body.classList.contains('dialog-open') || printing;
    active = eligible && requested && !blocked;
    controls.forEach(button => {
      button.hidden = false; button.disabled = !eligible;
      button.setAttribute('aria-pressed', String(eligible && requested));
      button.querySelector('[data-scene-label]').textContent = !eligible ? reduced.matches ? 'Reduced motion' : 'Static scene' : requested ? 'Pause motion' : 'Play motion';
      button.setAttribute('aria-label',button.querySelector('[data-scene-label]').textContent+' — cinematic background motion');
      button.title = !eligible ? 'A still scene respects your device motion or data preferences.' : requested ? 'Pause the animated page backgrounds.' : 'Play the animated page backgrounds.';
    });
    hero.dataset.sceneState = !eligible ? 'static' : active ? 'playing' : requested ? 'suspended' : 'paused';
    if (!eligible) { for (const animation of animations.keys()) animation.cancel(); animations.clear(); resetPan(); return; }
    if (active) {
      buildAmbient(); for (const animation of animations.keys()) if (animation.playState === 'paused') animation.play();
      intro(); schedulePan();
    } else {
      cancelIntro(); for (const animation of animations.keys()) animation.pause(); resetPan();
    }
  }
  document.addEventListener('shadowroot-motion-change', sync);
  hero.addEventListener('pointermove', event => {
    if (!active || !desktop.matches || event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    pointerX = Math.max(-10, Math.min(10, (event.clientX - box.left - box.width / 2) / box.width * 20));
    pointerY = Math.max(-7, Math.min(7, (event.clientY - box.top - box.height / 2) / box.height * 14)); schedulePan();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; schedulePan(); }, { passive: true });
  window.addEventListener('scroll', schedulePan, { passive: true });
  const policyChange = () => { cancelIntro(); for (const animation of animations.keys()) animation.cancel(); animations.clear(); resetPan(); sync(); };
  reduced.addEventListener('change', policyChange); desktop.addEventListener('change', policyChange); connection?.addEventListener?.('change', policyChange);
  document.addEventListener('visibilitychange', sync);
  const bodyObserver = new MutationObserver(sync); bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); }, { threshold: .05 }).observe(hero);
  window.addEventListener('beforeprint', () => { printing = true; sync(); });
  window.addEventListener('afterprint', () => { printing = false; sync(); });
  window.addEventListener('pagehide', () => { active = false; cancelIntro(); for (const animation of animations.keys()) animation.pause(); resetPan(); });
  window.addEventListener('pageshow', sync);
  sync();
  }
})();
