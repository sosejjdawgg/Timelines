// The picture at the top of an event page: the painting itself, with depth. Its figures stand clear
// of what is behind them as the reader drags sideways, tilts the phone or moves the mouse.
// Without WebGL, or a depth picture, the page keeps its still cut-out.
import * as THREE from 'three';
import { createDepth, onTilt } from './depth.js';

export function createPainting({ hero, canvas, handle, base, getManifest, getRatio, calm }) {
  let gl = null; // made when first wanted
  let dead = false;
  let depth = null;
  let showing = false;
  let paused = () => false;
  let open = 0;
  let last = 0;
  let size = '';

  function start() {
    try {
      gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    } catch { dead = true; return; }
    gl.setClearColor(0, 0);
    depth = createDepth({ base, getManifest, calm, frame: 'hero' });
    canvas.addEventListener('webglcontextlost', () => { dead = true; close(); });
    // asking for permission just to lean a picture would be rude, so only where none is needed
    if (!calm && typeof DeviceOrientationEvent !== 'undefined' && !DeviceOrientationEvent.requestPermission) onTilt((x, y) => depth.lean(x, y), () => showing);
  }
  function frame(ms) {
    if (!showing) return;
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0, (ms - last) / 1000));
    last = ms;
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    if (paused() || !w || !h) return;
    const ratio = getRatio();
    if (size !== `${w} ${h} ${ratio}`) {
      size = `${w} ${h} ${ratio}`;
      gl.setPixelRatio(ratio);
      gl.setSize(w, h, false);
      depth.resize(w, h);
    }
    open = Math.min(1, open + dt / (calm ? 0.3 : 1.3));
    depth.update(dt, ms / 1000, open);
    gl.render(depth.scene, depth.camera);
  }
  function close() {
    showing = false;
    hero.classList.remove('deep');
    if (!depth) return;
    depth.close();
    depth.free();
    gl.clear();
  }

  // a sideways drag looks around; an up-and-down one still scrolls the page
  let from = null;
  let moved = 0;
  handle.addEventListener('pointerdown', (e) => { from = { x: e.clientX, y: e.clientY }; moved = 0; });
  handle.addEventListener('pointermove', (e) => {
    if (!showing) return;
    if (from) {
      const dx = e.clientX - from.x;
      const dy = e.clientY - from.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 8 && e.pointerType === 'mouse') handle.setPointerCapture(e.pointerId);
      depth.drag(dx, e.pointerType === 'mouse' ? dy : 0);
      from = { x: e.clientX, y: e.clientY };
    } else if (e.pointerType === 'mouse' && !calm) {
      const r = hero.getBoundingClientRect();
      depth.lean(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    }
  });
  for (const n of ['pointerup', 'pointercancel']) handle.addEventListener(n, () => { from = null; });
  handle.addEventListener('pointerleave', () => { if (showing) depth.lean(0, 0); });

  return {
    show(ev) {
      if (!gl && !dead) start();
      if (dead) return;
      open = 0;
      gl.clear();
      showing = false;
      hero.classList.add('deep');
      depth.open(ev, (ok) => {
        if (!ok) return close();
        showing = true;
        last = performance.now();
        requestAnimationFrame(frame);
      });
    },
    close,
    /** Whether the press now ending was a drag, not a tap. */
    dragged: () => showing && moved > 8,
    pauseWhile(fn) { paused = fn; },
  };
}
