// Timelines Next, an experiment. The board becomes the Earth: pull down to travel through time, and
// each scene stands up where it happened. Tap one to step inside the painting.
import * as THREE from 'three';
import { EVENTS, LANES, CHAPTERS, LANE_NAMES, formatYear } from '../data/timeline.js';
import { NARRATIVES } from '../data/narratives.js';
import { SOURCES } from '../data/sources.js';
import { DATING, DATING_MEANS } from '../data/categories.js';
import { ROUTES, KINDS as ROUTE_KINDS, wayOf } from '../data/routes.js';
import { creditFor } from '../credit.js';
import { PLACES, WHERE, SURE_NOTE } from './places.js';
import { THREADS, LINK_SURE, EXTRA_SOURCES } from './threads.js';
import { CROSSINGS } from './crossings.js';
import { onGlobe, createGlobe, createLights, createPaths } from './globe.js';
import { createScenes } from './scenes.js';
import { createDepth, onTilt } from '../depth.js';
import { createDust } from './dust/dust.js';
import { PLAYS } from './dust/events.js';
import { createSound } from './sound.js';

const base = `${import.meta.env.BASE_URL}${import.meta.env.DEV ? '' : '../'}`;
const $ = (id) => document.getElementById(id);
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KIND = { accepted: 'Accepted', scholarship: 'Scholarship', tradition: 'Another tradition', myth: 'Myth', legend: 'Legend', heresy: 'Heresy', polemic: 'Rival account' };

const lane = Object.fromEntries(LANES.map((l) => [l.id, l]));
const byId = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
// the undated stories come first, the Bible's before China's, as each has its own beginning
const rank = (e) => (e.dating === 'primeval' ? (e.lane === 'christianity' ? -2 : -1) : 0);
// (an event with no place in places.js yet is left out: `npm run check:next` names them)
const ORDER = EVENTS.filter((e) => WHERE[e.id]).sort((a, b) => rank(a) - rank(b) || a.year - b.year);

const manifest = await fetch(`${base}cutouts/manifest.json`).then((r) => r.json()).catch(() => ({}));

// ── What is being travelled ───────────────────────────────────────
const LANES_KEY = 'timelines.next.lanes';
let shownLanes = new Set(LANES.map((l) => l.id));
try {
  const kept = JSON.parse(localStorage.getItem(LANES_KEY) || 'null')?.filter((id) => lane[id]);
  if (kept?.length) shownLanes = new Set(kept);
} catch { /* private mode */ }
let thread = null;
let list = [];
let units = []; // where each scene in the list is, as a direction from the Earth's centre
let t = 0; // place in the list, with a fraction
let vel = 0; // scenes a second
let goal = null; // where a tap or a key is taking us

// ── Stage ─────────────────────────────────────────────────────────
const canvas = $('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x05080f);
renderer.autoClear = false;
let ratio = Math.min(devicePixelRatio || 1, 2);
const world = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.01, 100);
let loaded = false;
const globe = createGlobe({ base, onReady: () => { loaded = true; } });
const lights = createLights(PLACES);
const paths = createPaths();
const scenes = createScenes({ base, manifest, colourOf: (e) => lane[e.lane].glow, where: WHERE });
const dust = createDust({ count: Math.min(innerWidth, innerHeight) < 600 ? 20000 : 28000, calm });
world.add(globe.group, lights.points, paths.group, scenes.group, dust.group);
const inside = createDepth({ base, getManifest: () => manifest, calm });
const sound = createSound(LANES.map((l) => l.id));

let W = 1;
let H = 1;
function resize() {
  W = innerWidth;
  H = innerHeight;
  renderer.setPixelRatio(ratio);
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  camera.fov = W > H ? 34 : 40;
  // the ground the scene stands on sits below the middle of the screen, clear of the words under it
  const drop = W > H ? 0.14 : 0.10;
  camera.setViewOffset(W, H, 0, -H * drop, W, H);
  camera.updateProjectionMatrix();
  inside.resize(W, H);
  drawScrub();
}

function setList(next, keepAt) {
  const was = keepAt ?? list[clamp(Math.round(t), 0, Math.max(0, list.length - 1))];
  list = next;
  units = list.map((e) => onGlobe(WHERE[e.id].place.lat, WHERE[e.id].place.lng).normalize());
  scenes.setList(list);
  lights.setOrder(list.map((e) => e.id));
  let at = list.indexOf(was);
  if (at < 0 && was) at = list.reduce((b, e, i) => (Math.abs(e.year - was.year) < Math.abs(list[b].year - was.year) ? i : b), 0);
  t = Math.max(0, at);
  vel = 0;
  goal = null;
  setPaths();
  drawScrub();
  told = -1;
}

// trails: the steps of a thread, or the trade routes, each at the moment it arrived
let trails = [];
function setPaths() {
  paths.clear();
  trails = [];
  if (thread) {
    thread.steps.forEach((s, i) => {
      if (!i) return;
      const p = paths.add({ a: units[i - 1], b: units[i], broken: s.sure === 'disputed' || s.sure === 'echo' });
      if (p) trails.push({ p, at: i });
    });
    return;
  }
  for (const r of ROUTES) {
    if ((r.from.lane && !shownLanes.has(r.from.lane)) && (r.to.lane && !shownLanes.has(r.to.lane))) continue;
    if (!CROSSINGS[r.id]) continue;
    const [a, b, c, d] = CROSSINGS[r.id];
    const n = list.findIndex((e) => e.dating !== 'primeval' && e.year >= r.year);
    trails.push({ route: r, at: n < 0 ? list.length - 1 : n, a: onGlobe(a, b).normalize(), b: onGlobe(c, d).normalize() });
  }
}
function updatePaths(time) {
  for (const tr of trails) {
    if (tr.route) {
      const d = t - tr.at;
      const on = d > -1.4 && d < 1.6;
      if (on && !tr.p) tr.p = paths.add({ a: tr.a, b: tr.b, colour: tr.route.kind === 'slavery' ? '#d2463f' : '#f0bd66' });
      if (!tr.p) continue;
      tr.p.mesh.visible = on;
      tr.p.uniforms.uGrow.value = clamp((d + 1.3) / 1.2, 0, 1);
      tr.p.uniforms.uFade.value = 0.75 * (1 - smoothstep(d, 0.8, 1.6));
    } else {
      const grow = clamp(t - (tr.at - 1), 0, 1);
      tr.p.mesh.visible = grow > 0;
      tr.p.uniforms.uGrow.value = grow;
      tr.p.uniforms.uFade.value = 1 - 0.55 * clamp(t - tr.at, 0, 1);
    }
    tr.p.uniforms.uTime.value = time;
    tr.p.uniforms.uAspect.value = camera.aspect;
    tr.p.uniforms.uWide.value = 15 / H;
  }
}

// ── Where the reader is looking from ──────────────────────────────
const focus = new THREE.Vector3(0, 0, 1);
const want = new THREE.Vector3();
const spin = { lng: 0, lat: 0, vl: 0 }; // how far the Earth has been turned by hand
let zoom = 1;
let height = 3.4;
let arrive = calm ? 1 : 0; // the first approach, from far off
const NORTH = new THREE.Vector3(0, 1, 0);
const south = new THREE.Vector3();
const eye = new THREE.Vector3();
const look = new THREE.Vector3();
const east = new THREE.Vector3();

function aim(dt, time) {
  // the middle of the scenes around this moment. The further apart they are, the higher we fly.
  want.set(0, 0, 0);
  let sum = 0;
  const c = Math.round(t);
  for (let i = Math.max(0, c - 2); i <= Math.min(units.length - 1, c + 2); i++) {
    const w = Math.exp(-(((i - t) / 0.42) ** 2));
    want.addScaledVector(units[i], w);
    sum += w;
  }
  const spread = 1 - want.length() / Math.max(sum, 1e-6);
  if (want.lengthSq() < 1e-6) want.copy(focus);
  want.normalize();
  focus.lerp(want, 1 - Math.exp(-dt * 9)).normalize();

  const rush = Math.min(1, Math.abs(vel) / 14);
  const up = (0.62 + spread * 2.6 + rush * 0.7) * zoom;
  height = lerp(height, clamp(up, 0.3, 3.6), 1 - Math.exp(-dt * 5));
  arrive = Math.min(1, arrive + dt / 3.2);
  const far = lerp(3.8, height, 1 - (1 - arrive) ** 3);
  const reach = far * lerp(1, 0.42, dive);

  // turn by hand
  const lat = clamp(Math.asin(clamp(focus.y, -1, 1)) + spin.lat, -1.25, 1.25);
  const sway = calm ? 0 : Math.sin(time * 0.21) * 0.012;
  const lng = Math.atan2(focus.x, focus.z) + spin.lng + sway + (1 - arrive) ** 2 * -1.5;
  look.set(Math.cos(lat) * Math.sin(lng), Math.sin(lat), Math.cos(lat) * Math.cos(lng));
  east.crossVectors(NORTH, look).normalize();
  south.crossVectors(east, look).normalize();
  if (south.y > 0) south.negate();

  // low down we look toward the horizon; high up, straight at the globe
  const tilt = lerp(0.98, 0.0, smoothstep(reach, 0.75, 2.6));
  eye.copy(look).addScaledVector(look, reach * Math.cos(tilt)).addScaledVector(south, reach * Math.sin(tilt));
  camera.position.copy(eye);
  camera.up.copy(south).negate();
  camera.lookAt(look.multiplyScalar(lerp(1, 0.4, smoothstep(reach, 1.0, 3.0))));
  camera.userData.reach = reach;
  const tall = 2 * reach * Math.tan((camera.fov * Math.PI) / 360);
  camera.userData.widest = tall * camera.aspect * (W > H ? 0.42 : 0.84);
  camera.updateMatrixWorld();
  const px = clamp(reach / 0.62, 0.7, 3);
  globe.uniforms.uFar.value = px;
  lights.uniforms.uFar.value = px;
  return tall * (W > H ? 0.46 : 0.36);
}

// ── Battles and disasters, in dust ─────────────────────────────────
let raised = null; // the event the dust is showing
let wordsFor = null;
let wordsAt = 0;
const inkOf = document.createRange();
const X = new THREE.Vector3();
const Z = new THREE.Vector3();
const basis = new THREE.Matrix4();
function updateDust(dt, time, size, dim) {
  const i = clamp(Math.round(t), 0, list.length - 1);
  const ev = list[i];
  const near = Math.abs(t - i) < 0.36 && Math.abs(vel) < 4 && arrive > 0.8;
  const next = ev && near && PLAYS[ev.id] ? ev.id : null;
  const half = (camera.userData.reach * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect) / size;
  const w = Math.min(half * 0.98, 1.35);
  if (next !== raised && !dust.turning) {
    raised = next;
    const [play, o] = PLAYS[next] || [];
    dust.become(play ? () => play(o, { w }) : null, time);
  }
  // it stands where the reader is looking, so it blows along with them from place to place
  const g = dust.group;
  const up = focus;
  X.setFromMatrixColumn(camera.matrixWorld, 0).addScaledVector(up, -X.dot(up)).normalize();
  Z.crossVectors(X, up);
  g.quaternion.setFromRotationMatrix(basis.makeBasis(X, up, Z));
  g.position.copy(up);
  g.scale.setScalar(size);
  g.updateMatrixWorld();
  const U = dust.uniforms;
  U.uEye.value.copy(camera.position);
  g.worldToLocal(U.uEye.value);
  U.uSoft.value = Math.min(1, 0.72 / w);
  U.uWideness.value = size;
  U.uDot.value = (0.0085 * (w > 0.9 ? 1.3 : 1) * size * H * ratio) / (2 * Math.tan((camera.fov * Math.PI) / 360));
  Z.copy(camera.position).sub(up).normalize();
  U.uOn.value = dim * smoothstep(Z.dot(up), 0.05, 0.3) * (1 - smoothstep(zoom, 1.8, 3));
  if (wordsFor !== ev) { wordsFor = ev; wordsAt = 0; }
  if (wordsAt++ % 20 === 1) {
    [[$('link'), $('title'), $('date')], [$('year'), $('where')]].forEach((els, k) => {
      const r = els.map((e) => { inkOf.selectNodeContents(e); return inkOf.getBoundingClientRect(); }).filter((b) => b.width);
      if (!r.length) return;
      const l = Math.min(...r.map((b) => b.left)); const e = Math.max(...r.map((b) => b.right));
      const a = Math.min(...r.map((b) => b.top)); const z = Math.max(...r.map((b) => b.bottom)) + (k ? 0 : 60);
      U.uWords.value[k].set((l / W) * 2 - 1, 1 - (z / H) * 2, (e / W) * 2 - 1, 1 - (a / H) * 2);
    });
  }
  dust.spread(w * 1.25, 1.05);
  dust.update(dt, time);
}

// ── Words on the globe ────────────────────────────────────────────
let told = -1;
let heroPassed = -1;
const setText = (id, s) => { const el = $(id); if (el.textContent !== s) el.textContent = s; };
function yearHere() {
  const i = Math.floor(clamp(t, 0, list.length - 1));
  const a = list[i];
  const b = list[Math.min(i + 1, list.length - 1)];
  if (!a) return '';
  if (a.dating === 'primeval' && t - i < 0.5) return null;
  if (b.dating === 'primeval') return null;
  return formatYear(lerp(a.dating === 'primeval' ? b.year : a.year, b.year, t - i) || 1);
}
function tell() {
  const i = clamp(Math.round(t), 0, list.length - 1);
  const ev = list[i];
  if (!ev) return;
  setText('year', yearHere() ?? 'Before history');
  $('year').classList.toggle('words', !yearHere());
  $('caption').style.opacity = String(clamp(1.35 - Math.abs(t - i) * 2.4 - Math.max(0, Math.abs(vel) - 5) * 0.2, 0, 1));
  if (i !== heroPassed) {
    if (heroPassed >= 0) {
      sound.pluck(ev);
      if (drag?.pointer === 'touch') navigator.vibrate?.(ev.tier === 'major' ? 9 : 4);
    }
    heroPassed = i;
  }
  if (told === i) return;
  told = i;
  const w = WHERE[ev.id];
  const where = $('where');
  where.style.setProperty('--c', lane[ev.lane].glow);
  const age = ev.dating !== 'primeval' && LANE_NAMES[ev.lane]?.find((a) => ev.year >= a.from && ev.year < a.to);
  where.replaceChildren(el('b', '', w.place.name), el('span', '', w.sure === 'story' ? 'a story, not a place on a map' : [w.sure === 'about' ? 'or thereabouts' : '', age ? age.name : lane[ev.lane].name].filter(Boolean).join(' · ')));
  setText('title', ev.title);
  setText('date', ev.date);
  $('enter').style.setProperty('--c', lane[ev.lane].glow);

  // how the last scene led here, or what is crossing the map just now
  const step = thread?.steps[i];
  const route = !thread && trails.find((tr) => tr.route && tr.at === i)?.route;
  $('link').hidden = !(step?.text || route);
  if (step?.text) {
    $('linkSure').textContent = LINK_SURE[step.sure];
    $('linkSure').className = `link-sure ${step.sure}`;
    $('linkText').replaceChildren(step.text);
  } else if (route) {
    $('linkSure').textContent = ROUTE_KINDS[route.kind].name;
    $('linkSure').className = 'link-sure route';
    const a = el('a', '', `${route.short}: ${wayOf(route).replace(/^The /, 'the ')}, ${route.date}`);
    a.href = `../#route/${route.id}`;
    $('linkText').replaceChildren(a);
  }
  if (thread) setText('tName', `${thread.title} · ${i + 1} of ${list.length}`);
  $('tPrev').disabled = i === 0;
  $('tNext').disabled = i === list.length - 1;
  drawScrub();
  $('scrub').setAttribute('aria-valuetext', `${ev.title}, ${ev.date}`);
  $('scrub').setAttribute('aria-valuenow', i);
  $('scrub').setAttribute('aria-valuemin', 0);
  $('scrub').setAttribute('aria-valuemax', list.length - 1);
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

// ── The line of time along the foot of the screen ─────────────────
function drawScrub() {
  const c = $('scrub');
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (!w || !list.length) return;
  const d = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== w * d) { c.width = w * d; c.height = h * d; }
  const g = c.getContext('2d');
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  const pad = 18;
  const x = (i) => pad + (i / Math.max(1, list.length - 1)) * (w - pad * 2);
  const line = 14;
  list.forEach((e, i) => {
    g.strokeStyle = lane[e.lane].glow;
    g.globalAlpha = i <= t + 0.5 ? 0.95 : 0.34;
    g.lineWidth = list.length > 120 ? 1 : 2;
    const tall = e.tier === 'major' ? 7 : 4;
    g.beginPath();
    g.moveTo(x(i), line - tall);
    g.lineTo(x(i), line + tall);
    g.stroke();
  });
  g.globalAlpha = 1;
  g.fillStyle = '#fff6e0';
  g.fillRect(x(t) - 1, 0, 2, line * 2);
  g.font = 'italic 500 15px "Cormorant Garamond", Georgia, serif';
  g.fillStyle = 'rgba(244,234,216,.66)';
  g.textBaseline = 'alphabetic';
  let end = -1;
  const marks = thread ? list.map((e, i) => [i, formatYear(e.year)]) : CHAPTERS.map((ch) => [ch.prelude ? 0 : list.findIndex((e) => e.dating !== 'primeval' && e.year >= ch.year), ch.name]);
  for (const [i, name] of marks) {
    if (i < 0) continue;
    const wide = g.measureText(name).width;
    const at = clamp(x(i) - (thread ? wide / 2 : 0), 6, w - wide - 6);
    if (at < end + 12) continue;
    g.fillText(name, at, h - 5);
    end = at + wide;
  }
}

// ── Hands ─────────────────────────────────────────────────────────
let drag = null;
const fingers = new Map();
let pinch = 0;
const PULL = () => clamp(H * 0.19, 110, 190); // pixels from one scene to the next
const busy = () => !$('inside').hidden || !$('sheet').hidden;
const seek = (i) => { goal = clamp(i, 0, list.length - 1); vel = 0; dismiss(); };
let hinted = false;
function dismiss() { if (!hinted) { hinted = true; $('hint').classList.add('gone'); } }

canvas.addEventListener('pointerdown', (e) => {
  fingers.set(e.pointerId, e);
  try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ }
  if (fingers.size === 2) {
    const [a, b] = [...fingers.values()];
    pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    drag = null;
    return;
  }
  drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0, axis: null, at: performance.now(), pointer: e.pointerType, v: 0 };
  goal = null;
  vel = 0;
  spin.vl = 0;
});
canvas.addEventListener('pointermove', (e) => {
  if (!fingers.has(e.pointerId)) return;
  fingers.set(e.pointerId, e);
  if (fingers.size === 2) {
    const [a, b] = [...fingers.values()];
    const now = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    zoom = clamp((zoom * pinch) / Math.max(now, 1), 0.55, 5.5);
    pinch = now;
    dismiss();
    return;
  }
  if (!drag) return;
  const dx = e.clientX - drag.lx;
  const dy = e.clientY - drag.ly;
  const now = performance.now();
  const gap = Math.max(1, now - drag.at) / 1000;
  drag.at = now;
  drag.lx = e.clientX;
  drag.ly = e.clientY;
  drag.moved += Math.abs(dx) + Math.abs(dy);
  if (!drag.axis && drag.moved > 9) drag.axis = Math.abs(e.clientX - drag.x) > Math.abs(e.clientY - drag.y) * 1.25 ? 'x' : 'y';
  if (drag.axis === 'x') {
    const k = (camera.userData.reach * 1.5) / H;
    spin.lng -= dx * k;
    spin.vl = lerp(spin.vl, (-dx * k) / gap, 0.4);
    dismiss();
  } else if (drag.axis === 'y') {
    // pulling history toward you moves you forward through it, as on the board
    const by = dy / PULL();
    t = clamp(t + by, -0.3, list.length - 0.7);
    drag.v = lerp(drag.v, by / gap, 0.35);
    dismiss();
  }
});
function lift(e) {
  fingers.delete(e.pointerId);
  if (!drag) return;
  if (drag.moved < 9 && e.type === 'pointerup') {
    const ev = scenes.pick((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1, camera);
    if (ev && ev === list[Math.round(t)]) enter(ev);
    else if (ev) seek(list.indexOf(ev));
  } else if (drag.axis === 'y') {
    vel = performance.now() - drag.at < 90 ? clamp(drag.v, -60, 60) : 0;
  }
  if (performance.now() - drag.at > 90) spin.vl = 0;
  drag = null;
}
canvas.addEventListener('pointerup', lift);
canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.ctrlKey) { zoom = clamp(zoom * Math.exp(e.deltaY * 0.006), 0.55, 5.5); return; }
  goal = null;
  vel = clamp(vel + e.deltaY * (e.deltaMode === 1 ? 0.4 : 0.013), -45, 45);
  spin.lng += (e.deltaX * camera.userData.reach) / H;
  dismiss();
}, { passive: false });
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (!$('sheet').hidden) closeSheet(); else if (!$('inside').hidden) leave(); return; }
  if (!$('sheet').hidden) return;
  const step = { ArrowDown: 1, ArrowRight: 1, PageDown: 10, ArrowUp: -1, ArrowLeft: -1, PageUp: -10 }[e.key];
  if (!step) {
    if (e.key === 'Enter' && document.activeElement === document.body && !busy()) enter(list[Math.round(t)]);
    return;
  }
  if (!$('inside').hidden) return;
  e.preventDefault();
  seek(Math.round(goal ?? t) + step);
});
{
  const s = $('scrub');
  const to = (e) => {
    const r = s.getBoundingClientRect();
    goal = null;
    vel = 0;
    t = clamp((e.clientX - r.left - 18) / (r.width - 36), 0, 1) * (list.length - 1);
    dismiss();
    drawScrub();
  };
  s.addEventListener('pointerdown', (e) => { s.setPointerCapture(e.pointerId); held = true; to(e); });
  s.addEventListener('pointermove', (e) => { if (held) to(e); });
  for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { held = false; });
}
var held = false; // the line of time is under the finger

function travel(dt) {
  if (drag || held) return;
  if (goal !== null) {
    const d = goal - t;
    t += d * (1 - Math.exp(-dt * (Math.abs(d) > 3 ? 3 : 4)));
    if (Math.abs(goal - t) < 0.002) { t = goal; goal = null; }
    return;
  }
  t += vel * dt;
  vel *= Math.exp(-dt * 2.1);
  const last = list.length - 1;
  if (t < 0 || t > last) { vel = 0; t = lerp(t, clamp(t, 0, last), 1 - Math.exp(-dt * 10)); }
  // come to rest on a scene, not between two
  if (Math.abs(vel) < 1.4) {
    const to = clamp(Math.round(t + vel * 0.3), 0, last);
    t = lerp(t, to, 1 - Math.exp(-dt * 5));
    vel *= Math.exp(-dt * 6);
  }
}

// ── Inside a painting ─────────────────────────────────────────────
let dive = 0; // 0 over the Earth, 1 inside
let diving = 0;
let within = null;
let cameFrom = null;
let tilting = false;

function source([key, loc]) {
  const s = SOURCES[key] || EXTRA_SOURCES[key];
  if (!s) return null;
  const name = [s.author, s.title].filter(Boolean).join(', ');
  const text = `${name}${s.year ? ` (${s.year})` : ''}${loc ? `, ${loc}` : ''}`;
  if (!s.url) return el('span', '', text);
  const a = el('a', '', text);
  a.href = s.url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}
function showCites(cites) {
  const box = $('iCites');
  box.replaceChildren();
  const got = (cites || []).map(source).filter(Boolean);
  got.forEach((s, i) => { if (i) box.append('; '); box.append(s); });
  box.hidden = !got.length;
}
function describe(ev) {
  within = ev;
  const w = WHERE[ev.id];
  const m = manifest[ev.id];
  const told = NARRATIVES[ev.id] || {};
  const box = $('inside');
  box.style.setProperty('--c', lane[ev.lane].glow);
  $('iMeta').replaceChildren(el('b', '', ev.date), el('span', '', w.place.name));
  setText('iTitle', ev.title);
  const { title, artist, year } = creditFor(ev, m);
  $('iView').setAttribute('role', 'img');
  $('iView').setAttribute('aria-label', [title, artist].filter(Boolean).join(', '));

  // the scene as the board tells it, then every other account, each in its own light
  const voices = [{ kind: 'scene', label: 'The scene' }, ...(told.narratives || []).map((n) => ({ ...n, label: KIND[n.kind] || n.kind }))];
  const chips = voices.map((v) => {
    const b = el('button', `v-${v.kind}`);
    b.type = 'button';
    b.append(el('b', '', v.label));
    if (v.tradition) b.append(el('span', '', v.tradition));
    b.onclick = () => say(v, b);
    return b;
  });
  function say(v, b) {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    inside.voice(v.kind);
    $('iHead').hidden = !v.title;
    $('iHead').textContent = v.title || '';
    $('iSummary').textContent = v.kind === 'scene' ? ev.summary : v.text;
    showCites(v.kind === 'scene' ? told.claims?.summary : v.cites);
    $('iBody').animate?.([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: calm ? 0 : 320, easing: 'ease-out' });
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
  }
  $('iVoices').replaceChildren(...chips);
  $('iVoices').hidden = voices.length < 2;
  $('iVoices').scrollLeft = 0;
  say(voices[0], chips[0]);
  const more = el('a', '', 'The full record');
  more.href = `${import.meta.env.DEV ? '/' : '../'}events/${ev.id}/`;
  $('iSure').replaceChildren(el('b', '', `${DATING[ev.dating]}. `), [DATING_MEANS[ev.dating], ev.dateNote, SURE_NOTE[w.sure]].filter(Boolean).join(' '), ' ', more);

  // stand still, and let time pass
  const here = w.place.events.map((id) => byId[id]).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  $('iGround').hidden = here.length < 2;
  if (here.length > 1) {
    setText('iGroundHead', w.sure === 'story' ? `Also set at ${w.place.name}` : `On this ground: ${w.place.name}`);
    $('iGroundList').replaceChildren(...here.map((o) => {
      const li = el('li', o === ev ? 'now' : '');
      li.style.setProperty('--c', lane[o.lane].glow);
      const b = el('button');
      b.type = 'button';
      if (o === ev) b.setAttribute('aria-current', 'true');
      if (manifest[o.id]) {
        const img = el('img');
        img.src = `${base}thumbs/${o.id}.webp`;
        img.loading = 'lazy';
        img.alt = '';
        b.append(img);
      }
      b.append(el('b', '', o.title), el('span', '', o.date));
      b.onclick = () => { if (o !== within) move(o); };
      li.append(b);
      return li;
    }));
    const now = $('iGroundList').querySelector('.now');
    requestAnimationFrame(() => { $('iGroundList').scrollLeft = now.offsetLeft - 20; });
  }
  const credit = [title, artist, year].filter(Boolean).join(', ');
  $('iCredit').replaceChildren(`${credit}. `);
  if (m?.page) {
    const a = el('a', '', `${m.license || 'Public domain'}, Wikimedia Commons`);
    a.href = m.page;
    a.target = '_blank';
    a.rel = 'noopener';
    $('iCredit').append(a, '. The depth and the lamplight are added by computer.');
  }
  $('iText').scrollTop = 0;
}
let blink = 0; // the dark between one painting and the next
function enter(ev) {
  if (!ev || !$('inside').hidden) return;
  dismiss();
  cameFrom = document.activeElement;
  describe(ev);
  inside.open(ev);
  $('inside').hidden = false;
  document.body.classList.add('within');
  diving = 1;
  blink = 0;
  history.pushState({ inside: ev.id }, '', `#event/${ev.id}`);
  $('iTitle').focus({ preventScroll: true });
  askTilt();
}
/** From one scene to another without going back up. */
function move(ev) {
  history.replaceState({ inside: ev.id }, '', `#event/${ev.id}`);
  blink = 1;
  describe(ev);
  inside.open(ev);
  if (!thread && !list.includes(ev)) {
    shownLanes.add(ev.lane);
    setList(ORDER.filter((e) => shownLanes.has(e.lane)), ev);
  }
  const i = list.indexOf(ev);
  if (i >= 0) { t = i; vel = 0; goal = null; focus.copy(units[i]); }
}
function leave(fromHistory) {
  if ($('inside').hidden) return;
  if (!fromHistory && history.state?.inside) { history.back(); return; } // comes round again through popstate
  $('inside').hidden = true;
  document.body.classList.remove('within');
  diving = 0;
  within = null;
  inside.close();
  cameFrom?.focus?.({ preventScroll: true });
}
window.addEventListener('popstate', () => { if (!history.state?.inside) leave(true); });
$('iBack').onclick = () => leave();
$('enter').onclick = () => enter(list[clamp(Math.round(t), 0, list.length - 1)]);
{
  const v = $('iView');
  let last = null;
  v.addEventListener('pointerdown', (e) => { last = e; v.setPointerCapture(e.pointerId); });
  v.addEventListener('pointermove', (e) => {
    if (last) { inside.drag(e.clientX - last.clientX, e.clientY - last.clientY); last = e; } else if (e.pointerType === 'mouse') inside.lean((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2);
  });
  for (const n of ['pointerup', 'pointercancel']) v.addEventListener(n, () => { last = null; });
}
// tilting the phone leans into the painting, from however it was being held
function askTilt() {
  if (tilting || calm || typeof DeviceOrientationEvent === 'undefined') return;
  const begin = () => { tilting = true; onTilt((x, y) => inside.lean(x, y), () => !!within); };
  if (DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then((r) => { if (r === 'granted') begin(); }).catch(() => {});
  else begin();
}

// ── Threads, lanes, about ─────────────────────────────────────────
let sheetFrom = null;
function sheet(title, ...body) {
  sheetFrom = document.activeElement;
  setText('sheetTitle', title);
  $('sheetBody').replaceChildren(...body);
  $('sheet').hidden = false;
  $('sheetBody').scrollTop = 0;
  $('sheetTitle').focus({ preventScroll: true });
}
function closeSheet() {
  $('sheet').hidden = true;
  sheetFrom?.focus?.({ preventScroll: true });
}
$('sheet').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });
$('sheet').addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const all = [...$('sheet').querySelectorAll('button, a, input')].filter((x) => x.offsetParent);
  const at = e.shiftKey ? all[0] : all.at(-1);
  if (document.activeElement === at) { e.preventDefault(); (e.shiftKey ? all.at(-1) : all[0]).focus(); }
});

function follow(th) {
  thread = th;
  document.body.classList.toggle('threading', !!th);
  $('threadbar').hidden = !th;
  spin.lng = spin.lat = 0;
  zoom = 1;
  if (th) {
    setList(th.steps.map((s) => byId[s.id]), byId[th.steps[0].id]);
    history.replaceState(null, '', `#thread/${th.id}`);
  } else {
    setList(ORDER.filter((e) => shownLanes.has(e.lane)));
    history.replaceState(null, '', location.pathname);
  }
}
$('threadsBtn').onclick = () => {
  const ul = el('ul', 'threads');
  for (const th of THREADS) {
    const b = el('button');
    b.type = 'button';
    const faces = el('span', 'faces');
    for (const s of [th.steps[0], th.steps[Math.floor(th.steps.length / 2)], th.steps.at(-1)]) {
      const img = el('img');
      img.src = `${base}thumbs/${s.id}.webp`;
      img.alt = '';
      faces.append(img);
    }
    const first = byId[th.steps[0].id];
    const end = byId[th.steps.at(-1).id];
    b.append(faces, el('b', '', th.title), el('span', 'note', th.note), el('span', 'span', `${th.steps.length} scenes, ${formatYear(first.year)} to ${formatYear(end.year)}`));
    b.onclick = () => { closeSheet(); follow(th); dismiss(); };
    const li = el('li');
    li.append(b);
    ul.append(li);
  }
  sheet('Follow a thread', el('p', 'lead', 'One scene leads to another. Each step says how, and how sure historians are of it.'), ul);
};
$('tEnd').onclick = () => follow(null);
$('tPrev').onclick = () => seek(Math.round(goal ?? t) - 1);
$('tNext').onclick = () => seek(Math.round(goal ?? t) + 1);

$('lanesBtn').onclick = () => {
  const box = el('div', 'lanes');
  for (const l of LANES) {
    const row = el('label');
    row.style.setProperty('--c', l.glow);
    const input = el('input');
    input.type = 'checkbox';
    input.checked = shownLanes.has(l.id);
    input.onchange = () => {
      if (input.checked) shownLanes.add(l.id);
      else if (shownLanes.size > 1) shownLanes.delete(l.id);
      else { input.checked = true; return; } // the last one stays
      try { localStorage.setItem(LANES_KEY, JSON.stringify([...shownLanes])); } catch { /* private mode */ }
      if (thread) follow(null);
      else setList(ORDER.filter((e) => shownLanes.has(e.lane)));
    };
    row.append(input, el('b', '', l.name), el('span', '', `${ORDER.filter((e) => e.lane === l.id).length} scenes`));
    box.append(row);
  }
  sheet('Whose history', el('p', 'lead', 'Keep a few and the Earth turns less between scenes.'), box);
};
$('soundBtn').onclick = () => {
  const on = sound.toggle();
  $('soundBtn').setAttribute('aria-pressed', String(on));
  if (on) sound.pluck(list[Math.round(t)]);
};
$('aboutBtn').onclick = () => {
  const p = (s) => el('p', '', s);
  const back = el('p');
  const a = el('a', '', 'Go to the main Timelines');
  a.href = '../';
  back.append(a);
  const count = (s) => Object.values(WHERE).filter((w) => w.sure === s).length;
  sheet('About this experiment',
    p('This is a trial version of Timelines. The same scenes, dates and sources are here, set on the Earth instead of a board. The main site is unchanged.'),
    p('Pull down to travel through time, or drag the line at the foot of the screen. Swipe sideways to turn the Earth, and pinch to rise or come closer. Every light on the map is a place where something has already happened.'),
    p('Tap a scene to step inside the painting. Drag or tilt to look around. The other accounts of it are each told in a light of their own.'),
    el('h3', '', 'How sure are the places?'),
    p(`Of ${ORDER.length} scenes, ${count('known')} stand where they are known to have happened. For ${count('about')} the place is traditional, debated or approximate, and the page says so. The other ${count('story')} are stories with no place on a map, and stand where they were told or set.`),
    el('h3', '', 'The armies, ships and fires made of dots'),
    p('These are drawn by the computer to set the mood. The arms, engines and ships are of the right age and people as far as that is known, but the numbers and places of the fighters are invented. Where people who could not fight back were killed, there are lamps instead.'),
    p('Coastlines are today’s. Paths over the ground join two places and do not trace the road that was taken. The depth in the paintings is a computer’s guess, not the artist’s.'),
    p('Coast: Natural Earth. Relief: NASA. Depth: Depth Anything V2.'),
    back);
};

// ── Every frame ───────────────────────────────────────────────────
const clock = { last: 0, slow: 0, n: 0 };
function frame(ms) {
  const time = ms / 1000;
  const dt = Math.min(0.05, Math.max(0.001, time - clock.last));
  // on a phone that can't keep up, draw fewer pixels before anything else gives way
  if (clock.last && time - clock.last < 0.2) {
    clock.slow += time - clock.last;
    if (++clock.n === 50) {
      if (clock.slow / 50 > 0.026) {
        if (dust.group.visible) dust.thin();
        if (ratio > 1) { ratio = Math.max(1, ratio * 0.82); resize(); }
      }
      clock.slow = clock.n = 0;
    }
  }
  clock.last = time;
  step(dt, time);
}
function step(dt, time) {
  if (!busy()) travel(dt);
  if (!drag) {
    spin.lng += spin.vl * dt;
    spin.vl *= Math.exp(-dt * 2.4);
    // travelling on lets go of a turn made by hand
    const going = Math.min(1, Math.abs(vel) / 3 + (goal !== null ? 1 : 0));
    spin.lng *= Math.exp(-dt * 4 * going);
  } else if (drag.axis === 'y') spin.lng *= Math.exp(-dt * 3);
  if (spin.lng > Math.PI) spin.lng -= Math.PI * 2;
  if (spin.lng < -Math.PI) spin.lng += Math.PI * 2;

  dive = clamp(dive + (diving - dive > 0 ? 1 : -1) * dt / (calm ? 0.25 : diving ? 1.5 : 0.8), 0, 1);
  if (diving === 1 && dive > 0.999) dive = 1;
  blink = Math.max(0, blink - dt * 1.1);
  const size = aim(dt, time);
  renderer.clear();
  if (dive < 1) {
    const dim = 1 - smoothstep(dive, 0.15, 0.75);
    globe.uniforms.uTime.value = time % 1000;
    globe.uniforms.uDim.value = dim * (loaded ? 1 : 0);
    lights.uniforms.uDim.value = dim;
    lights.uniforms.uNow.value = t;
    lights.uniforms.uTime.value = time % 1000;
    lights.uniforms.uPx.value = ratio;
    updatePaths(time % 1000);
    scenes.update(t, camera, size, time % 1000, Math.abs(vel));
    updateDust(dt, calm ? 3 : time, size, dim);
    renderer.render(world, camera);
  }
  if (dive > 0.3 && diving) {
    inside.update(dt, time, smoothstep(dive, 0.3, 1) * (1 - smoothstep(blink, 0.0, 0.9)));
    renderer.render(inside.scene, inside.camera);
  } else if (dive === 0 && !diving) inside.free();
  tell();
  if (vel || goal !== null || drag) drawScrub();
}

// ── Begin ─────────────────────────────────────────────────────────
resize();
window.addEventListener('resize', resize);
document.fonts?.ready.then(drawScrub);
setList(ORDER.filter((e) => shownLanes.has(e.lane)), ORDER.find((e) => shownLanes.has(e.lane)));
{
  const [, kind, id] = location.hash.match(/^#(event|thread)\/([\w-]+)$/) || [];
  if (kind === 'thread') { const th = THREADS.find((x) => x.id === id); if (th) follow(th); }
  if (kind === 'event' && byId[id]) {
    if (!shownLanes.has(byId[id].lane)) shownLanes.add(byId[id].lane);
    setList(ORDER.filter((e) => shownLanes.has(e.lane)), byId[id]);
    history.replaceState(null, '', location.pathname);
  }
}
focus.copy(units[Math.round(t)]);
if (new URLSearchParams(location.search).has('still')) {
  // for taking pictures: nothing moves until it is told to
  window.next = { step, seek: (i, hold = false) => { t = i; vel = 0; goal = null; held = hold; }, at: (id) => list.indexOf(byId[id]), arrive: () => { arrive = 1; }, enter: (id) => enter(byId[id]), loaded: () => loaded, zoom: (z) => { zoom = z; } };
} else renderer.setAnimationLoop(frame);
