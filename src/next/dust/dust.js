// The dust: a few thousand dots that stand up as an army, a ship or a volcano round the scene in
// view, and blow into the next one. One light falls on them. A dot is brighter and bigger where its
// bit of surface faces the light, which is all that makes the shapes.
//
// A picture (see plays.js) is a Cast: shapes hung on parts. Each part has a matrix, set again every
// frame, so a few hundred numbers move the whole scene.
import * as THREE from 'three';
import { LIN_DECL, LIN_OUT } from '../../linear.js';

export const PARTS = 360;
const ROW = 16; // four texels: three rows of a matrix, then [shown, glow, 0, 0]

// what a dot does with its part's numbers
export const KIND = { solid: 0, plume: 2, sea: 3, shot: 4, ground: 5, burst: 6, rain: 7 };

let seed = 1;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/** Row-major 3x4 matrices. */
export const M = {
  /** move, then turn about y, then z, then x, then scale */
  make(x = 0, y = 0, z = 0, ry = 0, rz = 0, rx = 0, s = 1, sy = s, sz = s) {
    const a = Math.cos(ry); const b = Math.sin(ry);
    const c = Math.cos(rz); const d = Math.sin(rz);
    const e = Math.cos(rx); const f = Math.sin(rx);
    return [
      a * c * s, (-a * d * e + b * f) * sy, (a * d * f + b * e) * sz, x,
      d * s, c * e * sy, -c * f * sz, y,
      -b * c * s, (b * d * e + a * f) * sy, (-b * d * f + a * e) * sz, z,
    ];
  },
  mul(p, q) {
    const o = new Array(12);
    for (let r = 0; r < 12; r += 4) {
      for (let c = 0; c < 4; c++) o[r + c] = p[r] * q[c] + p[r + 1] * q[4 + c] + p[r + 2] * q[8 + c] + (c === 3 ? p[r + 3] : 0);
    }
    return o;
  },
  at: (m, x, y, z) => [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]],
};

export class Cast {
  constructor() {
    this.surfaces = [];
    this.parts = 0;
    this.data = new Float32Array(PARTS * ROW);
    this.light = [-0.35, 0.85, 0.95, 1.1]; // where it hangs, and how strong it is
    this.flash = [0, 0, 0, 0];
    this.shade = []; // things that throw a shadow on the ground: [x, z, radius]
    this.scroll = 0;
  }
  /** look: { warm 0..1, glow, kind, size, weight } */
  part(shapes = [], look = {}) {
    const id = this.parts++;
    if (id >= PARTS) throw new Error('too many parts in one picture');
    for (const s of [shapes].flat()) this.surfaces.push({ fn: s, id, kind: 0, warm: 1, glow: 0, size: 1, weight: 1, ...look, ...s.look });
    this.show(id, 1);
    return id;
  }
  /** Four rows of a part's numbers. Matrices fill the first three. */
  set(id, rows) { this.data.set(rows, id * ROW); }
  show(id, on, glow = 0) { this.data[id * ROW + 12] = on; this.data[id * ROW + 13] = glow; }
  /** Share n dots out over everything, by area, and shuffle them so one picture melts evenly into the next. */
  dots(n) {
    const total = this.surfaces.reduce((s, x) => s + x.fn.area * x.weight, 0);
    const at = new Float32Array(n * 12);
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    let used = 0;
    let owed = 0;
    this.surfaces.forEach((x, k) => {
      owed += (x.fn.area * x.weight * n) / total;
      const count = k === this.surfaces.length - 1 ? n - used : Math.max(0, Math.round(owed) - used);
      for (let i = 0; i < count; i++) {
        const p = x.fn(i, count);
        at.set([p[0], p[1], p[2], x.id, p[3], p[4], p[5], x.kind, x.warm, x.glow, rnd(), x.size], order[used + i] * 12);
      }
      used += count;
    });
    return at;
  }
}

const VERT = (curve) => /* glsl */ `
attribute vec4 a0, a1, a2, b0, b1, b2;
uniform highp sampler2D uPartsA, uPartsB;
uniform float uSoft, uMix, uTime, uDot, uCalm, uSide, uScrollA, uScrollB, uOn;
uniform vec4 uLightA, uLightB, uFlashA, uFlashB;
uniform vec3 uShadeA[24], uShadeB[24];
uniform vec3 uEye;
uniform vec4 uWords[4]; // where the words are on the screen, as left, foot, right, top: the dust keeps clear.
                      // The last is the painting, which it may cross but not hide
varying vec4 vCol;
varying float vHard;
float r1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float wave(vec2 p, out vec2 g) {
  float h = 0.0; g = vec2(0.0);
  for (int k = 0; k < 4; k++) {
    float f = float(k), a = 0.7 * f * f + 0.5 + f * 2.1, w = 9.0 * (1.0 + f * 0.7);
    vec2 d = vec2(cos(a), sin(a));
    float s = dot(p, d) * w + uTime * (1.1 + 0.5 * f);
    h += sin(s) * 0.016 / (1.0 + f * 0.6);
    g += d * cos(s) * w * 0.016 / (1.0 + f * 0.6);
  }
  return h;
}
// where a dot is, which way it faces, and how much of it there is
vec3 place(vec4 p0, vec4 n0, vec4 x, sampler2D parts, vec3 shade[24], vec4 light, vec4 flash, float scroll, out float lit, out float vis) {
  int id = int(p0.w + 0.5);
  vec4 A = texelFetch(parts, ivec2(0, id), 0), B = texelFetch(parts, ivec2(1, id), 0), C = texelFetch(parts, ivec2(2, id), 0), D = texelFetch(parts, ivec2(3, id), 0);
  vec3 p, n = n0.xyz;
  float kind = n0.w, life = D.x, own = x.y + D.y, low = 0.05;
  if (kind < 1.5) {
    vec4 q = vec4(p0.xyz, 1.0);
    p = vec3(dot(A, q), dot(B, q), dot(C, q));
    n = normalize(vec3(dot(A.xyz, n), dot(B.xyz, n), dot(C.xyz, n)) + 1e-6);
  } else if (kind < 2.5) { // smoke and flame: A from, rate. B rise, spread. C size of the source
    float u = fract(x.z + uTime * A.w * (0.75 + 0.5 * p0.y));
    p = A.xyz + vec3(p0.x, 0.0, p0.z) * C.xyz * (1.0 + u * 0.6) + B.xyz * u;
    p += n * B.w * u + vec3(sin(u * 8.0 + uTime * 1.6 + x.z * 30.0), 0.0, cos(u * 7.0 + uTime * 1.3 + x.z * 50.0)) * B.w * 0.35 * u;
    own *= mix(1.0, pow(1.0 - u, 1.4), C.w);
    life *= smoothstep(0.0, 0.08, u) * pow(1.0 - u, 0.8);
    low = 0.12;
  } else if (kind < 3.5) { // sea: A middle, B.xz half its size, B.y how rough, C.xyz the walls it parts into
    p = A.xyz + vec3(p0.x * B.x, 0.0, p0.z * B.z);
    vec2 g; float h = wave(p.xz + vec2(scroll, 0.0), g);
    p.y += h * B.y; n = normalize(vec3(-g.x * B.y, 1.0, -g.y * B.y));
    if (C.x > 0.0) { // heaped up either side of a road
      float s = sign(p0.x), d = abs(p0.x), up = 1.0 - smoothstep(0.0, 0.42, d);
      p.x = A.x + s * (C.x * C.z + d * B.x);
      p.y += up * C.y * C.z * (0.9 + 0.2 * r1(x.z * 9.0)); n = normalize(mix(n, vec3(-s, 0.35, 0.5), up * C.z));
    }
    vec2 edge = 1.0 - smoothstep(vec2(0.7), vec2(1.0), abs(p0.xz));
    life *= edge.x * edge.y; low = 0.05;
  } else if (kind < 4.5) { // a thing in flight: A from, how far along. B to, how high it goes. C.x its journey's length
    float lag = p0.x / max(C.x, 0.01), u = A.w - lag;
    p = mix(A.xyz, B.xyz, u) + vec3(0.0, 4.0 * B.w * u * (1.0 - u), 0.0) + n * p0.y;
    float tail = smoothstep(0.0, 0.5, p0.z);
    own *= mix(1.0, 0.5 * (1.0 - p0.z), tail);
    life *= step(0.0, u) * mix(1.0, step(A.w, 0.999) * (1.0 - p0.z), tail);
    low = 0.4;
  } else if (kind < 5.5) { // the ground, with shadows on it. A middle, B half its size
    float roll = fract((p0.x + scroll / B.x) * 0.5 + 0.5) * 2.0 - 1.0;
    p = A.xyz + vec3(roll * B.x, 0.0, p0.z * B.z);
    n = normalize(vec3(r1(x.z * 7.0) - 0.5, 2.2, r1(x.z * 3.0) - 0.5));
    float dark = 0.0;
    vec2 away = normalize(p.xz - light.xz + 1e-4);
    for (int i = 0; i < 24; i++) {
      if (shade[i].z <= 0.0) break;
      vec2 d = p.xz - shade[i].xy;
      float a = dot(d, away), b = length(d - away * a);
      dark = max(dark, smoothstep(shade[i].z, shade[i].z * 0.35, b) * smoothstep(-0.35, 0.0, a / shade[i].z) * smoothstep(5.0, 0.5, a / shade[i].z));
    }
    life *= 1.0 - smoothstep(0.55, 1.0, length(vec2(roll, p0.z)));
    own -= dark * 0.6; life *= 1.0 - dark * 0.85; low = 0.04;
  } else if (kind < 6.5) { // a burst: A from, age 0..1. B.x how wide, B.y how high, B.z fall
    float u = A.w, k = 1.0 - exp(-3.2 * u);
    float far = r1(x.z * 17.0);
    p = A.xyz + vec3(n.x, abs(n.y), n.z) * B.x * k * (0.1 + 0.9 * far) + vec3(0.0, B.y * k * (0.15 + 1.7 * p0.y) - B.z * u * u, 0.0);
    p.y = max(p.y, 0.004);
    own *= pow(1.0 - u, 1.6);
    life *= step(0.001, u) * step(u, 0.999) * (1.0 - u);
    low = 0.3;
  } else { // rain: A middle, speed. B half its size
    float y = fract(p0.y - uTime * A.w * (0.8 + 0.4 * x.z));
    p = A.xyz + vec3(p0.x * B.x - (1.0 - y) * B.w, y * B.y, p0.z * B.z);
    life *= smoothstep(0.0, 0.15, y) * smoothstep(1.0, 0.85, y); n = vec3(0.0, 0.3, 1.0);
  }
  vec3 to = light.xyz - p;
  lit = max(dot(n, normalize(to)), 0.0) * clamp(light.w / (0.35 + dot(to, to) * uSoft), 0.0, 1.7);
  to = flash.xyz - p;
  lit += (kind > 1.5 && kind < 2.5 ? 0.25 : 1.0) * max(dot(n, normalize(to)) * 0.8 + 0.2, 0.0) * 0.5 * flash.w * exp(-dot(to, to) * 9.0);
  lit = mix(low, 1.0, lit) + own;
  if (kind > 2.5 && kind < 3.5) { vec3 h = normalize(normalize(light.xyz - p) + normalize(uEye - p)); lit = 0.05 + 0.22 * lit + 1.5 * pow(max(dot(n, h), 0.0), 26.0) + own; }
  float facing = dot(n, normalize(uEye - p));
  vis = life * (kind < 1.5 ? smoothstep(-0.12, 0.26, facing + step(0.45, x.y)) : 1.0);
  return p;
}
void main() {
  float la, lb, va, vb, s = r1(a2.z * 91.7 + b2.z);
  float q = clamp(uMix * 1.7 - s * 0.7, 0.0, 1.0);
  q = q * q * (3.0 - 2.0 * q);
  vec3 a = place(a0, a1, a2, uPartsA, uShadeA, uLightA, uFlashA, uScrollA, la, va);
  vec3 b = place(b0, b1, b2, uPartsB, uShadeB, uLightB, uFlashB, uScrollB, lb, vb);
  vec3 p = mix(a, b, q);
  float fly = sin(q * 3.14159) * uCalm;
  p += vec3(sin(uTime * 0.9 + s * 40.0 + p.y * 5.0), 0.7 + sin(uTime * 0.7 + s * 57.0 + p.x * 5.0), cos(uTime * 0.6 + s * 31.0 + p.x * 6.0)) * fly * 0.26;
  p += vec3(sin(uTime * 0.7 + s * 40.0), sin(uTime * 0.6 + s * 57.0), 0.0) * 0.0016 * uCalm;
  float lit = mix(la, lb, q), vis = mix(va, vb, q);
  lit = mix(lit, 0.5 * max(step(0.001, va), step(0.001, vb)), fly * 0.6);
  vis = mix(vis, max(va, vb), fly * 0.8) * uOn;
  float warm = mix(a2.x, b2.x, q), size = mix(a2.w, b2.w, q);
  float x = clamp(lit, 0.0, 1.5);
  vec3 hot = mix(mix(vec3(0.36, 0.08, 0.03), vec3(1.0, 0.48, 0.13), smoothstep(0.0, 0.55, x)), vec3(1.0, 0.92, 0.72), smoothstep(0.5, 1.2, x));
  vec3 cold = mix(mix(vec3(0.07, 0.10, 0.23), vec3(0.38, 0.54, 0.90), smoothstep(0.0, 0.55, x)), vec3(0.94, 0.97, 1.0), smoothstep(0.5, 1.2, x));
  // the unlit side of a solid thing still hides what is behind it
  bool solid = (q < 0.5 ? a1.w : b1.w) < 1.5;
  float al = clamp((solid ? 0.34 : 0.10) + lit * 1.3, 0.0, 1.0) * vis;
  // what stands behind the painting is drawn before it, and the rest after
  if (al < 0.02 || (p.z >= 0.0) != (uSide > 0.0)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  ${curve}
  gl_Position = projectionMatrix * mvPosition;
  gl_Position.z += (solid ? 0.0 : 0.0006) * gl_Position.w; // smoke and sparks give way to it
  vec2 at = gl_Position.xy / gl_Position.w;
  for (int i = 0; i < 4; i++) {
    vec2 out2 = max(uWords[i].xy - at, at - uWords[i].zw) / vec2(0.12, 0.05);
    al *= mix(i == 3 ? 0.28 : i == 2 ? 0.0 : 0.14, 1.0, smoothstep(0.0, 1.0, max(out2.x, out2.y)));
  }
  float k = uDot * size * (0.52 + 0.80 * sqrt(clamp(lit, 0.0, 1.5))) / gl_Position.w;
  gl_PointSize = clamp(k, 1.0, 40.0);
  vCol = vec4(min(mix(cold, hot, warm) * (0.42 + 0.86 * min(x, 1.2)), vec3(1.0)), al);
  vHard = clamp(k * 0.35, 1.0, 20.0);
}`;
const FRAG = /* glsl */ `
${LIN_DECL}
varying vec4 vCol;
varying float vHard;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float edge = clamp((1.0 - d) * vHard, 0.0, 1.0);
  if (edge < 0.45) discard; // or its faint rim would cut a dark ring in what is behind
  float a = vCol.a * edge;
  gl_FragColor = vec4(vCol.rgb, 1.0);
  ${LIN_OUT}
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * 0.9);
}`;

/** The group is placed by whoever owns it: x to the reader's right, y up, z toward them. `curve` is the board's bend. */
export function createDust({ count, calm, curve, uLin }) {
  const group = new THREE.Group();
  const geo = new THREE.BufferGeometry();
  const buffers = {};
  for (const side of ['a', 'b']) {
    const buf = new THREE.InterleavedBuffer(new Float32Array(count * 12), 12);
    buffers[side] = buf;
    for (let k = 0; k < 3; k++) geo.setAttribute(side + k, new THREE.InterleavedBufferAttribute(buf, 4, k * 4));
  }
  geo.setDrawRange(0, count);
  const texture = () => {
    const t = new THREE.DataTexture(new Float32Array(PARTS * ROW), 4, PARTS, THREE.RGBAFormat, THREE.FloatType);
    t.needsUpdate = true;
    return t;
  };
  const shades = () => Array.from({ length: 24 }, () => new THREE.Vector3());
  const U = {
    uSoft: { value: 1 }, // the wider the stage, the further its lamp carries
    uPartsA: { value: texture() }, uPartsB: { value: texture() }, uMix: { value: 1 }, uTime: { value: 0 }, uDot: { value: 1 }, uCalm: { value: calm ? 0 : 1 },
    uScrollA: { value: 0 }, uScrollB: { value: 0 }, uOn: { value: 1 }, uLin,
    uLightA: { value: new THREE.Vector4() }, uLightB: { value: new THREE.Vector4() }, uFlashA: { value: new THREE.Vector4() }, uFlashB: { value: new THREE.Vector4() },
    uShadeA: { value: shades() }, uShadeB: { value: shades() }, uEye: { value: new THREE.Vector3(0, 1, 2) }, uWords: { value: [new THREE.Vector4(9, 9, 9, 9), new THREE.Vector4(9, 9, 9, 9), new THREE.Vector4(9, 9, 9, 9), new THREE.Vector4(9, 9, 9, 9)] },
  };
  for (const side of [-1, 1]) {
    const points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: { ...U, uSide: { value: side } }, vertexShader: VERT(curve), fragmentShader: FRAG,
      transparent: true, depthTest: true, depthWrite: true,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    }));
    points.frustumCulled = false;
    points.renderOrder = side < 0 ? -0.4 : 5.5; // titles are 6
    group.add(points);
  }
  // the board goes dark under the dust, so that its light has something to fall on
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { uDark: { value: 0 } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vP; void main() { vP = position.xz; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); ${curve} gl_Position = projectionMatrix * mvPosition; }`,
    fragmentShader: 'uniform float uDark; varying vec2 vP; void main() { gl_FragColor = vec4(0.004, 0.003, 0.002, uDark * (1.0 - smoothstep(0.25, 1.0, length(vP)))); }',
  }));
  pool.renderOrder = -0.5;
  group.add(pool);
  group.visible = false;

  const NONE = { cast: null, play() {} };
  let from = NONE;
  let to = NONE;
  let age = 9;
  let began = 0;
  const empty = new Float32Array(count * 12);

  function load(side, pic) {
    const up = side === 'a' ? 'A' : 'B';
    // no picture: the same dots, lying unlit about the ground
    if (!pic.cast) {
      if (!empty[0]) for (let i = 0; i < count; i++) empty.set([(rnd() - 0.5) * 1.6, rnd() * 0.1, rnd() * 0.9, PARTS - 1, 0, 1, 0, 0, 1, 0, rnd(), 1], i * 12);
      buffers[side].array.set(empty);
      const d = U[`uParts${up}`].value.image.data;
      d.fill(0);
      d.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], (PARTS - 1) * ROW);
      U[`uParts${up}`].value.needsUpdate = true;
    } else buffers[side].array.set(pic.dots);
    buffers[side].needsUpdate = true;
  }
  function pass(up, pic, t) {
    if (!pic.cast) return;
    const c = pic.cast;
    c.flash[3] = 0;
    c.shade.length = 0;
    pic.play(t);
    U[`uParts${up}`].value.image.data.set(c.data);
    U[`uParts${up}`].value.needsUpdate = true;
    U[`uLight${up}`].value.set(...c.light);
    U[`uFlash${up}`].value.set(...c.flash);
    U[`uScroll${up}`].value = c.scroll;
    U[`uShade${up}`].value.forEach((v, i) => (c.shade[i] ? v.set(...c.shade[i]) : v.set(0, 0, 0)));
  }

  return {
    group, uniforms: U,
    /** Still blowing from one picture into another. */
    get turning() { return U.uMix.value < 1; },
    /** Draw a share of the dots. They are shuffled, so every shape thins evenly. */
    draw(share) { geo.setDrawRange(0, Math.round(count * share)); },
    /** Half the width and depth of the dark ground. */
    spread(w, d) { pool.scale.set(w, 1, d); pool.position.z = d * 0.32; },
    /** Blow whatever is standing into a new picture. make() builds one, or is null for none. */
    become(make, time) {
      if (!make && to === NONE) return;
      from = to;
      load('a', from);
      if (make) {
        const pic = make();
        to = { ...pic, dots: pic.cast.dots(count), since: time };
      } else to = NONE;
      load('b', to);
      age = 0;
      began = time;
    },
    update(dt, time) {
      age += dt;
      const span = calm ? 0.6 : 1.5;
      U.uMix.value = Math.min(1, age / span);
      U.uTime.value = time % 1000;
      group.visible = to !== NONE || age < span;
      if (!group.visible) return;
      const q = U.uMix.value;
      pool.material.uniforms.uDark.value = 0.7 * U.uOn.value * ((from === NONE ? 0 : 1 - q) + (to === NONE ? 0 : q));
      // for a reader who has asked for less motion, one held moment
      const at = (pic) => (calm ? 4.2 : time - (pic.since ?? began));
      if (age < span) pass('A', from, at(from));
      pass('B', to, at(to));
    },
  };
}
