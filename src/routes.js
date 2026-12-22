// Trade routes on the board: each is a line that rises out of one lane and comes down in another, at
// the year it arrived, with a ring where it starts, a solid disc where it lands and arrows between.
// Only the one the reader is coming to is drawn, whole and over the pictures: a line that shows in
// scraps between them says nothing.
// An end with no lane on the board stands just outside its edge. They take no room from the scenes.
// All of them are one mesh and one draw call; where their ends are is worked out every frame, so
// they follow the lanes as lanes are switched, reordered or squeezed.

import * as THREE from 'three';
import { ROUTES, KINDS } from './data/routes.js';
import { uLin, LIN_DECL, LIN_OUT } from './linear.js';

const N = 28; // steps along a line
const NAMED_AT = 5; // a route is named when it is this far short of the now line
const NAMED_FOR = 11; // and for this far before that, until it is over the line
const OUTSIDE = 1.3; // how far off the flat floor an end with no lane stands
const DISC = 0.95; // half-width of the mark at each end
/** How high a line rises, for how far it goes. */
const height = (dx) => Math.min(4.5, 1 + 0.2 * Math.abs(dx));
const N_ROUTES = ROUTES.length;

/** half: the floor's flat half-width. curve: the shader line that bends the board over the horizon. */
export function createRoutes({ scene, half, curve }) {
  const uniforms = {
    uEnds: { value: ROUTES.map(() => new THREE.Vector4()) }, // x it leaves, x it lands, z, how much it shows
    uTime: { value: 0 },
    uNow: { value: 0 },
    uDisc: { value: DISC },
    uLin,
  };
  const at = [];
  const which = [];
  const colour = [];
  const index = [];
  ROUTES.forEach((r, i) => {
    const c = new THREE.Color(KINDS[r.kind].color).convertLinearToSRGB(); // as picked by eye, see linear.js
    const still = r.kind === 'slavery' ? 0 : 1; // the arrows on these do not run
    const add = (x, y, part) => { at.push(x, y, part); which.push(i, still); colour.push(c.r, c.g, c.b); };
    const quad = (v) => index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    for (let j = 0; j <= N; j++) {
      if (j < N) quad(at.length / 3);
      add(j / N, -1, 0);
      add(j / N, 1, 0);
    }
    for (const part of [1, 2]) {
      quad(at.length / 3);
      for (const y of [-1, 1]) for (const x of [-1, 1]) add(x, y, part);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); // line: how far along, which edge, 0. marks: corner, 1 start or 2 landing
  geo.setAttribute('aRoute', new THREE.Float32BufferAttribute(which, 2));
  geo.setAttribute('aColour', new THREE.Float32BufferAttribute(colour, 3));
  geo.setIndex(index);
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform vec4 uEnds[${N_ROUTES}]; uniform float uDisc;
      attribute vec2 aRoute; attribute vec3 aColour;
      varying vec3 vColour; varying vec3 vAt; varying float vLong, vDepth, vZ, vShow, vStill, vFrom;
      vec3 along(vec4 e, float u) {
        float h = min(4.5, 1.0 + 0.2 * abs(e.y - e.x));
        return vec3(mix(e.x, e.y, u), 0.08 + h * 4.0 * u * (1.0 - u), e.z);
      }
      void main() {
        vec4 e = uEnds[int(aRoute.x + 0.5)];
        vColour = aColour; vAt = position; vStill = aRoute.y; vShow = e.w; vZ = e.z; vLong = 0.0; vFrom = 9.0;
        if (e.w < 0.01) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; } // not drawn
        vec4 mvPosition;
        if (position.z < 0.5) {
          mvPosition = viewMatrix * vec4(along(e, position.x), 1.0);
          for (int i = 0; i < 8; i++) vLong += distance(along(e, position.x * float(i) / 8.0), along(e, position.x * float(i + 1) / 8.0));
          vFrom = vLong;
          vec2 way = (viewMatrix * vec4(along(e, position.x + 0.01) - along(e, position.x - 0.01), 0.0)).xy;
          way = normalize(way + vec2(1e-5, 0.0));
          float w = max(0.3, -mvPosition.z * 0.008) * 1.35;
          mvPosition.xy += vec2(-way.y, way.x) * position.y * w;
        } else {
          float r = uDisc * 1.25;
          mvPosition = viewMatrix * vec4((position.z < 1.5 ? e.x : e.y) + position.x * r, 0.06, e.z + position.y * r, 1.0);
        }
        vDepth = -mvPosition.z;
        ${curve}
        gl_Position = projectionMatrix * mvPosition;
      }`,
    fragmentShader: /* glsl */ `
      ${LIN_DECL}
      uniform float uTime, uNow;
      varying vec3 vColour; varying vec3 vAt; varying float vLong, vDepth, vZ, vShow, vStill, vFrom;
      void main() {
        float a;
        if (vAt.z < 0.5) {
          float v = abs(vAt.y);
          float line = 1.0 - smoothstep(0.22, 0.42, v);
          // arrowheads, pointing the way it went
          float s = fract((vLong - uTime * vStill * 0.9) / 3.4);
          float arrow = step(v, (0.8 - s) * 3.3) * step(0.5, s) * step(s, 0.8);
          a = max(line * 0.75, arrow) * smoothstep(0.9, 1.1, vFrom); // it starts at the ring's edge
        } else {
          float d = length(vAt.xy);
          float ring = smoothstep(0.62, 0.7, d) * (1.0 - smoothstep(0.92, 1.0, d));
          float dot = 1.0 - smoothstep(0.42, 0.5, d);
          a = vAt.z < 1.5 ? ring : max(ring, dot);
        }
        a *= vShow;
        a *= 1.0 - smoothstep(0.5, 4.0, vZ + uNow); // gone once past the now line, clear of the lane names
        a *= (1.0 - smoothstep(60.0, 105.0, vDepth)) * smoothstep(4.0, 9.0, vDepth);
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColour, a);
        ${LIN_OUT}
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; // it is placed in the shader
  mesh.renderOrder = 1000;
  scene.add(mesh);

  const list = ROUTES.map((route) => ({ route, z: 0, show: 0, lit: 0, x0: 0, x1: 0 }));
  let amount = 0;
  let named = null;

  /** Put every route at its year. Call again when the years are laid out afresh. */
  function place(yearToDist) {
    for (const r of list) r.z = -yearToDist(r.route.year);
  }

  /** laneX(id), laneVis(id): where a lane is now, before the squeeze k, and how much it shows.
   *  reach(z): how far from the middle of the board can be seen there. */
  function update({ on, dim, laneX, laneVis, k, now, reach, time, ease, moving }) {
    amount += ((on ? 1 : 0) - amount) * ease;
    mesh.visible = false;
    list.forEach((r, i) => {
      const a = r.route.from.lane;
      const b = r.route.to.lane;
      const va = a ? laneVis(a) : 0;
      const vb = b ? laneVis(b) : 0;
      // an end whose lane is off, or which has none, is outside the far edge, so that its line is long enough to follow
      const other = va >= vb ? laneX(a || b) : laneX(b || a);
      const side = Math.abs(other) > 0.5 ? -Math.sign(other) : i % 2 ? 1 : -1;
      const out = side * Math.min(half * k + OUTSIDE, reach(Math.min(r.z, -now)) - DISC * 1.4);
      r.x0 = THREE.MathUtils.lerp(out, a ? laneX(a) * k : 0, va);
      r.x1 = THREE.MathUtils.lerp(out, b ? laneX(b) * k : 0, vb);
      r.show = Math.max(va, vb) * amount * dim;
      r.lit += ((r === named ? 1 : 0) - r.lit) * ease;
      const seen = r.show * r.lit;
      if (seen > 0.01) mesh.visible = true;
      uniforms.uEnds.value[i].set(r.x0, r.x1, r.z, seen);
    });
    uniforms.uNow.value = now;
    if (moving) uniforms.uTime.value = time;
  }

  const entry = (route) => list[ROUTES.indexOf(route)];

  /** The route the reader is coming to, with the now line at `at`. */
  function crossing(at) {
    let best = null;
    let gap = NAMED_FOR;
    for (const r of list) {
      if (r.show < 0.3) continue;
      const ahead = -r.z - at;
      if (ahead < -0.5) continue;
      const g = Math.abs(ahead - NAMED_AT);
      if (g < gap) { gap = g; best = r; }
    }
    named = best;
    return best?.route || null;
  }

  /** Whether a tap is on the route being named, line or marks. toScreen(x, y, z) gives CSS pixels, or null behind the camera. */
  function hit(px, py, toScreen, slop) {
    if (!named) return false;
    const h = height(named.x1 - named.x0);
    let last = null;
    for (let j = 0; j <= 16; j++) {
      const u = j / 16;
      const s = toScreen(THREE.MathUtils.lerp(named.x0, named.x1, u), h * 4 * u * (1 - u), named.z);
      if (s && (j === 0 || j === 16)) { // the whole of a mark, not just its middle
        const edge = toScreen((j ? named.x1 : named.x0) + DISC, 0, named.z);
        if (edge && Math.hypot(px - s.x, py - s.y) < slop * 0.7 + Math.abs(edge.x - s.x)) return true;
      }
      if (s && last) {
        const dx = s.x - last.x;
        const dy = s.y - last.y;
        const t = THREE.MathUtils.clamp(((px - last.x) * dx + (py - last.y) * dy) / Math.max(1e-6, dx * dx + dy * dy), 0, 1);
        if (Math.hypot(px - last.x - t * dx, py - last.y - t * dy) < slop) return true;
      }
      last = s;
    }
    return false;
  }

  /** Where the now line should stand to look at a route. */
  const viewFrom = (route) => -entry(route).z - NAMED_AT;
  const shown = (route) => entry(route).show > 0.3;
  /** Where a route's two marks are on the board. */
  const ends = (route) => { const r = entry(route); return [[r.x0, 0, r.z + DISC], [r.x1, 0, r.z + DISC]]; };
  return { place, update, crossing, hit, viewFrom, shown, ends };
}
