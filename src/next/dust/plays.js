// The pictures the dust can make. Each is (o, stage) => { cast, play(t) }, where o is what plays
// asks for in events.js, and stage.w is how far the reader can see to either side of the painting.
// The painting stands at z = 0, about one unit tall. Most of the acting is on the ground before it.
import { Cast, rnd } from './dust.js';
import { ball, limb, line, curve, lathe, disc } from './shapes.js';
import * as P from './cast.js';

const { sin, cos, PI, max, min, abs, floor } = Math;
const { clamp01, ease } = P;
const mix = (a, b, u) => a + (b - a) * u;
const R = (-0.42); // a host faces a little toward the reader, as actors do
const L = PI + 0.42;
const fr = (x) => x - floor(x);
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, n));
/** The same roll of the dice for the k-th time round. */
const luck = (i, k = 0) => fr(sin(i * 127.1 + k * 311.7) * 43758.5453);

/** Shots loosed again and again, each host at the other. */
function volley(c, { kind, warm, n, from, to, high = 0.6, every = 3.4, flight = 1.25, spread = 0.7, first = 0.4 }) {
  const all = many(n, (i) => ({ m: P.missile(c, { kind, warm }), late: luck(i, 3) * spread }));
  return (t) => all.forEach((s, i) => {
    const at = t - first - s.late;
    const k = floor(at / every);
    const u = at < 0 ? 0 : (at - k * every) / flight;
    s.m.to(from(i, k), to(i, k), u, high * (0.8 + 0.4 * luck(i, k + 9)));
  });
}

// ── Two hosts ─────────────────────────────────────────────────────
const RANK = 0.082;
function host(c, o, side, w) {
  const left = side < 0;
  const warm = left ? 1 : 0.06;
  const turn = left ? R : L;
  const units = [];
  const edge = w * 0.97;
  const put = (make, x, z, run) => units.push({ it: make(), x, z, run });
  const wide = w > 0.9; // the words sit between the hosts on a wide screen
  const front = wide ? 0.4 : o.reach ?? min(0.2, w * 0.3); // how near the middle the front rank stands
  if (o.foot) {
    const size = o.size ?? 0.215;
    const span = edge - front;
    const rows = 3;
    const files = max(2, Math.round((o.foot * (wide ? 1.5 : 1)) / rows));
    for (let r = 0; r < rows; r++) {
      for (let f = 0; f < files; f++) {
        const x = front + (f + (r % 2) * 0.4) * min(0.125, span / files);
        put(() => P.man(c, { size, warm, hand: -side, head: o.head, shield: o.shield, arm: o.arm }), x, 0.2 + r * 0.155 + luck(r, f) * 0.02, 'foot');
      }
    }
  }
  const behind = o.foot ? 0.13 : 0;
  const list = (n, gap, fn, z0 = 0.24) => { for (let i = 0; i < n; i++) put(fn, front + behind + (i % 2) * gap * 0.55 + floor(i / 2) * gap, z0 + (i % 2) * 0.24, 'ride'); };
  if (o.horse) list(o.horse + (wide ? 1 : 0), 0.3, () => P.horse(c, { size: 0.22, warm, rider: o.rider, head: o.head }));
  if (o.chariots) list(o.chariots, 0.5, () => P.chariot(c, { size: 0.2, warm, arm: o.arm, head: o.head }), 0.26);
  if (o.elephants) list(o.elephants, 0.42, () => P.elephant(c, { size: 0.36, warm, tower: o.tower !== false }), o.foot ? 0.04 : 0.2);
  const guns = many(o.guns || 0, (i) => ({ it: P.cannon(c, { size: 0.2, warm }), x: front + 0.05 + (i % 2) * 0.16, z: 0.22 + i * 0.2, puff: P.burst(c, { weight: 0.03, warm: 0.7, glow: 0.5 }), first: i * 1.1 }));
  const s = side;
  return {
    turn, guns,
    play(t) {
      for (const u of units) {
        const push = (0.5 + 0.5 * sin(t * 0.5 + (left ? 0 : 0.9))) * (o.push ?? 0.05);
        if (u.run === 'foot') {
          const heave = sin(t * 0.9 + u.it.own * 0.3);
          u.it.to(s * (u.x - push), u.z, turn, { walk: t * 4.2, stride: 0.55, armAt: o.arm === 'spear' ? 0.12 * heave + 0.1 : o.arm === 'sword' ? 0.5 * sin(t * 3 + u.it.own) : o.arm === 'pike' ? 0.03 * heave : 0.02 * heave });
        } else {
          // riders come on in a rush and wheel away
          const go = (0.5 + 0.5 * sin(t * 0.8 + u.z * 9)) * 0.07;
          u.it.to(s * (u.x - go), u.z, turn, { run: t * (o.elephants ? 2 : 8.5), walk: t * 2.4 });
        }
        if (c.shade.length < 24) c.shade.push([s * u.x, u.z, u.run === 'foot' ? 0.05 : 0.1]);
      }
      for (const g of guns) {
        const at = t - 0.8 - g.first - (left ? 0 : 0.6);
        const age = at < 0 ? 9 : fr(at / 3.6) * 3.6;
        g.it.to(s * g.x, g.z, turn, Math.exp(-age * 3) * (age < 3 ? 1 : 0));
        const m = g.it.mouth(s * g.x, g.z, turn);
        g.puff.to([m[0], m[1], m[2]], age / 1.3, { wide: 0.15, up: 0.1, fall: 0 });
        if (age < 0.5) c.flash = [m[0], m[1], m[2] + 0.05, max(c.flash[3], 1.4 * Math.exp(-age * 9))];
        c.shade.push([s * g.x, g.z, 0.06]);
      }
    },
  };
}
export function battle(o, { w }) {
  const c = new Cast();
  const g = P.ground(c);
  c.light = [-0.1, 0.8, 0.9, 1.05];
  const sides = [host(c, o.left, -1, w), host(c, o.right, 1, w)];
  const dust = [-1, 1].map((s) => P.smoke(c, { weight: 0.045, warm: s < 0 ? 0.9 : 0.2, glow: 0.05, size: 0.9 }));
  const wet = o.rain && P.rain(c, { weight: 0.09 });
  const shots = [];
  const reach = min(w, 0.95) * 0.95;
  [o.left, o.right].forEach((h, k) => {
    const s = k ? 1 : -1;
    if (!h.throws) return;
    const small = h.throws === 'ball';
    shots.push(volley(c, {
      kind: h.throws, warm: k ? 0.1 : 1, n: h.count ?? (h.throws === 'arrow' ? 18 : 10), high: small ? 0.02 : h.throws === 'arrow' ? 0.62 : 0.4, first: 0.5 + k * 1.5, every: small ? 2.8 : 3.4, flight: small ? 0.42 : h.throws === 'arrow' ? 1.35 : 1.15, spread: small ? 0.35 : 0.7,
      from: (i, r) => [s * mix(w > 0.9 ? 0.4 : 0.24, reach, luck(i, r)), 0.17, 0.16 + luck(i, r + 5) * 0.4],
      to: (i, r) => [-s * mix(w > 0.9 ? 0.35 : 0.12, reach, luck(i, r + 2)), small ? 0.12 : 0.02, 0.16 + luck(i, r + 7) * 0.44],
    }));
  });
  const muzzle = [o.left, o.right].map((h, k) => (h.throws === 'ball' && h.foot ? many(6, (i) => ({ b: P.burst(c, { weight: 0.012, warm: 0.75, glow: 0.7 }), i, s: k ? 1 : -1, k })) : [])).flat();
  return {
    cast: c,
    play(t) {
      g.to(0, 0.38, [w * 1.15, 0.42]);
      sides.forEach((s) => s.play(t));
      shots.forEach((f) => f(t));
      dust.forEach((d, i) => d.to((i ? 1 : -1) * w * 0.55, 0.01, 0.4, { rate: 0.25, up: 0.16, lean: (i ? 1 : -1) * 0.08, spread: 0.06, wide: w * 0.4 }));
      muzzle.forEach((m) => {
        const at = t - 0.5 - m.k * 1.5 - luck(m.i, m.k) * 0.35;
        const age = at < 0 ? 9 : fr(at / 2.8) * 2.8;
        const x = m.s * ((w > 0.9 ? 0.4 : min(0.2, w * 0.3)) - 0.11 + (m.i % 2) * 0.03);
        m.b.to([x, 0.155, 0.18 + (m.i / 6) * 0.42], age / 1.1, { wide: 0.07, up: 0.06, fall: 0 });
        if (age < 0.3) c.flash = [x, 0.18, 0.45, max(c.flash[3], 0.8 * Math.exp(-age * 9))];
      });
      wet?.to(0, 0, 0.2, [w * 1.1, 1.1, 0.5]);
    },
  };
}

// ── Before the walls ──────────────────────────────────────────────
export function siege(o, { w }) {
  const c = new Cast();
  const g = P.ground(c);
  c.light = [-0.25, 0.85, 1.0, 1.15];
  const wx = w * 0.66;
  const face = 0.8; // the wall is turned so that the reader sees its outer side
  const town = P.wall(c, { h: o.h ?? 0.34, long: 0.62, warm: 0.04, towers: 2 });
  const back = P.wall(c, { h: (o.h ?? 0.34) * 1.15, long: 0.5, warm: 0.04, towers: 1 });
  const kind = o.engine;
  const make = { counterweight: () => P.trebuchet(c, { size: 0.5 }), traction: () => P.trebuchet(c, { size: 0.42, pull: true }), ballista: () => P.ballista(c, { size: 0.3 }), ram: () => P.ram(c, { size: 0.32 }), tower: () => P.siegeTower(c, { size: 0.6 }), bombard: () => P.cannon(c, { size: 0.34, field: false }), cannon: () => P.cannon(c, { size: 0.24 }) }[kind];
  const throws = ['counterweight', 'traction', 'ballista', 'bombard', 'cannon'].includes(kind);
  const engines = make ? many(throws ? 2 : 1, (i) => ({ it: make(), i, x: -w * (i ? 0.78 : 0.44), z: i ? 0.2 : 0.46, shot: throws && P.missile(c, { kind: o.fire ? 'pot' : { bombard: 'stone', cannon: 'shot', ballista: 'stone' }[kind] || 'stone', warm: 1 }), hit: throws && P.burst(c, { weight: 0.05, warm: 0.85, glow: o.fire ? 0.5 : 0.3 }), puff: ['bombard', 'cannon'].includes(kind) && P.burst(c, { weight: 0.06, warm: 0.8, glow: 0.6 }) })) : [];
  const crew = many(kind === 'traction' ? 8 : o.men ?? 6, (i) => P.man(c, { size: 0.16, warm: 1, head: o.head ?? 'pot', shield: kind === 'traction' ? 'none' : o.shield ?? 'round', arm: kind === 'traction' ? 'pull' : o.arm ?? 'spear' }));
  const guard = many(5, () => P.man(c, { size: 0.13, warm: 0.04, hand: -1, head: o.head ?? 'pot', shield: 'none', arm: o.answer === 'ball' ? 'musket' : 'bow' }));
  const reply = volley(c, { kind: o.answer ?? 'arrow', warm: 0.08, n: 12, high: o.answer === 'ball' ? 0.02 : 0.2, first: 1.2, every: 3.1, flight: 1.0, from: (i, k) => town.on(luck(i, k) - 0.5, town.h + 0.1), to: (i, k) => [-w * mix(0.1, 0.9, luck(i, k + 3)), 0.02, 0.2 + luck(i, k + 5) * 0.4] });
  const flames = o.burning ? many(3, () => [P.fire(c, { weight: 0.06 }), P.smoke(c, { weight: 0.07 })]) : [];
  const period = { counterweight: 5.6, traction: 3.8, ballista: 3.4, bombard: 6, cannon: 3.6 }[kind] ?? 3;
  return {
    cast: c,
    play(t) {
      g.to(0, 0.38, [w * 1.15, 0.42]);
      const sink = o.falls ? 0.26 * ease((sin(t * 0.55 - 1.2) + 0.55) * 1.2) : 0;
      town.to(wx, 0.36, face, sink);
      back.to(wx * 1.1, -0.4, face, sink * 0.6);
      c.shade.push([wx, 0.36, 0.2], [wx, 0.6, 0.16], [wx, 0.12, 0.16]);
      guard.forEach((m, i) => { const p = town.on((i - 2) * 0.17, town.h - 0.03); m.to(p[0], p[2], L, { y: p[1], walk: t + i, stride: 0.05, armAt: 0.05 * sin(t + i) }); });
      let swing0 = 0;
      for (const e of engines) {
        const at = t - 0.7 - e.i * period * 0.46;
        const k = floor(at / period);
        const age = at - k * period;
        const x = e.x;
        c.shade.push([x, e.z, e.it.size * 0.3]);
        if (!throws) {
          // the ram swings; the tower creeps up to the wall
          const roll = min(1, t / 9);
          if (kind === 'ram') { const p = (sin(t * 2.2) ** 3 + 1) / 2; const rx = wx - 0.34; e.it.to(rx, 0.42, R * 0.5, p, 0); if (p > 0.97) c.flash = [wx - 0.08, 0.12, 0.5, 0.4]; } else e.it.to(mix(-0.1, wx - 0.27, ease(roll)), 0.34, R * 0.6, 0.012 * sin(t * 5) * (1 - roll));
          continue;
        }
        const swing = at < 0 ? 0 : age < 0.42 ? ease(age / 0.42) : 1 - ease((age - 1.6) / (period - 2.1));
        if (!e.i) swing0 = swing;
        e.it.to(x, e.z, R * 0.7, e.puff ? Math.exp(-age * 2.5) * (at > 0 ? 1 : 0) : swing);
        const m = e.it.mouth(x, e.z, R * 0.7);
        const flat = e.puff || kind === 'ballista';
        const goes = age - (flat ? 0 : 0.34);
        const flight = flat ? (e.puff ? 0.55 : 0.8) : 1.35;
        const hit = town.on((luck(e.i, k + 4) - 0.5) * 0.7, town.h * mix(0.45, 1.05, luck(e.i, k)));
        e.shot.to(m, hit, at < 0 ? 0 : goes / flight > 1 ? 9 : goes / flight, flat ? 0.08 : 0.42);
        const since = goes - flight;
        e.hit.to(hit, at < 0 ? 0 : since / 1.6, { wide: 0.17, up: 0.06, fall: 0.3 });
        if (at > 0 && since > 0 && since < 0.6) c.flash = [hit[0] - 0.05, hit[1], hit[2] + 0.06, (o.fire ? 1.5 : 0.7) * Math.exp(-since * 6)];
        if (e.puff) {
          e.puff.to(m, at < 0 ? 0 : age / 1.8, { wide: kind === 'bombard' ? 0.26 : 0.16, up: 0.14, fall: 0 });
          if (at > 0 && age < 0.4) c.flash = [m[0], m[1], m[2] + 0.05, 1.8 * Math.exp(-age * 8)];
        }
      }
      crew.forEach((m, i) => {
        if (kind === 'traction') {
          const e = engines[i < 5 ? 0 : 1];
          const j = i < 5 ? i : i - 5;
          m.to(e.x + 0.17 + (j % 3) * 0.045, e.z + (j - 2) * 0.052, L, { walk: 0, stride: 0.1, armAt: 0.5 - (i < 5 ? swing0 : 0.3) * 1.3, y: 0 });
        } else m.to(-w * 0.12 - (i % 3) * 0.1 - (throws ? 0 : 0.1), 0.52 + floor(i / 3) * 0.13 - (throws ? 0 : 0.18) * (i > 2 ? 1 : -0.4), R, { walk: t * 4, stride: 0.4, armAt: 0.1 * sin(t * 2 + i) });
      });
      reply(t);
      flames.forEach(([f, s], i) => {
        const [x, , z] = town.on((i - 1) * 0.36, 0).map((v, j) => v - (j === 2 ? 0.1 : 0));
        f.to(x, town.h * 0.9, z, { up: 0.22, spread: 0.04, wide: 0.08, lean: 0.05, rate: 0.9 + i * 0.1 });
        s.to(x, town.h + 0.2, z, { up: 0.75, lean: -0.15, spread: 0.12, wide: 0.05 });
      });
      if (flames.length && c.flash[3] < 0.5) c.flash = [wx - 0.05, town.h + 0.15, 0.4, 0.5 + 0.12 * sin(t * 11) + 0.1 * sin(t * 17)];
    },
  };
}

// ── On the water ──────────────────────────────────────────────────
export function fleet(o, { w }) {
  const c = new Cast();
  const water = P.sea(c, { weight: 1, size: 1.05 });
  c.light = [-0.2, 0.8, 0.75, 1.25];
  const near = w > 0.9 ? 0.46 : 0.4;
  const spots = w > 0.9 ? [[-0.86, 0.3], [-0.5, 0.62], [-1.12, 0.66], [0.86, 0.3], [0.5, 0.62], [1.12, 0.66]] : [[-0.42, 0.24], [-0.3, 0.66], [0.42, 0.24], [0.3, 0.66]];
  const ships = spots.map(([x, z], i) => {
    const right = x > 0;
    const kind = (right && o.foe) || o.ship;
    return { it: P.ship(c, { kind, size: near * (i % 3 === 0 ? 1 : 0.86), warm: right && !o.raid ? 0.05 : 1 }), x, z, right, i };
  });
  const burning = o.fire ? ships.filter((s) => s.right).map((s) => ({ s, f: P.fire(c, { weight: 0.09 }), k: P.smoke(c, { weight: 0.06 }) })) : [];
  const spout = o.spout && P.fire(c, { weight: 0.16, size: 1.2 });
  const arrows = o.throws && [-1, 1].map((d) => volley(c, { kind: o.throws, warm: d < 0 ? 1 : 0.08, n: 14, high: 0.42, first: d < 0 ? 0.6 : 2, from: (i, k) => [d * mix(0.24, 0.6, luck(i, k)), 0.14, 0.24 + luck(i, k + 5) * 0.4], to: (i, k) => [-d * mix(0.2, 0.62, luck(i, k + 1)), 0.04, 0.24 + luck(i, k + 7) * 0.4] }));
  const guns = o.guns ? ships.flatMap((s) => many(3, (j) => ({ s, j, b: P.burst(c, { weight: 0.022, warm: 0.7, glow: 0.7 }) }))) : [];
  const balls = o.guns && [-1, 1].map((d) => volley(c, { kind: 'shot', warm: d < 0 ? 1 : 0.1, n: 5, high: 0.1, first: d < 0 ? 0.8 : 2.4, every: 3.6, flight: 0.75, from: (i, k) => [d * 0.3, 0.1, 0.3 + luck(i, k) * 0.4], to: (i, k) => [-d * mix(0.3, 0.6, luck(i, k + 1)), 0.08, 0.3 + luck(i, k + 7) * 0.4] }));
  return {
    cast: c,
    play(t) {
      water.to(0, 0, 0.36, [w * 1.25, 0.66], { rough: 1.9 });
      c.scroll = o.raid ? t * 0.06 : 0;
      for (const s of ships) {
        const go = o.raid ? 0.04 * sin(t * 0.3 + s.i) : 0.05 * sin(t * 0.42 + s.i * 0.4);
        s.at = [s.x + (s.right && !o.raid ? -go : go), s.z];
        s.turn = o.raid ? R * 0.7 : s.right ? L + 0.1 : R - 0.1;
        s.it.to(s.at[0], s.at[1], s.turn, t, { y: 0.004 });
      }
      arrows?.forEach((f) => f(t));
      balls?.forEach((f) => f(t));
      burning.forEach(({ s, f, k }, i) => {
        const on = ease((t - 1.2 - i * 1.4) / 2);
        f.to(s.at[0], 0.07, s.at[1], { up: 0.3, spread: 0.035, wide: 0.17, lean: 0.06, rate: 0.95, on });
        k.to(s.at[0] + 0.05, 0.28, s.at[1], { up: 0.7, lean: 0.22, wide: 0.08, on });
        if (!i && on > 0.1) c.flash = [s.at[0], 0.2, s.at[1] + 0.12, (0.9 + 0.15 * sin(t * 12) + 0.12 * sin(t * 19)) * on];
      });
      if (spout) {
        // fire thrown from the bow, and lying on the water
        const s = ships[0];
        const x = s.at[0] + cos(s.turn) * 0.36;
        const gust = ease(sin(t * 1.4) * 2 + 1.2);
        spout.to(x, 0.1, s.at[1] + 0.13, { up: -0.03, lean: 0.4, spread: 0.055, wide: 0.012, rate: 1.7, on: gust });
        c.flash = [x + 0.2, 0.14, s.at[1] + 0.25, 1.1 * gust + 0.5];
      }
      guns.forEach(({ s, j, b }) => {
        const at = t - 0.8 - (s.right ? 1.6 : 0) - j * 0.16 - (s.i % 3) * 0.3;
        const age = at < 0 ? 9 : fr(at / 3.6) * 3.6;
        const d = (j - 1) * 0.3 * s.it.size;
        const p = [s.at[0] + cos(s.turn) * d - sin(s.turn) * 0.17 * s.it.size * 0, 0.06, s.at[1] - sin(s.turn) * d + 0.1];
        b.to(p, age / 1.7, { wide: 0.12, up: 0.09, fall: 0 });
        if (age < 0.4 && at > 0) c.flash = [p[0], p[1] + 0.03, p[2] + 0.08, max(c.flash[3], 1.3 * Math.exp(-age * 8))];
      });
    },
  };
}

/** One ship in trouble, or a whole country under water. */
export function storm(o, { w }) {
  const c = new Cast();
  const rough = o.rough ?? 2.6;
  const water = P.sea(c, { weight: 1.5, size: 1.15 });
  c.light = [-0.35, 0.8, 0.35, 0.95];
  const wet = !o.dry && P.rain(c, { weight: 0.22 });
  const boat = o.ship && P.ship(c, { kind: o.ship, size: o.size ?? 0.42, warm: 1, glow: 0.3 });
  const huts = o.huts ? many(w > 0.9 ? 7 : 5, (i) => ({ it: P.house(c, { size: 0.13, kind: o.huts, warm: 0.9 }), x: (i / (w > 0.9 ? 6 : 4) - 0.5) * w * 1.7, z: 0.24 + luck(i) * 0.36 })) : [];
  const people = o.parts ? many(9, (i) => P.man(c, { size: 0.12, warm: 1, head: 'wrap', shield: 'none', arm: i % 3 ? 'pull' : 'spear' })) : [];
  return {
    cast: c,
    play(t) {
      const rise = o.huts ? 0.15 * ease((sin(t * 0.45 - 1.4) + 0.8) * 0.7) - 0.05 : 0;
      water.to(0, rise, 0.36, [w * 1.25, 0.72], { rough, part: o.parts ? [w * 0.36, 0.42, ease((t - 1) / 3.2)] : null });
      c.scroll = o.parts ? 0 : t * 0.12;
      huts.forEach((h) => h.it.to(h.x, h.z, 0.3, { light: 1 - ease((rise + 0.02) * 14) }));
      people.forEach((m, i) => {
        const u = fr(t * 0.045 + i / 9);
        m.to((luck(i) - 0.5) * w * 0.34, mix(0.82, 0.02, u), PI / 2 + (luck(i, 2) - 0.5) * 0.5, { walk: t * 4, on: t > 3 ? min(1, u * 8) * ease((1 - u) * 6) : 0 });
      });
      const beat = sin(t * 1.15);
      if (boat) {
        const down = o.sinks ? ease((sin(t * 0.35 - 1.5) + 0.75) * 0.7) : 0;
        boat.to(w > 0.9 ? -0.72 : -0.12, 0.44, R - 0.1, t, { y: 0.02 + 0.022 * rough + 0.03 * beat - down * 0.14, pitch: 0.2 * cos(t * 1.15) + down * 0.35, heel: 0.12 * sin(t * 0.8) - down * 0.75 });
      }
      wet && wet.to(0, 0, 0.2, [w * 1.15, 1.35, 0.6], { speed: 1.7, slant: 0.35 });
      if (o.lightning) {
        const k = floor(t / 4.3);
        const age = fr(t / 4.3) * 4.3;
        const f = age < 0.5 ? Math.exp(-age * 9) + (age > 0.16 ? 0.7 * Math.exp(-(age - 0.16) * 12) : 0) : 0;
        c.flash = [mix(-0.4, 0.4, luck(k)), 0.55, 0.3, 2.2 * f];
      }
    },
  };
}

// ── Fire ──────────────────────────────────────────────────────────
export function burning(o, { w }) {
  const c = new Cast();
  const g = P.ground(c, { weight: 0.2 });
  c.light = [-0.5, 1.0, 1.7, 1.1];
  const kinds = o.town ?? ['hall'];
  const wide = w > 0.9;
  const rows = [[wide ? 9 : 5, -0.34, 0.26], [wide ? 8 : 4, 0.18, 0.27], [wide ? 6 : 3, 0.52, 0.29]];
  const homes = rows.flatMap(([n, z, size], r) => many(n, (i) => {
    const big = r === 0 && (i === 0 || i === n - 1) && kinds[1];
    // the near rows leave the middle to the words under the painting on a wide screen
    let x = ((i + 0.5) / n - 0.5) * 2 * w;
    if (wide && r) x = Math.sign(x || 1) * (0.36 + abs(x) * 0.68);
    return { it: P.house(c, { size: size * (0.9 + luck(i, r) * 0.25), kind: big || kinds[0], warm: 0.95 }), x, z: z + (luck(i, r + 7) - 0.5) * 0.08, turn: (luck(i, r + 3) - 0.5) * 0.5, start: (abs(x + w * 0.7) / w) * 1.6 + r * 0.5 };
  }));
  const fires = homes.filter((_, i) => i % 2 === 0 || homes.length < 15).slice(0, 14).map((h) => ({ h, f: P.fire(c, { weight: 0.3, size: 0.85, glow: 0.95 }) }));
  const smokes = many(3, () => P.smoke(c, { weight: 0.08, warm: 0.45, glow: 0.06 }));
  const sparks = P.fire(c, { weight: 0.07, size: 0.7, glow: 0.8 });
  return {
    cast: c,
    play(t) {
      g.to(0, 0.4, [w * 1.15, 0.46]);
      homes.forEach((h) => h.it.to(h.x, h.z, h.turn, { light: 1 }));
      fires.forEach(({ h, f }, i) => {
        const on = ease((t - h.start) / 1.2);
        f.to(h.x, h.it.size * 0.95, h.z, { up: h.it.size * (1.3 + 0.3 * sin(t * 2 + i)), lean: 0.05, spread: 0.03, wide: h.it.size * 0.3, rate: 0.85 + luck(i) * 0.4, on });
      });
      smokes.forEach((s, i) => s.to((i - 1) * w * 0.62, 0.3, -0.36, { up: 1.05, lean: 0.24, spread: 0.16, wide: 0.12, rate: 0.13 }));
      sparks.to(0, 0.1, 0.3, { up: 0.95, lean: 0.25, spread: 0.12, wide: w * 0.9, rate: 0.28 });
      c.flash = [w * 0.5 * sin(t * 0.6), 0.3, 0.45, 0.9 + 0.12 * sin(t * 11) + 0.1 * sin(t * 17.3)];
    },
  };
}

export function volcano(o, { w }) {
  const c = new Cast();
  const g = o.island ? P.sea(c, { weight: 0.9 }) : P.ground(c, { weight: 0.3 });
  const side = w > 0.9 ? 0.78 : 0.3;
  const top = w > 0.9 ? 0.62 : 0.84;
  const at = [side, 0, w > 0.9 ? -0.25 : -0.75];
  const slope = (h) => 0.075 + 0.62 * (1 - h) ** 1.9;
  const cone = c.part(lathe(0, 0, 0, top, slope, 1.5, 0.05), { warm: 0.75, weight: 1.5, glow: 0.02 });
  const rivers = c.part(many(6, (i) => curve((u) => { const a = 0.4 + i * 0.46 + sin(u * 5 + i) * 0.13; const r = slope(1 - u * 0.86) + 0.01; return [cos(a) * r, top * (1 - u * 0.86), sin(a) * r]; }, 18, [0, 0.4, 1], 0.03)), { glow: 0.42 });
  const column = P.fire(c, { weight: 0.42, glow: 0.5, size: 0.9 });
  const ash = P.smoke(c, { weight: 0.5, warm: 0.25, glow: 0.1, size: 1.6 });
  const fall = P.rain(c, { weight: 0.14, warm: 0.75, glow: -0.45, size: 0.55 });
  const bombs = volley(c, { kind: 'pot', warm: 1, n: 9, every: 3.2, flight: 1.7, spread: 2.6, high: 0.5, from: () => [at[0], top + 0.02, at[2]], to: (i, k) => { const a = luck(i, k) * 2 * PI; const r = 0.4 + luck(i, k + 1) * 0.5; return [at[0] + cos(a) * r, 0.0, at[2] + 0.35 + sin(a) * r * 0.7]; } });
  const homes = many(w > 0.9 ? 8 : 5, (i, n) => ({ it: P.house(c, { size: 0.2, kind: i % 3 === 1 && !o.island ? 'temple' : 'hall', warm: 0.9 }), x: ((i + 0.5) / n - 0.5) * 1.9 * w, z: 0.34 + luck(i) * 0.3, turn: (luck(i, 2) - 0.5) * 0.8 }));
  return {
    cast: c,
    play(t) {
      if (o.island) g.to(0, 0, 0.4, [w * 1.25, 0.7], { rough: 2.2 }); else g.to(0, 0.4, [w * 1.15, 0.46]);
      const puff = 0.9 + 0.1 * sin(t * 1.7);
      c.light = [at[0] - 0.5, top + 0.3, at[2] + 1.9, 1.7 * puff];
      c.set(cone, [1, 0, 0, at[0], 0, 1, 0, 0, 0, 0, 1, at[2]]);
      c.set(rivers, [1, 0, 0, at[0], 0, 1, 0, 0, 0, 0, 1, at[2]]);
      c.show(rivers, 1, 0.1 * sin(t * 2.3));
      column.to(at[0], top * 0.96, at[2], { up: 0.42 * puff, spread: 0.12, wide: 0.05, rate: 0.62, lean: 0.02 });
      ash.to(at[0], top + 0.22, at[2], { up: 0.36, spread: 0.42, wide: 0.12, rate: 0.12, lean: -0.3 });
      fall.to(0, 0, 0.3, [w * 1.1, 1.2, 0.5], { speed: 0.16, slant: 0.12 });
      bombs(t);
      homes.forEach((h, i) => h.it.to(h.x, h.z, h.turn, { light: 1 - ease((t - 3 - i * 0.7) / 1.5), y: 0.004, sink: 0.35 * ease((t - 5 - i * 0.5) / 8) }));
      c.flash = [at[0], top + 0.1, at[2] + 0.2, 0.7 + 0.2 * sin(t * 9)];
    },
  };
}

/** A sickness: a pale drift comes through the town and the windows go dark, one after another. */
export function plague(o, { w }) {
  const c = new Cast();
  const g = P.ground(c, { weight: 0.22, warm: 0.05 });
  c.light = [-0.7, 1.0, 1.7, 1.5];
  const wide = w > 0.9;
  const homes = [[wide ? 8 : 4, 0.18, 0.27], [wide ? 6 : 3, 0.52, 0.29]].flatMap(([n, z, size], r) => many(n, (i) => {
    let x = ((i + 0.5 + (r % 2) * 0.2) / n - 0.5) * 2 * w * 0.95;
    if (wide) x = Math.sign(x || 1) * (0.36 + abs(x) * 0.68);
    return { it: P.house(c, { size, kind: r === 0 && i === n - 1 && o.town?.[1] ? o.town[1] : o.town?.[0] ?? 'tall', warm: 0.08 }), x, z, turn: (luck(i, r) - 0.5) * 0.6 };
  }));
  const drift = many(3, () => P.smoke(c, { weight: 0.17, warm: 0.02, glow: 0.05, size: 1.1 }));
  const order = homes.map((h, i) => (h.x + w) / (2 * w) + luck(i, 5) * 0.4);
  return {
    cast: c,
    play(t) {
      g.to(0, 0.46, [w * 1.15, 0.5]);
      const turn = t % 17;
      homes.forEach((h, i) => {
        const out = turn - 1.8 - order[i] * 6.5;
        // a few are left alight, and in time the rest are lit again
        const light = luck(i, 11) > 0.8 ? 1 : 1 - ease(out / 0.9) + ease((turn - 14.5 - luck(i) * 1.6) / 0.8);
        h.it.to(h.x, h.z, h.turn, { light: light * (0.92 + 0.08 * sin(t * 7 + i * 3)) });
        if (c.shade.length < 24) c.shade.push([h.x, h.z, 0.08]);
      });
      drift.forEach((d, i) => d.to(-w * 0.9, 0.03, 0.26 + i * 0.24, { up: 0.13 + i * 0.05, lean: w * 2, spread: 0.09, wide: 0.12, rate: 0.085 + i * 0.012 }));
    },
  };
}

/** For killings that are not a show: small lamps on the ground, and what rises from them. */
export function lamps(o, { w }) {
  const c = new Cast();
  const g = P.ground(c, { weight: 0.3, warm: 0.7 });
  const n = o.n ?? 26;
  c.light = [0, 0.5, 0.8, 0.28];
  const all = many(n, (i) => {
    const a = i * 2.399963;
    const r = Math.sqrt((i + 0.6) / n);
    return { x: cos(a) * r * w * 0.93, z: 0.5 + sin(a) * r * 0.3, id: c.part([ball(0, 0.008, 0, 0.017, 0.009)], { weight: 1.6, glow: 0.35, size: 0.8 }), f: P.fire(c, { weight: o.high ? 0.05 : 0.024, size: 0.85, glow: 0.9 }) };
  });
  const rise = P.fire(c, { weight: 0.07, size: 0.65, glow: 0.55 });
  return {
    cast: c,
    play(t) {
      g.to(0, 0.46, [w * 1.15, 0.46]);
      all.forEach((l, i) => {
        const on = ease((t - luck(i, 4) * 2.6) / 0.8);
        c.set(l.id, [1, 0, 0, l.x, 0, 1, 0, 0, 0, 0, 1, l.z]);
        l.f.to(l.x, 0.014, l.z, { up: (o.high ? 0.13 : 0.055) * (0.9 + 0.12 * sin(t * 5 + i * 2)), spread: 0.004, wide: o.high ? 0.022 : 0.007, rate: o.high ? 1.1 : 0.8, on });
      });
      rise.to(0, 0.03, 0.44, { up: 0.75, spread: 0.07, wide: w * 0.85, rate: 0.07 });
      c.flash = [0, 0.12, 0.5, 0.35 + 0.03 * sin(t * 3)];
    },
  };
}

// ── The twentieth century ─────────────────────────────────────────
export function shells(o, { w }) {
  const c = new Cast();
  const g = P.ground(c, { weight: 0.6, warm: 0.5 });
  c.light = [-0.3, 0.75, 0.7, 0.6];
  const banks = c.part([0.2, 0.62].flatMap((z) => many(w > 0.9 ? 22 : 13, (i, n) => ball(((i + 0.5) / n - 0.5) * 2 * w, 0.01, z + 0.03 * sin(i * 1.3), 0.062, 0.036 + luck(i, z * 9) * 0.014, 0.045))), { warm: 0.6 });
  const wire = c.part(many(3, (k) => curve((u) => { const a = u * 2 * PI * 13; return [(u - 0.5) * 2 * w + cos(a) * 0.035, 0.05 + sin(a) * 0.035, 0.4 + k * 0.035 + cos(a * 0.5) * 0.012]; }, 200, [0, 0.5, 0.8], 0.012)).concat(many(8, (i) => limb([(i / 7 - 0.5) * 2 * w, 0, 0.42], [(i / 7 - 0.5) * 2 * w + 0.02, 0.12, 0.42], 0.006))), { warm: 0.1, weight: 1.4 });
  const trees = c.part(many(5, (i) => { const x = ((i + 0.5) / 5 - 0.5) * 1.9 * w; const h = 0.22 + luck(i) * 0.2; return [limb([x, 0, 0.1], [x + 0.02, h, 0.1], 0.013, 0.006), limb([x + 0.01, h * 0.6, 0.1], [x + 0.06, h * 0.82, 0.1], 0.007, 0.003)]; }).flat(), { warm: 0.3, weight: 2 });
  const hits = many(6, (i) => ({ i, earth: P.burst(c, { weight: 0.13, warm: 0.45, glow: 0.25 }), light: P.burst(c, { weight: 0.05, glow: 1.4 }) }));
  const haze = many(2, () => P.smoke(c, { weight: 0.13, warm: 0.2, glow: 0.04 }));
  const still = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  return {
    cast: c,
    play(t) {
      g.to(0, 0.42, [w * 1.15, 0.48]);
      for (const id of [banks, wire, trees]) c.set(id, still);
      hits.forEach((h) => {
        const at = t - 0.5 - h.i * 0.83;
        const k = floor(at / 5);
        const age = at - k * 5;
        const p = [mix(-0.92, 0.92, luck(h.i, k)) * w, 0.01, mix(0.04, 0.6, luck(h.i, k + 3))];
        h.earth.to(p, at < 0 ? 0 : age / 2.4, { wide: 0.13, up: 0.4, fall: 0.62 });
        h.light.to(p, at < 0 ? 0 : age / 0.7, { wide: 0.13, up: 0.1, fall: 0 });
        const f = at < 0 || age > 0.6 ? 0 : 2 * Math.exp(-age * 7);
        if (f > c.flash[3]) c.flash = [p[0], 0.14, p[2] + 0.08, f];
      });
      haze.forEach((s, i) => s.to((i ? 0.4 : -0.8) * w, 0.03, 0.3 + i * 0.2, { up: 0.24, lean: w * 0.9, spread: 0.1, wide: 0.24, rate: 0.09 }));
    },
  };
}

export function landing(o, { w }) {
  const c = new Cast();
  const water = P.sea(c, { weight: 1.2, size: 1.1 });
  c.light = [-0.3, 0.8, 0.6, 0.9];
  const spots = w > 0.9 ? [[-1.0, 0.62], [-0.72, 0.26], [-0.46, 0.7], [0.62, 0.28], [0.52, 0.72], [1.02, 0.6]] : [[-0.4, 0.26], [-0.16, 0.6], [0.32, 0.36], [0.42, 0.74]];
  const craft = spots.map(([x, z]) => ({ x, z, it: P.ship(c, { kind: 'craft', size: 0.27, warm: 1 }), wake: P.smoke(c, { weight: 0.03, warm: 0.05, glow: 0.3, size: 0.8 }) }));
  const hits = many(5, (i) => ({ i, b: P.burst(c, { weight: 0.07, warm: 0.12, glow: 0.35 }), f: P.burst(c, { weight: 0.03, glow: 1.2 }) }));
  const stakes = c.part(many(8, (i) => { const x = ((i + 0.5) / 8 - 0.5) * 1.9 * w; return [[1, 0], [-0.5, 0.8], [-0.5, -0.8]].map(([a, b]) => limb([x - a * 0.035, -0.01, 0.06 - b * 0.035], [x + a * 0.035, 0.075, 0.06 + b * 0.035], 0.005)); }).flat(), { warm: 0.1, weight: 2.4 });
  return {
    cast: c,
    play(t) {
      water.to(0, 0, 0.42, [w * 1.25, 0.72], { rough: 1.4 });
      c.scroll = -t * 0.03;
      c.set(stakes, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]);
      craft.forEach((s, i) => {
        const z = s.z - 0.05 * sin(t * 0.35 + i);
        s.it.to(s.x, z, 1.1, t, { rough: 1.6 });
        s.wake.to(s.x - 0.07, 0.01, z + 0.15, { up: 0.03, lean: -0.1, spread: 0.05, wide: 0.04, rate: 0.8 });
      });
      hits.forEach((h) => {
        const at = t - 0.6 - h.i * 0.95;
        const k = floor(at / 4.75);
        const age = at - k * 4.75;
        const p = [mix(-0.95, 0.95, luck(h.i, k)) * w, 0.01, mix(0.08, 0.78, luck(h.i, k + 2))];
        h.b.to(p, at < 0 ? 0 : age / 1.9, { wide: 0.06, up: 0.4, fall: 0.6 });
        h.f.to(p, at < 0 ? 0 : age / 0.5, { wide: 0.08, up: 0.06, fall: 0 });
        const f = at < 0 || age > 0.5 ? 0 : 1.4 * Math.exp(-age * 8);
        if (f > c.flash[3]) c.flash = [p[0], 0.1, p[2] + 0.06, f];
      });
    },
  };
}

export function dogfight(o, { w }) {
  const c = new Cast();
  c.light = [-0.3, 1.5, 1.0, 1.5];
  const cloud = P.smoke(c, { weight: 0.3, warm: 0.05, glow: 0.02, size: 1.4 });
  const wide = max(0.52, w * 0.8);
  const crews = many(w > 0.9 ? 7 : 5, (i) => ({ i, warm: i % 2 ? 0.05 : 1, it: P.plane(c, { size: w > 0.9 ? 0.22 : 0.19, warm: i % 2 ? 0.05 : 1 }), trail: c.part(many(4, () => limb([0, 0, 0], [-1, 0, 0], 0.004, 0.012)), { warm: i % 2 ? 0.05 : 0.8, weight: 0.8, glow: 0.12, size: 0.7 }) }));
  const tracer = volley(c, { kind: 'ball', warm: 1, n: 14, every: 1.7, flight: 0.45, spread: 0.9, high: 0, from: (i, k) => { const p = way(floor(i / 7) * 2, now); return [p[0], p[1], p[2]]; }, to: (i, k) => { const p = way(floor(i / 7) * 2, now + 0.55); return [p[0] + (luck(i, k) - 0.5) * 0.05, p[1] + (luck(i, k + 1) - 0.5) * 0.05, p[2]]; } });
  let now = 0;
  // each flies its own long loop round the painting, one chasing the next
  function way(i, t) {
    const a = t * 0.62 + floor(i / 2) * 2.2 - (i % 2) * -0.5;
    return [cos(a) * wide * (1 + 0.12 * sin(i)), 0.62 + 0.3 * sin(a * 2 + floor(i / 2) * 1.4), 0.12 + sin(a) * 0.55];
  }
  return {
    cast: c,
    play(t) {
      now = t;
      cloud.to(0, 0.02, 0.3, { up: 0.1, lean: w * 0.4, spread: 0.12, wide: w, rate: 0.06 });
      crews.forEach((p) => {
        const a = way(p.i, t);
        const b = way(p.i, t + 0.06);
        const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const flat = Math.hypot(d[0], d[2]);
        const ry = Math.atan2(-d[2], d[0]);
        const rz = Math.atan2(d[1], flat);
        p.it.to(mat(a, ry, rz, 0.75));
        c.set(p.trail, mat(a, ry, rz, 0, 0.3));
      });
      tracer(t);
    },
  };
  function mat(a, ry, rz, rx, s = 1) { return P.place(a, ry, rz, rx, s); }
}

/** Fortunes going up like bubbles, and bursting like them. */
export function bubbles(o, { w }) {
  const c = new Cast();
  const water = P.sea(c, { weight: 0.8 });
  c.light = [-0.4, 0.95, 0.9, 1.2];
  const hulls = [-0.6, 0.6].map((x) => ({ x: x * w, it: P.ship(c, { kind: 'galleon', size: 0.34 }) }));
  const all = many(14, (i) => { const r = 0.035 + luck(i) * 0.07; return { r, i, id: c.part([ball(0, 0, 0, r)], { warm: i % 3 ? 0.9 : 0.1, weight: 1.3 }), pop: P.burst(c, { weight: 0.02, warm: i % 3 ? 0.9 : 0.1, glow: 0.7 }) }; });
  return {
    cast: c,
    play(t) {
      water.to(0, 0, 0.4, [w * 1.25, 0.7], { rough: 0.7 });
      hulls.forEach((h, i) => h.it.to(h.x, 0.4 + i * 0.12, i ? L : R, t));
      all.forEach((b) => {
        const span = 6 + luck(b.i, 2) * 3;
        const u = fr(t / span + luck(b.i, 3));
        const k = floor(t / span + luck(b.i, 3));
        const top = 0.75 + luck(b.i, k + 4) * 0.5;
        const p = (v) => [mix(-0.92, 0.92, luck(b.i, k + 5)) * w + 0.05 * sin(v * 9 + b.i), 0.05 + v * top, 0.2 + luck(b.i, k + 6) * 0.35];
        const at = p(min(u / 0.86, 1));
        const s = ease(u * 5) * (0.7 + 0.5 * u);
        c.set(b.id, [s, 0, 0, at[0], 0, s, 0, at[1], 0, 0, s, at[2]]);
        c.show(b.id, u < 0.86 ? 1 : 0);
        b.pop.to(at, (u - 0.86) / 0.14, { wide: b.r * 2, up: 0, fall: 0.05 });
      });
    },
  };
}
