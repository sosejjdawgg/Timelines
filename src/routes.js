// Trade routes on the board: each is a soft golden trail on the floor from one lane to another, at the
// year it arrived, with a small lit pin where it starts and a brighter one where it lands.
// An end with no lane on the board stands just outside its edge. They take no room from the scenes.
// Only the one the reader is coming to is drawn: several at once, in scraps between the pictures,
// say nothing. Where the ends are is worked out every frame, so they follow the lanes as lanes are
// switched, reordered or squeezed.

import * as THREE from 'three';
import { ROUTES, KINDS } from './data/routes.js';
import { uLin, LIN_DECL, LIN_OUT } from './linear.js';

const N = 28; // steps along a line
const NAMED_AT = 4; // a route is named when it is this far short of the now line
const NAMED_FOR = 11; // and for this far before that, until it is over the line
const OUTSIDE = 1.3; // how far off the flat floor an end with no lane stands
const EDGE = 1.3; // room left between such an end and the side of the screen
const AHEAD = 2.5; // how much nearer than its date it lies, clear of the feet of the scenes of that date
const PIN = 1.25; // how high a pin stands
const GOLD = '#e9b45f';
/** How far toward the reader a trail swings on its way, for how far it goes. */
const swing = (dx) => Math.min(2.4, 0.25 * Math.abs(dx));
const N_ROUTES = ROUTES.length;

/** half: the floor's flat half-width. curve: the shader line that bends the board over the horizon. */
export function createRoutes({ scene, half, curve }) {
  const uniforms = {
    uEnds: { value: ROUTES.map(() => new THREE.Vector4()) }, // x it leaves, x it lands, z, how much it shows
    uTime: { value: 0 },
    uPulse: { value: 1 },
    uNow: { value: 0 },
    uLin,
  };
  const at = [];
  const which = [];
  const colour = [];
  const index = [];
  ROUTES.forEach((r, i) => {
    // people sold are not a golden trail: theirs is dark red, and does not sparkle
    const sold = r.kind === 'slavery';
    const c = new THREE.Color(sold ? KINDS.slavery.color : GOLD).convertLinearToSRGB(); // as picked by eye, see linear.js
    const add = (x, y, part) => { at.push(x, y, part); which.push(i, sold ? 0 : 1); colour.push(c.r, c.g, c.b); };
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); // trail: how far along, which edge, 0. pins: corner, 1 start or 2 landing
  geo.setAttribute('aRoute', new THREE.Float32BufferAttribute(which, 2));
  geo.setAttribute('aColour', new THREE.Float32BufferAttribute(colour, 3));
  geo.setIndex(index);
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform vec4 uEnds[${N_ROUTES}];
      attribute vec2 aRoute; attribute vec3 aColour;
      varying vec3 vColour; varying vec3 vAt; varying float vDepth, vZ, vShow, vLive;
      vec3 along(vec4 e, float u) {
        return vec3(mix(e.x, e.y, u), 0.05, e.z + min(2.4, 0.25 * abs(e.y - e.x)) * 4.0 * u * (1.0 - u));
      }
      void main() {
        vec4 e = uEnds[int(aRoute.x + 0.5)];
        vColour = aColour; vAt = position; vLive = aRoute.y; vShow = e.w; vZ = e.z;
        bool pin = position.z > 0.5;
        if (e.w < 0.01) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; } // not drawn
        vec4 mvPosition;
        if (pin) {
          float size = position.z < 1.5 ? 0.85 : 1.0;
          mvPosition = viewMatrix * vec4(position.z < 1.5 ? e.x : e.y, 0.05, e.z, 1.0);
          mvPosition.xy += vec2(position.x, position.y + 0.42) * ${PIN.toFixed(2)} * size; // foot at y -0.42
        } else {
          vec3 p = along(e, position.x);
          vec2 way = normalize((along(e, position.x + 0.01) - along(e, position.x - 0.01)).xz + vec2(1e-5, 0.0));
          float w = position.y * mix(0.2, 0.5, position.x); // it widens toward where it lands
          p.xz += vec2(-way.y, way.x) * w;
          vZ = p.z;
          mvPosition = viewMatrix * vec4(p, 1.0);
        }
        vDepth = -mvPosition.z;
        ${curve}
        gl_Position = projectionMatrix * mvPosition;
      }`,
    fragmentShader: /* glsl */ `
      ${LIN_DECL}
      uniform float uTime, uPulse, uNow;
      varying vec3 vColour; varying vec3 vAt; varying float vDepth, vZ, vShow, vLive;
      void main() {
        vec3 col = vColour;
        float a;
        if (vAt.z < 0.5) {
          float in1 = 1.0 - abs(vAt.y);
          float core = smoothstep(0.3, 0.85, in1);
          float run = fract(vAt.x - uTime * 0.22); // a glint travels it, the way the goods went
          float pulse = vLive * uPulse * smoothstep(0.75, 0.95, run) * smoothstep(1.0, 0.95, run);
          a = in1 * in1 * 0.16 + core * mix(0.3, 0.7, vAt.x) + core * pulse * 0.5;
          a *= smoothstep(0.0, 0.08, vAt.x) * smoothstep(1.0, 0.97, vAt.x);
        } else {
          vec2 p = vec2(vAt.x, vAt.y + 0.42); // from its foot
          float head = length(p - vec2(0.0, 0.72));
          float bead = 1.0 - smoothstep(0.09, 0.15, head);
          float halo = pow(max(0.0, 1.0 - head / 0.62), 2.5);
          float stem = (1.0 - smoothstep(0.012, 0.045, abs(p.x))) * smoothstep(-0.02, 0.05, p.y) * (1.0 - smoothstep(0.6, 0.72, p.y));
          float foot = pow(max(0.0, 1.0 - length(p * vec2(1.6, 4.5))), 2.0);
          float breath = 1.0 + 0.2 * uPulse * vLive * sin(uTime * 1.6);
          float lands = step(1.5, vAt.z);
          a = bead * 0.6 + halo * mix(0.35, 0.6, lands) * breath + stem * 0.55 + foot * 0.6;
          col = mix(col, vec3(1.0, 0.95, 0.85), bead * 0.35 * vLive);
        }
        a *= vShow;
        a *= 1.0 - smoothstep(0.5, 4.0, vZ + uNow); // gone once past the now line, clear of the lane names
        a *= (1.0 - smoothstep(60.0, 105.0, vDepth)) * smoothstep(4.0, 9.0, vDepth);
        if (a < 0.004) discard;
        gl_FragColor = vec4(col * a, 1.0);
        ${LIN_OUT}
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; // it is placed in the shader
  mesh.renderOrder = -1; // behind every scene
  scene.add(mesh);

  const list = ROUTES.map((route) => ({ route, z: 0, show: 0, lit: 0, x0: 0, x1: 0 }));
  let amount = 0;
  let named = null;

  /** Put every route at its year. Call again when the years are laid out afresh. */
  function place(yearToDist) {
    for (const r of list) r.z = -yearToDist(r.route.year) + AHEAD;
  }

  /** laneX(id), laneVis(id): where a lane is now, before the squeeze k, and how much it shows.
   *  reach(z): how far from the middle of the board can be seen there. */
  function update({ on, dim, laneX, laneVis, k, now, reach, time, ease, moving }) {
    amount += ((on ? 1 : 0) - amount) * ease;
    let any = false;
    list.forEach((r, i) => {
      const a = r.route.from.lane;
      const b = r.route.to.lane;
      const va = a ? laneVis(a) : 0;
      const vb = b ? laneVis(b) : 0;
      // an end whose lane is off, or which has none, is outside the far edge, so that its line is long enough to follow
      const other = va >= vb ? laneX(a || b) : laneX(b || a);
      const side = Math.abs(other) > 0.5 ? -Math.sign(other) : i % 2 ? 1 : -1;
      const out = side * Math.min(half * k + OUTSIDE, reach(Math.min(r.z, -now)) - EDGE);
      r.x0 = THREE.MathUtils.lerp(out, a ? laneX(a) * k : 0, va);
      r.x1 = THREE.MathUtils.lerp(out, b ? laneX(b) * k : 0, vb);
      r.show = Math.max(va, vb) * amount * dim;
      r.lit += ((r === named ? 1 : 0) - r.lit) * ease;
      const seen = r.show * r.lit;
      if (seen > 0.01) any = true;
      uniforms.uEnds.value[i].set(r.x0, r.x1, r.z, seen);
    });
    mesh.visible = any;
    uniforms.uNow.value = now;
    uniforms.uTime.value = time;
    uniforms.uPulse.value = moving ? 1 : 0;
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

  /** Whether a tap is on one of the two pins of the route being named. toScreen(x, y, z) gives CSS
   *  pixels, or null behind the camera. */
  function onPin(px, py, toScreen, slop) {
    return !!named && [named.x0, named.x1].some((x) => {
      const s = toScreen(x, PIN * 0.5, named.z);
      return s && Math.hypot(px - s.x, py - s.y) < slop;
    });
  }

  /** Whether a tap is on its trail. */
  function onTrail(px, py, toScreen, slop) {
    if (!named) return false;
    const h = swing(named.x1 - named.x0);
    let last = null;
    for (let j = 0; j <= 16; j++) {
      const u = j / 16;
      const s = toScreen(THREE.MathUtils.lerp(named.x0, named.x1, u), 0, named.z + h * 4 * u * (1 - u));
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
  /** How strongly it is drawn just now, from 0 to 1. */
  const strength = (route) => {
    const r = entry(route);
    return r.show * r.lit * (1 - THREE.MathUtils.smoothstep(r.z + uniforms.uNow.value, 0.5, 4));
  };
  const shown = (route) => entry(route).show > 0.3;
  /** Where a route's two pins stand on the board. */
  const ends = (route) => { const r = entry(route); return [[r.x0, 0, r.z], [r.x1, 0, r.z]]; };
  return { place, update, crossing, onPin, onTrail, viewFrom, shown, strength, ends };
}
