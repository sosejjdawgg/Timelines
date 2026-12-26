// The Earth, as an illuminated map: lapis seas, gold-leaf coasts, vellum land. Lights are lit where
// something has happened, and stay lit.
import * as THREE from 'three';

export const R = 1;

/** A point on the globe, at `h` above the ground. */
export function onGlobe(lat, lng, h = 0, out = new THREE.Vector3()) {
  const a = (lat * Math.PI) / 180;
  const o = (lng * Math.PI) / 180;
  return out.set(Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)).multiplyScalar(R + h);
}

const SPHERE_VERT = /* glsl */ `
varying vec3 vP;
varying vec2 vUv2;
varying vec3 vW;
void main() {
  vP = normalize(position);
  vUv2 = uv;
  vW = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export function createGlobe({ base, onReady }) {
  const group = new THREE.Group();
  const loader = new THREE.TextureLoader();
  let waiting = 2;
  const tex = (path) => {
    const t = loader.load(base + path, () => { if (!--waiting) onReady?.(); });
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  };

  // three's sphere runs its picture from -180 at x = -1; this turns it to match onGlobe
  const ball = new THREE.SphereGeometry(R, 256, 128);
  ball.rotateY(-Math.PI / 2);
  const uniforms = {
    uCoast: { value: tex('next/coast.webp') },
    uRelief: { value: tex('next/relief.webp') },
    uFar: { value: 1 }, // how far off the reader is: fine lines are left out from a distance
    uTime: { value: 0 },
    uDim: { value: 1 },
  };
  const earth = new THREE.Mesh(ball, new THREE.ShaderMaterial({
    uniforms,
    vertexShader: SPHERE_VERT,
    fragmentShader: /* glsl */ `
uniform sampler2D uCoast, uRelief;
uniform float uFar, uTime, uDim;
varying vec3 vP, vW;
varying vec2 vUv2;
float line(float v, float at, float w) { return 1.0 - smoothstep(0.0, w, abs(v - at)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  float s = (texture2D(uCoast, vUv2).r - 0.5) * 64.0; // pixels of the map from the coast, land above 0
  float relief = texture2D(uRelief, vUv2).r;
  vec3 eye = normalize(cameraPosition - vW);
  float facing = max(dot(eye, vP), 0.0);
  float grain = noise(vUv2 * vec2(2400.0, 1200.0)) * 0.6 + noise(vUv2 * vec2(500.0, 250.0)) * 0.4;

  // sea: lapis, paler near the shore, with an engraver's lines following the coast
  float shore = exp(s * 0.10);
  vec3 sea = mix(vec3(0.020, 0.045, 0.115), vec3(0.055, 0.130, 0.260), shore);
  sea *= 0.86 + grain * 0.28;
  float w = fwidth(s) * 1.1 + 0.10;
  float lines = line(s, -3.2, w) * 0.55 + line(s, -7.2, w) * 0.36 + line(s, -12.2, w) * 0.22 + line(s, -18.5, w) * 0.12;
  sea += vec3(0.42, 0.40, 0.34) * lines * 0.5 / uFar;

  // land: vellum gone brown, with the mountains raked by light
  float lit = (relief - 0.5) * 2.0;
  vec3 land = mix(vec3(0.150, 0.112, 0.070), vec3(0.235, 0.180, 0.112), grain);
  land *= 1.0 + clamp(lit, -0.8, 1.4) * 0.85;
  land += vec3(0.10, 0.07, 0.03) * exp(-s * 0.35); // gilding rubbed off the edge

  float isLand = smoothstep(-0.25, 0.25, s);
  vec3 col = mix(sea, land, isLand);
  float edge = line(s, 0.0, fwidth(s) * 1.0 + 0.28);
  col = mix(col, vec3(0.93, 0.72, 0.36), edge * 0.85);

  // a net of parallels and meridians
  vec2 deg = vec2(vUv2.x * 360.0, vUv2.y * 180.0) / 10.0;
  vec2 g = abs(fract(deg - 0.5) - 0.5) / (fwidth(deg) * 1.1);
  float polar = smoothstep(0.98, 0.9, abs(vP.y));
  col += vec3(0.55, 0.44, 0.26) * (1.0 - min(min(g.x + (1.0 - polar) * 9.0, g.y), 1.0)) * 0.11;

  // light falls from over the reader's left shoulder; air thickens toward the edge of the world
  float air = pow(1.0 - facing, 3.2);
  col *= 0.62 + 0.55 * facing;
  col = mix(col, vec3(0.30, 0.40, 0.62), air * 0.62);
  gl_FragColor = vec4(col * uDim, 1.0);
}`,
  }));
  group.add(earth);

  // the band of air around it
  const air = new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 96, 64), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms,
    vertexShader: SPHERE_VERT,
    fragmentShader: /* glsl */ `
uniform float uDim;
varying vec3 vP, vW;
varying vec2 vUv2;
void main() {
  // how close the line of sight passes to the ground
  vec3 d = normalize(vW - cameraPosition);
  float miss = length(cross(cameraPosition, d));
  float h = clamp((miss - 1.0) / 0.115, 0.0, 1.0);
  float a = pow(1.0 - h, 3.0);
  gl_FragColor = vec4((vec3(0.28, 0.40, 0.72) * a * 0.75 + vec3(0.95, 0.72, 0.42) * pow(1.0 - h, 14.0) * 0.45) * uDim, 1.0);
}`,
  }));
  group.add(air);

  // stars, on a shell far behind
  {
    const n = 1500;
    const at = new Float32Array(n * 3);
    const size = new Float32Array(n);
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const y = rnd() * 2 - 1;
      const o = rnd() * Math.PI * 2;
      const c = Math.sqrt(1 - y * y);
      at.set([Math.cos(o) * c * 40, y * 40, Math.sin(o) * c * 40], i * 3);
      size[i] = 1 + rnd() ** 6 * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(at, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    group.add(new THREE.Points(geo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uDim: uniforms.uDim, uPx: { value: Math.min(devicePixelRatio, 2) } },
      vertexShader: `attribute float aSize; uniform float uPx; varying float vS;
void main() { vS = aSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uPx; }`,
      fragmentShader: `uniform float uDim; varying float vS;
void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.65, 0.72, 0.9), vec3(1.0, 0.86, 0.6), fract(vS * 7.0)), (1.0 - smoothstep(0.3, 1.0, r)) * 0.6 * uDim); }`,
    })));
  }
  return { group, uniforms };
}

/** A light at every place, lit from the first scene there onward, and brighter with each one after. */
export function createLights(places) {
  const MAX = 4; // scenes a light counts one by one
  const n = places.length;
  const at = new Float32Array(n * 3);
  const when = new Float32Array(n * MAX).fill(1e6);
  const many = new Float32Array(n);
  places.forEach((p, i) => onGlobe(p.lat, p.lng, 0.0015).toArray(at, i * 3));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(at, 3));
  geo.setAttribute('aWhen', new THREE.BufferAttribute(when, MAX));
  geo.setAttribute('aMany', new THREE.BufferAttribute(many, 1));
  const uniforms = { uNow: { value: 0 }, uPx: { value: 1 }, uTime: { value: 0 }, uDim: { value: 1 }, uFar: { value: 1 } };
  const points = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
attribute vec4 aWhen;
attribute float aMany;
uniform float uNow, uPx, uTime, uFar;
varying float vOn, vNew;
void main() {
  vec4 since = uNow - aWhen + 0.35;
  vec4 on = clamp(since * 2.0, 0.0, 1.0);
  float count = dot(on, vec4(1.0));
  float recent = max(max(exp(-max(since.x, 0.0) * 0.5) * on.x, exp(-max(since.y, 0.0) * 0.5) * on.y),
                     max(exp(-max(since.z, 0.0) * 0.5) * on.z, exp(-max(since.w, 0.0) * 0.5) * on.w));
  vec3 up = normalize(position);
  float facing = dot(up, normalize(cameraPosition - position));
  vOn = smoothstep(0.0, 0.12, facing) * min(count, 1.0) * (0.30 + 0.12 * count + recent * 0.6)
      * (0.88 + 0.12 * sin(uTime * 1.7 + position.x * 90.0));
  vNew = recent;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uPx * (9.0 + 3.5 * count + recent * 12.0) / mix(1.0, uFar, 0.5);
}`,
    fragmentShader: /* glsl */ `
uniform float uDim;
varying float vOn, vNew;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float core = 1.0 - smoothstep(0.10, 0.26, r);
  float halo = pow(max(1.0 - r, 0.0), 2.6);
  gl_FragColor = vec4((vec3(1.0, 0.93, 0.76) * core + vec3(1.0, 0.62, 0.24) * halo * 0.75) * vOn * uDim, 1.0);
}`,
  }));
  points.frustumCulled = false;
  points.renderOrder = 2;
  return {
    points, uniforms,
    /** order: event ids in the order they are being travelled */
    setOrder(order) {
      const index = new Map(order.map((id, i) => [id, i]));
      places.forEach((p, i) => {
        const w = p.events.map((id) => index.get(id)).filter((x) => x !== undefined).sort((a, b) => a - b);
        for (let k = 0; k < MAX; k++) when[i * MAX + k] = w[k] ?? 1e6;
      });
      geo.attributes.aWhen.needsUpdate = true;
    },
  };
}

/** Golden paths over the ground. Each is { a, b, sure, colour } with a and b as unit vectors. */
export function createPaths() {
  const N = 72;
  const group = new THREE.Group();
  const live = [];
  const up = new THREE.Vector3();
  function clear() {
    for (const p of live) { group.remove(p.mesh); p.mesh.geometry.dispose(); p.mesh.material.dispose(); }
    live.length = 0;
  }
  function add({ a, b, broken = false, colour = '#f0bd66' }) {
    const angle = a.angleTo(b);
    if (angle < 0.004) return null;
    const pos = [];
    const next = [];
    const side = [];
    const index = [];
    const at = (t, out) => {
      const s = Math.sin(angle);
      out.copy(a).multiplyScalar(Math.sin((1 - t) * angle) / s).addScaledVector(b, Math.sin(t * angle) / s).normalize();
      return out.multiplyScalar(R + 0.002 + Math.sin(Math.PI * t) * Math.min(0.20, angle * 0.22));
    };
    const p = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      at(i / N, p);
      at((i + 0.5) / N, up);
      if (i === N) { at(1 - 0.5 / N, up); up.subVectors(p, up).add(p); }
      for (const s of [-1, 1]) { pos.push(p.x, p.y, p.z); next.push(up.x, up.y, up.z); side.push(s, i / N); }
      if (i < N) { const v = i * 2; index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aNext', new THREE.Float32BufferAttribute(next, 3));
    geo.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 2));
    geo.setIndex(index);
    const uniforms = {
      uGrow: { value: 0 }, uFade: { value: 1 }, uTime: { value: 0 }, uAspect: { value: 1 }, uWide: { value: 0.004 },
      uDash: { value: broken ? Math.max(8, angle * 60) : 0 }, uColour: { value: new THREE.Color(colour).convertLinearToSRGB() },
    };
    const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
attribute vec3 aNext;
attribute vec2 aSide;
uniform float uAspect, uWide;
varying vec2 vAt;
void main() {
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 q = projectionMatrix * modelViewMatrix * vec4(aNext, 1.0);
  vec2 d = q.xy / q.w - p.xy / p.w;
  d.x *= uAspect;
  d = normalize(d + 1e-6);
  vec2 n = vec2(-d.y / uAspect, d.x);
  p.xy += n * aSide.x * uWide * p.w;
  vAt = aSide;
  gl_Position = p;
}`,
      fragmentShader: /* glsl */ `
uniform float uGrow, uFade, uDash, uTime;
uniform vec3 uColour;
varying vec2 vAt;
void main() {
  if (vAt.y > uGrow) discard;
  float across = abs(vAt.x);
  float a = (1.0 - smoothstep(0.12, 0.34, across)) + pow(1.0 - across, 2.0) * 0.35;
  if (uDash > 0.0) a *= smoothstep(0.42, 0.5, abs(fract(vAt.y * uDash) - 0.5) + 0.22);
  float tip = exp(-(uGrow - vAt.y) * 26.0) * step(uGrow, 0.999);
  float bead = exp(-pow((fract(vAt.y - uTime * 0.12) - 0.5) * 26.0, 2.0)) * 0.6;
  gl_FragColor = vec4(uColour * a * (0.75 + tip * 1.6 + bead) * uFade, 1.0);
}`,
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    group.add(mesh);
    const path = { mesh, uniforms };
    live.push(path);
    return path;
  }
  return { group, add, clear, live };
}
