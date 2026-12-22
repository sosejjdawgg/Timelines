// Cinematic finish: the frame is rendered off screen, then given bloom, light shafts from a
// glow on the horizon (cut by the scenes standing in front of it), a soft focus on the far
// distance, a gentle anamorphic streak on bright highlights, a colour grade, lens fringing,
// a vignette and fine film grain.
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

function target(w, h, samples = 0, depthBuffer = false) {
  return new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
    type: THREE.HalfFloatType, samples, depthBuffer,
  });
}

export function createCinema(renderer, { samples = 4 } = {}) {
  let W = 1;
  let H = 1;
  const main = target(1, 1, samples, true);
  const occ = target(1, 1); // what stands in front of the horizon light, quarter size
  const rays = target(1, 1);
  const blurA = target(1, 1);
  const blurB = target(1, 1);
  const streak = target(1, 1);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.35, 0.45, 1.0);
  bloom.renderToScreen = false;

  // light shafts: march from each pixel toward the light, gathering what isn't blocked
  const raysQuad = new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms: { tOcc: { value: null }, uLight: { value: new THREE.Vector2(0.5, 0.6) }, uAspect: { value: 1 }, uTime: { value: 0 } },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D tOcc; uniform vec2 uLight; uniform float uAspect, uTime; varying vec2 vUv;
      float src(vec2 uv) {
        vec2 d = (uv - uLight) * vec2(uAspect, 1.0);
        float r = length(d);
        float core = exp(-r * r * 90.0) + 0.12 * exp(-abs(d.y) * 60.0) * exp(-abs(d.x) * 3.0); // a sun low on the horizon, and its band
        float open = 1.0 - texture2D(tOcc, uv).a;
        return core * open;
      }
      void main() {
        vec2 dir = (vUv - uLight) / 40.0;
        vec2 uv = vUv;
        float acc = 0.0, w = 1.0;
        float j = fract(sin(dot(vUv, vec2(12.9898, 78.233)) + uTime) * 43758.5453);
        uv -= dir * j;
        for (int i = 0; i < 40; i++) { acc += src(uv) * w; w *= 0.955; uv -= dir; }
        gl_FragColor = vec4(vec3(acc / 24.0), texture2D(tOcc, vUv).a);
      }`,
    depthTest: false, depthWrite: false,
  }));

  const blurMat = new THREE.ShaderMaterial({
    uniforms: { tIn: { value: null }, uDir: { value: new THREE.Vector2() } },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D tIn; uniform vec2 uDir; varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tIn, vUv).rgb * 0.227;
        c += (texture2D(tIn, vUv + uDir * 1.385).rgb + texture2D(tIn, vUv - uDir * 1.385).rgb) * 0.316;
        c += (texture2D(tIn, vUv + uDir * 3.231).rgb + texture2D(tIn, vUv - uDir * 3.231).rgb) * 0.070;
        gl_FragColor = vec4(c, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  const blurQuad = new FullScreenQuad(blurMat);

  // anamorphic streak: bright points smeared sideways, like a wide-screen lens
  const streakQuad = new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms: { tIn: { value: null }, uPx: { value: 0.001 } },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D tIn; uniform float uPx; varying vec2 vUv;
      void main() {
        vec3 acc = vec3(0.0);
        for (int i = -24; i <= 24; i++) {
          float f = float(i);
          vec3 c = texture2D(tIn, vUv + vec2(f * uPx * 3.0, 0.0)).rgb;
          float l = dot(c, vec3(0.299, 0.587, 0.114));
          acc += c * smoothstep(1.05, 1.8, l) * exp(-abs(f) / 9.0); // only true highlights (sparks, glints), never pale paper
        }
        gl_FragColor = vec4(acc * 0.09, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  }));

  const copyQuad = new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms: { tIn: { value: null } },
    vertexShader: VERT,
    fragmentShader: 'uniform sampler2D tIn; varying vec2 vUv; void main() { gl_FragColor = texture2D(tIn, vUv); }',
    depthTest: false, depthWrite: false,
  }));

  const finalMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: null }, tBlur: { value: null }, tRays: { value: null }, tStreak: { value: null },
      uLight: { value: new THREE.Vector2(0.5, 0.6) }, uAspect: { value: 1 }, uTime: { value: 0 },
      uHorizon: { value: 0.6 }, uFull: { value: 1 }, uAmt: { value: 1 }, uRays: { value: 1 }, uRayCol: { value: new THREE.Color('#ffc77d') },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D tScene, tBlur, tRays, tStreak;
      uniform vec2 uLight; uniform float uAspect, uTime, uHorizon, uAmt, uRays, uFull; uniform vec3 uRayCol;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec3 grade(vec3 c) {
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        // cool, deep shadows and warm, golden highlights
        vec3 sh = vec3(0.90, 0.97, 1.10);
        vec3 hi = vec3(1.08, 1.00, 0.88);
        c *= mix(sh, hi, smoothstep(0.05, 0.7, l));
        // a little more richness, and a gentle filmic S-curve
        c = mix(vec3(l), c, 1.1);
        c = max(c, 0.0);
        c = c * (1.0 + c * 0.12) / (1.0 + c * 0.35) * 1.18;
        return c;
      }
      void main() {
        vec2 uv = vUv;
        vec2 cc = uv - 0.5;
        float r2 = dot(cc * vec2(uAspect, 1.0), cc * vec2(uAspect, 1.0));
        // lens fringing toward the edges
        vec2 ca = cc * 0.0035 * r2 * uAmt;
        vec3 col;
        col.r = texture2D(tScene, uv - ca).r;
        col.g = texture2D(tScene, uv).g;
        col.b = texture2D(tScene, uv + ca).b;
        // soft focus far away (above the horizon band) and a touch at the very foot of the frame
        float far = smoothstep(uHorizon - 0.04, uHorizon + 0.14, uv.y) * 0.5;
        float near = smoothstep(0.1, 0.0, uv.y) * 0.5;
        col = mix(col, texture2D(tBlur, uv).rgb, clamp((far + near) * uAmt * uFull, 0.0, 1.0));
        // light from the horizon, and its shafts through the scenes
        vec4 rr = texture2D(tRays, uv);
        col += uRayCol * rr.rgb * (1.0 - 0.92 * rr.a) * 0.32 * uRays * uAmt * uFull;
        col += texture2D(tStreak, uv).rgb * vec3(1.0, 0.82, 0.6) * uAmt * uFull;
        col = mix(col, grade(col), uAmt);
        // vignette
        float v = smoothstep(1.25, 0.25, r2 * 1.6);
        col *= mix(1.0, 0.45 + 0.55 * v, uAmt);
        // fine grain, stronger in the darks
        float g = hash(uv * vec2(1931.0, 1117.0) + fract(uTime * 7.31)) - 0.5;
        float l = dot(col, vec3(0.3333));
        col += g * 0.022 * (1.0 - smoothstep(0.0, 0.8, l)) * uAmt;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false,
  });
  const finalQuad = new FullScreenQuad(finalMat);

  const clear = new THREE.Color(0, 0, 0);
  return {
    enabled: true,
    lite: false, // slow devices keep the bloom and grade but skip the heavier passes
    amount: 1,
    setSize(w, h) {
      const pr = renderer.getPixelRatio();
      W = Math.round(w * pr);
      H = Math.round(h * pr);
      main.setSize(W, H);
      const qw = Math.round(W / 4);
      const qh = Math.round(H / 4);
      occ.setSize(qw, qh);
      rays.setSize(qw, qh);
      blurA.setSize(Math.round(W / 3), Math.round(H / 3));
      blurB.setSize(Math.round(W / 3), Math.round(H / 3));
      streak.setSize(Math.round(W / 4), Math.round(H / 4));
      bloom.setSize(W, H);
      raysQuad.material.uniforms.uAspect.value = w / h;
      finalMat.uniforms.uAspect.value = w / h;
      streakQuad.material.uniforms.uPx.value = 1 / Math.round(W / 4);
    },
    /**
     * draw: renders the frame (sky and scene) into whatever target is bound.
     * drawOcc: renders only what should block the horizon light, onto a clear background.
     */
    render({ draw, drawOcc, light, horizon, time, rayAmt = 1 }) {
      if (!this.enabled || this.amount < 0.01) {
        renderer.setRenderTarget(null);
        draw();
        return;
      }
      const prevClear = renderer.getClearAlpha();
      renderer.getClearColor(clear);
      renderer.setRenderTarget(main);
      draw();

      const full = !this.lite;
      if (full) {
      // what blocks the light
      renderer.setRenderTarget(occ);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      drawOcc();
      renderer.setClearColor(clear, prevClear);

      raysQuad.material.uniforms.tOcc.value = occ.texture;
      raysQuad.material.uniforms.uLight.value.copy(light);
      raysQuad.material.uniforms.uTime.value = time % 10;
      renderer.setRenderTarget(rays);
      raysQuad.render(renderer);

      // soft-focus copy
      blurMat.uniforms.tIn.value = main.texture;
      blurMat.uniforms.uDir.value.set(1 / blurA.width, 0);
      renderer.setRenderTarget(blurA);
      blurQuad.render(renderer);
      blurMat.uniforms.tIn.value = blurA.texture;
      blurMat.uniforms.uDir.value.set(0, 1 / blurA.height);
      renderer.setRenderTarget(blurB);
      blurQuad.render(renderer);
      blurMat.uniforms.tIn.value = blurB.texture;
      blurMat.uniforms.uDir.value.set(2 / blurA.width, 0);
      renderer.setRenderTarget(blurA);
      blurQuad.render(renderer);
      blurMat.uniforms.tIn.value = blurA.texture;
      blurMat.uniforms.uDir.value.set(0, 2 / blurA.height);
      renderer.setRenderTarget(blurB);
      blurQuad.render(renderer);

      streakQuad.material.uniforms.tIn.value = main.texture;
      renderer.setRenderTarget(streak);
      streakQuad.render(renderer);
      }

      // bloom adds its glow straight onto the frame
      bloom.strength = 0.35 * this.amount;
      bloom.render(renderer, null, main, 0, false);

      Object.assign(finalMat.uniforms, {});
      const u = finalMat.uniforms;
      u.tScene.value = main.texture;
      u.tBlur.value = blurB.texture;
      u.tRays.value = rays.texture;
      u.tStreak.value = streak.texture;
      u.uLight.value.copy(light);
      u.uHorizon.value = horizon;
      u.uTime.value = time % 100;
      u.uAmt.value = this.amount;
      u.uRays.value = rayAmt;
      u.uFull.value = full ? 1 : 0;
      renderer.setRenderTarget(null);
      finalQuad.render(renderer);
    },
    copy: copyQuad,
    setSamples(n) {
      if (main.samples === n) return;
      main.dispose();
      main.samples = n;
    },
  };
}
