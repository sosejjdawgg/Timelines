import * as THREE from 'three';
import {
  EVENTS, LANES, CHAPTERS, LANE_NAMES,
  yearToDist, distToYear, eventDist, layoutAxis, PRELUDE, MAX_DIST, formatYear, gridYears, FOLD_KEY, FOLDED,
} from './data/timeline.js';
import { isMinor } from './data/categories.js';
import { buildEventTexture, buildPlaceholderTexture, buildCaptionTexture, textCanvas } from './art.js';
import { createDetail } from './detail.js';
import { createStory } from './story.js';
import { createRoutes } from './routes.js';
import { createCrossing } from './crossing.js';
import { ROUTES, KINDS as ROUTE_KINDS, wayOf } from './data/routes.js';
import { createFilter } from './filter.js';
import { createSky } from './sky.js';
import { createCinema } from './cinema.js';
import { uLin, LIN_DECL, LIN_OUT } from './linear.js';

// the experimental version is this same app one folder down (src/next/main.js)
const BASE = document.documentElement.dataset.base ?? import.meta.env.BASE_URL;

// ── The horizon ───────────────────────────────────────────────────
// Past a set distance from the camera the whole world bends downward, so the far
// board drops away and distant scenes climb up over the horizon as you travel.
const CURVE_START = 34; // view depth where the bend begins
const CURVE_K = 0.0032; // how sharply it falls
const curveDrop = (depth) => {
  const d = Math.max(0, depth - CURVE_START);
  return CURVE_K * d * d;
};
const CURVE_GLSL = `mvPosition.y -= ${CURVE_K.toFixed(5)} * pow(max(0.0, -mvPosition.z - ${CURVE_START.toFixed(1)}), 2.0);`;
THREE.ShaderChunk.project_vertex = THREE.ShaderChunk.project_vertex.replace(
  'gl_Position = projectionMatrix * mvPosition;',
  `${CURVE_GLSL}\ngl_Position = projectionMatrix * mvPosition;`,
);

// ── Board dimensions ──────────────────────────────────────────────
const HALF = 16; // half-width of the flat floor
const RIM = 10; // width of the curved rim on each side
const RISE = 7; // how high the rim curls
const START = -10; // the floor begins just before the first scene, and runs on past the last
const PAST_END = 40;
const laneById = Object.fromEntries(LANES.map((l) => [l.id, l]));

// ── Lanes: which are on, where they sit (animated when toggled) ───
// A reader can recolour and rename lanes in the Lanes menu; the glow is a lighter tint of the colour.
const STYLE_KEY = 'timelines.laneStyle';
const GLOW_KEY = 'timelines.glow';
const DEFAULT_STYLE = Object.fromEntries(LANES.map((l) => [l.id, { color: l.color, glow: l.glow, name: l.name, short: l.short, abbr: l.abbr }]));
const lighten = (hex, t) => {
  const c = new THREE.Color(hex);
  return `#${c.lerp(new THREE.Color('#fff4e0'), t).getHexString()}`;
};
let laneStyle = {};
try { laneStyle = JSON.parse(localStorage.getItem(STYLE_KEY) || '{}') || {}; } catch { /* private mode */ }
function styleLane(l) {
  const d = DEFAULT_STYLE[l.id];
  const st = laneStyle[l.id] || {};
  l.color = st.color || d.color;
  l.glow = st.color ? lighten(st.color, 0.32) : d.glow;
  l.name = st.name || d.name;
  l.short = st.name ? undefined : d.short;
  l.abbr = st.abbr || d.abbr;
}
for (const l of LANES) styleLane(l);
let glowOn = false;
try { glowOn = localStorage.getItem(GLOW_KEY) === '1'; } catch { /* private mode */ }
const HOT_KEY = 'timelines.hotLane';
let hotOn = false;
try { hotOn = localStorage.getItem(HOT_KEY) === '1'; } catch { /* private mode */ }
const ROUTES_KEY = 'timelines.routes';
let routesOn = true;
try { routesOn = localStorage.getItem(ROUTES_KEY) !== '0'; } catch { /* private mode */ }
let glowAmt = glowOn ? 1 : 0;

const LANE_KEY = 'timelines.lanes.v2';
const DEFAULT_LANES = ['england', 'christianity', 'rome']; // the rest are switched on from the Lanes menu
const laneOn = Object.fromEntries(LANES.map((l) => [l.id, DEFAULT_LANES.includes(l.id)]));
try {
  const saved = JSON.parse(localStorage.getItem(LANE_KEY) || 'null');
  if (saved) for (const id in saved) if (id in laneOn) laneOn[id] = !!saved[id];
  if (!LANES.some((l) => laneOn[l.id])) for (const id in laneOn) laneOn[id] = DEFAULT_LANES.includes(id);
} catch { /* private mode */ }
// Study pages link in with #event/<id> (opens that scene), #lane/<id> (starts that lane at its
// first scene) or #route/<id> (opens that trade route, with the lanes it joins). A lane switched on this way is not saved over the reader's own choice.
const [linkKind, linkId] = location.hash.slice(1).split('/');
const linked = linkKind === 'event' ? EVENTS.find((e) => e.id === linkId)
  : linkKind === 'lane' ? EVENTS.find((e) => e.lane === linkId) : undefined;
if (linked) laneOn[linked.lane] = true;
const linkedRoute = linkKind === 'route' ? ROUTES.find((r) => r.id === linkId) : undefined;
if (linkedRoute) {
  routesOn = true;
  for (const end of [linkedRoute.from, linkedRoute.to]) if (end.lane) laneOn[end.lane] = true;
}
// Each lane's minor events can be switched off, leaving only its turning points.
const MINOR_KEY = 'timelines.minor';
const minorOn = Object.fromEntries(LANES.map((l) => [l.id, true]));
try {
  const saved = JSON.parse(localStorage.getItem(MINOR_KEY) || 'null');
  if (saved) for (const id in saved) if (id in minorOn) minorOn[id] = !!saved[id];
} catch { /* private mode */ }
if (linked && linkKind === 'event' && isMinor(linked)) minorOn[linked.lane] = true;
const onBoard = (ev) => laneOn[ev.lane] && (minorOn[ev.lane] || !isMinor(ev));
// A filter lights some of the scenes on the board and fades the rest back; `isLit` is what the
// reader is being shown, and what the steps from scene to scene stop at.
const filter = createFilter({ events: EVENTS, isShown: onBoard, onChange: () => applyFilter(), mustLight: linkKind === 'event' ? linked : null });
const isLit = (ev) => onBoard(ev) && filter.matches(ev);
const FADED = 0.13; // how much of a scene is left when the filter passes over it
// Things that stand at a year on the board; moved whenever the years are laid out afresh.
const placers = [];
function atYear(place) { placers.push(place); place(); }
window.addEventListener('hashchange', () => location.reload());
const laneX = {}; // current x of each lane centre (before the phone squeeze)
const laneXT = {}; // where it is heading
const laneVis = {}; // 0..1 fade
let laneW = (2 * HALF) / LANES.length; // current
let laneWT = laneW;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
// Christianity sits in the centre. The other lanes alternate left and right of it,
// busiest first, so the lanes with the fewest scenes end up at the sides.
const sceneCount = {};
for (const ev of EVENTS) sceneCount[ev.lane] = (sceneCount[ev.lane] || 0) + 1;
// A reader can also drag the lanes into their own order in the Lanes menu.
const ORDER_KEY = 'timelines.laneOrder';
let customOrder = null;
try {
  const saved = JSON.parse(localStorage.getItem(ORDER_KEY) || 'null');
  if (Array.isArray(saved)) {
    const ids = saved.filter((id) => LANES.some((l) => l.id === id));
    for (const l of LANES) if (!ids.includes(l.id)) ids.push(l.id);
    customOrder = ids;
  }
} catch { /* private mode */ }
function laneOrder() {
  if (customOrder) return customOrder.map((id) => LANES.find((l) => l.id === id)).filter((l) => laneOn[l.id]);
  return autoOrder();
}
function autoOrder() {
  const on = LANES.filter((l) => laneOn[l.id]);
  const centre = on.find((l) => l.id === 'christianity');
  const rest = on.filter((l) => l !== centre)
    .sort((a, b) => (sceneCount[b.id] || 0) - (sceneCount[a.id] || 0) || LANES.indexOf(a) - LANES.indexOf(b));
  const left = [];
  const right = [];
  rest.forEach((l, i) => (i % 2 ? right : left).push(l));
  return [...left.reverse(), ...(centre ? [centre] : []), ...right];
}
function layoutTargets() {
  const on = laneOrder();
  laneWT = (2 * HALF) / on.length;
  on.forEach((l, i) => { laneXT[l.id] = -HALF + laneWT * (i + 0.5); });
  // a lane being switched off fades out where it stands; one never yet shown waits in the centre
  for (const l of LANES) if (laneXT[l.id] === undefined) laneXT[l.id] = 0;
}
layoutTargets();
for (const l of LANES) { laneX[l.id] = laneXT[l.id] ?? 0; laneVis[l.id] = laneOn[l.id] ? 1 : 0; }
laneW = laneWT;
// The screen can't always see the board's full width where scenes stand, so the lanes are drawn
// in toward the middle just enough that the outermost lanes' scenes stay on screen. This follows
// the number of lanes on and the shape of the screen.
let kSq = 0.62;
let kSqSet = false;
const squeeze = () => kSq;

const FOG = new THREE.Color('#2b231d');

function rimY(x) {
  const t = Math.max(0, Math.abs(x) - HALF) / RIM;
  return RISE * t * t;
}

// ── Renderer, scene, camera ───────────────────────────────────────
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
// Quality: High by default. Medium and Low trade sharpness and effects for speed; the app only
// suggests Low when frames are clearly struggling, and never lowers quality by itself.
const QUALITY_KEY = 'timelines.quality';
let quality = 'high';
try { quality = localStorage.getItem(QUALITY_KEY) || 'high'; } catch { /* private mode */ }
const QUALITY = {
  high: { pr: 2, lite: false, samples: 4, film: true, dust: 1 },
  medium: { pr: 1.5, lite: true, samples: 0, film: true, dust: 0.5 },
  low: { pr: 1, lite: true, samples: 0, film: false, dust: 0.25 },
};
const Q = () => QUALITY[quality] || QUALITY.high;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q().pr));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(FOG, 60, 190);
const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 500);

// ── Atmosphere: a night sky behind everything, and dust drifting in the air ──
const VIS_KEY = 'timelines.visuals';
const visuals = { sky: true, map: true, dust: true, sound: true, cinema: true };
try { Object.assign(visuals, JSON.parse(localStorage.getItem(VIS_KEY) || '{}')); } catch { /* private mode */ }
const sky = createSky(renderer);
sky.set(visuals);
renderer.autoClear = false;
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
    size: 0.22, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(pts);
  return pts;
})();

const cinema = createCinema(renderer, { samples: Q().samples });
cinema.lite = Q().lite;
cinema.amount = visuals.cinema ? 1 : 0;

// embers: a few brighter sparks rising slowly, caught by the bloom
const embers = (() => {
  const n = 160;
  const arr = new Float32Array(n * 3);
  const sp = [];
  for (let i = 0; i < n; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 60;
    arr[i * 3 + 1] = Math.random() * 18;
    arr[i * 3 + 2] = -Math.random() * 140;
    sp.push(0.25 + Math.random() * 0.6, Math.random() * 6.28);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({
    size: 0.32, map: dust.material.map, color: new THREE.Color('#ffb25c').multiplyScalar(2.2), transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  pts.userData.sp = sp;
  scene.add(pts);
  return pts;
})();

// low mist drifting over the floor, lit warm toward the horizon
const mist = (() => {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uAmt: { value: 0 }, uLin },
    vertexShader: /* glsl */ `
      varying vec3 vW; varying float vDepth;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vec4 mvPosition = viewMatrix * w;
        vDepth = -mvPosition.z;
        ${CURVE_GLSL}
        gl_Position = projectionMatrix * mvPosition;
      }`,
    fragmentShader: /* glsl */ `
      ${LIN_DECL}
      uniform float uTime, uAmt; varying vec3 vW; varying float vDepth;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
      void main() {
        vec2 q = vW.xz * 0.045 + vec2(uTime * 0.012, uTime * 0.02);
        float n = fbm(q + fbm(q * 1.7 - uTime * 0.01));
        float m = smoothstep(0.42, 0.85, n);
        float a = m * smoothstep(8.0, 30.0, vDepth) * (1.0 - smoothstep(150.0, 230.0, vDepth)) * 0.16 * uAmt;
        vec3 col = mix(vec3(0.55, 0.5, 0.45), vec3(1.0, 0.78, 0.5), smoothstep(40.0, 160.0, vDepth));
        gl_FragColor = vec4(col, a);
        ${LIN_OUT}
      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 260, 1, 60), mat);
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = -2;
  scene.add(m);
  return m;
})();

const rig = { camY: 8, back: 15, ahead: 30, lookY: 1.5, portrait: false };
const rimLabels = [];
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  cinema.setSize(w, h);
  camera.aspect = w / h;
  const portrait = w / h < 0.85;
  camera.fov = portrait ? 62 : 46;
  Object.assign(rig, portrait
    ? { camY: 15, back: 21, ahead: 24, lookY: -2, portrait: true }
    : { camY: 5.5, back: 14, ahead: 30, lookY: 1.5, portrait: false });
  for (const l of rimLabels) l.s.visible = !portrait && l.major;
  scene.fog.near = portrait ? 70 : 80;
  scene.fog.far = portrait ? 240 : 260;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ── Board ─────────────────────────────────────────────────────────
// The floor, its banks and everything drawn flat on it narrow together with the lanes, so the
// lanes always run right up to the foot of the banks.
const boardGroup = new THREE.Group();
scene.add(boardGroup);
const MAX_LANES = 8;
const FLOOR_STEP = 4; // depth of one row of the floor
const boardUniforms = {
  uCols: { value: Array.from({ length: MAX_LANES }, () => new THREE.Color()) },
  uN: { value: 3 },
  uHot: { value: new Array(MAX_LANES).fill(0) },
  uK: { value: 1 },
  uFocus: { value: 0 },
  uTime: { value: 0 },
  uLin,
  uHalf: { value: HALF },
  uShift: { value: 0 },
  uEnds: { value: new THREE.Vector2(-START, -1000) },
  fogColor: { value: FOG },
  fogNear: { value: 60 },
  fogFar: { value: 190 },
};
{
  // one stretch of floor, moved along with the camera; it is long enough to pass the horizon
  const geo = new THREE.PlaneGeometry(2 * (HALF + RIM), FLOOR_STEP * 110, 120, 110);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -FLOOR_STEP * 47);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, rimY(pos.getX(i)));
  geo.computeVertexNormals();
  const mat = new THREE.ShaderMaterial({
    uniforms: boardUniforms,
    vertexShader: /* glsl */ `
      uniform float uShift;
      varying vec3 vPos; varying float vDepth;
      void main() {
        vPos = vec3(position.xy, position.z + uShift);
        vec4 mvPosition = modelViewMatrix * vec4(vPos, 1.0);
        vDepth = -mvPosition.z;
        ${CURVE_GLSL}
        gl_Position = projectionMatrix * mvPosition;
      }`,
    fragmentShader: /* glsl */ `
    ${LIN_DECL}
      uniform vec3 uCols[${MAX_LANES}]; uniform float uHot[${MAX_LANES}]; uniform vec3 fogColor; uniform vec2 uEnds; uniform float uFocus, uTime, uHalf, uN, uK, fogNear, fogFar;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      varying vec3 vPos; varying float vDepth;
      void main() {
        if (vPos.z > uEnds.x || vPos.z < uEnds.y) discard;
        float x = vPos.x;
        vec3 col = vec3(0.085, 0.072, 0.062);
        // faint lane wash
        float lane = smoothstep(uHalf + 0.4, uHalf - 2.5, abs(x));
        float xs = x; // lane space (the whole board is narrowed with the lanes)
        float lw = 2.0 * uHalf / uN;
        float fi = clamp(floor((xs + uHalf) / lw), 0.0, uN - 1.0);
        vec3 tint = uCols[0];
        float hot = 0.0;
        for (int i = 0; i < ${MAX_LANES}; i++) if (float(i) == fi) { tint = uCols[i]; hot = uHot[i]; }
        float inLanes = step(abs(xs), uHalf);
        // the lane whose scene is about to drop lights up, brightest around the now line
        float dd = vPos.z + uFocus;
        float near = exp(-dd * dd / 900.0);
        float edgeIn = smoothstep(0.0, 0.5, min(fract((xs + uHalf) / lw), 1.0 - fract((xs + uHalf) / lw)) * lw);
        col += tint * (0.06 + hot * (0.05 + 0.22 * near) * (0.55 + 0.45 * edgeIn)) * lane * inLanes;
        // lane dividers
        float fr = fract((xs + uHalf) / lw);
        float dv = min(fr, 1.0 - fr) * lw * uK;
        col += vec3(0.9, 0.8, 0.6) * 0.07 * smoothstep(0.12, 0.0, dv) * step(abs(xs), uHalf - 0.3);
        col += tint * hot * 0.5 * (0.35 + near) * smoothstep(0.2, 0.0, dv) * inLanes; // its edges glow
        // pool of light around "now"
        float d = vPos.z + uFocus;
        col += vec3(1.0, 0.85, 0.6) * 0.07 * exp(-d * d / 300.0) * lane;
        // centre divider
        // the rims: banks of engraved, gilded earth either side of the lanes
        float ax = abs(x);
        float onRim = step(uHalf, ax);
        float rim = smoothstep(uHalf, uHalf + 10.0, ax);
        vec3 bank = vec3(0.11, 0.092, 0.078);
        float grain = noise(vec2(vPos.z * 0.6, ax * 1.4)) * 0.6 + noise(vec2(vPos.z * 3.1, ax * 5.0)) * 0.4;
        bank *= 0.82 + 0.3 * grain;
        // the outer lanes' pigment seeps into the banks beside them
        vec3 side = x < 0.0 ? uCols[0] : uCols[int(max(0.0, uN - 1.0))];
        bank += side * 0.08 * (1.0 - rim * 0.6);
        // contour lines, like an engraved map of a hillside
        float h = vPos.y * 1.6 + noise(vec2(vPos.z * 0.15, ax * 0.3)) * 0.9;
        float fw = max(fwidth(h), 0.002);
        float contour = smoothstep(0.5 - fw * 1.6, 0.5 - fw * 0.3, abs(fract(h) - 0.5));
        // fine engraver's hatching across the slope
        float hat = smoothstep(0.35, 0.0, abs(fract((vPos.z + vPos.y * 2.0) * 1.3) - 0.5) - 0.32);
        // ribs every so often, the frets carried up the banks
        float rz = abs(fract(vPos.z / 12.0) - 0.5) * 12.0;
        float rib = smoothstep(0.08, 0.0, rz - 0.02) * smoothstep(uHalf + 0.5, uHalf + 3.0, ax);
        vec3 gold = vec3(0.9, 0.74, 0.45);
        float lit = 0.6 + 0.9 * exp(-d * d / 900.0); // the banks catch the light at the now line
        bank += gold * (0.15 * contour + 0.035 * hat * rim + 0.12 * rib) * lit;
        // a gilded lip where the lanes meet the bank
        bank += gold * 0.22 * smoothstep(0.1, 0.0, abs(ax - uHalf - 0.05)) * lit;
        col = mix(col, bank, onRim * smoothstep(uHalf, uHalf + 0.6, ax) + 0.0);
        float fog = smoothstep(fogNear, fogFar, vDepth) * (1.0 - 0.35 * onRim); // the banks stand out of the haze a little
        gl_FragColor = vec4(mix(col, fogColor, fog), 1.0);
        ${LIN_OUT}
      }`,
  });
  const board = new THREE.Mesh(geo, mat);
  board.frustumCulled = false; // it is moved in the shader
  boardGroup.add(board);
}

// Dates projected onto the frets: big condensed type lying on the floor,
// lit up as it nears the now line.
const fretYears = [];
const fretLabels = [];
async function buildFretLabels() {
  try { await document.fonts.load('800 120px "Barlow Condensed"'); } catch { /* fallback font */ }
  const SIZE = 150;
  const PAD = 24;
  const FONT = `800 ${SIZE}px "Barlow Condensed", "Arial Narrow", sans-serif`;
  for (const { y, isMajor } of fretYears) {
    const text = formatYear(y).toUpperCase();
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.font = FONT;
    c.width = Math.ceil(ctx.measureText(text).width) + PAD * 2;
    c.height = SIZE + PAD * 2;
    ctx.font = FONT;
    ctx.textBaseline = 'top';
    ctx.shadowColor = 'rgba(255,226,170,0.55)'; // a tight halo, not a bloom
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#fff4dc';
    ctx.fillText(text, PAD, PAD);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const h = isMajor ? 7 : 4;
    const mw = (h * c.width) / c.height;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(mw, h), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.04, 0);
    scene.add(m);
    // majors are projected on both edges of the board on wide screens, like a ruler
    let m2 = null;
    if (isMajor) {
      m2 = new THREE.Mesh(m.geometry, mat.clone());
      m2.rotation.x = -Math.PI / 2;
      m2.position.set(0, 0.04, 0);
      scene.add(m2);
    }
    const bar = new THREE.Mesh(
      new THREE.PlaneGeometry(2 * HALF, isMajor ? 0.16 : 0.07),
      new THREE.MeshBasicMaterial({ color: '#f2cf8a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }),
    );
    bar.rotation.x = -Math.PI / 2;
    bar.position.set(0, 0.03, 0);
    boardGroup.add(bar);
    const f = { m, m2, bar, z: 0, mw, h, padW: (PAD * h) / c.height, base: isMajor ? 0.42 : 0.24 };
    fretLabels.push(f);
    atYear(() => {
      f.z = bar.position.z = -yearToDist(y);
      if (m2) m2.position.z = f.z + h / 2 + 0.25;
    });
  }
}

// Grid lines, rim rulers and year labels
{
  const major = [];
  for (const y of gridYears()) {
    const isMajor = y % 1000 === 0 || y === 0 || (y > -1000 && y < 0 && y % 500 === 0);
    if (isMajor) major.push(y);
    fretYears.push({ y, isMajor });
    const label = textSprite(formatYear(y), isMajor ? 2.1 : 1.4, isMajor ? 0.9 : 0.55);
    label.position.set(-(HALF + RIM + 3.2), RISE + 0.6, 0);
    scene.add(label);
    const label2 = label.clone();
    label2.position.x *= -1;
    scene.add(label2);
    atYear(() => { label.position.z = label2.position.z = -yearToDist(y); });
    rimLabels.push({ s: label, major: isMajor, x: label.position.x }, { s: label2, major: isMajor, x: label2.position.x });
  }
  const lines = (arr, color, opacity) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  };
  const frets = lines(major.flatMap(() => [-HALF, 0.01, 0, HALF, 0.01, 0]), '#f4ead8', 0.12);
  frets.frustumCulled = false;
  boardGroup.add(frets);
  atYear(() => {
    const at = frets.geometry.attributes.position;
    major.forEach((y, i) => { at.setZ(i * 2, -yearToDist(y)); at.setZ(i * 2 + 1, -yearToDist(y)); });
    at.needsUpdate = true;
  });

}

function textSprite(text, height, opacity = 1) {
  const c = textCanvas(text, { font: '600 72px "Cormorant Garamond", Georgia, serif', color: '#f4ead8' });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity, depthWrite: false }));
  s.scale.set((height * c.width) / c.height, height, 1);
  return s;
}

// Floor text and bands follow their lane when lanes are toggled or squeezed.
const floorBits = []; // { o, lane, w, line, base }
function addFloorText(title, sub, laneId, d, color, maxW = (2 * HALF) / 3 - 1) {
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
  m.position.set(0, 0.03, -d - h / 2);
  scene.add(m);
  floorBits.push({ o: m, lane: laneId, w, base: 0.6, paint: laneId && (() => textCanvas(title, {
    font: '600 92px "Cormorant Garamond", Georgia, serif', color: laneById[laneId].glow, letterSpacing: 18,
    sub, subFont: '500 34px Inter, sans-serif', subColor: 'rgba(244,234,216,0.75)',
  })) });
}

// Era / name bands painted on the floor
function addBands(bands, laneId) {
  const lane = laneById[laneId];
  for (const b of bands) {
    const c = textCanvas(b.name.toUpperCase(), {
      font: '600 92px "Cormorant Garamond", Georgia, serif', color: lane.glow, letterSpacing: 18,
      sub: b.note, subFont: '500 34px Inter, sans-serif', subColor: 'rgba(244,234,216,0.75)',
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const w = Math.min((2 * HALF) / 3 - 1, (2.3 * c.width) / c.height);
    const h = (w * c.height) / c.width;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.5, depthWrite: false, fog: true }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.03, 0);
    scene.add(m);
    floorBits.push({ o: m, lane: laneId, w, base: 0.5, paint: () => textCanvas(b.name.toUpperCase(), {
      font: '600 92px "Cormorant Garamond", Georgia, serif', color: laneById[laneId].glow, letterSpacing: 18,
      sub: b.note, subFont: '500 34px Inter, sans-serif', subColor: 'rgba(244,234,216,0.75)',
    }) });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0.02, 0, 0.5, 0.02, 0], 3));
    const ln = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: lane.color, transparent: true, opacity: 0.6 }));
    scene.add(ln);
    floorBits.push({ o: ln, lane: laneId, line: true, base: 0.6 });
    atYear(() => {
      ln.position.z = -yearToDist(b.from);
      m.position.z = ln.position.z - h / 2 - 0.8;
    });
  }
}
function placeFloorBits() {
  const k = squeeze();
  for (const b of floorBits) {
    if (!b.lane) { b.o.scale.setScalar(k); continue; }
    const lw = laneW * k;
    b.o.position.x = laneX[b.lane] * k;
    if (b.line) b.o.scale.x = Math.max(0.01, lw - 0.6);
    else b.o.scale.setScalar(Math.min(1, (lw - 0.5) / b.w));
    b.o.material.opacity = b.base * laneVis[b.lane];
    b.o.visible = laneVis[b.lane] > 0.01;
  }
}
addFloorText('BEFORE HISTORY', 'Genesis 1\u201311, told in story order \u00b7 not dated', 'christianity', 2.5, laneById.christianity.glow);
addFloorText('CREATION MYTHS', 'Pangu, N\u00fcwa and Fuxi, in story order \u00b7 not dated', 'china', 2.5, laneById.china.glow);
addFloorText('DATED HISTORY BEGINS', 'From here on, scenes sit at their dates', null, PRELUDE - 6, '#f4ead8', HALF * 1.4);
{
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-HALF, 0.02, -(PRELUDE - 2), HALF, 0.02, -(PRELUDE - 2)], 3));
  boardGroup.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0.7 })));
}
const routes = createRoutes({ scene, half: HALF, curve: CURVE_GLSL });
atYear(() => routes.place(yearToDist));
buildFretLabels();
for (const l of LANES) addBands(LANE_NAMES[l.id], l.id);
resize(); // now that rim labels exist

// "Now" line
const nowLine = new THREE.Mesh(
  new THREE.PlaneGeometry(2 * HALF, 0.12),
  new THREE.MeshBasicMaterial({ color: '#fff1d0', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
);
nowLine.rotation.x = -Math.PI / 2;
boardGroup.add(nowLine);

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
const LANE_GAP = 5.5; // two scenes in one lane are never nearer than this
const items = [];
{
  const side = {};
  for (const ev of [...EVENTS].sort((a, b) => eventDist(a) - eventDist(b))) {
    side[ev.lane] = -(side[ev.lane] || -1); // zig-zag so scenes don't hide each other
    const lane = laneById[ev.lane];
    const x = laneX[ev.lane];
    const z = -eventDist(ev);

    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: true }));
    // scenes beyond the horizon are cut off by it, so they rise into view as you approach
    const clip = { value: -1 };
    sprite.material.onBeforeCompile = (sh) => {
      sh.uniforms.uClipY = clip;
      sh.fragmentShader = `uniform float uClipY;\n${sh.fragmentShader.replace('void main() {', 'void main() {\n  if (gl_FragCoord.y < uClipY) discard;')}`;
    };
    sprite.material.customProgramCacheKey = () => 'horizon-clip';
    // an optional glow in the lane's colour, laid behind the scene
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      transparent: true, depthWrite: false, depthTest: false, fog: true, blending: THREE.AdditiveBlending, color: new THREE.Color(lane.glow).multiplyScalar(1.3), opacity: 0,
    }));
    halo.material.onBeforeCompile = sprite.material.onBeforeCompile;
    halo.material.customProgramCacheKey = () => 'horizon-clip';
    halo.visible = false;
    halo.renderOrder = -1;
    scene.add(halo);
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

    // the title, shown at a fixed screen size only as the scene arrives
    const cap = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, opacity: 0 }));
    cap.center.set(0.5, 1);
    cap.visible = false;
    cap.renderOrder = 6;
    scene.add(cap);

    // a thin thread back to the true date, shown whenever the scene has been moved to make room
    let thread = null;
    if (ev.dating !== 'primeval') {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.03, z, 0, 0.03, z], 3));
      thread = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: lane.glow, transparent: true, opacity: 0.35 }));
      thread.visible = false;
      thread.frustumCulled = false;
      scene.add(thread);
    }

    items.push({ ev, sprite, halo, clip, cap, glow, thread, trueZ: z, side: side[ev.lane], x, z, z0: z, zT: z, show: onBoard(ev) ? 1 : 0, lit: filter.matches(ev) ? 1 : 0, phase: Math.random() * Math.PI * 2, hover: 0 });
  }
}

let manifest = {};
function applyArt(it, { canvas, halo, footY, figFrac, figAspect }) {
  const oldHalo = it.halo.material.map;
  if (halo) {
    const ht = new THREE.CanvasTexture(halo);
    it.halo.material.map = ht;
    it.halo.material.needsUpdate = true;
  } else it.halo.material.map = null;
  oldHalo?.dispose();
  it.hasHalo = !!halo;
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
  it.figH = figH;
  it.figW = figH * figAspect;
  it.baseScale = new THREE.Vector3((worldH * canvas.width) / canvas.height, worldH, 1);
  it.sprite.scale.copy(it.baseScale);
  it.sprite.center.set(0.5, footY);
  it.sprite.visible = true;
}

function paintCaption(it) {
  const { canvas: c, textW } = buildCaptionTexture(it.ev, laneById[it.ev.lane]);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const old = it.cap.material.map;
  it.cap.material.map = tex;
  it.cap.material.needsUpdate = true;
  old?.dispose();
  it.capAspect = c.width / c.height;
  it.capH = c.height;
  it.capText = textW / c.width; // how much of the texture's width the words fill
}
// redraw everything a lane's colour is painted into
function repaintLane(id) {
  const lane = laneById[id];
  for (const it of items) {
    if (it.ev.lane !== id || !it.baseScale) continue;
    paintCaption(it);
    applyArt(it, it.art ? buildEventTexture(it.art.img, it.ev, lane, it.art.opts) : buildPlaceholderTexture(it.ev, lane));
  }
  for (const b of floorBits) {
    if (b.lane !== id) continue;
    if (b.line) { b.o.material.color.set(lane.color); continue; }
    if (!b.paint) continue;
    const tex = new THREE.CanvasTexture(b.paint());
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    b.o.material.map?.dispose();
    b.o.material.map = tex;
    b.o.material.needsUpdate = true;
  }
}

async function loadArt() {
  await document.fonts.ready;
  try {
    const r = await fetch(`${BASE}cutouts/manifest.json`, { cache: 'no-cache' });
    if (r.ok) manifest = await r.json();
  } catch { /* no cut-outs yet */ }
  if (linked && linkKind === 'event') detail.open(linked);
  if (linkedRoute) crossing.open(linkedRoute);
  artReady = true;
}
// Only the scenes near the reader are kept painted: there are far too many to hold at once on a
// phone. A scene is painted before it comes over the horizon and let go once it is well behind.
const PAINT = { ahead: 240, behind: 70 };
const LET_GO = { ahead: 420, behind: 200 };
let artReady = false;
let artLoading = 0;
const within = (it, r) => { const d = -it.zT - p; return d < r.ahead && d > -r.behind; };
function tendArt() {
  if (!artReady) return;
  for (const it of items) {
    if (it.baseScale && (!within(it, LET_GO) || (it.show < 0.01 && !onBoard(it.ev)))) letGo(it);
  }
  const wanted = items.filter((it) => onBoard(it.ev) && within(it, PAINT))
    .sort((a, b) => Math.abs(-a.zT - p - 20) - Math.abs(-b.zT - p - 20));
  for (const it of wanted) {
    if (it.baseScale) continue;
    paintCaption(it);
    applyArt(it, buildPlaceholderTexture(it.ev, laneById[it.ev.lane]));
  }
  for (const it of wanted) {
    if (artLoading >= 4) break;
    if (!it.art && !it.artAsked && manifest[it.ev.id]?.cutout) paintScene(it);
  }
}
async function paintScene(it) {
  const m = manifest[it.ev.id];
  const ask = {};
  it.artAsked = ask;
  artLoading++;
  // a painting that couldn't be cut out cleanly is shown whole, in a frame
  const framed = !!(m.soft && m.painting);
  const img = new Image();
  img.src = `${BASE}${framed ? m.painting : m.cutout}`;
  try {
    await img.decode();
    if (it.artAsked === ask) { // not let go in the meantime
      it.art = { img, opts: { framed, crop: framed ? it.ev.painting?.crop : null } };
      applyArt(it, buildEventTexture(img, it.ev, laneById[it.ev.lane], it.art.opts));
    }
  } catch { /* keep the placeholder */ }
  artLoading--;
}
function letGo(it) {
  for (const o of [it.sprite, it.halo, it.cap]) {
    o.material.map?.dispose();
    o.material.map = null;
    o.visible = false;
  }
  it.art = it.tap = it.artAsked = it.baseScale = it.capAspect = it.nbox = null;
  it.hasHalo = false;
}
loadArt();

// ── Navigation ────────────────────────────────────────────────────
const MIN_P = 0;
let p = MIN_P;
let target = MIN_P;
let vel = 0;
const clampP = (v) => Math.min(MAX_DIST, Math.max(MIN_P, v));

const reading = () => detail.isOpen() || crossing.isOpen();
window.addEventListener('wheel', (e) => {
  if (reading()) return;
  e.preventDefault();
  vel += e.deltaY * (e.deltaMode === 1 ? 0.9 : 0.028);
  dismissHint();
}, { passive: false });

// ── Wallpaper mode ────────────────────────────────────────────────
// Left alone for 10 seconds, the interface fades away and the timeline crawls on by itself.
const IDLE_MS = 10000;
const CRAWL = 1.8; // world units a second
let lastInput = performance.now();
let idle = false;
let wokeByTap = false;
let looping = 0; // seconds into the fade back to the start
function wake(e) {
  lastInput = performance.now();
  if (!idle) return;
  idle = false;
  document.body.classList.remove('idle');
  if (e.type === 'pointerdown') wokeByTap = true; // the first tap only brings the interface back
}
for (const type of ['pointerdown', 'pointermove', 'wheel', 'keydown', 'touchstart']) {
  window.addEventListener(type, wake, { capture: true, passive: true });
}
function crawl(dt) {
  const busy = reading() || menuOpen() || drag || scrubbing;
  if (!idle && !busy && performance.now() - lastInput > IDLE_MS) {
    idle = true;
    document.body.classList.add('idle');
  }
  if (!idle) { looping = 0; canvas.style.opacity = ''; return; }
  if (looping > 0 || target >= MAX_DIST - 0.5) {
    // fade out at the end of time, start again from the beginning
    looping += dt;
    canvas.style.opacity = String(Math.abs(1 - looping));
    if (looping >= 1 && target > MIN_P) { p = target = MIN_P; vel = 0; }
    if (looping >= 2) { looping = 0; canvas.style.opacity = ''; }
    return;
  }
  target = clampP(target + CRAWL * dt);
}

let drag = null;
let skyDragging = false;
canvas.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, t: performance.now(), moved: 0, axis: null };
  sky.hold();
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  pointerActive = true;
  if (!drag) return;
  const dy = e.clientY - drag.lastY;
  const dx = e.clientX - drag.lastX;
  drag.lastY = e.clientY;
  drag.lastX = e.clientX;
  drag.moved += Math.abs(dy) + Math.abs(dx);
  if (drag.moved > 6) canvas.classList.add('dragging');
  // a sideways drag turns the sky; an up-and-down drag travels through time
  if (!drag.axis && drag.moved > 10) {
    const tx = Math.abs(e.clientX - drag.x);
    const ty = Math.abs(e.clientY - drag.y);
    drag.axis = sky.enabled && tx > ty * 1.3 ? 'x' : 'y';
  }
  if (drag.axis === 'x') {
    const now = performance.now();
    sky.spin(dx, (now - drag.t) / 1000);
    drag.t = now;
    skyDragging = true;
    return;
  }
  // pulling the board toward you moves you forward in time
  const k = 0.09 * (900 / Math.max(500, innerHeight));
  target = clampP(target + dy * k);
  vel = dy * k * 0.6;
  dismissHint();
});
canvas.addEventListener('pointerup', (e) => {
  canvas.classList.remove('dragging');
  skyDragging = false;
  if (wokeByTap) { wokeByTap = false; drag = null; return; }
  if (drag && drag.moved < 8) {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    // trade routes lie behind the scenes, so a scene under the finger is the one meant
    const mouse = e.pointerType === 'mouse';
    const hit = pick();
    if (hit) detail.open(hit.ev);
    else if (onRoutePin(e.clientX, e.clientY, mouse ? 16 : 26)
      || (crossed && routes.onTrail(e.clientX, e.clientY, floorToScreen, mouse ? 8 : 18))) crossing.open(crossed);
  }
  drag = null;
});
canvas.addEventListener('pointerleave', () => { pointerActive = false; });

window.addEventListener('keydown', (e) => {
  if (reading()) return;
  if (e.key === 'ArrowUp' || e.key === 'PageUp') { vel -= 4; }
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') { vel += 4; }
});

function stepToEvent(dir, lane) {
  const ds = items.filter((it) => isLit(it.ev) && (!lane || it.ev.lane === lane)).map((it) => -it.zT).sort((a, b) => a - b);
  const at = target - nowOff + SPOT_AT; // the scene now in its moment
  const next = dir > 0 ? ds.find((d) => d > at + 1.5) : [...ds].reverse().find((d) => d < at - 1.5);
  if (next !== undefined) { target = clampP(next + nowOff - SPOT_AT); vel = 0; }
}

const hint = document.getElementById('hint');
let hintGone = false;
try { hintGone = !!localStorage.getItem('timelines.seen'); } catch { /* private mode */ }
if (hintGone) hint.classList.add('gone');
function dismissHint() {
  try { localStorage.setItem('timelines.seen', '1'); } catch { /* private mode */ }
  if (hintGone) return;
  hintGone = true;
  setTimeout(() => hint.classList.add('gone'), 1500);
}

// ── Picking ───────────────────────────────────────────────────────
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2(-9, -9);
let pointerActive = false;
const PICK_SOLID = 200; // alpha from which a texture counts as picture, not shadow or glow
const TAP_SLOP = [10, 20]; // CSS px a tap may miss a picture by
// Which parts of a scene's texture are really painted. Worked out on the first tap that needs it.
function tapMask(it, canvas) {
  if (it.tap?.canvas === canvas) return it.tap;
  const w = 160;
  const h = Math.max(1, Math.round((w * canvas.height) / canvas.width));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(canvas, 0, 0, w, h);
  it.tap = { canvas, w, h, data: x.getImageData(0, 0, w, h).data };
  return it.tap;
}
function onPicture(it, uv) {
  if (!it.art) return true; // a placeholder seal is tappable all over
  const m = tapMask(it, it.sprite.material.map.image);
  const x = Math.min(m.w - 1, Math.floor(uv.x * m.w));
  const y = Math.min(m.h - 1, Math.floor((1 - uv.y) * m.h));
  return m.data[(y * m.w + x) * 4 + 3] >= PICK_SOLID;
}
const pickAt = new THREE.Vector2();
const pickV = new THREE.Vector3();
const byDrawn = (a, b) => b.it.sprite.renderOrder - a.it.sprite.renderOrder || a.depth - b.depth;
/** The scenes under a point, the one drawn on top first. */
function scenesAt(ndc) {
  raycaster.setFromCamera(ndc, camera);
  const yPx = ((ndc.y + 1) / 2) * renderer.domElement.height;
  const hits = [];
  for (const it of items) {
    // the part of a scene below its lane's line, or beyond the horizon, isn't drawn
    if (!it.sprite.visible || it.sprite.material.opacity <= 0.3 || yPx < it.clip.value) continue;
    const [hit] = raycaster.intersectObject(it.sprite);
    if (hit) hits.push({ it, uv: hit.uv, depth: pickV.copy(it.sprite.position).project(camera).z });
  }
  return hits.sort(byDrawn);
}
/** The scene whose title is under a point. Titles are drawn over every picture. */
function titleAt(ndc) {
  raycaster.setFromCamera(ndc, camera);
  for (const it of items) {
    if (!it.cap.visible || it.cap.material.opacity <= 0.35) continue;
    const [hit] = raycaster.intersectObject(it.cap);
    if (hit && Math.abs(hit.uv.x - 0.5) < it.capText / 2) return it;
  }
  return null;
}
// A tap opens what is seen under it: a title, else the topmost picture, looking through the empty
// parts of the scenes in front. A near miss goes to the closest picture.
function pick() {
  const title = titleAt(pointer);
  if (title) return title;
  const under = scenesAt(pointer);
  const hit = under.find((h) => onPicture(h.it, h.uv));
  if (hit) return hit.it;
  for (const r of TAP_SLOP) {
    for (let a = 0; a < 8; a++) {
      const t = (a * Math.PI) / 4;
      pickAt.set(pointer.x + (Math.cos(t) * r * 2) / innerWidth, pointer.y + (Math.sin(t) * r * 2) / innerHeight);
      const near = scenesAt(pickAt).find((h) => onPicture(h.it, h.uv));
      if (near) return near.it;
    }
  }
  return under[0]?.it || null;
}

/** Where a point on the bent board lands on screen, in CSS px; null behind the camera. */
function floorToScreen(x, y, z) {
  pickV.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
  if (pickV.z > -1) return null;
  pickV.y -= curveDrop(-pickV.z);
  pickV.applyMatrix4(camera.projectionMatrix);
  return { x: ((pickV.x + 1) / 2) * innerWidth, y: ((1 - pickV.y) / 2) * innerHeight };
}

// ── HUD ───────────────────────────────────────────────────────────
const nowYear = document.getElementById('nowYear');
const erasEl = document.getElementById('nowEras');
const eraEls = {};
const eraRows = {};
for (const l of LANES) {
  const row = document.createElement('div');
  row.className = 'now-era';
  row.style.setProperty('--lc', l.glow);
  row.innerHTML = '<span></span>';
  row.hidden = true;
  erasEl.appendChild(row);
  eraRows[l.id] = row;
  eraEls[l.id] = row.querySelector('span');
}
const lanesEl = document.getElementById('lanes');
const pills = LANES.map((l) => {
  const el = document.createElement('button');
  el.className = 'lane-pill';
  el.innerHTML = `<span class="full">${l.short || l.name}</span><span class="abbr">${l.abbr}</span>`;
  el.setAttribute('aria-label', `Next ${l.name} scene`);
  el.onclick = () => { stepToEvent(1, l.id); dismissHint(); };
  el.style.setProperty('--c', l.glow);
  lanesEl.appendChild(el);
  return { lane: l, el };
});

const track = document.getElementById('scrubTrack');
const fill = document.getElementById('scrubFill');
const thumb = document.getElementById('scrubThumb');
const toFrac = (d) => (d - MIN_P) / (MAX_DIST - MIN_P);
for (const ch of CHAPTERS) {
  const m = document.createElement('div');
  m.className = 'scrub-mark';
  atYear(() => { m.style.left = `${toFrac(ch.prelude ? 0 : yearToDist(ch.year)) * 100}%`; });
  m.innerHTML = `<span>${ch.name}</span>`;
  track.appendChild(m);
}
for (const it of items) {
  const dot = document.createElement('div');
  dot.className = 'scrub-dot';
  dot.style.background = laneById[it.ev.lane].glow;
  track.appendChild(dot);
  it.dot = dot;
}

// Lane pills sit under their lanes, never overlap, and shrink to two letters when there isn't room.
let pillW = null; // full-label widths, measured once fonts are in
function layoutPills(k) {
  const vis = pills.filter((x) => !x.el.hidden).sort((a, b) => laneXT[a.lane.id] - laneXT[b.lane.id]);
  if (!vis.length) return;
  let GAP = 6;
  const M = 12;
  if (!pillW || pillW.stale) {
    lanesEl.classList.remove('compact');
    pillW = Object.fromEntries(pills.map((x) => [x.lane.id, x.el.offsetWidth]));
  }
  const full = vis.reduce((a, x) => a + pillW[x.lane.id] + GAP, -GAP);
  const compact = full > innerWidth - 2 * M;
  lanesEl.classList.toggle('compact', compact);
  if (compact) GAP = Math.max(0, Math.min(GAP, (innerWidth - 2 * M - 44 * vis.length) / (vis.length - 1)));
  const w = vis.map((x) => (compact ? 44 : pillW[x.lane.id]));
  const xs = vis.map((x) => {
    v3.set(laneX[x.lane.id] * k, 0, -p + 2).project(camera);
    return ((v3.x + 1) / 2) * innerWidth;
  });
  for (let i = 0; i < xs.length; i++) {
    const lo = i ? xs[i - 1] + (w[i - 1] + w[i]) / 2 + GAP : M + w[i] / 2;
    xs[i] = Math.max(xs[i], lo);
  }
  for (let i = xs.length - 1; i >= 0; i--) {
    const hi = i < xs.length - 1 ? xs[i + 1] - (w[i + 1] + w[i]) / 2 - GAP : innerWidth - M - w[i] / 2;
    xs[i] = Math.min(xs[i], hi);
  }
  vis.forEach((x, i) => { x.el.style.left = `${xs[i]}px`; });
  const top = lanesEl.getBoundingClientRect().top;
  for (const x of pills) {
    if (x.el.hidden) { delete barOf[x.lane.id]; continue; }
    const i = vis.indexOf(x);
    barOf[x.lane.id] = { x: xs[i], y: top + x.el.offsetTop };
    const f = Math.min(1, absorb[x.lane.id] || 0);
    if (Math.abs((x.flare || 0) - f) > 0.01) { x.flare = f; x.el.style.setProperty('--flare', f.toFixed(3)); }
    const h = Math.min(1, hot[x.lane.id] || 0);
    if (Math.abs((x.lit || 0) - h) > 0.01) { x.lit = h; x.el.style.setProperty('--lit', h.toFixed(3)); }
  }
}
document.fonts.ready.then(() => { if (pillW) pillW.stale = true; });
window.addEventListener('resize', () => { if (pillW) pillW.stale = true; });

// Show, hide and stack everything that depends on which lanes are on.
// Put a lane's colour and names everywhere they show. Text and the board update at once;
// the painted textures are redrawn when an edit is finished.
function restyleLane(id, repaint) {
  const l = laneById[id];
  applyLanes();
  const pl = pills.find((x) => x.lane.id === id);
  pl.el.innerHTML = `<span class="full">${l.short || l.name}</span><span class="abbr">${l.abbr}</span>`;
  pl.el.setAttribute('aria-label', `Next ${l.name} scene`);
  pl.el.style.setProperty('--c', l.glow);
  if (pillW) pillW.stale = true;
  eraRows[id].style.setProperty('--lc', l.glow);
  const row = document.querySelector(`.lane-row[data-lane="${id}"]`);
  if (row) {
    row.style.setProperty('--c', l.color);
    row.querySelector('.tname').textContent = l.name;
  }
  for (const it of items) {
    if (it.ev.lane !== id) continue;
    it.dot.style.background = l.glow;
    it.glow.material.color.set(l.glow);
    it.halo.material.color.set(l.glow).multiplyScalar(1.3);
    it.thread?.material.color.set(l.glow);
  }
  if (repaint) repaintLane(id);
}

// Scenes from lanes that sit close on screen and arrive at nearly the same moment would cover
// each other, so they queue: each waits just long enough behind the one before it to have the
// stage to itself. This re-runs whenever the lanes or the screen shape change.
let TURN = 7; // depth a scene needs to itself (more on a phone, where every lane shares the screen)
let MAX_WAIT = 3 * TURN; // never move a scene further than this from its date
let spacingKey = '';
let axisKey = ''; // the scenes the years were last laid out for

// Lay the years out for the scenes now on the board, and move everything that stands at a year.
function layBoard() {
  layoutAxis(EVENTS.filter(onBoard), TURN);
  const last = {};
  for (const it of [...items].sort((a, b) => eventDist(a.ev) - eventDist(b.ev))) {
    let d = eventDist(it.ev);
    it.trueZ = -d;
    if (onBoard(it.ev)) {
      if (last[it.ev.lane] !== undefined) d = Math.max(d, last[it.ev.lane] + LANE_GAP);
      last[it.ev.lane] = d;
    }
    it.z0 = -d;
    it.dot.style.left = `${toFrac(d) * 100}%`;
  }
  for (const place of placers) place();
  boardUniforms.uEnds.value.y = -(MAX_DIST + PAST_END);
  declutterMarks();
}
// When the board is laid out afresh the reader stays with the scene in view, or failing that at
// the same year. Returns what to do once the scenes have their new places.
function holdPlace() {
  const at = p - nowOff + SPOT_AT;
  const it = items.find((i) => i.ev.id === focusId && onBoard(i.ev));
  const year = it ? null : distToYear(at);
  const off = it ? at + it.zT : 0;
  return () => {
    const now = it ? -it.zT + off : year === null ? at : yearToDist(year);
    p = target = clampP(now + nowOff - SPOT_AT);
    vel = 0;
  };
}
function spaceScenes() {
  const on = laneOrder();
  const shown = `${on.map((l) => l.id + (minorOn[l.id] ? '' : '-')).join()}|${rig.portrait}`;
  const key = `${shown}|${kSq.toFixed(2)}`;
  if (key === spacingKey) return;
  spacingKey = key;
  TURN = rig.portrait ? 9 : 7;
  MAX_WAIT = 3 * TURN;
  const relaid = shown !== axisKey;
  const hold = relaid && holdPlace();
  if (relaid) {
    axisKey = shown;
    layBoard();
  }
  // on a phone every lane shares the screen; on a wide screen only near neighbours do
  const reach = rig.portrait ? Infinity : 12;
  const kx = squeeze();
  const placed = [];
  const order = items.filter((it) => onBoard(it.ev)).sort((a, b) => b.z0 - a.z0 || laneXT[a.ev.lane] - laneXT[b.ev.lane]);
  for (const it of order) {
    const x = laneXT[it.ev.lane] * kx;
    let z = it.z0;
    for (let moved = true; moved;) {
      moved = false;
      for (const o of placed) {
        if (Math.abs(o.x - x) < reach && Math.abs(o.z - z) < TURN - 1e-3 && o.z - TURN >= it.z0 - MAX_WAIT && o.z - TURN < z) {
          z = o.z - TURN;
          moved = true;
        }
      }
    }
    // then step sideways within its own lane, if that gives it clearer air from the scenes just
    // before it. A scene never leaves its lane, so it always stands over its lane's label.
    const half = (laneWT * kx) / 2;
    const room = Math.max(0, half - (rig.portrait ? 0.6 : 1.2));
    let best = 0;
    let bestCost = Infinity;
    for (const f of [0, -0.5, 0.5, -1, 1]) {
      const off = f * room;
      const nx = x + off;
      // a slight lean to the zig-zag side, so neighbours in one lane alternate
      let cost = Math.abs(f) * 0.12 - (Math.sign(f) === it.side ? 0.05 : 0);
      for (const o of placed) {
        const dz = o.z - z;
        if (dz > 26) continue;
        cost += Math.max(0, 1 - Math.abs(o.x - nx) / (rig.portrait ? 5.5 : 8)) * Math.exp(-(dz * dz) / 160);
      }
      if (cost < bestCost - 1e-6) { bestCost = cost; best = off; }
    }
    placed.push({ x: x + best, z });
    it.zT = z;
    it.dodgeT = best;
  }
  for (const it of items) if (!onBoard(it.ev)) { it.zT = it.z0; it.dodgeT = 0; }
  if (relaid) {
    for (const it of items) it.z = it.sprite.position.z = it.glow.position.z = it.zT;
    hold();
  }
}

function applyLanes() {
  layoutTargets();
  const on = laneOrder();
  boardUniforms.uN.value = on.length;
  if (pillW) pillW.stale = true; // newly shown labels need measuring
  on.forEach((l, i) => boardUniforms.uCols.value[i].set(l.color));
  const row = Object.fromEntries(on.map((l, i) => [l.id, i]));
  const step = Math.min(6, 18 / Math.max(1, on.length - 1));
  for (const it of items) {
    const r = row[it.ev.lane];
    it.dot.hidden = !onBoard(it.ev);
    if (r !== undefined) it.dot.style.top = `${4 + r * step}px`;
  }
  for (const pl of pills) pl.el.hidden = !laneOn[pl.lane.id];
  showFilter();
  try {
    localStorage.setItem(LANE_KEY, JSON.stringify(laneOn));
    localStorage.setItem(MINOR_KEY, JSON.stringify(minorOn));
  } catch { /* private mode */ }
}
// Mark what the filter lights: the scenes on the scrubber, and the lanes that have any.
function showFilter() {
  filter.refresh();
  document.body.classList.toggle('filtering', filter.isOn());
  const lanesLit = new Set();
  for (const it of items) {
    const lit = isLit(it.ev);
    it.dot.classList.toggle('lit', lit);
    if (lit) lanesLit.add(it.ev.lane);
  }
  for (const pl of pills) pl.el.classList.toggle('unlit', !lanesLit.has(pl.lane.id));
}
function applyFilter() {
  showFilter();
  story.refilter();
}
applyLanes();

// Only one of the top bar's menus is open at a time.
const MENUS = { filterBtn: 'filterMenu', studyBtn: 'studyMenu', contactBtn: 'contactMenu', settingsBtn: 'settings' };
const menuOpen = () => Object.values(MENUS).some((id) => !document.getElementById(id).hidden);
function closeOtherMenus(keep) {
  for (const [btn, menu] of Object.entries(MENUS)) {
    if (btn === keep) continue;
    document.getElementById(menu).hidden = true;
    document.getElementById(btn).setAttribute('aria-expanded', 'false');
  }
}
// Filter: by theme, and by how sure the date is
{
  const btn = document.getElementById('filterBtn');
  const menu = document.getElementById('filterMenu');
  const open = (v) => {
    menu.hidden = !v;
    btn.setAttribute('aria-expanded', String(v));
    if (v) {
      closeOtherMenus('filterBtn');
      menu.scrollTop = 0;
      menu.querySelector('input').focus({ preventScroll: true });
    }
  };
  btn.onclick = (e) => { e.stopPropagation(); open(menu.hidden); };
  menu.addEventListener('pointerdown', (e) => e.stopPropagation());
  window.addEventListener('pointerdown', (e) => { if (!menu.hidden && !btn.contains(e.target)) open(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
  document.getElementById('filterClear').onclick = () => { filter.clear(); menu.querySelector('input').focus({ preventScroll: true }); };
  document.getElementById('nowFilterClear').onclick = () => filter.clear();
  document.getElementById('nowFilterPrev').onclick = () => { stepToEvent(-1); dismissHint(); };
  document.getElementById('nowFilterNext').onclick = () => { stepToEvent(1); dismissHint(); };
}

// Settings: switch lanes on and off
let showLane;
{
  const btn = document.getElementById('settingsBtn');
  const panel = document.getElementById('settings');
  const list = document.getElementById('laneToggles');
  const count = (id, test) => EVENTS.filter((ev) => ev.lane === id && test(ev)).length;
  const inputs = {};
  const rows = {};
  const recounts = [];
  const resetBtn = document.getElementById('lanesReset');
  // the list reads top to bottom as the lanes run left to right: lanes on, then lanes off
  const fullOrder = () => {
    if (customOrder) return customOrder.map((id) => LANES.find((l) => l.id === id));
    const on = laneOrder();
    return [...on, ...LANES.filter((l) => !on.includes(l))];
  };
  const label = (l, i) => `Move ${l.name}, position ${i + 1} of ${LANES.length}`;
  const sortRows = () => {
    for (const recount of recounts) recount();
    fullOrder().forEach((l, i) => { list.appendChild(rows[l.id]); rows[l.id].querySelector('.grip').setAttribute('aria-label', label(l, i)); });
    resetBtn.hidden = !customOrder;
  };
  const commitOrder = () => {
    customOrder = [...list.children].map((r) => r.dataset.lane);
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(customOrder)); } catch { /* private mode */ }
    applyLanes();
    sortRows();
  };
  for (const l of LANES) {
    const row = document.createElement('div');
    row.className = 'lane-row';
    row.dataset.lane = l.id;
    row.style.setProperty('--c', l.color);
    const lab = document.createElement('label');
    lab.className = 'toggle';
    lab.innerHTML = `<input type="checkbox" role="switch"><span class="sw"></span><span class="tname">${l.name}</span><span class="tcount"></span>`;
    const grip = document.createElement('button');
    grip.className = 'grip';
    grip.type = 'button';
    grip.innerHTML = '<span></span>';
    // colour, name and short name, edited in place
    const swatch = document.createElement('button');
    swatch.className = 'swatch';
    swatch.type = 'button';
    swatch.setAttribute('aria-expanded', 'false');
    swatch.innerHTML = '<span></span>';
    const ed = document.createElement('div');
    ed.className = 'lane-edit';
    ed.hidden = true;
    ed.innerHTML = `<label class="ecol">Colour <input type="color"></label>
      <label class="ename">Name <input type="text" maxlength="24" autocomplete="off"></label>
      <label class="eabbr">Short <input type="text" maxlength="3" autocomplete="off"></label>
      <button type="button" class="ereset">Reset</button>`;
    const [colIn, nameIn, abbrIn] = ed.querySelectorAll('input');
    const fill = () => { colIn.value = l.color; nameIn.value = l.name; abbrIn.value = l.abbr; };
    swatch.onclick = () => {
      ed.hidden = !ed.hidden;
      swatch.setAttribute('aria-expanded', String(!ed.hidden));
      if (!ed.hidden) { fill(); nameIn.focus(); }
    };
    const save = (patch, repaint) => {
      const st = { ...(laneStyle[l.id] || {}), ...patch };
      for (const k in st) if (!st[k] || st[k] === DEFAULT_STYLE[l.id][k]) delete st[k];
      if (Object.keys(st).length) laneStyle[l.id] = st; else delete laneStyle[l.id];
      try { localStorage.setItem(STYLE_KEY, JSON.stringify(laneStyle)); } catch { /* private mode */ }
      styleLane(l);
      restyleLane(l.id, repaint);
    };
    colIn.oninput = () => save({ color: colIn.value }, false);
    colIn.onchange = () => save({ color: colIn.value }, true);
    nameIn.oninput = () => save({ name: nameIn.value.trim() }, false);
    nameIn.onchange = () => save({ name: nameIn.value.trim() }, true);
    abbrIn.oninput = () => { abbrIn.value = abbrIn.value.toUpperCase(); save({ abbr: abbrIn.value.trim() }, false); };
    ed.querySelector('.ereset').onclick = () => {
      delete laneStyle[l.id];
      save({}, true);
      fill();
    };
    // the scenes in between: a second switch, shown while the lane is on
    const minors = count(l.id, isMinor);
    const min = document.createElement('label');
    min.className = 'toggle minor-row';
    min.innerHTML = `<input type="checkbox" role="switch"><span class="sw"></span><span class="tname">Minor events</span><span class="tcount">${minors}</span>`;
    const minIn = min.querySelector('input');
    minIn.checked = minorOn[l.id];
    minIn.setAttribute('aria-label', `Minor events in ${l.name}`);
    const recount = () => {
      lab.querySelector('.tcount').textContent = count(l.id, (ev) => minorOn[l.id] || !isMinor(ev));
      min.hidden = !laneOn[l.id] || !minors;
    };
    minIn.onchange = () => { minorOn[l.id] = minIn.checked; recount(); applyLanes(); };
    recounts.push(recount);
    recount();
    row.append(lab, swatch, grip, min, ed);
    const input = lab.querySelector('input');
    input.checked = laneOn[l.id];
    input.onchange = () => {
      laneOn[l.id] = input.checked;
      if (!LANES.some((m) => laneOn[m.id])) { laneOn[l.id] = true; input.checked = true; }
      recount();
      applyLanes();
    };
    // keyboard: arrow keys move the lane up or down the list
    grip.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
      if (!dir) return;
      e.preventDefault();
      const sib = dir < 0 ? row.previousElementSibling : row.nextElementSibling;
      if (!sib) return;
      list.insertBefore(row, dir < 0 ? sib : sib.nextElementSibling);
      commitOrder();
      grip.focus();
    });
    // pointer: drag the grip; the board slides as the row passes its neighbours
    grip.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      row.classList.add('dragging');
      let lastY = e.clientY;
      let shift = 0;
      const move = (ev) => {
        shift += ev.clientY - lastY;
        lastY = ev.clientY;
        const sib = shift < 0 ? row.previousElementSibling : row.nextElementSibling;
        if (sib && Math.abs(shift) > sib.offsetHeight / 2) {
          const before = row.offsetTop;
          list.insertBefore(row, shift < 0 ? sib : sib.nextElementSibling);
          shift -= row.offsetTop - before;
          commitOrder();
        }
        row.style.transform = `translateY(${shift}px)`;
      };
      const up = () => {
        row.classList.remove('dragging');
        row.style.transform = '';
        grip.removeEventListener('pointermove', move);
        grip.removeEventListener('pointerup', up);
        grip.removeEventListener('pointercancel', up);
      };
      grip.addEventListener('pointermove', move);
      grip.addEventListener('pointerup', up);
      grip.addEventListener('pointercancel', up);
    });
    inputs[l.id] = input;
    rows[l.id] = row;
    list.appendChild(row);
  }
  sortRows();
  // glow behind every scene, in its lane's colour
  const glowIn = document.getElementById('glowToggle');
  glowIn.checked = glowOn;
  glowIn.onchange = () => {
    glowOn = glowIn.checked;
    try { localStorage.setItem(GLOW_KEY, glowOn ? '1' : '0'); } catch { /* private mode */ }
  };
  // folding long gaps changes the whole board, so the page is rebuilt, coming back to the same scene
  const foldIn = document.getElementById('foldToggle');
  foldIn.checked = FOLDED;
  foldIn.onchange = () => {
    try {
      localStorage.setItem(FOLD_KEY, foldIn.checked ? '1' : '0');
      if (focusId) sessionStorage.setItem('timelines.resume', focusId);
    } catch { /* private mode */ }
    location.reload();
  };
  const hotIn = document.getElementById('hotToggle');
  hotIn.checked = hotOn;
  hotIn.onchange = () => {
    hotOn = hotIn.checked;
    try { localStorage.setItem(HOT_KEY, hotOn ? '1' : '0'); } catch { /* private mode */ }
  };
  const routesIn = document.getElementById('routesToggle');
  routesIn.checked = routesOn;
  routesIn.onchange = () => {
    routesOn = routesIn.checked;
    try { localStorage.setItem(ROUTES_KEY, routesOn ? '1' : '0'); } catch { /* private mode */ }
  };
  showLane = (id) => { laneOn[id] = true; inputs[id].checked = true; applyLanes(); sortRows(); };
  resetBtn.onclick = () => {
    customOrder = null;
    try { localStorage.removeItem(ORDER_KEY); } catch { /* private mode */ }
    applyLanes();
    sortRows();
  };
  const setAll = (v) => { for (const l of LANES) { laneOn[l.id] = v || l.id === LANES[0].id; inputs[l.id].checked = laneOn[l.id]; } applyLanes(); sortRows(); };
  document.getElementById('lanesAll').onclick = () => setAll(true);
  const open = (v) => {
    panel.hidden = !v;
    if (v) sortRows();
    btn.setAttribute('aria-expanded', String(v));
    if (v) { closeOtherMenus('settingsBtn'); (panel.querySelector('[role=tab][aria-selected=true]') || list.querySelector('input'))?.focus(); }
  };
  btn.onclick = (e) => { e.stopPropagation(); open(panel.hidden); };
  // two tabs: Lanes and Sky
  const tabs = [...panel.querySelectorAll('[role=tab]')];
  const pick = (t) => {
    for (const x of tabs) {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    }
  };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(t);
    t.onkeydown = (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    };
  });
  pick(tabs[0]);
  document.getElementById('settingsClose').onclick = () => { open(false); btn.focus(); };
  panel.addEventListener('pointerdown', (e) => e.stopPropagation());
  window.addEventListener('pointerdown', () => { if (!panel.hidden) open(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
}
// Sky: switch the atmosphere on and off (the Sky tab of Settings)
{
  const list = document.getElementById('visualToggles');
  const rows = [
    ['sky', 'Night sky', 'stars behind the board'],
    ['map', 'Star map', 'constellations and a grid'],
    ['cinema', 'Cinematic light', 'bloom, light shafts, a film grade'],
    ['dust', 'Dust and embers', 'drifting in the air'],
    ['sound', 'Click sounds', 'as the sky turns'],
  ];
  for (const [key, name, note] of rows) {
    const lab = document.createElement('label');
    lab.className = 'toggle opt';
    lab.style.setProperty('--c', '#e6c27a');
    lab.innerHTML = `<input type="checkbox" role="switch"><span class="sw"></span><span class="tname">${name}</span><span class="tnote">${note}</span>`;
    const input = lab.querySelector('input');
    input.checked = !!visuals[key];
    input.onchange = () => {
      visuals[key] = input.checked;
      sky.set(visuals);
      try { localStorage.setItem(VIS_KEY, JSON.stringify(visuals)); } catch { /* private mode */ }
    };
    list.appendChild(lab);
  }
}
// Quality: High, Medium or Low (the Sky tab of Settings)
function applyQuality(q) {
  quality = QUALITY[q] ? q : 'high';
  try { localStorage.setItem(QUALITY_KEY, quality); } catch { /* private mode */ }
  const c = Q();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, c.pr));
  cinema.lite = c.lite;
  cinema.setSamples(c.samples);
  dust.geometry.setDrawRange(0, Math.round(dust.geometry.attributes.position.count * c.dust));
  embers.geometry.setDrawRange(0, Math.round(embers.geometry.attributes.position.count * c.dust));
  resize();
  for (const b of document.querySelectorAll('#qualityPick button')) b.setAttribute('aria-pressed', String(b.dataset.q === quality));
}
{
  const pickEl = document.getElementById('qualityPick');
  for (const [q, name] of [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.q = q;
    b.textContent = name;
    b.onclick = () => { applyQuality(q); hideOffer(); };
    pickEl.appendChild(b);
  }
  applyQuality(quality);
}
function offerLow() {
  const el = document.getElementById('perfOffer');
  el.hidden = false;
  document.getElementById('perfLow').onclick = () => { applyQuality('low'); hideOffer(); };
  document.getElementById('perfKeep').onclick = hideOffer;
}
function hideOffer() { document.getElementById('perfOffer').hidden = true; }
// Study, a small menu holding the story reader and the study pages; and Contact
for (const id of ['studyBtn', 'contactBtn']) {
  const btn = document.getElementById(id);
  const menu = document.getElementById(MENUS[id]);
  const open = (v) => {
    menu.hidden = !v;
    btn.setAttribute('aria-expanded', String(v));
    if (v) {
      closeOtherMenus(id);
      menu.querySelector('.menu-item')?.focus();
    }
  };
  btn.onclick = (e) => { e.stopPropagation(); open(menu.hidden); };
  menu.addEventListener('pointerdown', (e) => e.stopPropagation());
  if (id === 'studyBtn') document.getElementById('storyBtn').addEventListener('click', () => open(false));
  window.addEventListener('pointerdown', (e) => { if (!menu.hidden && !btn.contains(e.target)) open(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
}
{
  const note = document.getElementById('contactNote');
  const address = note.textContent;
  let back;
  document.getElementById('contactCopy').onclick = async () => {
    try { await navigator.clipboard.writeText(address); note.textContent = 'Copied'; } catch { note.textContent = `Couldn’t copy. It is ${address}`; }
    clearTimeout(back);
    back = setTimeout(() => { note.textContent = address; }, 2500);
  };
}
// The study pages' Settings link comes here with #settings: open the panel, then tidy the address
// so that a reload doesn't open it again.
if (linkKind === 'settings') {
  document.getElementById('settingsBtn').click();
  history.replaceState(null, '', location.pathname + location.search);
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
let scrubbing = false;
function scrubTo(e) {
  const r = track.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  target = clampP(MIN_P + f * (MAX_DIST - MIN_P));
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

let readingFor = 0; // seconds an event page has been open
window.addEventListener('resize', () => { readingFor = 0; });

// ── Detail view ───────────────────────────────────────────────────
const detail = createDetail({
  events: items.map((i) => i.ev),
  lanes: laneById,
  base: BASE,
  getManifest: () => manifest,
  isShown: isLit,
  getRatio: () => Math.min(window.devicePixelRatio || 1, Q().pr),
  onRoute: (route, ev) => crossing.open(route, ev),
  onShow: (ev) => {
    const it = items.find((i) => i.ev === ev);
    if (it) { target = clampP(-it.zT - SPOT_AT + nowOff); vel = 0; }
  },
});

// The page of a trade route, opened from its pins or its trail, or from the line under the year.
const crossing = createCrossing({
  events: EVENTS,
  lanes: laneById,
  base: BASE,
  getManifest: () => manifest,
  isLaneOn: (id) => laneOn[id],
  showLane: (id) => showLane(id),
  isShown: routes.shown,
  onShow: (route) => { target = clampP(routes.viewFrom(route) + nowOff); vel = 0; },
  onScene: (ev, route) => detail.open(ev, route && { title: route.title, reopen: () => crossing.open(route) }),
});
const nowRoute = document.getElementById('nowRoute');
let crossed = null; // the route named under the year
// The places it joins are written on the board under its two pins, and like them lie behind the scenes.
const endNames = [0, 1].map(() => {
  const canvas = document.createElement('canvas');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, fog: false, opacity: 0 }));
  m.renderOrder = -1;
  m.frustumCulled = false;
  m.visible = false;
  scene.add(m);
  return { m, tex, canvas, w: 0, h: 0, x: 0, y: 0 }; // size, and middle on screen, in CSS px
});
let endsFor = ''; // what the two are written for
const onRoutePin = (x, y, slop) => !!crossed && (routes.onPin(x, y, floorToScreen, slop)
  || endNames.some((n) => n.m.visible && Math.abs(x - n.x) < n.w / 2 + 4 && Math.abs(y - n.y) < n.h / 2 + 6));
nowRoute.onclick = () => { if (crossed) crossing.open(crossed); };
function nameRoute(route) {
  if (route === crossed) return;
  crossed = route;
  nowRoute.hidden = !route;
  if (!route) return;
  nowRoute.style.setProperty('--k', ROUTE_KINDS[route.kind].color);
  const what = document.createElement('b');
  what.textContent = route.short;
  nowRoute.replaceChildren(what, `${wayOf(route)}, ${route.date}`);
}
/** Written in the lane's colour; a place with no lane on the board points off its edge. */
function writeEnds() {
  const ends = [crossed.from, crossed.to];
  const on = ends.map((end) => !!end.lane && laneOn[end.lane]);
  const [a, b] = routes.ends(crossed);
  const key = `${crossed.id} ${on} ${a[0] < b[0]}`;
  if (key === endsFor) return;
  endsFor = key;
  const S = 3; // canvas pixels to a CSS pixel
  ends.forEach((end, i) => {
    const place = end.place.replace(/^./, (c) => c.toUpperCase());
    const left = i === 0 ? a[0] < b[0] : b[0] < a[0];
    const text = on[i] ? place : left ? `\u2039 ${place}` : `${place} \u203a`;
    const n = endNames[i];
    const ctx = n.canvas.getContext('2d');
    const font = `italic 600 ${16 * S}px "Cormorant Garamond", Georgia, serif`;
    ctx.font = font;
    n.w = Math.ceil(ctx.measureText(text).width / S) + 12;
    n.h = 26;
    n.canvas.width = n.w * S;
    n.canvas.height = n.h * S;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#000';
    ctx.shadowBlur = 5 * S;
    ctx.fillStyle = `#${new THREE.Color(on[i] ? laneById[end.lane].glow : '#e9b45f').lerp(new THREE.Color('#f4ead8'), 0.45).getHexString()}`;
    for (let k = 0; k < 2; k++) ctx.fillText(text, (n.w * S) / 2, (n.h * S) / 2);
    n.tex.dispose(); // its size has changed
    n.tex.needsUpdate = true;
  });
}
const endAt = new THREE.Vector3();
function nameEnds() {
  const show = crossed ? routes.strength(crossed) : 0;
  for (const n of endNames) n.m.visible = show > 0.02;
  if (!endNames[0].m.visible) return;
  writeEnds();
  const spots = routes.ends(crossed);
  const at = spots.map((s) => floorToScreen(...s));
  if (!at[0] || !at[1]) { for (const n of endNames) n.m.visible = false; return; }
  endNames.forEach((n, i) => {
    n.x = THREE.MathUtils.clamp(at[i].x, n.w / 2 + 2, innerWidth - n.w / 2 - 2);
    n.y = at[i].y + 12;
  });
  // where the two would run into each other, the start is named a line lower
  if (Math.abs(endNames[0].x - endNames[1].x) < (endNames[0].w + endNames[1].w) / 2) endNames[0].y += 20;
  endNames.forEach((n, i) => {
    const depth = -endAt.set(...spots[i]).applyMatrix4(camera.matrixWorldInverse).z;
    const perPx = (2 * depth * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / innerHeight;
    endAt.x += (n.x - at[i].x) * perPx;
    endAt.y -= (n.y - at[i].y) * perPx;
    n.m.position.copy(endAt.applyMatrix4(camera.matrixWorld));
    n.m.quaternion.copy(camera.quaternion);
    n.m.scale.set(n.w * perPx, n.h * perPx, 1);
    n.m.material.opacity = show;
  });
}

const story = createStory({
  events: items.map((i) => i.ev),
  lanes: laneById,
  base: BASE,
  getManifest: () => manifest,
  onOpen: (ev) => detail.open(ev),
  filter,
  getFocus: () => ({ id: litId, lanesOn: { ...laneOn }, minorOn: { ...minorOn } }),
});

// ── Loop ──────────────────────────────────────────────────────────
const clock = new THREE.Clock();
const v3 = new THREE.Vector3();
const fwd = new THREE.Vector3();
let hovered = null;
// Spotlight: of the scenes arriving now, one takes the stage. It slides toward the centre
// and grows; its neighbours step aside and dim, so even a crowded century reads clearly.
const SPOT_AT = 4; // how far ahead of the now line the star stands
const FALL = 3.2; // how far past the now line a scene takes to sink into its lane's line
const absorb = {}; // how much each lane's line is swallowing a scene right now
const lightPos = new THREE.Vector2(0.5, 0.6);
const perf = { n: 0, t: 0, raw: 0, slow: 0, offered: false };
let focusId = null; // the scene in view, for the Read panel
let litId = null; // the nearest scene the filter lights, for the story
let resumeId = null; // after the page is rebuilt, go back to this scene
try { resumeId = sessionStorage.getItem('timelines.resume'); sessionStorage.removeItem('timelines.resume'); } catch { /* private mode */ }
if (linked) resumeId = linked.id;
let frames = 0;
let artDue = 0; // when to look again at which scenes need painting
const hot = {}; // how lit each lane is, 0..1
const barOf = {}; // each lane's coloured line on screen: { x, y } in CSS px
// The now line sits low on the screen, just above the lane names; scenes begin their fall there.
// It is placed by where it lands on screen, so it holds on any screen shape.
const NOW_AT = 0.84; // fraction of the screen height, from the top
let nowOff = 0; // how far nearer the camera than p the now line is
let star = null;

// The experimental version adds something of its own to the board. In the main app this stays empty.
let stage = null;
const yearBox = new THREE.Vector4();
export function setStage(make) {
  stage = make({ curve: CURVE_GLSL, uLin });
  scene.add(stage.group);
}

function frame() {
  const raw = clock.getDelta();
  const dt = Math.min(0.05, raw);
  perf.raw = Math.min(0.25, raw);
  const t = clock.elapsedTime;

  crawl(dt);
  target = clampP(target + vel * dt * 6);
  vel *= Math.pow(0.04, dt);
  p += (target - p) * (1 - Math.pow(0.0008, dt));

  const camZ = -p + rig.back;
  camera.position.set(Math.sin(t * 0.15) * 0.25 * still, rig.camY + Math.sin(t * 0.21) * 0.08 * still, camZ);
  camera.lookAt(0, rig.lookY, -p - rig.ahead);
  camera.updateMatrixWorld();
  camera.getWorldDirection(fwd);
  {
    let lo = 0;
    let hi = Math.max(0, rig.back - 3);
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      v3.set(0, 0, -p + mid).project(camera);
      if ((1 - v3.y) / 2 < NOW_AT) lo = mid; else hi = mid;
    }
    nowOff = lo;
  }
  spaceScenes(); // may move the reader, if the board has just been laid out afresh
  if (t > artDue) { artDue = t + 0.2; tendArt(); }
  const pn = p - nowOff; // the now line's place on the board
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const tanH = tanV * camera.aspect;
  const depthAt = (x, y, z) => (x - camera.position.x) * fwd.x + (y - camera.position.y) * fwd.y + (z - camera.position.z) * fwd.z;

  // lanes glide to their new places when one is switched on or off
  const ease = 1 - Math.pow(0.002, dt);
  laneW += (laneWT - laneW) * ease;
  for (const l of LANES) {
    laneX[l.id] += (laneXT[l.id] - laneX[l.id]) * ease;
    laneVis[l.id] += ((laneOn[l.id] ? 1 : 0) - laneVis[l.id]) * ease;
  }
  for (const it of items) {
    it.show += ((onBoard(it.ev) ? 1 : 0) - it.show) * ease;
    it.lit += ((filter.matches(it.ev) ? 1 : 0) - it.lit) * ease;
  }
  {
    const halfView = Math.max(1, depthAt(0, 0, -pn - SPOT_AT - 2)) * tanH;
    const outer = Math.max(1, HALF - laneW / 2); // centre of the outermost lane
    // with more lanes on, each scene is smaller, so the lanes can run nearer the screen's edges
    const many = THREE.MathUtils.smoothstep(boardUniforms.uN.value, 3, 7);
    const reachOut = rig.portrait ? 0.58 + 0.2 * many : 0.78 + 0.14 * many;
    const want = Math.min(rig.portrait ? 0.78 : 1, (halfView * reachOut) / outer);
    kSq = kSqSet ? kSq + (want - kSq) * ease : want;
    kSqSet = true;
  }
  const k = squeeze();
  boardUniforms.uK.value = k;
  if (boardGroup.scale.x !== k) {
    boardGroup.scale.x = k;
    for (const l of rimLabels) l.s.position.x = l.x * k;
  }
  // with many lanes on, every scene gives up a little size so they don't pile up
  const crowd = Math.min(1, (3 / Math.max(1, boardUniforms.uN.value)) ** 0.38);
  placeFloorBits();
  routes.update({
    on: routesOn, dim: filter.isOn() ? 0.35 : 1, laneX: (id) => laneX[id], laneVis: (id) => laneVis[id],
    k, now: pn, reach: (z) => Math.max(1, depthAt(0, 0, z)) * tanH, time: t, ease, moving: still && Q().film,
  });
  nameRoute(routes.crossing(pn));
  nameEnds();

  // where the bent floor meets the sky, in screen pixels from the bottom, and how far away that is
  const vm = camera.matrixWorldInverse;
  let horizonNdc = -2;
  let horizonDepth = Infinity;
  for (let dd = 8; dd < 400; dd += 4) {
    v3.set(0, 0, camera.position.z - dd).applyMatrix4(vm);
    v3.y -= curveDrop(-v3.z);
    v3.applyMatrix4(camera.projectionMatrix);
    if (v3.y > horizonNdc) { horizonNdc = v3.y; horizonDepth = dd; }
  }
  const bufH = renderer.domElement.height;
  const horizonPx = ((horizonNdc + 1) / 2) * bufH;
  nowLine.position.set(0, 0.035, -pn);
  boardUniforms.uFocus.value = pn;
  boardUniforms.uTime.value = t;
  boardUniforms.uShift.value = Math.round(camera.position.z / FLOOR_STEP) * FLOOR_STEP;
  boardUniforms.fogNear.value = scene.fog.near;
  boardUniforms.fogFar.value = scene.fog.far;

  // hover
  const looking = pointerActive && !drag && !reading();
  hovered = looking ? pick() : null;
  const overRoute = looking && !hovered && onRoutePin(((pointer.x + 1) / 2) * innerWidth, ((1 - pointer.y) / 2) * innerHeight, 16);
  canvas.classList.toggle('hovering', overRoute || !!hovered);

  let best = null;
  let bestScore = 0.15;
  for (const it of items) {
    if (!it.baseScale || it.show < 0.5 || it.lit < 0.5) continue;
    const a = -pn - it.z;
    const score = Math.exp(-((a - SPOT_AT) ** 2) / 24) * (it === star ? 1.08 : 1); // a touch of loyalty, no flicker
    if (score > bestScore) { bestScore = score; best = it; }
  }
  star = best;
  // Only a crowded moment needs a spotlight. A scene with room to breathe stays where it is,
  // its normal size; one jostled by neighbours near in time and place is brought forward.
  let starNeed = 0;
  if (star && star.nbox) {
    const A = star.nbox;
    const area = Math.max(1, (A[2] - A[0]) * (A[3] - A[1]));
    let press = 0;
    for (const it of items) {
      if (it === star || !it.nbox || !it.nvis) continue;
      const B = it.nbox;
      const ox = Math.min(A[2], B[2]) - Math.max(A[0], B[0]);
      const oy = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
      if (ox <= 0 || oy <= 0) continue;
      // a scene in front covers the star; one far behind is merely waiting its turn
      const dz = star.z - it.z;
      const w = dz < 0 ? 1 : Math.exp(-(dz * dz) / 40);
      press += (ox * oy / area) * it.nvis * w;
    }
    starNeed = THREE.MathUtils.smoothstep(press, 0.12, 0.45);
  }

  const spotEase = 1 - Math.pow(0.015, dt);
  const starX = star ? star.sprite.position.x : 0;
  const starAhead = star ? -pn - star.z : 0;
  const starSpot = star ? star.spot || 0 : 0;

  glowAmt += ((glowOn ? 1 : 0) - glowAmt) * (1 - Math.pow(0.01, dt));
  const zEase = 1 - Math.pow(0.02, dt);
  for (const it of items) {
    if (Math.abs(it.zT - it.z) > 0.001) {
      it.z += (it.zT - it.z) * zEase;
      it.sprite.position.z = it.glow.position.z = it.z;
    }
    it.dodge = (it.dodge || 0) + ((it.dodgeT || 0) - (it.dodge || 0)) * zEase;
  }
  for (const id in absorb) absorb[id] = 0;
  // the lane whose scene drops next is lit, to show whose age is arriving
  {
    let next = null;
    let nextAhead = Infinity;
    for (const it of items) {
      if (!isLit(it.ev)) continue;
      const a = -pn - it.z;
      if (a > -FALL * 0.6 && a < nextAhead) { nextAhead = a; next = it; }
    }
    const want = next && hotOn ? 1 - THREE.MathUtils.smoothstep(nextAhead, 8, 22) : 0;
    const he = 1 - Math.pow(0.05, dt);
    for (const l of LANES) hot[l.id] = (hot[l.id] || 0) + (((next && next.ev.lane === l.id) ? want : 0) - (hot[l.id] || 0)) * he;
    laneOrder().forEach((l, i) => { boardUniforms.uHot.value[i] = hot[l.id] * laneVis[l.id]; });
  }
  for (const it of items) {
    // too far off to be seen, or switched off: nothing to work out
    if (it.show < 0.01 || Math.abs(-pn - it.z) > 200) {
      it.sprite.visible = it.halo.visible = it.glow.visible = it.cap.visible = false;
      if (it.thread) it.thread.visible = false;
      it.cap.material.opacity = it.spot = it.nvis = it.capWant = 0;
      continue;
    }
    it.spot = (it.spot || 0) + ((it === star ? starNeed : 0) - (it.spot || 0)) * spotEase;
    const rel = it.z - camZ; // negative = in front of camera
    const ahead = -pn - it.z; // > 0: still to come
    const passed = Math.max(0, -ahead);
    // swell as the scene reaches the now line; past it, the scene drops into its lane's
    // coloured line at the foot of the screen and is swallowed by it
    const swell = 1 + 0.3 * Math.exp(-((ahead - 3) ** 2) / 60);
    const fall = THREE.MathUtils.smoothstep(passed, 0, FALL);
    const shrink = 1 - 0.35 * fall;
    const drop = 0;
    const lv = Math.min(laneVis[it.ev.lane], it.show) * THREE.MathUtils.lerp(FADED, 1, it.lit);
    // neighbours of the star step aside and dim a little
    const prox = star && it !== star ? Math.exp(-((ahead - starAhead) ** 2) / 70) * starSpot * (1 - it.spot) : 0;
    const vis = THREE.MathUtils.smoothstep(-rel, 3, 12) * (1 - THREE.MathUtils.smoothstep(passed, FALL, FALL + 0.6))
      * (1 - THREE.MathUtils.smoothstep(ahead, rig.portrait ? 80 : 100, rig.portrait ? 130 : 160)) * lv
      * (1 - 0.2 * prox);
    it.sprite.visible = !!it.baseScale && lv > 0.01;
    it.glow.visible = lv > 0.01;
    it.hover += ((hovered === it ? 1 : 0) - it.hover) * (1 - Math.pow(0.001, dt));
    it.sprite.material.opacity = vis;
    it.glow.material.opacity = (0.22 * vis + it.hover * 0.4) * shrink;
    // zig-zag either side of the lane centre so neighbours don't hide each other
    const lx = laneX[it.ev.lane] * k;
    let zx = lx + it.dodge;
    if (prox > 0.01) zx += (Math.sign(zx - starX) || it.side) * prox * (rig.portrait ? 1 : 1.5);
    // every scene stays seated in its own lane
    const seat = laneW * k * 0.5;
    zx = THREE.MathUtils.clamp(zx, lx - seat, lx + seat);
    // a title near the screen's edge is kept on screen. While the title shows, the scene leans
    // with it, but never out of its own lane; scenes further off simply follow their lane.
    // The lean is held as the scene drops (the pull to its lane's line takes over from there), so
    // it never springs sideways when its title fades.
    it.capX = null;
    if (it.capAspect) {
      const depth = Math.max(1, depthAt(zx, 0, it.z));
      const perPx = (2 * depth * tanV) / innerHeight;
      const w = it.capH * ((rig.portrait ? 20 : 24) / 54) * it.capAspect * perPx;
      const halfView = depth * tanH - 12 * perPx;
      if (w < 2 * halfView) {
        const cx = THREE.MathUtils.clamp(zx, camera.position.x - halfView + w / 2, camera.position.x + halfView - w / 2);
        const seatRoom = laneW * k * 0.5;
        const lean = THREE.MathUtils.clamp(cx - zx, lx - seatRoom - zx, lx + seatRoom - zx) * Math.min(1, vis * Math.exp(-((ahead - 5) ** 2) / 140) * 1.5);
        zx += lean;
        it.capX = cx;
      }
    }
    it.sprite.position.x = it.glow.position.x = zx;
    it.sprite.renderOrder = it.glow.renderOrder = it.spot > 0.3 ? 5 : 0;
    if (it.thread) {
      const tp = it.thread.geometry.attributes.position;
      tp.setX(0, zx); tp.setZ(0, it.z); tp.setX(1, lx); tp.needsUpdate = true;
      const off = Math.min(1, Math.abs(it.trueZ - it.z) / 1.5);
      it.thread.material.opacity = 0.35 * lv * off;
      it.thread.visible = lv > 0.01 && off > 0.05;
    }
    it.sprite.position.y = Math.sin(t * 0.8 + it.phase) * 0.12 * still + it.hover * 0.35 - drop
      - curveDrop(depthAt(zx, 0, it.z)); // follow the floor over the horizon
    it.clip.value = camera.position.z - it.z > horizonDepth ? horizonPx : -1;
    if (it.baseScale) {
      // fit to the screen: before the swell a figure takes at most ~26% of the height (and 36% of the width) on a phone
      const viewH = 2 * Math.max(1, depthAt(zx, it.figH * 0.5, it.z)) * tanV;
      const L = THREE.MathUtils.lerp;
      const fit = Math.min(1 + it.spot * 0.12,
        (viewH * L(rig.portrait ? 0.34 : 0.46, rig.portrait ? 0.37 : 0.49, it.spot)) / it.figH,
        (viewH * camera.aspect * L(rig.portrait ? 0.46 : 0.3, rig.portrait ? 0.52 : 0.33, it.spot)) / it.figW);
      const s = (1 + it.hover * 0.07) * swell * shrink * fit * L(crowd, 1, it.spot * 0.3);
      it.sprite.scale.set(it.baseScale.x * s, it.baseScale.y * s, 1);
      const bar = barOf[it.ev.lane];
      if (fall > 0 && bar) {
        // where the lane's line is, at this scene's depth; sink until the whole scene is under it
        const pxPerUnit = innerHeight / viewH;
        const hPx = it.sprite.scale.y * (1 - it.sprite.center.y) * pxPerUnit;
        const sink = fall * fall * fall * (hPx + 12);
        const ex = (bar.x / innerWidth) * 2 - 1;
        const ey = -((bar.y + sink) / innerHeight) * 2 + 1;
        v3.set(ex, ey, 0.5).unproject(camera).sub(camera.position);
        const tt = (it.z - camera.position.z) / v3.z;
        const gx = camera.position.x + v3.x * tt;
        const gy = camera.position.y + v3.y * tt;
        const pull = THREE.MathUtils.smoothstep(fall, 0, 0.55);
        it.sprite.position.x = it.glow.position.x = THREE.MathUtils.lerp(it.sprite.position.x, gx, pull);
        it.sprite.position.y = THREE.MathUtils.lerp(it.sprite.position.y, gy, pull);
        it.clip.value = Math.max(it.clip.value, (innerHeight - bar.y) * renderer.getPixelRatio());
        absorb[it.ev.lane] = Math.max(absorb[it.ev.lane] || 0, Math.sin(Math.PI * Math.min(1, fall * 1.1)) * lv);
      }
      // where this scene would sit on screen without any spotlight, to judge how crowded a moment is
      const fit0 = Math.min(1, (viewH * (rig.portrait ? 0.34 : 0.46)) / it.figH,
        (viewH * camera.aspect * (rig.portrait ? 0.46 : 0.3)) / it.figW);
      const s0 = swell * shrink * fit0 * crowd;
      const hx = lx + it.dodge;
      v3.set(hx, it.sprite.position.y, it.z).project(camera);
      const px = innerHeight / viewH;
      const w0 = it.baseScale.x * s0 * px;
      const h0 = it.baseScale.y * s0 * px;
      const cx = ((v3.x + 1) / 2) * innerWidth;
      const by = ((1 - v3.y) / 2) * innerHeight + h0 * it.sprite.center.y;
      it.nbox = [cx - w0 / 2, by - h0, cx + w0 / 2, by];
      it.nvis = v3.z < 1 ? vis / Math.max(0.8, 1 - 0.2 * prox) : 0;
    }
    const ho = it.hasHalo ? glowAmt * vis : 0;
    it.halo.visible = ho > 0.01 && it.sprite.visible;
    if (it.halo.visible) {
      it.halo.material.opacity = ho;
      it.halo.position.copy(it.sprite.position);
      it.halo.scale.copy(it.sprite.scale).multiplyScalar(1.05);
      it.halo.center.copy(it.sprite.center);
    }
    if (it.capAspect) {
      it.capWant = vis * it.lit * Math.exp(-((ahead - 5) ** 2) / 140) * (1 - THREE.MathUtils.smoothstep(fall, 0.02, 0.3));
      it.capAhead = ahead;
      it.cap.visible = it.capWant > 0.02 || it.cap.material.opacity > 0.02;
      if (it.cap.visible) {
        const depth = Math.max(1, depthAt(zx, 0, it.z));
        const perPx = (2 * depth * tanV) / innerHeight; // world units per CSS pixel here
        const hPx = it.capH * ((rig.portrait ? 20 : 24) / 54); // title line in CSS px
        const w = hPx * it.capAspect * perPx;
        const cx = it.capX ?? it.sprite.position.x; // under its picture, kept on screen
        it.cap.scale.set(w, hPx * perPx, 1);
        it.cap.position.set(cx, it.sprite.position.y - 0.25, it.z + 0.01);
      }
    }
  }

  // captions never overlap: the scene nearest to arriving gets its title, others wait their turn
  const placed = [];
  const capList = items.filter((it) => it.cap.visible)
    .sort((a, b) => (b.spot - a.spot) || Math.abs(a.capAhead - 5) - Math.abs(b.capAhead - 5));
  for (const it of capList) {
    let show = it.capWant > 0.05;
    if (show) {
      v3.copy(it.cap.position).project(camera);
      const sx = ((v3.x + 1) / 2) * innerWidth;
      const sy = ((1 - v3.y) / 2) * innerHeight;
      const depth = Math.max(1, depthAt(it.cap.position.x, it.cap.position.y, it.cap.position.z));
      const pxPerUnit = innerHeight / (2 * depth * tanV);
      const w = it.cap.scale.x * pxPerUnit;
      const h = it.cap.scale.y * pxPerUnit;
      const box = [sx - w / 2 - 8, sy - 4, sx + w / 2 + 8, sy + h + 4];
      show = !placed.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
      if (show) placed.push(box);
    }
    const goal = show ? it.capWant : 0;
    it.cap.material.opacity += (goal - it.cap.material.opacity) * (1 - Math.pow(0.0005, dt));
  }

  // fret dates: aligned to the HUD's 16px margin, one per fret on phones, gone once passed
  const gutter = 1 - 32 / innerWidth;
  const kd = rig.portrait ? 0.55 : 1;
  for (const f of fretLabels) {
    const d = -pn - f.z; // > 0: still ahead
    const lit = Math.exp(-(d * d) / 400);
    // fade out just before the now line, so a date never sprawls across the bottom of the screen
    const gone = THREE.MathUtils.smoothstep(d, rig.portrait ? 1 : 4, rig.portrait ? 6 : 12);
    const far = 1 - THREE.MathUtils.smoothstep(d, rig.portrait ? 70 : 90, rig.portrait ? 110 : 140);
    const o = (f.base + 0.45 * lit) * gone * far;
    const nearZ = f.z + f.h * kd + 0.25; // the label's edge nearest the camera is the narrowest part of the view
    const edge = Math.min(HALF * k - 0.6, Math.max(0, depthAt(0, 0, nearZ)) * tanH * gutter);
    f.m.scale.setScalar(kd);
    f.m.position.x = -edge - f.padW * kd + (f.mw * kd) / 2;
    f.m.position.z = f.z + (f.h * kd) / 2 + 0.25;
    f.m.material.opacity = o;
    if (f.m2) {
      f.m2.visible = !rig.portrait;
      f.m2.material.opacity = o;
      f.m2.position.x = HALF * k - 0.6 + f.padW - f.mw / 2;
    }
    f.bar.material.opacity = (0.05 + 0.4 * lit) * gone;
  }

  // HUD: the date follows the scene you are looking at. Between scenes it reads the board at the
  // focus point; as a scene arrives there, it settles on that scene's own date.
  let nx = null;
  let nxGap = Infinity;
  let litGap = Infinity;
  for (const it of items) {
    if (!onBoard(it.ev)) continue;
    const gap = Math.abs(-pn - it.z - SPOT_AT);
    if (gap < nxGap) { nxGap = gap; nx = it; }
    if (gap < litGap && filter.matches(it.ev)) { litGap = gap; litId = it.ev.id; }
  }
  if (nx) focusId = nx.ev.id;
  if (resumeId && ++frames > 3) {
    const it = items.find((i) => i.ev.id === resumeId);
    if (it) { target = p = clampP(-it.zT - SPOT_AT + nowOff); vel = 0; }
    resumeId = null;
  }
  let year = distToYear(pn + SPOT_AT);
  if (nx && nx.ev.dating !== 'primeval' && year !== null) {
    const w = THREE.MathUtils.smoothstep(1 - nxGap / 5, 0, 1);
    year = Math.round(THREE.MathUtils.lerp(year, nx.ev.year, w));
  }
  if (year === null) {
    nowYear.textContent = 'Before history';
    nowYear.classList.add('long');
    const myths = { christianity: 'Genesis 1\u201311', china: 'Myths of the beginning' };
    for (const l of LANES) eraEls[l.id].textContent = myths[l.id] || '';
  } else {
    nowYear.textContent = formatYear(year);
    nowYear.classList.remove('long');
    for (const l of LANES) {
      const bands = LANE_NAMES[l.id];
      const txt = eraAt(bands, year);
      if (eraEls[l.id].textContent !== txt) eraEls[l.id].textContent = txt;
    }
  }
  // under the year, one line: the age the scene in view belongs to, in its lane's colour
  for (const l of LANES) {
    const show = !!nx && nx.ev.lane === l.id && !!eraEls[l.id].textContent;
    if (eraRows[l.id].hidden === show) eraRows[l.id].hidden = !show;
  }
  const f = toFrac(p);
  let chName = '';
  for (const c of CHAPTERS) if ((c.prelude ? 0 : yearToDist(c.year)) <= p + 1) chName = c.name;
  scrubNow.textContent = chName;
  scrubNow.style.left = `${f * 100}%`;
  scrubNow.style.transform = f > 0.5 ? 'translateX(calc(-100% - 8px))' : 'translateX(8px)';
  fill.style.width = `${f * 100}%`;
  thumb.style.left = `${f * 100}%`;
  layoutPills(k);

  // dust drifts and wraps around the camera
  const dm = dust.material;
  dm.opacity += ((visuals.dust ? 0.5 : 0) - dm.opacity) * (1 - Math.pow(0.02, dt));
  dust.visible = dm.opacity > 0.005;
  if (dust.visible) {
    const dp = dust.geometry.attributes.position;
    const cz = camera.position.z;
    for (let i = 0; i < dp.count; i++) {
      let z = dp.getZ(i);
      let y = dp.getY(i) + dt * 0.12 * still;
      if (y > 30) y = 0;
      if (z > cz + 5) z -= 160;
      if (z < cz - 155) z += 160;
      dp.setY(i, y);
      dp.setZ(i, z);
    }
    dp.needsUpdate = true;
  }
  // embers rise, sway and wrap around the camera
  const em = embers.material;
  em.opacity += ((visuals.dust ? 0.85 : 0) - em.opacity) * (1 - Math.pow(0.02, dt));
  embers.visible = em.opacity > 0.005;
  if (embers.visible) {
    const ep = embers.geometry.attributes.position;
    const sp = embers.userData.sp;
    const cz = camera.position.z;
    for (let i = 0; i < ep.count; i++) {
      let y = ep.getY(i) + dt * sp[i * 2] * 0.6;
      let z = ep.getZ(i);
      const x = ep.getX(i) + Math.sin(t * 0.7 + sp[i * 2 + 1]) * dt * 0.25;
      if (y > 18) y = 0;
      if (z > cz + 5) z -= 140;
      if (z < cz - 135) z += 140;
      ep.setXYZ(i, x, y, z);
    }
    ep.needsUpdate = true;
  }
  mist.position.set(0, 0.45, camera.position.z - 130);
  mist.material.uniforms.uTime.value = t;
  mist.material.uniforms.uAmt.value = cinema.amount;
  mist.visible = cinema.amount > 0.01;

  // watch the frame rate in 4-second spans; if every span for a minute is poor, offer Low once
  if (!navigator.webdriver && !document.hidden && quality !== 'low' && !perf.offered) {
    perf.n++; perf.t += perf.raw;
    if (perf.t > 4) {
      perf.slow = perf.t / perf.n > 1 / 28 ? perf.slow + 1 : 0;
      // only after a full minute of poor frames in a row; a brief stutter or a load resets it
      if (perf.slow >= 15) { perf.offered = true; offerLow(); }
      perf.n = 0; perf.t = 0;
    }
  }
  cinema.amount += ((visuals.cinema && Q().film ? 1 : 0) - cinema.amount) * (1 - Math.pow(0.05, dt));
  const filmOn = cinema.amount > 0.01;
  uLin.value = filmOn ? 1 : 0;
  if (stage) {
    const b = nowYear.getBoundingClientRect();
    yearBox.set((b.left / innerWidth) * 2 - 1, 1 - (b.bottom / innerHeight) * 2, (b.right / innerWidth) * 2 - 1, 1 - (b.top / innerHeight) * 2);
    stage.update({ time: t, dt, raw, items, star, ahead: (it) => -pn - it.z, isLit, camera, tanV, tanH, depthAt, quality, height: bufH, yearBox, foot: 1 - (Math.min(...Object.values(barOf).map((b) => b.y)) / innerHeight) * 2 });
  }
  sky.update(dt, camera, skyDragging);
  const horizonUv = THREE.MathUtils.clamp((horizonNdc + 1) / 2, 0.2, 0.95);
  lightPos.set(0.5 + (star ? 0 : 0), horizonUv + 0.01);
  // while an event is being read the board, once settled, holds its last frame and leaves the painting the work
  readingFor = detail.isOpen() ? readingFor + dt : 0;
  if (readingFor < 2) cinema.render({
    draw: () => {
      renderer.clear();
      sky.render();
      renderer.clearDepth();
      renderer.render(scene, camera);
    },
    drawOcc: () => {
      const vis = [dust.visible, embers.visible, mist.visible];
      dust.visible = embers.visible = mist.visible = false;
      const staged = stage?.group.visible;
      if (stage) stage.group.visible = false;
      renderer.render(scene, camera);
      if (stage) stage.group.visible = staged;
      [dust.visible, embers.visible, mist.visible] = vis;
    },
    light: lightPos,
    horizon: horizonUv,
    time: t,
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// for testing: window.__timeline.go(year)
window.__timeline = {
  go(year, by = 0) { target = p = clampP(year === null ? 0 : yearToDist(year) - SPOT_AT + nowOff + by); vel = 0; },
  open(id) { const ev = EVENTS.find((e) => e.id === id); if (ev) detail.open(ev); },
  at(d) { target = p = clampP(d); vel = 0; },
  scene(id) { const it = items.find((i) => i.ev.id === id); if (it) { target = p = clampP(-it.zT - SPOT_AT + nowOff); vel = 0; } },
  // the trade route being named, where its pins are on screen, and whether a scene is in front of each
  trade: () => crossed && {
    id: crossed.id,
    pins: routes.ends(crossed).map(([x, y, z]) => {
      const s = floorToScreen(x, y + 0.6, z);
      pointer.set((s.x / innerWidth) * 2 - 1, 1 - (s.y / innerHeight) * 2);
      return { x: s.x, y: s.y, behind: pick()?.ev.id || null };
    }),
    names: endNames.map((n) => [n.x, n.y]),
  },
  length: () => MAX_DIST,
  art: () => items.filter((it) => it.art).length,
  depths(from = 0, to = 120) { return items.filter((it) => onBoard(it.ev) && -it.zT >= from && -it.zT < to).map((it) => [it.ev.id, +(-it.z0).toFixed(1), +(-it.zT).toFixed(1)]); },
};
