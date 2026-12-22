// The original, uncut painting, filling the screen. Pinch or scroll to zoom, drag to look around,
// tap to go back to the event.

const MAX_ZOOM = 6;

export function createViewer() {
  const $ = (id) => document.getElementById(id);
  const root = $('viewer');
  const stage = $('vStage');
  const img = $('vImg');
  const fingers = new Map();
  let zoom = 1;
  let x = 0;
  let y = 0;
  let moved = 0;
  let opener = null;

  function place() {
    // the painting never leaves the screen
    const mx = ((zoom - 1) * stage.clientWidth) / 2;
    const my = ((zoom - 1) * stage.clientHeight) / 2;
    x = Math.min(mx, Math.max(-mx, x));
    y = Math.min(my, Math.max(-my, y));
    img.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
  }

  // zoom about a point on the screen, so what is under the fingers stays there
  function zoomAt(k, cx, cy) {
    const r = stage.getBoundingClientRect();
    const px = cx - r.left - r.width / 2;
    const py = cy - r.top - r.height / 2;
    const next = Math.min(MAX_ZOOM, Math.max(1, zoom * k));
    x = px - ((px - x) * next) / zoom;
    y = py - ((py - y) * next) / zoom;
    zoom = next;
    place();
  }

  function open({ src, page, title, artist, year }) {
    opener = document.activeElement;
    img.src = src;
    img.alt = [title, artist].filter(Boolean).join(', ');
    const credit = $('vCredit');
    credit.textContent = '';
    const name = document.createElement('strong');
    name.textContent = title;
    credit.append(name, [artist, year].filter(Boolean).map((t) => ` · ${t}`).join(''));
    if (page) {
      const a = document.createElement('a');
      a.href = page;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Wikimedia Commons';
      credit.append(' · ', a);
    }
    zoom = 1;
    x = y = 0;
    fingers.clear();
    root.hidden = false;
    place();
    $('vClose').focus({ preventScroll: true });
  }

  function close() {
    root.hidden = true;
    img.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  }

  const middle = () => {
    const f = [...fingers.values()];
    return {
      x: f.reduce((a, p) => a + p.x, 0) / f.length,
      y: f.reduce((a, p) => a + p.y, 0) / f.length,
      gap: f.length > 1 ? Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y) : 0,
    };
  };
  stage.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    if (!fingers.size) moved = 0;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size > 1) moved = Infinity; // a pinch is never a tap
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    const was = middle();
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const now = middle();
    moved += Math.hypot(now.x - was.x, now.y - was.y);
    x += now.x - was.x;
    y += now.y - was.y;
    if (was.gap && now.gap) zoomAt(now.gap / was.gap, now.x, now.y);
    else place();
  });
  // closing waits for the click, so the same tap can't fall through to the event underneath
  stage.addEventListener('pointerup', (e) => fingers.delete(e.pointerId));
  stage.addEventListener('pointercancel', (e) => { fingers.delete(e.pointerId); moved = Infinity; });
  stage.addEventListener('click', () => { if (moved < 8) close(); });
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAt(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.002)), e.clientX, e.clientY);
  }, { passive: false });
  $('vClose').onclick = close;
  window.addEventListener('keydown', (e) => {
    if (root.hidden || e.key !== 'Escape') return;
    e.stopImmediatePropagation(); // Escape goes back one step, not all the way to the board
    close();
  });

  return { open, isOpen: () => !root.hidden };
}
