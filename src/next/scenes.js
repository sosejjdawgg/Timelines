// The painted figures that stand up out of the map when their time comes.
import * as THREE from 'three';
import { onGlobe } from './globe.js';

const KEEP = 5; // pictures held ready either side of the scene in view

export function createScenes({ base, manifest, colourOf, where }) {
  const group = new THREE.Group();
  const loader = new THREE.TextureLoader();
  const quad = new THREE.PlaneGeometry(1, 1);
  quad.translate(0, 0.5, 0);
  const live = new Map(); // id -> scene
  let list = [];

  function make(ev) {
    const m = manifest[ev.id];
    const uniforms = {
      uMap: { value: null }, uShow: { value: 0 }, uAlpha: { value: 1 }, uGlow: { value: new THREE.Color(colourOf(ev)).convertLinearToSRGB() },
      uSize: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uSeed: { value: Math.abs(ev.year * 0.37) % 10 }, uSoft: { value: m?.soft ? 1 : 0 },
    };
    const mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, depthTest: false,
      vertexShader: /* glsl */ `
varying vec2 vU;
void main() {
  vU = (uv - vec2(0.5, 0.0)) * vec2(1.36, 1.30) + vec2(0.5, -0.06);
  vec3 p = position; // the card is a little bigger than the picture, to leave room for its glow
  p.xy = p.xy * vec2(1.36, 1.30) - vec2(0.0, 0.06);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,
      fragmentShader: /* glsl */ `
uniform sampler2D uMap;
uniform float uShow, uAlpha, uTime, uSeed, uSoft;
uniform vec3 uGlow;
uniform vec2 uSize;
varying vec2 vU;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec4 pic(vec2 u) {
  // a picture feathered at its edges gets no hard side where it was cut short
  vec2 edge = min(u, 1.0 - u);
  vec2 in01 = step(vec2(0.0), edge) * smoothstep(vec2(-0.001), vec2(mix(0.025, 0.09, uSoft)), edge);
  return texture2D(uMap, u) * in01.x * in01.y;
}
void main() {
  vec4 t = pic(vU);
  // painted in from the ground up, with a rim of gold leaf where the brush is
  vec2 q = vU * uSize * 5.0 + uSeed;
  float n = noise(q) * 0.6 + noise(q * 2.7) * 0.4;
  float front = uShow * 1.55 - (vU.y * 0.85 + n * 0.55);
  float here = smoothstep(0.0, 0.035, front);
  float rim = here * (1.0 - smoothstep(0.02, 0.13, front)) * step(uShow, 0.995);
  float a = t.a * here;
  // light spilling round the figure
  float halo = 0.0;
  for (int i = 0; i < 8; i++) {
    float o = float(i) * 0.785;
    halo += pic(vU + vec2(cos(o), sin(o)) * 0.035 / uSize).a + pic(vU + vec2(cos(o + 0.4), sin(o + 0.4)) * 0.085 / uSize).a * 0.6;
  }
  halo = halo / 12.8 * smoothstep(0.55, 1.0, uShow);
  vec3 col = mix(t.rgb * 1.04, vec3(1.0, 0.76, 0.36), rim * 0.9);
  float gold = clamp(halo - t.a, 0.0, 1.0) * (1.0 - uSoft);
  float all = max(a, gold * gold * 0.75);
  gl_FragColor = vec4(mix(uGlow * 1.05, col, a / max(all, 1e-4)), all * uAlpha);
}`,
    }));
    mesh.visible = false;
    const w = where[ev.id];
    const s = { ev, mesh, uniforms, at: onGlobe(w.place.lat, w.place.lng), up: onGlobe(w.place.lat, w.place.lng).normalize(), aspect: 1, ready: false };
    if (m) {
      loader.load(base + m.cutout, (t) => {
        if (!live.has(ev.id)) return t.dispose();
        t.generateMipmaps = true;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        uniforms.uMap.value = t;
        s.aspect = t.image.width / t.image.height;
        uniforms.uSize.value.set(Math.min(s.aspect, 1), Math.min(1 / s.aspect, 1));
        s.ready = true;
      });
    }
    group.add(mesh);
    live.set(ev.id, s);
    return s;
  }
  function drop(id) {
    const s = live.get(id);
    group.remove(s.mesh);
    s.uniforms.uMap.value?.dispose();
    s.mesh.material.dispose();
    live.delete(id);
  }

  const right = new THREE.Vector3();
  const toEye = new THREE.Vector3();
  const v = new THREE.Vector3();
  return {
    group,
    setList(next) { list = next; },
    /** now: place in the list, with a fraction. size: how tall the scene in view stands. */
    update(now, camera, size, time, moving) {
      const c = Math.round(now);
      const reach = moving > 6 ? 2 : KEEP; // don't fetch what is only being flown past
      for (let i = c - reach; i <= c + reach; i++) if (list[i] && !live.has(list[i].id)) make(list[i]);
      const keep = new Set();
      for (let i = c - KEEP - 1; i <= c + KEEP + 1; i++) if (list[i]) keep.add(list[i].id);
      for (const id of [...live.keys()]) if (!keep.has(id)) drop(id);

      right.setFromMatrixColumn(camera.matrixWorld, 0);
      const heroEv = list[Math.max(0, Math.min(list.length - 1, c))];
      const hero = live.get(heroEv?.id);
      for (let i = c - KEEP - 1; i <= c + KEEP + 1; i++) {
        const s = list[i] && live.get(list[i].id);
        if (!s) continue;
        const d = i - now; // how many scenes away: below 0 is past
        const near = Math.max(0, 1 - Math.abs(d) * 1.25);
        const ease = near * near * (3 - 2 * near);
        // the others stay as small figures on the horizon, unless they stand where the scene in view does
        const apart = hero && s !== hero ? s.at.distanceTo(hero.at) / size : 9;
        const small = 0.30 * Math.max(0, 1 - Math.abs(d) / 4.5) * THREE.MathUtils.smoothstep(apart, 0.9, 1.6);
        const k = Math.max(ease, small);
        s.show = k;
        s.mesh.visible = s.ready && k > 0.02;
        if (!s.mesh.visible) continue;
        toEye.copy(camera.position).sub(s.at).normalize();
        const facing = THREE.MathUtils.smoothstep(toEye.dot(s.up), 0.02, 0.16);
        const wide = Math.sqrt(s.aspect);
        const far = camera.position.distanceTo(s.at) / camera.userData.reach;
        const tall = size * (0.55 + 0.45 * k) * THREE.MathUtils.lerp(Math.min(far, 1.3) * 0.42, 1, ease);
        s.mesh.scale.set((tall * wide), (tall / wide), 1);
        const max = camera.userData.widest;
        if (s.mesh.scale.x > max) s.mesh.scale.multiplyScalar(max / s.mesh.scale.x);
        // nor so tall that it stands behind the year
        if (s.mesh.scale.y > size * 1.12) s.mesh.scale.multiplyScalar((size * 1.12) / s.mesh.scale.y);
        s.mesh.position.copy(s.at);
        s.mesh.quaternion.copy(camera.quaternion);
        s.mesh.renderOrder = 10 + Math.round(ease * 100) - Math.min(9, Math.round(far * 2));
        s.uniforms.uShow.value = ease > small ? Math.min(1, ease * 1.25) : 1;
        s.uniforms.uAlpha.value = facing * (ease > small ? 1 : Math.min(1, small * 4.5));
        s.uniforms.uTime.value = time;
      }
    },
    /** What is under a point on the screen (in -1..1), nearest first. */
    pick(x, y, camera) {
      let best = null;
      for (const s of live.values()) {
        if (!s.mesh.visible || s.uniforms.uAlpha.value < 0.3) continue;
        v.set(0, 0, 0).applyMatrix4(s.mesh.matrixWorld).project(camera);
        const foot = { x: v.x, y: v.y };
        v.set(0.5, 1, 0).applyMatrix4(s.mesh.matrixWorld).project(camera);
        if (Math.abs(x - foot.x) < Math.abs(v.x - foot.x) && y > foot.y - 0.02 && y < v.y && (!best || s.mesh.renderOrder > best.mesh.renderOrder)) best = s;
      }
      return best?.ev ?? null;
    },
  };
}
