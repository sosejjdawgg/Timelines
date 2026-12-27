// The experimental version, at /next/: the main app as it is, with battles and disasters played out
// in dust round their scenes. The app hands over each frame through `setStage`.
import * as THREE from 'three';
import { setStage } from '../main.js';
import { createDust } from './dust/dust.js';
import { PLAYS } from './dust/events.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COUNT = Math.min(innerWidth, innerHeight) < 600 ? 24000 : 28000;
const SHARE = { high: 1, medium: 0.7, low: 0.4 }; // how many of the dots are drawn
const COMES = 13; // how far ahead of the now line a scene's picture rises
const GOES = -0.5; // and where it blows away again

setStage(({ curve, uLin }) => {
  const dust = createDust({ count: COUNT, calm, curve, uLin });
  const { uniforms: U, group } = dust;
  group.renderOrder = 0;
  let on = null; // the scene the dust is standing round
  let last = null;
  let slow = 0;
  let spell = 0;
  let thinned = 1;
  const at = new THREE.Vector3();
  const v = new THREE.Vector3();

  /** Where the dust stands for a scene, and how big: as wide as a phone, round the painting on anything wider. */
  function standing(it, out, { camera, tanV, tanH, depthAt }) {
    const wide = camera.aspect > 0.85;
    const depth = Math.max(1, depthAt(it.sprite.position.x, 0, it.z));
    const half = depth * tanH; // half of what is seen across, there
    const size = Math.min(2 * depth * tanV * (wide ? 0.46 : 0.33), half / 0.62);
    const room = Math.max(0, half - (wide ? 1 : 0.62) * size);
    const x = clamp(it.sprite.position.x, camera.position.x - room, camera.position.x + room);
    out.set(x, 0.06, it.z + size * (wide ? 0.05 : 0.02));
    return size;
  }

  function update(view) {
    const { time, dt, raw, items, star, ahead, isLit, camera, tanV, tanH, depthAt, quality, height, yearBox, foot } = view;
    // the scene in its moment, or failing that the nearest one with a picture
    const near = (it) => it?.baseScale && it.art && PLAYS[it.ev.id] && isLit(it.ev) && ahead(it) < COMES && ahead(it) > GOES;
    let next = near(star) ? star : null;
    if (!next) for (const it of items) if (near(it) && (!next || Math.abs(ahead(it) - 4) < Math.abs(ahead(next) - 4))) next = it;
    if (near(on) && next !== on && Math.abs(ahead(on) - 4) < Math.abs(ahead(next) - 4) + 2) next = on; // no flicker

    const wide = camera.aspect > 0.85;
    const w = wide ? 1.1 : 0.64;
    if (next !== on && !dust.turning) {
      last = on || last;
      on = next;
      const [play, o] = on ? PLAYS[on.ev.id] : [];
      dust.become(play ? () => play(o, { w }) : null, time);
    }
    const here = on || last;
    if (!here?.baseScale) { dust.update(dt, time); if (!on) group.visible = false; return; }

    let size = standing(here, group.position, view);
    if (on && last?.baseScale && dust.turning) { // carried over from the last scene to this one
      const q = smoothstep(U.uMix.value, 0, 1);
      size = lerp(standing(last, at, view), size, q);
      group.position.lerpVectors(at, group.position, q);
    }
    group.scale.setScalar(size);
    group.updateMatrixWorld();

    U.uEye.value.copy(camera.position);
    group.worldToLocal(U.uEye.value);
    U.uSoft.value = Math.min(1, 0.72 / w);
    U.uDot.value = (0.0095 * size * height) / (2 * tanV);
    U.uOn.value = here.sprite.material.opacity;
    // keep clear of the scene's title, the year in the corner, and the lane names at the foot
    const cap = here.cap;
    if (cap.visible) {
      v.copy(cap.position).project(camera);
      const d = Math.max(1, depthAt(cap.position.x, cap.position.y, cap.position.z));
      const hw = (cap.scale.x * here.capText) / 2 / (d * tanH);
      U.uWords.value[0].set(v.x - hw, v.y - cap.scale.y / (d * tanV), v.x + hw, v.y);
    } else U.uWords.value[0].set(9, 9, 9, 9);
    U.uWords.value[1].copy(yearBox);
    U.uWords.value[2].set(-9, -9, 9, foot);

    {
      const [l, top, r, foot] = here.nbox || [0, 0, 0, 0]; // its box on screen, in CSS px
      const m = 0.08; // the texture has room round the picture
      const bw = r - l;
      if (on && bw) U.uWords.value[3].set(((l + bw * m) / innerWidth) * 2 - 1, 1 - (foot / innerHeight) * 2 + 0.03, ((r - bw * m) / innerWidth) * 2 - 1, 1 - (top / innerHeight) * 2);
      else U.uWords.value[3].set(9, 9, 9, 9);
    }

    // on a phone that can't keep up, fewer dots before anything else gives way
    if (group.visible && raw < 0.2) {
      slow += raw;
      if (++spell === 60) { if (slow / 60 > 0.03) thinned = Math.max(0.35, thinned * 0.75); slow = spell = 0; }
    }
    dust.draw((SHARE[quality] ?? 1) * thinned);
    dust.spread(w * 1.25, 1.05);
    dust.update(dt, time);
  }
  return { group, update };
});
