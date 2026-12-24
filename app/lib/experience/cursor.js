export function initCursor() {
const root = document.documentElement;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const cursor = document.querySelector('#axiom-cursor');
  if (!cursor) return;
  const ring = cursor.querySelector('.cursor-ring');
  const dot = cursor.querySelector('.cursor-dot');
  const editable = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
  const actionable = 'a[href], button:not(:disabled), [role="button"], [role="link"], summary, label[for]';
  const scenes = '.optical, .identity-card, .statement, .assembly-stage, .assembly-steps, .wave-sticky, .logo-scene';
  let x = 0, y = 0, rx = 0, ry = 0, frame = 0, visible = false, known = false, needsHit = false, last = 0;
  function allowed() { return fine.matches && !reduced.matches && !forcedColors.matches; }
  function hide() {
    visible = false; known = false; needsHit = false;
    root.classList.remove('custom-cursor-active');
    cursor.classList.remove('is-visible', 'is-down');
    cancelAnimationFrame(frame); frame = 0;
  }
  function mode(target) {
    if (!(target instanceof Element)) return 'default';
    if (target.closest(editable)) return 'native';
    if (target.closest(actionable)) return 'action';
    if (target.closest(scenes)) return 'scene';
    return 'default';
  }
  function applyTarget(target) {
    const next = mode(target);
    if (next === 'native' || !target || !allowed()) {
      visible = false;
      root.classList.remove('custom-cursor-active');
      cursor.classList.remove('is-visible', 'is-down');
      return;
    }
    cursor.dataset.mode = next;
    if (!visible) {
      rx = x; ry = y; last = 0;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      visible = true;
      root.classList.add('custom-cursor-active');
      cursor.classList.add('is-visible');
    }
  }
  function tick(now) {
    frame = 0;
    if (!known || !allowed()) return;
    if (needsHit) {
      needsHit = false;
      applyTarget(document.elementFromPoint(x, y));
    }
    if (!visible) return;
    const dt = last ? Math.min(40, now - last) : 16.7;
    last = now;
    const factor = 1 - Math.exp(-dt / 62);
    rx += (x - rx) * factor;
    ry += (y - ry) * factor;
    if (Math.abs(x - rx) + Math.abs(y - ry) < .3) { rx = x; ry = y; }
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    if (rx !== x || ry !== y) requestTick();
    else last = 0;
  }
  function requestTick() { if (!frame) frame = requestAnimationFrame(tick); }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !allowed()) { hide(); return; }
    x = e.clientX; y = e.clientY; known = true;
    applyTarget(e.target);
    requestTick();
  }, {passive: true});
  addEventListener('pointerdown', e => { if (visible && e.pointerType === 'mouse') cursor.classList.add('is-down'); }, {passive: true});
  addEventListener('pointerup', () => cursor.classList.remove('is-down'), {passive: true});
  addEventListener('pointercancel', hide, {passive: true});
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) hide(); }, {passive: true});
  addEventListener('scroll', () => { if (known) { needsHit = true; requestTick(); } }, {passive: true});
  addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  addEventListener('keydown', e => { if (e.key === 'Tab' || e.key === 'Escape') hide(); });
  [fine, reduced, forcedColors].forEach(query => query.addEventListener('change', hide));
}
