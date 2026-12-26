// A painting with depth, for the event page (src/painting.js) and for /next/. A depth picture (public/depth) says how near each part is, so the
// figures can stand clear of what is behind them as the reader moves, and a lamp can be held to them.
import * as THREE from 'three';

const TINT = { // the light each kind of account is told in
  scene: [1, 1, 1, 0],
  accepted: [1.0, 0.90, 0.70, 0.25],
  scholarship: [0.80, 0.92, 1.08, 0.7],
  tradition: [0.86, 1.05, 0.82, 0.6],
  myth: [0.86, 0.78, 1.16, 0.8],
  legend: [0.92, 0.80, 1.12, 0.75],
  heresy: [1.18, 0.72, 0.58, 0.8],
  polemic: [1.16, 0.78, 0.62, 0.7],
};

/** frame: 'page' fills the screen and melts into the words beside it; 'hero' fills the picture box of
 *  an event page, and is see-through where the painting doesn't reach. */
export function createDepth({ base, getManifest, calm, frame = 'page' }) {
  const hero = frame === 'hero';
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const loader = new THREE.TextureLoader();
  const flat = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
  flat.needsUpdate = true;
  const U = {
    uMap: { value: flat }, uDepth: { value: flat },
    uRect: { value: new THREE.Vector4(-1, -1, 1, 1) }, // where the picture sits, in -1..1
    uCentre: { value: new THREE.Vector2(0.5, 0.5) }, uHalf: { value: new THREE.Vector2(0.5, 0.5) },
    uEye: { value: new THREE.Vector2() }, uOpen: { value: 0 }, uTime: { value: 0 }, uDolly: { value: 0 },
    uLamp: { value: new THREE.Vector2(0.5, 0.6) }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) },
    uTexel: { value: new THREE.Vector2(1 / 512, 1 / 512) }, uWide: { value: 0 } /* 0 words below, 1 words beside, 2 no words */, uDeep: { value: 0.15 }, uAspect: { value: 1 },
  };
  const SHARED = /* glsl */ `
uniform vec4 uRect;
uniform vec2 uCentre, uHalf, uEye;
uniform float uDolly, uDeep;
// where a point on the screen falls on the picture, and how that slides with nearness z
vec2 onPicture(vec2 screen) { return uCentre + ((screen - uRect.xy) / (uRect.zw - uRect.xy) * 2.0 - 1.0) * uHalf; }
vec2 slide(vec2 p, float z) { return p + uEye * (z - 0.45) * uDeep - (p - uCentre) * uDolly * (z - 0.3); }`;

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: U, depthTest: false, depthWrite: false, transparent: true,
    vertexShader: 'varying vec2 vS; void main() { vS = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */ `
uniform sampler2D uMap, uDepth;
uniform float uOpen, uTime, uWide, uAspect;
uniform vec2 uLamp, uTexel;
uniform vec4 uTint;
varying vec2 vS;
${SHARED}
float near(vec2 p) { return texture2D(uDepth, clamp(p, 0.004, 0.996)).r; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec2 p = onPicture(vS);
  // walk from the front of the scene to the back until something is met
  float z = 1.0, last = 1.0, dz = 1.0 / 26.0;
  vec2 q = slide(p, 1.0);
  float d = near(q), lastD = d;
  for (int i = 0; i < 26; i++) {
    if (d >= z) break;
    last = z; lastD = d;
    z -= dz;
    q = slide(p, z);
    d = near(q);
  }
  float over = d - z, under = last - lastD;
  z = mix(z, last, clamp(over / max(over + under, 1e-4), 0.0, 1.0));
  q = slide(p, z);
  vec3 col = texture2D(uMap, clamp(q, 0.002, 0.998)).rgb;

  // the lamp: held a little in front of the picture, warm, falling off with distance
  vec2 e = uTexel * 3.0;
  vec3 n = normalize(vec3(near(q - vec2(e.x, 0.0)) - near(q + vec2(e.x, 0.0)), near(q - vec2(0.0, e.y)) - near(q + vec2(0.0, e.y)), 0.16));
  vec3 toLamp = vec3((uLamp - q) * vec2(uAspect, 1.0), 0.75 - z * 0.45);
  float dist = length(toLamp);
  float lambert = max(dot(n, toLamp / dist), 0.0);
  float glow = lambert / (0.55 + dist * dist * 1.5);
  vec3 light = vec3(0.50, 0.52, 0.58) + vec3(1.0, 0.86, 0.66) * glow * 0.86;
  vec3 plain = col;
  col *= light;
  vec3 over75 = max(col - 0.75, 0.0); // pale skies and paper keep their tone under the lamp
  col = min(col, 0.75) + 0.25 * (1.0 - exp(-over75 * 3.2));
  float grey = dot(col, vec3(0.3, 0.59, 0.11));
  col = mix(col, mix(col, vec3(grey), 0.45) * uTint.rgb, uTint.a);

  // the scene comes out of the dark nearest first
  float dawn = smoothstep(0.0, 0.34, uOpen * 1.45 - (1.0 - z) * 0.75 - 0.16 * noise(q * 9.0));
  col *= dawn;
  col += vec3(1.0, 0.70, 0.32) * dawn * (1.0 - dawn) * 0.55 * plain;

  // melt into the page where the words are
  float fade = uWide > 1.5 ? 1.0 : uWide > 0.5 ? 1.0 - smoothstep(uRect.z - 0.34, uRect.z - 0.02, vS.x) : smoothstep(uRect.y, uRect.y + 0.42, vS.y);
  col *= fade;
  col *= 1.0 - 0.35 * pow(length(vS * vec2(0.62, 0.55)), 3.0);
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.028;
  vec3 page = vec3(0.027, 0.039, 0.072);
  if (uWide > 1.5) {
    vec2 side = smoothstep(vec2(0.0), vec2(0.03), min(vS - uRect.xy, uRect.zw - vS) + step(1.0, abs(uRect.xy)) * 0.03);
    gl_FragColor = vec4(max(col, 0.0), dawn * side.x * side.y);
  } else gl_FragColor = vec4(max(col, 0.0) + page * (1.0 - fade * dawn), smoothstep(0.0, 0.25, uOpen));
}`,
  }));
  scene.add(quad);

  // dust in the air, which passes behind whatever stands nearer than it does
  {
    const n = 90;
    const at = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) at.set([Math.random() * 2 - 1, Math.random() * 2 - 1, 0.15 + Math.random() * 0.85], i * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(at, 3));
    const dust = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: { ...U, uPx: { value: Math.min(devicePixelRatio, 2) } },
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
uniform sampler2D uDepth;
uniform float uTime, uOpen, uPx, uWide;
varying float vA;
${SHARED}
void main() {
  float z = position.z;
  vec2 s = position.xy + vec2(sin(uTime * 0.13 + position.y * 9.0) * 0.12 + uTime * 0.006 * z, uTime * 0.012 * (0.4 + z) + cos(uTime * 0.17 + position.x * 7.0) * 0.05);
  s = mod(s + 1.0, 2.0) - 1.0;
  vec2 q = slide(onPicture(s - uEye * z * 0.5), z);
  float hidden = smoothstep(0.0, 0.08, texture2D(uDepth, clamp(q, 0.0, 1.0)).r - z);
  float edge = uWide > 1.5 ? 0.7 : uWide > 0.5 ? smoothstep(uRect.z - 0.1, uRect.z - 0.5, s.x) : smoothstep(uRect.y + 0.1, uRect.y + 0.5, s.y);
  vA = (1.0 - hidden) * edge * uOpen * (0.25 + 0.5 * z) * (0.6 + 0.4 * sin(uTime * 0.9 + position.x * 40.0));
  gl_Position = vec4(s, 0.0, 1.0);
  gl_PointSize = uPx * (1.5 + z * z * 5.0);
}`,
      fragmentShader: 'varying float vA; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(1.0, 0.84, 0.58, pow(max(1.0 - r, 0.0), 1.6) * vA); }',
    }));
    dust.frustumCulled = false;
    dust.renderOrder = 2;
    scene.add(dust);
  }

  let aspect = 1;
  let shape = { w: 1, h: 1, wide: false };
  const pan = new THREE.Vector2(); // where the reader is looking, -1..1 across what is out of sight
  const to = new THREE.Vector2();
  const lean = new THREE.Vector2(); // the phone's tilt
  const leanTo = new THREE.Vector2();
  const tint = new THREE.Vector4(1, 1, 1, 0);
  const room = new THREE.Vector2();
  let shown = 0; // counts openings, so a slow picture can't land in the wrong one
  let opened = 0;

  function fit() {
    const { w, h, wide } = shape;
    // the picture fills the top of a phone, or the left of a wide screen
    if (hero) {
      // fill the box, unless that would hide more than half of a long scroll or a tall tapestry
      const x = Math.min(1, (aspect / (w / h)) * 2);
      const y = Math.min(1, (w / h / aspect) * 2);
      U.uRect.value.set(-x, -y, x, y);
    } else if (wide) U.uRect.value.set(-1, -1, 0.36, 1);
    else U.uRect.value.set(-1, -0.22, 1, 1);
    const r = U.uRect.value;
    const box = ((r.z - r.x) * w) / ((r.w - r.y) * h);
    const zoom = 0.94; // a little spare at the edges to lean into
    if (aspect > box) U.uHalf.value.set((0.5 * zoom * box) / aspect, 0.5 * zoom);
    else U.uHalf.value.set(0.5 * zoom, (0.5 * zoom * aspect) / box);
    U.uWide.value = hero ? 2 : wide ? 1 : 0;
    U.uAspect.value = aspect;
    room.set(0.5 - U.uHalf.value.x, 0.5 - U.uHalf.value.y);
  }
  function free(name) {
    const t = U[name].value;
    if (t !== flat) t.dispose();
    U[name].value = flat;
  }

  return {
    scene, camera,
    resize(w, h) { shape = { w, h, wide: w > h && w > 760 }; fit(); },
    /** done(ok): once the painting is here, and its depth too if it has any. ok is false without both. */
    open(ev, done) {
      const m = getManifest()[ev.id];
      const n = ++shown;
      free('uMap');
      free('uDepth');
      opened = 0;
      // begin at the top third, where faces usually are, and drift in from one side
      pan.set(calm ? 0 : -0.55, 0.35);
      to.set(0, 0.35);
      U.uTint.value.set(1, 1, 1, 0);
      tint.set(1, 1, 1, 0);
      if (!m) return done?.(false);
      let waiting = 2;
      let ok = true;
      const settle = (good) => { ok &&= good; if (!--waiting && n === shown) done?.(ok); };
      loader.load(base + m.painting, (t) => {
        if (n !== shown) return t.dispose();
        t.minFilter = THREE.LinearMipmapLinearFilter;
        U.uMap.value = t;
        aspect = t.image.width / t.image.height;
        fit();
        settle(true);
      }, undefined, () => settle(false));
      loader.load(`${base}depth/${ev.id}.webp`, (t) => {
        if (n !== shown) return t.dispose();
        t.generateMipmaps = false;
        t.minFilter = THREE.LinearFilter;
        U.uDepth.value = t;
        U.uTexel.value.set(1 / t.image.width, 1 / t.image.height);
        settle(true);
      }, undefined, () => settle(false)); // no depth yet: the painting is simply flat
    },
    close() { shown++; },
    free() { free('uMap'); free('uDepth'); },
    /** How far a drag of so many pixels moves the view. */
    drag(dx, dy) {
      const r = U.uRect.value;
      const px = ((r.z - r.x) / 2) * shape.w;
      const py = ((r.w - r.y) / 2) * shape.h;
      to.x = THREE.MathUtils.clamp(to.x - ((dx / px) * U.uHalf.value.x * 2) / Math.max(room.x, 0.09), -1, 1);
      to.y = THREE.MathUtils.clamp(to.y + ((dy / py) * U.uHalf.value.y * 2) / Math.max(room.y, 0.09), -1, 1);
    },
    lean(x, y) { leanTo.set(THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1)); },
    voice(kind) { tint.set(...(TINT[kind] || TINT.scene)); },
    update(dt, time, open) {
      const k = 1 - Math.exp(-dt * 4.5);
      opened += dt;
      pan.lerp(to, 1 - Math.exp(-dt * (opened < 3 ? 1.3 : 6)));
      lean.lerp(leanTo, k);
      U.uTint.value.lerp(tint, k * 0.6);
      const sway = calm ? 0 : 1;
      U.uCentre.value.set(0.5 + pan.x * room.x, 0.5 + pan.y * room.y);
      U.uEye.value.set(pan.x * 0.55 + lean.x * 0.6 + Math.sin(time * 0.42) * 0.16 * sway, pan.y * 0.22 + lean.y * 0.4 + Math.cos(time * 0.33) * 0.07 * sway);
      U.uDolly.value = calm ? 0 : 0.05 * (1 - Math.exp(-opened * 0.35));
      const c = U.uCentre.value;
      const h = U.uHalf.value;
      U.uLamp.value.set(c.x + h.x * (0.25 * Math.sin(time * 0.5) * sway + lean.x * 0.8 + pan.x * 0.3), c.y + h.y * (0.25 + 0.15 * Math.cos(time * 0.37) * sway + lean.y * 0.6));
      U.uOpen.value = open;
      U.uTime.value = time % 1000;
    },
  };
}

/** Calls lean(x, y), about -1..1, as the phone is tilted from however it is being held. */
export function onTilt(lean, wanted = () => true) {
  let rest = null;
  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma === null || !wanted()) { rest = null; return; }
    rest ||= { g: e.gamma, b: e.beta };
    rest.g += (e.gamma - rest.g) * 0.004;
    rest.b += (e.beta - rest.b) * 0.004;
    // the reading flips over when the phone is held upright
    if (Math.abs(e.gamma - rest.g) < 60) lean((e.gamma - rest.g) / 16, (rest.b - e.beta) / 18);
  });
}
