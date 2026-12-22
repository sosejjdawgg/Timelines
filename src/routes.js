// Trade routes on the board: each is a ribbon of light on the floor, leaving one lane shortly
// before `year` and landing in another at it. They lie under the scenes and take no room from them.
// All of them are one mesh and one draw call; where their ends are is worked out every frame, so
// they follow the lanes as lanes are switched, reordered or squeezed.

import * as THREE from 'three';
import { ROUTES, KINDS } from './data/routes.js';
import { uLin, LIN_DECL, LIN_OUT } from './linear.js';

const N = 36; // steps along a ribbon
const LENGTH = 17; // world units from leaving to landing
const NAMED_AT = 7; // a route is named when its middle is this far short of the now line
const N_ROUTES = ROUTES.length;

/** half, rim, rise: the floor's flat half-width, and its banks' width and height.
 *  curve: the shader line that bends the board over the horizon. */
export function createRoutes({ scene, half, rim, rise, curve }) {
  const uniforms = {
    uEnds: { value: ROUTES.map(() => new THREE.Vector4()) }, // x it leaves, x it lands, z it lands, how much it shows
    uK: { value: 1 },
    uNow: { value: 0 },
    uTime: { value: 0 },
    uPulse: { value: 1 },
    uWide: { value: 1 },
    uPicked: { value: -1 },
    uLin,
  };
  const at = [];
  const which = [];
  const colour = [];
  const index = [];
  ROUTES.forEach((r, i) => {
    const c = new THREE.Color(KINDS[r.kind].color).convertLinearToSRGB(); // as picked by eye, see linear.js
    const still = r.kind === 'slavery' ? 0 : 1; // no sparkle on these
    for (let j = 0; j <= N; j++) {
      const v = at.length / 3;
      for (const side of [-1, 1]) {
        at.push(j / N, side, 0);
        which.push(i, still);
        colour.push(c.r, c.g, c.b);
      }
      if (j < N) index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); // (how far along, which edge)
  geo.setAttribute('aRoute', new THREE.Float32BufferAttribute(which, 2));
  geo.setAttribute('aColour', new THREE.Float32BufferAttribute(colour, 3));
  geo.setIndex(index);
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform vec4 uEnds[${N_ROUTES}]; uniform float uK, uWide, uPicked;
      attribute vec2 aRoute; attribute vec3 aColour;
      varying vec3 vColour; varying vec2 vAt; varying float vZ, vDepth, vShow, vStill, vPicked;
      void main() {
        vec4 e = uEnds[int(aRoute.x + 0.5)];
        float u = position.x;
        float x = mix(e.x, e.y, u * u * (3.0 - 2.0 * u));
        vec2 along = normalize(vec2((e.y - e.x) * 6.0 * u * (1.0 - u), -${LENGTH.toFixed(1)}));
        float w = position.y * uWide * mix(0.16, 0.4, u); // it widens toward where it lands
        x += -along.y * w;
        float z = e.z + ${LENGTH.toFixed(1)} * (1.0 - u) + along.x * w;
        float up = max(0.0, abs(x) / uK - ${half.toFixed(1)}) / ${rim.toFixed(1)};
        vec4 mvPosition = viewMatrix * vec4(x, 0.05 + 0.2 * min(1.0, up * 4.0) + ${rise.toFixed(1)} * up * up, z, 1.0);
        vDepth = -mvPosition.z; vZ = z; vColour = aColour; vAt = vec2(u, position.y); vStill = aRoute.y;
        vShow = e.w; vPicked = 1.0 - step(0.5, abs(aRoute.x - uPicked));
        ${curve}
        gl_Position = projectionMatrix * mvPosition;
      }`,
    fragmentShader: /* glsl */ `
      ${LIN_DECL}
      uniform float uNow, uTime, uPulse;
      varying vec3 vColour; varying vec2 vAt; varying float vZ, vDepth, vShow, vStill, vPicked;
      void main() {
        float in1 = 1.0 - abs(vAt.y);
        float core = smoothstep(0.3, 0.8, in1);
        float d = vZ + uNow;
        float near = exp(-d * d / 420.0); // lit up as it reaches the now line
        float run = fract(vAt.x * 1.0 - uTime * 0.28);
        float pulse = vStill * uPulse * smoothstep(0.82, 1.0, run);
        float a = in1 * in1 * 0.14 + core * (0.2 + 0.5 * near + 0.25 * vPicked) + core * pulse * 0.6;
        a *= 1.0 - 0.85 * smoothstep(0.0, 7.0, d); // behind the now line it dies away, clear of the lane names
        a *= smoothstep(0.0, 0.14, vAt.x) * smoothstep(1.0, 0.985, vAt.x);
        a *= (1.0 - smoothstep(75.0, 125.0, vDepth)) * smoothstep(3.0, 9.0, vDepth) * vShow;
        gl_FragColor = vec4(vColour * a, 1.0);
        ${LIN_OUT}
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; // it is placed in the shader
  mesh.renderOrder = -1;
  scene.add(mesh);

  const list = ROUTES.map((route) => ({ route, z: 0, show: 0, x0: 0, x1: 0 }));
  let amount = 0;

  /** Put every route at its year. Call again when the years are laid out afresh. */
  function place(yearToDist) {
    for (const r of list) r.z = -yearToDist(r.route.year);
  }

  /** laneX(id), laneVis(id): where a lane is now, before the squeeze k, and how much it shows. */
  function update({ on, dim, laneX, laneVis, k, now, time, ease, portrait, moving }) {
    amount += ((on ? 1 : 0) - amount) * ease;
    mesh.visible = amount > 0.01;
    if (!mesh.visible) return;
    const bank = half + rim * 0.75;
    list.forEach((r, i) => {
      const a = r.route.from.lane;
      const b = r.route.to.lane;
      const va = a ? laneVis(a) : 0;
      const vb = b ? laneVis(b) : 0;
      // an end whose lane is off, or which has none, is over the bank nearer to the other end
      const other = va >= vb ? laneX(a || b) : laneX(b || a);
      const side = Math.abs(other) > 0.5 ? Math.sign(other) : i % 2 ? 1 : -1;
      r.x0 = THREE.MathUtils.lerp(side * bank, a ? laneX(a) : 0, va) * k;
      r.x1 = THREE.MathUtils.lerp(side * bank, b ? laneX(b) : 0, vb) * k;
      r.show = Math.max(va, vb) * amount * dim;
      uniforms.uEnds.value[i].set(r.x0, r.x1, r.z, r.show);
    });
    uniforms.uK.value = k;
    uniforms.uNow.value = now;
    uniforms.uTime.value = time;
    uniforms.uPulse.value = moving ? 1 : 0;
    uniforms.uWide.value = portrait ? 1.25 : 1;
  }

  const middle = (r) => -r.z - LENGTH * 0.4;
  const entry = (route) => list[ROUTES.indexOf(route)];

  /** The route the reader is coming to, with the now line at `at`. */
  function crossing(at) {
    let best = null;
    let gap = LENGTH * 0.62;
    for (const r of list) {
      if (r.show < 0.3) continue;
      const g = Math.abs(middle(r) - NAMED_AT - at);
      if (g < gap) { gap = g; best = r; }
    }
    uniforms.uPicked.value = best ? list.indexOf(best) : -1;
    return best?.route || null;
  }

  /** The route under a tap. toScreen(x, y, z) gives CSS pixels, or null behind the camera. */
  function pick(px, py, toScreen, slop) {
    if (!mesh.visible) return null;
    let best = null;
    let near = slop;
    for (const r of list) {
      if (r.show < 0.3) continue;
      let last = null;
      for (let j = 0; j <= 12; j++) {
        const u = j / 12;
        const x = THREE.MathUtils.lerp(r.x0, r.x1, u * u * (3 - 2 * u));
        const up = Math.max(0, Math.abs(x) / uniforms.uK.value - half) / rim;
        const s = toScreen(x, rise * up * up, r.z + LENGTH * (1 - u));
        if (s && last) {
          const dx = s.x - last.x;
          const dy = s.y - last.y;
          const t = THREE.MathUtils.clamp(((px - last.x) * dx + (py - last.y) * dy) / Math.max(1e-6, dx * dx + dy * dy), 0, 1);
          const d = Math.hypot(px - last.x - t * dx, py - last.y - t * dy);
          if (d < near) { near = d; best = r.route; }
        }
        last = s;
      }
    }
    return best;
  }

  /** Where the now line should stand to look at a route. */
  const viewFrom = (route) => middle(entry(route)) - NAMED_AT;
  const shown = (route) => entry(route).show > 0.3;
  return { place, update, crossing, pick, viewFrom, shown };
}
