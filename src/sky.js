// A night sky behind the board: a faint star field, a few constellations drawn like an old
// star map, and a ratcheting spin you can give it by dragging sideways.
import * as THREE from 'three';
import { uLin, LIN_DECL, LIN_OUT } from './linear.js';

const R = 100; // radius of the sky sphere
const LAT = 51.5; // seen from about London's latitude

// right ascension (hours), declination (degrees) of the stars the figures join
const FIGURES = {
  Orion: {
    stars: [[5.92, 7.4], [5.42, 6.35], [5.68, -1.94], [5.6, -1.2], [5.53, -0.3], [5.8, -9.67], [5.24, -8.2], [5.59, 9.93]],
    lines: [[7, 0], [7, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]],
  },
  'The Plough': {
    stars: [[11.06, 61.75], [11.03, 56.38], [11.9, 53.69], [12.26, 57.03], [12.9, 55.96], [13.4, 54.93], [13.79, 49.31]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]],
  },
  Cassiopeia: {
    stars: [[0.15, 59.15], [0.68, 56.54], [0.95, 60.72], [1.43, 60.24], [1.91, 63.67]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  Cygnus: {
    stars: [[20.69, 45.28], [20.37, 40.26], [20.77, 33.97], [19.75, 45.13], [19.51, 27.96]],
    lines: [[0, 1], [1, 4], [3, 1], [1, 2]],
  },
  Taurus: {
    stars: [[4.6, 16.51], [4.48, 19.18], [4.33, 15.63], [4.38, 17.54], [5.44, 28.61], [5.63, 21.14], [3.79, 24.11]],
    lines: [[0, 2], [2, 3], [3, 1], [1, 4], [0, 5]],
  },
  Leo: {
    stars: [[10.14, 11.97], [10.12, 16.76], [10.33, 19.84], [10.28, 23.42], [9.88, 26.01], [11.24, 20.52], [11.82, 14.57], [11.24, 15.43]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [7, 0]],
  },
  Scorpius: {
    stars: [[16.49, -26.43], [16.0, -22.62], [16.09, -19.81], [16.84, -34.29], [16.91, -42.36], [17.56, -37.1], [17.62, -43.0], [17.71, -39.03]],
    lines: [[2, 1], [1, 0], [0, 3], [3, 4], [4, 6], [6, 7], [7, 5]],
  },
  Polaris: { stars: [[2.53, 89.26]], lines: [] },
};

function radec(ra, dec, r = R) {
  const a = (ra / 24) * Math.PI * 2;
  const d = (dec * Math.PI) / 180;
  return new THREE.Vector3(Math.cos(d) * Math.cos(a) * r, Math.sin(d) * r, -Math.cos(d) * Math.sin(a) * r);
}

const VERT = /* glsl */ `
  attribute float size;
  attribute float phase;
  attribute vec3 tint;
  uniform float uTime;
  uniform float uPx;
  varying float vA;
  varying vec3 vTint;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    float alt = w.y / ${R.toFixed(1)};
    vA = smoothstep(-0.02, 0.14, alt) * (0.8 + 0.2 * sin(uTime * (1.3 + phase) + phase * 40.0));
    vTint = tint;
    gl_PointSize = size * uPx;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const FRAG = /* glsl */ `
  ${LIN_DECL}
  uniform float uOpacity;
  varying float vA;
  varying vec3 vTint;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float core = smoothstep(0.5, 0.0, d);
    float a = (core * core * 1.5 + smoothstep(0.12, 0.0, d)) * vA * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vTint, a);
    ${LIN_OUT}
  }`;
const LINE_VERT = /* glsl */ `
  varying float vA;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vA = smoothstep(-0.02, 0.14, w.y / ${R.toFixed(1)});
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const LINE_FRAG = /* glsl */ `
  ${LIN_DECL}
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() { gl_FragColor = vec4(uColor, vA * uOpacity); ${LIN_OUT} }`;

export function createSky(renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 400);
  camera.position.set(0, 0, 0);
  const tilt = new THREE.Group();
  tilt.rotation.x = THREE.MathUtils.degToRad(90 - LAT); // the pole stands at our latitude, due north
  const sphere = new THREE.Group();
  tilt.add(sphere);
  scene.add(tilt);

  const uTime = { value: 0 };
  const uPx = { value: renderer.getPixelRatio() };

  // the field: many faint stars, a few bright ones, warm and cool
  const N = 2600;
  const pos = [];
  const size = [];
  const phase = [];
  const tint = [];
  const warm = new THREE.Color('#ffd9a8');
  const cool = new THREE.Color('#cfdcff');
  const white = new THREE.Color('#fff6e8');
  const c = new THREE.Color();
  const addStar = (v, s, col) => {
    pos.push(v.x, v.y, v.z);
    size.push(s);
    phase.push(Math.random());
    tint.push(col.r, col.g, col.b);
  };
  for (let i = 0; i < N; i++) {
    const u = Math.random() * 2 - 1;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const v = new THREE.Vector3(r * Math.cos(a) * R, u * R, r * Math.sin(a) * R);
    const m = Math.pow(Math.random(), 7); // most stars are faint
    const t = Math.random();
    c.copy(white).lerp(t < 0.5 ? warm : cool, Math.abs(t - 0.5) * 1.6).multiplyScalar(0.55 + m * 0.6);
    addStar(v, 2.2 + m * 3.6, c);
  }
  // the Milky Way: a crowd of faint stars along the galactic plane
  const gp = radec(12.86, 27.13, 1).normalize();
  const e1 = new THREE.Vector3(0, 1, 0).cross(gp).normalize();
  const e2 = gp.clone().cross(e1);
  for (let i = 0; i < 3200; i++) {
    const a = Math.random() * Math.PI * 2;
    const off = (Math.random() + Math.random() + Math.random() - 1.5) * 0.16 * (1 + 0.6 * Math.sin(a * 3));
    const v = e1.clone().multiplyScalar(Math.cos(a)).addScaledVector(e2, Math.sin(a)).addScaledVector(gp, off).normalize().multiplyScalar(R);
    const m = Math.pow(Math.random(), 9);
    c.copy(white).lerp(warm, Math.random() * 0.5).multiplyScalar(0.35 + m * 0.5);
    addStar(v, 1.8 + m * 2.4, c);
  }
  // the figures' own stars, a little brighter
  for (const f of Object.values(FIGURES)) {
    for (const [ra, dec] of f.stars) addStar(radec(ra, dec), 5.2, c.copy(white));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('size', new THREE.Float32BufferAttribute(size, 1));
  g.setAttribute('phase', new THREE.Float32BufferAttribute(phase, 1));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
  const starMat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime, uPx, uLin, uOpacity: { value: 0 } },
  });
  sphere.add(new THREE.Points(g, starMat));

  // the dome: night deepening from the warm horizon, with the Milky Way's glow
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false,
    uniforms: { uLin, uOpacity: { value: 0 }, uPole: { value: gp }, uHorizon: { value: new THREE.Color('#2b231d') }, uZenith: { value: new THREE.Color('#0e1019') } },
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      varying float vAlt;
      void main() {
        vLocal = normalize(position);
        vec4 w = modelMatrix * vec4(position, 1.0);
        vAlt = w.y / ${(R * 1.2).toFixed(1)};
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      ${LIN_DECL}
      uniform float uOpacity;
      uniform vec3 uPole, uHorizon, uZenith;
      varying vec3 vLocal;
      varying float vAlt;
      void main() {
        vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, vAlt));
        float g = dot(normalize(vLocal), uPole);
        float lumps = 0.65 + 0.35 * sin(vLocal.x * 9.0 + vLocal.y * 5.0) * sin(vLocal.z * 7.0 - vLocal.y * 4.0);
        float band = exp(-g * g / 0.012) * lumps * smoothstep(0.0, 0.25, vAlt);
        col += vec3(0.11, 0.1, 0.09) * band;
        gl_FragColor = vec4(col, uOpacity);
        ${LIN_OUT}
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(R * 1.2, 48, 24), domeMat);
  dome.renderOrder = -1;
  sphere.add(dome);

  // the star map: constellation figures and a faint graticule, in old gold
  const lineMat = (opacity) => new THREE.ShaderMaterial({
    vertexShader: LINE_VERT, fragmentShader: LINE_FRAG, transparent: true, depthWrite: false,
    uniforms: { uLin, uColor: { value: new THREE.Color('#e6c27a') }, uOpacity: { value: 0 }, base: { value: opacity } },
  });
  const figPos = [];
  for (const f of Object.values(FIGURES)) {
    for (const [i, j] of f.lines) {
      const a = radec(...f.stars[i], R * 0.999);
      const b = radec(...f.stars[j], R * 0.999);
      // stop short of each star, as engravers did
      const ab = b.clone().sub(a);
      const ga = a.clone().addScaledVector(ab, 0.08);
      const gb = a.clone().addScaledVector(ab, 0.92);
      figPos.push(ga.x, ga.y, ga.z, gb.x, gb.y, gb.z);
    }
  }
  const fg = new THREE.BufferGeometry();
  fg.setAttribute('position', new THREE.Float32BufferAttribute(figPos, 3));
  const figMat = lineMat(0.32);
  sphere.add(new THREE.LineSegments(fg, figMat));

  const gridPos = [];
  const seg = (a, b) => gridPos.push(a.x, a.y, a.z, b.x, b.y, b.z);
  for (const dec of [-60, -30, 0, 30, 60]) {
    for (let h = 0; h < 24; h += 0.25) seg(radec(h, dec, R * 0.998), radec(h + 0.25, dec, R * 0.998));
  }
  for (let h = 0; h < 24; h += 2) {
    for (let d = -80; d < 80; d += 4) seg(radec(h, d, R * 0.998), radec(h, d + 4, R * 0.998));
  }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(gridPos, 3));
  const gridMat = lineMat(0.07);
  sphere.add(new THREE.LineSegments(gg, gridMat));

  // spin, with a ratchet you can feel and hear
  let angle = 0;
  let spinVel = 0;
  let lastNotch = 0;
  const NOTCH = THREE.MathUtils.degToRad(6);
  let audio = null;
  let onNotch = null;
  const opts = { sky: true, map: true, sound: true };
  let skyAmt = 1;
  let mapAmt = 1;

  function click(big) {
    if (!opts.sound) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const len = Math.floor(audio.sampleRate * (big ? 0.03 : 0.014));
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, big ? 3 : 5);
      const src = audio.createBufferSource();
      src.buffer = buf;
      const bp = audio.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = big ? 1400 : 3200;
      bp.Q.value = 1.6;
      const gain = audio.createGain();
      gain.gain.value = big ? 0.2 : 0.11;
      src.connect(bp).connect(gain).connect(audio.destination);
      src.start();
    } catch { /* no audio */ }
    if (navigator.vibrate) navigator.vibrate(big ? 9 : 4);
  }

  return {
    get enabled() { return opts.sky; },
    set(o) { Object.assign(opts, o); },
    /** Drag sideways: radians of spin for the pixels moved. */
    spin(dxPx, dt) {
      const d = -dxPx * 0.0032;
      angle += d;
      spinVel = dt > 0 ? THREE.MathUtils.lerp(spinVel, d / dt, 0.5) : spinVel;
    },
    release() { /* momentum carries on in update */ },
    hold() { spinVel = 0; },
    update(dt, mainCamera, dragging) {
      uTime.value += dt;
      skyAmt += ((opts.sky ? 1 : 0) - skyAmt) * (1 - Math.pow(0.02, dt));
      mapAmt += ((opts.sky && opts.map ? 1 : 0) - mapAmt) * (1 - Math.pow(0.02, dt));
      if (!dragging) {
        angle += spinVel * dt;
        spinVel *= Math.pow(0.18, dt); // friction
        angle += dt * 0.0045; // the sky turns slowly on its own
      }
      const notch = Math.round(angle / NOTCH);
      if (notch !== lastNotch && (dragging || Math.abs(spinVel) > 0.02)) {
        click(notch % 5 === 0);
        onNotch?.();
      }
      lastNotch = notch;
      sphere.rotation.y = angle;
      starMat.uniforms.uOpacity.value = skyAmt;
      domeMat.uniforms.uOpacity.value = skyAmt;
      figMat.uniforms.uOpacity.value = mapAmt * figMat.uniforms.base.value;
      gridMat.uniforms.uOpacity.value = mapAmt * gridMat.uniforms.base.value;
      uPx.value = renderer.getPixelRatio();
      camera.fov = mainCamera.fov;
      camera.aspect = mainCamera.aspect;
      camera.updateProjectionMatrix();
      camera.quaternion.copy(mainCamera.quaternion);
    },
    render() {
      if (skyAmt < 0.005) return;
      renderer.render(scene, camera);
    },
  };
}
