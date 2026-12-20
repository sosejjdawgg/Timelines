import * as THREE from 'three';
import {
  EVENTS, LANES, CHAPTERS, ENGLAND_NAMES, CHRISTIAN_ERAS, ROME_NAMES,
  yearToDist, distToYear, eventDist, PRELUDE, MAX_DIST, formatYear, gridYears,
} from './data/timeline.js';
import { buildEventTexture, buildPlaceholderTexture, textCanvas } from './art.js';
import { createDetail } from './detail.js';

const BASE = import.meta.env.BASE_URL;

// ── Board dimensions ──────────────────────────────────────────────
const HALF = 16; // half-width of the flat floor
const RIM = 10; // width of the curved rim on each side
const RISE = 7; // how high the rim curls
const START = -10;
const END = MAX_DIST + 40;
const LANE_W = (2 * HALF) / 3;
const LANE_X = { england: -LANE_W, christianity: 0, rome: LANE_W };
const laneById = Object.fromEntries(LANES.map((l) => [l.id, l]));

const FOG = new THREE.Color('#2b231d');

function rimY(x) {
  const t = Math.max(0, Math.abs(x) - HALF) / RIM;
  return RISE * t * t;
}

// ── Renderer, scene, camera ───────────────────────────────────────
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(FOG, 60, 190);
const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 500);

const rig = { camY: 8, back: 15, ahead: 30, lookY: 1.5, portrait: false };
const rimLabels = [];
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const portrait = w / h < 0.85;
  camera.fov = portrait ? 62 : 46;
  Object.assign(rig, portrait
    ? { camY: 24, back: 27, ahead: 30, lookY: 0, portrait: true }
    : { camY: 8, back: 17, ahead: 28, lookY: 0, portrait: false });
  for (const l of rimLabels) l.s.visible = !portrait && l.major;
  scene.fog.near = portrait ? 110 : 80;
  scene.fog.far = portrait ? 320 : 280;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ── Board ─────────────────────────────────────────────────────────
const boardUniforms = {
  uGold: { value: new THREE.Color(laneById.christianity.color) },
  uRed: { value: new THREE.Color(laneById.england.color) },
  uPurple: { value: new THREE.Color(laneById.rome.color) },
  uFocus: { value: 0 },
  uHalf: { value: HALF },
  fogColor: { value: FOG },
  fogNear: { value: 60 },
  fogFar: { value: 190 },
};
{
  const geo = new THREE.PlaneGeometry(2 * (HALF + RIM), END - START, 120, 300);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -(START + END) / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, rimY(pos.getX(i)));
  geo.computeVertexNormals();
  const mat = new THREE.ShaderMaterial({
    uniforms: boardUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vPos; varying float vDepth;
      void main() {
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGold, uRed, uPurple, fogColor; uniform float uFocus, uHalf, fogNear, fogFar;
      varying vec3 vPos; varying float vDepth;
      void main() {
        float x = vPos.x;
        vec3 col = vec3(0.085, 0.072, 0.062);
        // faint lane wash
        float lane = smoothstep(uHalf + 2.0, uHalf - 6.0, abs(x));
        float third = uHalf / 3.0;
        vec3 tint = x < -third ? uRed : (x > third ? uPurple : uGold);
        col += tint * 0.05 * lane;
        // lane dividers
        col += vec3(0.9, 0.8, 0.6) * 0.07 * smoothstep(0.12, 0.0, abs(abs(x) - third));
        // pool of light around "now"
        float d = vPos.z + uFocus;
        col += vec3(1.0, 0.85, 0.6) * 0.07 * exp(-d * d / 300.0) * lane;
        // centre divider
        // rim shading
        float rim = smoothstep(uHalf, uHalf + 10.0, abs(x));
        col = mix(col, vec3(0.13, 0.11, 0.095), rim * 0.6);
        float fog = smoothstep(fogNear, fogFar, vDepth);
        gl_FragColor = vec4(mix(col, fogColor, fog), 1.0);
      }`,
  });
  const board = new THREE.Mesh(geo, mat);
  scene.add(board);
}

// Dates projected onto the frets: big condensed type lying on the floor,
// lit up as it nears the now line.
const fretYears = [];
const fretLabels = [];
async function buildFretLabels() {
  try { await document.fonts.load('800 120px "Barlow Condensed"'); } catch { /* fallback font */ }
  for (const { y, z, isMajor } of fretYears) {
    const text = formatYear(y).toUpperCase();
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const size = 150;
    ctx.font = `800 ${size}px "Barlow Condensed", "Arial Narrow", sans-serif`;
    const w = Math.ceil(ctx.measureText(text).width) + 60;
    c.width = w;
    c.height = size + 40;
    ctx.font = `800 ${size}px "Barlow Condensed", "Arial Narrow", sans-serif`;
    ctx.textBaseline = 'top';
    ctx.shadowColor = 'rgba(255,236,200,0.9)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#fff4dc';
    ctx.fillText(text, 30, 14);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const h = isMajor ? 7 : 4;
    const mw = (h * c.width) / c.height;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(mw, h), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(-HALF + 0.6 + mw / 2, 0.04, z + h / 2 + 0.25); // sits just in front of its fret
    scene.add(m);
    // majors are projected on both edges of the board, like a ruler
    let m2 = null;
    if (isMajor) {
      m2 = new THREE.Mesh(m.geometry, mat.clone());
      m2.rotation.x = -Math.PI / 2;
      m2.position.set(HALF - 0.6 - mw / 2, 0.04, z + h / 2 + 0.25);
      scene.add(m2);
    }
    // a glowing bar for the fret itself
    const bar = new THREE.Mesh(
      new THREE.PlaneGeometry(2 * HALF, isMajor ? 0.16 : 0.07),
      new THREE.MeshBasicMaterial({ color: '#ffe9c4', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }),
    );
    bar.rotation.x = -Math.PI / 2;
    bar.position.set(0, 0.03, z);
    scene.add(bar);
    fretLabels.push({ m, m2, bar, z, mw, base: isMajor ? 0.5 : 0.28 });
  }
}

// Grid lines, rim rulers and year labels
{
  const minor = [];
  const major = [];
  const rim = [];
  const majorYears = new Set();
  for (const y of gridYears()) {
    const z = -yearToDist(y);
    const isMajor = y % 1000 === 0 || y === 0 || (y > -1000 && y < 0 && y % 500 === 0);
    (isMajor ? major : minor).push(-HALF, 0.01, z, HALF, 0.01, z);
    if (isMajor) majorYears.add(y);
    // ruler ticks on both rims, longer for major
    for (const s of [-1, 1]) {
      const x0 = s * (HALF + RIM * 0.62);
      const x1 = s * (HALF + RIM * (isMajor ? 1.0 : 0.86));
      rim.push(x0, rimY(x0) + 0.02, z, x1, rimY(x1) + 0.02, z);
    }
    fretYears.push({ y, z, isMajor });
    const label = textSprite(formatYear(y), isMajor ? 2.1 : 1.4, isMajor ? 0.9 : 0.55);
    label.position.set(-(HALF + RIM + 3.2), RISE + 0.6, z);
    scene.add(label);
    const label2 = label.clone();
    label2.position.x *= -1;
    scene.add(label2);
    rimLabels.push({ s: label, major: isMajor }, { s: label2, major: isMajor });
  }
  // fine ticks between grid lines (every ~1.2 units)
  for (let z = -START; z > -END; z -= 1.2) {
    for (const s of [-1, 1]) {
      const x0 = s * (HALF + RIM * 0.62);
      const x1 = s * (HALF + RIM * 0.74);
      rim.push(x0, rimY(x0) + 0.02, z, x1, rimY(x1) + 0.02, z);
    }
  }
  const lines = (arr, color, opacity) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  };
  scene.add(lines(minor, '#f4ead8', 0.07));
  scene.add(lines(major, '#f4ead8', 0.22));
  scene.add(lines(rim, '#f4ead8', 0.32));

  // rim edge curves
  for (const s of [-1, 1]) {
    const pts = [];
    for (const f of [0.62, 1.0]) {
      const x = s * (HALF + RIM * f);
      pts.push(x, rimY(x) + 0.02, -START, x, rimY(x) + 0.02, -END);
    }
    scene.add(lines(pts, '#f4ead8', 0.45));
  }
}

function textSprite(text, height, opacity = 1) {
  const c = textCanvas(text, { font: '600 72px "Cormorant Garamond", Georgia, serif', color: '#f4ead8' });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity, depthWrite: false }));
  s.scale.set((height * c.width) / c.height, height, 1);
  return s;
}

function addFloorText(title, sub, x, d, color, maxW = LANE_W - 1) {
  const c = textCanvas(title, {
    font: '600 92px "Cormorant Garamond", Georgia, serif', color, letterSpacing: 18,
    sub, subFont: '500 34px Inter, sans-serif', subColor: 'rgba(244,234,216,0.75)',
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const w = Math.min(maxW, (2.3 * c.width) / c.height);
  const h = (w * c.height) / c.width;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.6, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.03, -d - h / 2);
  scene.add(m);
}

// Era / name bands painted on the floor
function addBands(bands, laneId) {
  const lane = laneById[laneId];
  const x = LANE_X[laneId];
  for (const b of bands) {
    const z = -yearToDist(b.from);
    const c = textCanvas(b.name.toUpperCase(), {
      font: '600 92px "Cormorant Garamond", Georgia, serif', color: lane.glow, letterSpacing: 18,
      sub: b.note, subFont: '500 34px Inter, sans-serif', subColor: 'rgba(244,234,216,0.75)',
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const w = Math.min(LANE_W - 1, (2.3 * c.width) / c.height);
    const h = (w * c.height) / c.width;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.5, depthWrite: false, fog: true }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.03, z - h / 2 - 0.8);
    scene.add(m);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([x - LANE_W / 2 + 0.3, 0.02, z, x + LANE_W / 2 - 0.3, 0.02, z], 3));
    scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: lane.color, transparent: true, opacity: 0.6 })));
  }
}
addBands(CHRISTIAN_ERAS, 'christianity');
addFloorText('BEFORE HISTORY', 'Genesis 1\u201311, told in story order \u00b7 not dated', LANE_X.christianity, 2.5, laneById.christianity.glow);
addFloorText('DATED HISTORY BEGINS', 'From here on, scenes sit at their dates', 0, PRELUDE - 6, '#f4ead8', HALF * 1.4);
{
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-HALF, 0.02, -(PRELUDE - 2), HALF, 0.02, -(PRELUDE - 2)], 3));
  scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0.7 })));
}
buildFretLabels();
addBands(ENGLAND_NAMES, 'england');
addBands(ROME_NAMES, 'rome');
resize(); // now that rim labels exist

// "Now" line
const nowLine = new THREE.Mesh(
  new THREE.PlaneGeometry(2 * HALF, 0.12),
  new THREE.MeshBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
);
nowLine.rotation.x = -Math.PI / 2;
scene.add(nowLine);

// ── Dust ──────────────────────────────────────────────────────────
const dust = (() => {
  const n = 900;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 80;
    arr[i * 3 + 1] = Math.random() * 30;
    arr[i * 3 + 2] = -Math.random() * 160;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const grd = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,236,200,1)');
  grd.addColorStop(1, 'rgba(255,236,200,0)');
  x.fillStyle = grd;
  x.fillRect(0, 0, 64, 64);
  const pts = new THREE.Points(g, new THREE.PointsMaterial({
    size: 0.22, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(pts);
  return pts;
})();

// ── Events ────────────────────────────────────────────────────────
const glowTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();

const FIG_H = 14; // world height of a cut-out figure
const FIG_MAX_W = 17;
const MIN_GAP = 10;
const items = [];
{
  const last = {};
  const side = {};
  for (const ev of [...EVENTS].sort((a, b) => eventDist(a) - eventDist(b))) {
    let d = eventDist(ev);
    if (last[ev.lane] !== undefined) d = Math.max(d, last[ev.lane] + MIN_GAP * 0.55);
    last[ev.lane] = d;
    side[ev.lane] = -(side[ev.lane] || -1); // zig-zag so scenes don't hide each other
    const lane = laneById[ev.lane];
    const x = LANE_X[ev.lane] + side[ev.lane] * 2.4;
    const z = -d;

    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: true }));
    sprite.position.set(x, 0, z);
    sprite.userData.ev = ev;
    sprite.visible = false;
    scene.add(sprite);

    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 3.6),
      new THREE.MeshBasicMaterial({ map: glowTex, color: lane.glow, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(x, 0.04, z);
    scene.add(glow);

    // a thin thread to the true date when the scene had to be nudged
    const trueZ = -eventDist(ev);
    if (ev.dating !== 'primeval' && Math.abs(trueZ - z) > 0.5) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([x, 0.03, z, LANE_X[ev.lane], 0.03, trueZ], 3));
      scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: lane.glow, transparent: true, opacity: 0.35 })));
    }

    items.push({ ev, sprite, glow, x, z, phase: Math.random() * Math.PI * 2, hover: 0 });
  }
}

let manifest = {};
function applyArt(it, { canvas, footY, figFrac, figAspect }) {
  const old = it.sprite.material.map;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  it.sprite.material.map = tex;
  it.sprite.material.needsUpdate = true;
  old?.dispose();
  // wide scenes are capped by width so they don't swamp the lane
  const figH = Math.min(FIG_H, FIG_MAX_W / figAspect);
  const worldH = figH / figFrac;
  it.baseScale = new THREE.Vector3((worldH * canvas.width) / canvas.height, worldH, 1);
  it.sprite.scale.copy(it.baseScale);
  it.sprite.center.set(0.5, footY);
  it.sprite.visible = true;
}

async function loadArt() {
  await document.fonts.ready;
  for (const it of items) applyArt(it, buildPlaceholderTexture(it.ev, laneById[it.ev.lane]));
  try {
    const r = await fetch(`${BASE}cutouts/manifest.json`, { cache: 'no-cache' });
    if (r.ok) manifest = await r.json();
  } catch { /* no cut-outs yet */ }
  // nearest scenes first, a few at a time
  const queue = items.filter((it) => manifest[it.ev.id]?.cutout);
  const next = () => {
    if (!queue.length) return null;
    queue.sort((a, b) => Math.abs(-a.z - p - 20) - Math.abs(-b.z - p - 20));
    return queue.shift();
  };
  const worker = async () => {
    for (let it = next(); it; it = next()) {
      const img = new Image();
      img.src = `${BASE}${manifest[it.ev.id].cutout}`;
      try {
        await img.decode();
        applyArt(it, buildEventTexture(img, it.ev, laneById[it.ev.lane]));
      } catch { /* keep the placeholder */ }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}
loadArt();

// ── Navigation ────────────────────────────────────────────────────
const MIN_P = 0;
const MAX_P = MAX_DIST;
let p = MIN_P;
let target = MIN_P;
let vel = 0;
const clampP = (v) => Math.min(MAX_P, Math.max(MIN_P, v));

window.addEventListener('wheel', (e) => {
  if (detail.isOpen()) return;
  e.preventDefault();
  vel += e.deltaY * (e.deltaMode === 1 ? 0.9 : 0.028);
  dismissHint();
}, { passive: false });

let drag = null;
canvas.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, y: e.clientY, lastY: e.clientY, t: performance.now(), moved: 0 };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  pointerActive = true;
  if (!drag) return;
  const dy = e.clientY - drag.lastY;
  drag.lastY = e.clientY;
  drag.moved += Math.abs(dy) + Math.abs(e.movementX || 0);
  if (drag.moved > 6) canvas.classList.add('dragging');
  // pulling the board toward you moves you forward in time
  const k = 0.09 * (900 / Math.max(500, innerHeight));
  target = clampP(target + dy * k);
  vel = dy * k * 0.6;
  dismissHint();
});
canvas.addEventListener('pointerup', (e) => {
  canvas.classList.remove('dragging');
  if (drag && drag.moved < 8) {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    const hit = pick();
    if (hit) detail.open(hit.ev);
  }
  drag = null;
});
canvas.addEventListener('pointerleave', () => { pointerActive = false; });

window.addEventListener('keydown', (e) => {
  if (detail.isOpen()) return;
  if (e.key === 'ArrowUp' || e.key === 'PageUp') { vel -= 4; }
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') { vel += 4; }
});

function stepToEvent(dir, lane) {
  const ds = items.filter((it) => !lane || it.ev.lane === lane).map((it) => -it.z).sort((a, b) => a - b);
  const next = dir > 0 ? ds.find((d) => d > target + 1.5) : [...ds].reverse().find((d) => d < target - 1.5);
  if (next !== undefined) { target = clampP(next); vel = 0; }
}
document.getElementById('stepFwd').onclick = () => stepToEvent(1);
document.getElementById('stepBack').onclick = () => stepToEvent(-1);

const hint = document.getElementById('hint');
let hintGone = false;
function dismissHint() {
  if (hintGone) return;
  hintGone = true;
  setTimeout(() => hint.classList.add('gone'), 1500);
}

// ── Picking ───────────────────────────────────────────────────────
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2(-9, -9);
let pointerActive = false;
function pick() {
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(items.filter((i) => i.sprite.visible && i.sprite.material.opacity > 0.3).map((i) => i.sprite));
  return hits.length ? items.find((i) => i.sprite === hits[0].object) : null;
}

// ── HUD ───────────────────────────────────────────────────────────
const nowYear = document.getElementById('nowYear');
const eraEls = { christianity: document.getElementById('eraChristianity'), rome: document.getElementById('eraRome'), england: document.getElementById('eraEngland') };
const lanesEl = document.getElementById('lanes');
const pills = LANES.map((l) => {
  const el = document.createElement('div');
  el.className = 'lane-pill';
  el.textContent = l.name;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', `Next ${l.name} scene`);
  el.onclick = () => { stepToEvent(1, l.id); dismissHint(); };
  el.style.background = `linear-gradient(180deg, ${l.color}, ${shade(l.color, -0.25)})`;
  lanesEl.appendChild(el);
  return { lane: l, el };
});
function shade(hex, f) {
  const c = new THREE.Color(hex);
  c.multiplyScalar(1 + f);
  return `#${c.getHexString()}`;
}

const track = document.getElementById('scrubTrack');
const fill = document.getElementById('scrubFill');
const thumb = document.getElementById('scrubThumb');
const toFrac = (d) => (d - MIN_P) / (MAX_P - MIN_P);
for (const ch of CHAPTERS) {
  const m = document.createElement('div');
  m.className = 'scrub-mark';
  m.style.left = `${toFrac(ch.prelude ? 0 : yearToDist(ch.year)) * 100}%`;
  m.innerHTML = `<span>${ch.name}</span>`;
  track.appendChild(m);
}
for (const it of items) {
  const dot = document.createElement('div');
  dot.className = 'scrub-dot';
  dot.style.left = `${toFrac(-it.z) * 100}%`;
  dot.style.top = `${{ england: 8, christianity: 14, rome: 20 }[it.ev.lane]}px`;
  dot.style.background = laneById[it.ev.lane].glow;
  track.appendChild(dot);
}
function declutterMarks() {
  let lastRight = -Infinity;
  for (const sp of track.querySelectorAll('.scrub-mark span')) {
    sp.style.visibility = '';
    const r = sp.getBoundingClientRect();
    if (r.left < lastRight + 8) sp.style.visibility = 'hidden';
    else lastRight = r.right;
  }
}
declutterMarks();
window.addEventListener('resize', declutterMarks);
const scrubNow = document.getElementById('scrubNow');
const focusEl = document.getElementById('focus');
let focusIt = null;
focusEl.onclick = () => focusIt && detail.open(focusIt.ev);
let scrubbing = false;
function scrubTo(e) {
  const r = track.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  target = clampP(MIN_P + f * (MAX_P - MIN_P));
  vel = 0;
  dismissHint();
}
track.addEventListener('pointerdown', (e) => { scrubbing = true; track.setPointerCapture(e.pointerId); scrubTo(e); });
track.addEventListener('pointermove', (e) => { if (scrubbing) scrubTo(e); });
track.addEventListener('pointerup', () => { scrubbing = false; });

function eraAt(bands, year) {
  const b = bands.find((x) => year >= x.from && year < x.to);
  return b ? b.name : '';
}

// ── Detail view ───────────────────────────────────────────────────
const detail = createDetail({
  events: items.map((i) => i.ev),
  lanes: laneById,
  base: BASE,
  getManifest: () => manifest,
  onShow: (ev) => {
    const it = items.find((i) => i.ev === ev);
    if (it) { target = clampP(-it.z - 4); vel = 0; }
  },
});

// ── Loop ──────────────────────────────────────────────────────────
const clock = new THREE.Clock();
const v3 = new THREE.Vector3();
let hovered = null;

function frame() {
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;

  target = clampP(target + vel * dt * 6);
  vel *= Math.pow(0.04, dt);
  p += (target - p) * (1 - Math.pow(0.0008, dt));

  const camZ = -p + rig.back;
  camera.position.set(Math.sin(t * 0.15) * 0.25, rig.camY + Math.sin(t * 0.21) * 0.08, camZ);
  camera.lookAt(0, rig.lookY, -p - rig.ahead);
  nowLine.position.set(0, 0.035, -p);
  boardUniforms.uFocus.value = p;
  boardUniforms.fogNear.value = scene.fog.near;
  boardUniforms.fogFar.value = scene.fog.far;

  // dust drifts and wraps around the camera
  const dp = dust.geometry.attributes.position;
  for (let i = 0; i < dp.count; i++) {
    let z = dp.getZ(i);
    let y = dp.getY(i) + dt * 0.12;
    if (y > 30) y = 0;
    if (z > camZ + 5) z -= 160;
    if (z < camZ - 155) z += 160;
    dp.setY(i, y);
    dp.setZ(i, z);
  }
  dp.needsUpdate = true;

  // hover
  const h = pointerActive && !drag && !detail.isOpen() ? pick() : null;
  if (h !== hovered) {
    hovered = h;
    canvas.classList.toggle('hovering', !!h);
  }

  for (const it of items) {
    const rel = it.z - camZ; // negative = in front of camera
    const ahead = -p - it.z; // > 0: still to come
    const passed = Math.max(0, -ahead);
    // swell as the scene reaches the now line, then whip down and shrink away
    const swell = 1 + 0.3 * Math.exp(-((ahead - 3) ** 2) / 60);
    const shrink = Math.max(0.04, 1 - passed / 12);
    const drop = passed * passed * 0.1;
    const vis = THREE.MathUtils.smoothstep(-rel, 3, 12) * (1 - THREE.MathUtils.smoothstep(passed, 8, 12.5));
    it.hover += ((hovered === it ? 1 : 0) - it.hover) * (1 - Math.pow(0.001, dt));
    it.sprite.material.opacity = vis;
    it.glow.material.opacity = (0.5 * vis + it.hover * 0.5) * shrink;
    const zx = rig.portrait ? LANE_X[it.ev.lane] * 0.7 + Math.sign(it.x - LANE_X[it.ev.lane]) * 0.8 : it.x;
    it.sprite.position.x = it.glow.position.x = zx;
    it.sprite.position.y = Math.sin(t * 0.8 + it.phase) * 0.12 + it.hover * 0.35 - drop;
    if (it.baseScale) {
      const cap = rig.portrait ? Math.min(1.25, 16 / it.baseScale.x) : 1;
      const s = (1 + it.hover * 0.07) * swell * shrink * cap;
      it.sprite.scale.set(it.baseScale.x * s, it.baseScale.y * s, 1);
    }
  }

  // fret dates glow brighter near the now line
  for (const f of fretLabels) {
    const d = -p - f.z;
    const lit = Math.exp(-(d * d) / 900);
    f.m.material.opacity = f.base + 0.5 * lit;
    if (f.m2) f.m2.material.opacity = f.m.material.opacity;
    // on a phone the board's rims are off screen, so pull the dates inward
    const edge = rig.portrait ? 11.2 : HALF - 0.6;
    const k = rig.portrait ? 0.8 : 1;
    f.m.scale.setScalar(k);
    f.m.position.x = -edge + (f.mw * k) / 2;
    if (f.m2) { f.m2.scale.setScalar(k); f.m2.position.x = edge - (f.mw * k) / 2; }
    f.bar.material.opacity = 0.05 + 0.4 * lit;
  }

  // HUD
  const year = distToYear(p);
  if (year === null) {
    nowYear.textContent = 'Before history';
    eraEls.christianity.textContent = 'Genesis 1\u201311 \u00b7 undated';
    eraEls.england.textContent = 'Before any record';
    eraEls.rome.textContent = 'Not yet founded';
  } else {
    nowYear.textContent = formatYear(year);
    eraEls.christianity.textContent = eraAt(CHRISTIAN_ERAS, year) || (year < -2000 ? 'Between the stories and the record' : '');
    eraEls.england.textContent = eraAt(ENGLAND_NAMES, year);
    eraEls.rome.textContent = eraAt(ROME_NAMES, year) || (year < -753 ? 'Not yet founded' : 'Fallen');
  }
  let nx = null;
  for (const it of items) if (-it.z > p - 1 && (!nx || -it.z < -nx.z)) nx = it;
  if (nx !== focusIt) {
    focusIt = nx;
    focusEl.hidden = !nx;
    if (nx) {
      document.getElementById('focusTitle').textContent = nx.ev.title;
      document.getElementById('focusDate').textContent = nx.ev.date;
      focusEl.style.setProperty('--c', laneById[nx.ev.lane].glow);
    }
  }
  const f = toFrac(p);
  let chName = '';
  for (const c of CHAPTERS) if ((c.prelude ? 0 : yearToDist(c.year)) <= p + 1) chName = c.name;
  scrubNow.textContent = chName;
  scrubNow.style.left = `clamp(48px, ${f * 100}%, calc(100% - 48px))`;
  fill.style.width = `${f * 100}%`;
  thumb.style.left = `${f * 100}%`;
  for (const { lane, el } of pills) {
    v3.set(LANE_X[lane.id] * (rig.portrait ? 0.7 : 1), 0, -p + 2).project(camera);
    const half = el.offsetWidth / 2 + 8;
    el.style.left = `${Math.min(innerWidth - half, Math.max(half, ((v3.x + 1) / 2) * innerWidth))}px`;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// for testing: window.__timeline.go(year)
window.__timeline = {
  go(year) { target = p = clampP(year === null ? 0 : yearToDist(year) - 4); vel = 0; },
  open(id) { const ev = EVENTS.find((e) => e.id === id); if (ev) detail.open(ev); },
};
