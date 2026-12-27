// The players: soldiers, horses, engines, ships and houses, each built from a few shapes and moved
// by a few numbers. Everyone faces +x and stands about one unit tall; `size` brings them down.
import { ball, limb, line, curve, disc, panel, box, hull, field, spray } from './shapes.js';
import { KIND, M, rnd } from './dust.js';

const { sin, cos, PI, max, min, abs } = Math;
export const clamp01 = (x) => max(0, min(1, x));
export const ease = (x) => { const k = clamp01(x); return k * k * (3 - 2 * k); };
const look = (fn, l) => Object.assign(fn, { look: { ...fn.look, ...l } });
/** Seen from both sides, as cloth is. */
const both = (fn) => Object.assign((i, n) => { const p = fn(i, n); if (i % 2) { p[3] *= -1; p[4] *= -1; p[5] *= -1; } return p; }, fn);
/** Turned about the upright, and moved. */
const turned = (fn, a, x = 0, y = 0, z = 0) => Object.assign((i, n) => {
  const p = fn(i, n);
  const c = cos(a); const s = sin(a);
  return [x + p[0] * c + p[2] * s, y + p[1], z - p[0] * s + p[2] * c, p[3] * c + p[5] * s, p[4], -p[3] * s + p[5] * c];
}, fn);
export const HIDE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

const HEAD = {
  bare: () => [],
  crest: () => [curve((u) => [0.02 - cos(u * PI) * 0.13, 0.95 + sin(u * PI) * 0.12, 0], 10, [0, 0.3, 1], 0.06)],
  cone: () => [limb([0.02, 0.94, 0], [0.02, 1.12, 0], 0.085, 0.01)],
  pot: () => [limb([0.02, 0.93, 0], [0.02, 1.02, 0], 0.1, 0.075)],
  wrap: () => [ball(0.01, 0.97, 0, 0.1, 0.065)],
  hat: () => [ball(0.02, 0.985, 0, 0.16, 0.025, 0.13), ball(0.02, 1.01, 0, 0.08, 0.045)],
  shako: () => [limb([0.02, 0.95, 0], [0.02, 1.16, 0], 0.075, 0.09)],
};
const rim = (r, x, y, z) => look(curve((u) => [x, y + cos(u * 2 * PI) * r, z + sin(u * 2 * PI) * r], 24, [0.8, 0.5, 0.2], 0.075), { glow: 0.22 });
const frame = (h, w, x, y, z) => look(line([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => [x, y + (a * h) / 2, z + (b * w) / 2]), [0.8, 0.5, 0.2], 0.06), { glow: 0.16 });
const boss = (x, y, z) => look(ball(x, y, z, 0.035), { glow: 0.3 });
const DULL = { glow: -0.16 }; // the face is darker than its rim
const SHIELD = {
  none: () => [],
  round: () => [look(disc(0.14, 0.6, 0.05, 0.2, 0.2), DULL), rim(0.205, 0.15, 0.6, 0.05), boss(0.2, 0.6, 0.05)],
  tall: () => [look(panel(0.2, 0.5, 0.05, 0.58, 0.34, 0.45), DULL), frame(0.6, 0.35, 0.16, 0.5, 0.05), boss(0.22, 0.5, 0.05)],
  kite: () => [panel(0.18, 0.56, 0.05, 0.62, 0.34, 0.35, (y, z) => abs(z) < (y > 0 ? Math.sqrt(1 - y * y * 0.8) : 1 + y * 0.9)), boss(0.2, 0.66, 0.05)],
  buckler: () => [disc(0.2, 0.66, 0.05, 0.12, 0.4)],
};
const ARM = {
  spear: () => [limb([0, 0, 0], [0.1, 0.2, 0.03], 0.045, 0.03), line([[-0.42, 0.14, 0.03], [0.72, 0.26, 0.03]], [0, 0.5, 1], 0.06)],
  pike: () => [limb([0, 0, 0], [0.24, -0.04, 0.03], 0.045, 0.03), line([[-0.5, -0.22, 0.03], [1.7, 0.62, 0.03]], [0, 0.5, 1], 0.05)],
  sword: () => [limb([0, 0, 0], [0.2, 0.12, 0.03], 0.045, 0.03), limb([0.2, 0.12, 0.03], [0.32, 0.5, 0.03], 0.022, 0.012)],
  bow: () => [limb([0, 0, 0], [0.32, 0.06, 0], 0.045, 0.03), curve((u) => [0.18 + sin(u * PI) * 0.17, 0.06 + (u - 0.5) * 0.95, 0], 12, [0, 0.4, 1], 0.07), line([[0.18, -0.4, 0], [0.02, 0.05, 0], [0.18, 0.52, 0]], [0, 0.4, 1], 0.03)],
  musket: () => [limb([0, 0, 0], [0.26, 0.05, 0.02], 0.045, 0.03), limb([-0.06, 0.03, 0.03], [0.74, 0.11, 0.03], 0.028, 0.016)],
  pull: () => [limb([0, 0, 0], [0.12, 0.26, 0], 0.045, 0.03)],
};

/** One soldier. to(x, z, turn, { walk, arm, lie, on }) */
export function man(c, { size = 0.2, warm = 1, head = 'crest', shield = 'round', arm = 'spear', hand: side = 1 } = {}) {
  const l = { warm, weight: size * size * 1.5 };
  // the shield is carried on the side the reader sees, a little open to them
  const guard = SHIELD[shield]().map((s) => turned(s, side * -0.75, 0.02, 0, side * 0.1));
  const body = c.part([limb([0, 0.42, 0], [0.02, 0.8, 0], 0.095, 0.125, 0.75), ball(0.02, 0.915, 0, 0.07, 0.085), ...HEAD[head](), ...guard], l);
  const legs = [1, -1].map((s) => c.part(limb([0, 0, s * 0.055], [0.01, -0.47, s * 0.055], 0.065, 0.035), l));
  const hand = c.part(ARM[arm](), l);
  const own = rnd() * 6;
  return {
    size, own,
    to(x, z, turn, { walk = 0, stride = 0.5, armAt = 0, lie = 0, y = 0, on = 1 } = {}) {
      const step = sin(walk + own);
      const m = M.make(x, y + abs(cos(walk + own)) * 0.02 * size * (stride > 0.1 ? 1 : 0), z, turn, lie, 0, size);
      c.set(body, m);
      legs.forEach((id, i) => { c.set(id, M.mul(m, M.make(0, 0.47, 0, 0, (i ? -1 : 1) * step * stride, 0))); c.show(id, on); });
      c.set(hand, M.mul(m, M.make(0, 0.74, side * (guard.length ? -0.11 : 0.11), 0, armAt, 0)));
      c.show(body, on);
      c.show(hand, on);
      return m;
    },
  };
}

/** A horse, and whoever is on it. */
export function horse(c, { size = 0.24, warm = 1, rider = 'lance', head = 'cone' } = {}) {
  const l = { warm, weight: size * size * 1.4 };
  const parts = [ball(0, 0.6, 0, 0.33, 0.155, 0.125), limb([0.22, 0.66, 0], [0.42, 0.95, 0], 0.11, 0.06), limb([0.41, 0.97, 0], [0.6, 0.83, 0], 0.062, 0.036),
    curve((u) => [-0.32 - u * 0.26, 0.66 + sin(u * 3) * 0.06 - u * 0.1, 0], 6, [0, 0.4, 1], 0.12), curve((u) => [0.18 + u * 0.22, 0.78 + u * 0.25, 0], 6, [0, 0.5, 1], 0.1)];
  if (rider) {
    parts.push(limb([-0.02, 0.72, 0], [0.02, 1.08, 0], 0.085, 0.11, 0.8), ball(0.03, 1.19, 0, 0.065, 0.08), limb([0, 0.74, 0.12], [0.08, 0.42, 0.14], 0.055, 0.03));
    parts.push(...HEAD[head]().map((s) => Object.assign((i, n) => { const p = s(i, n); p[1] += 0.27; return p; }, s)));
    if (rider === 'lance') parts.push(limb([0.02, 1.02, 0.1], [0.2, 0.86, 0.13], 0.045, 0.03), line([[-0.4, 0.8, 0.14], [1.15, 0.94, 0.14]], [0, 0.5, 1], 0.06));
    if (rider === 'sabre') parts.push(limb([0.02, 1.02, 0.1], [0.16, 1.22, 0.1], 0.045, 0.03), curve((u) => [0.16 + u * 0.12, 1.22 + u * 0.34, 0.1], 5, [0, 0.4, 1], 0.12));
    if (rider === 'bow') parts.push(limb([0.02, 1.02, 0.08], [0.3, 1.06, 0.08], 0.045, 0.03), curve((u) => [0.2 + sin(u * PI) * 0.14, 1.06 + (u - 0.5) * 0.7, 0.08], 12, [0, 0.4, 1], 0.08));
    if (rider === 'wings') parts.push(line([[-0.4, 0.8, 0.14], [1.25, 0.98, 0.14]], [0, 0.5, 1], 0.06), ...[-1, 1].map((s) => curve((u) => [-0.14 - sin(u * PI) * 0.12, 0.86 + u * 0.72, s * 0.09], 10, [0, 0.4, 1], 0.12)));
  }
  const body = c.part(parts, l);
  const legs = [[0.2, 0.06], [0.24, -0.06], [-0.22, 0.06], [-0.26, -0.06]].map(([x, z]) => [x, c.part(limb([0, 0, z], [0, -0.52, z], 0.055, 0.026), l)]);
  const own = rnd() * 6;
  return {
    size, own,
    to(x, z, turn, { run = 0, stride = 0.75, y = 0, on = 1 } = {}) {
      const g = run + own;
      const m = M.make(x, y + abs(sin(g)) * 0.09 * size * min(1, stride * 1.4), z, turn, cos(g) * 0.08 * stride, 0, size);
      c.set(body, m);
      c.show(body, on);
      legs.forEach(([lx, id], i) => { c.set(id, M.mul(m, M.make(lx, 0.54, 0, 0, sin(g + (i < 2 ? 0 : 2.1) + (i % 2) * 0.5) * stride, 0))); c.show(id, on); });
      return m;
    },
  };
}

/** Two horses, a light cart, a driver and a spearman or an archer. */
export function chariot(c, { size = 0.22, warm = 1, arm = 'bow', head = 'cone' } = {}) {
  const l = { warm, weight: size * size * 1.4 };
  const team = [1, -1].map(() => horse(c, { size, warm, rider: null }));
  const torso = (x, z) => [limb([x, 0.5, z], [x + 0.02, 0.98, z], 0.1, 0.12, 0.8), ball(x + 0.03, 1.1, z, 0.07, 0.085), ...HEAD[head]().map((s) => turned(s, 0, x, 0.185, z))];
  const cart = c.part([
    both(panel(-0.55, 0.52, 0, 0.36, 0.42, 0.9)), ...[1, -1].map((s) => both(turned(panel(0, 0.48, 0, 0.26, 0.36, 0), PI / 2, -0.76, 0, s * 0.21))),
    line([[-0.7, 0.36, 0], [0.4, 0.62, 0]], [0, 0.5, 1], 0.08), ...torso(-0.72, 0.09), ...torso(-0.8, -0.11),
    ...ARM[arm]().map((s) => turned(s, 0, -0.7, 0.9, 0.16)), line([[-0.62, 0.86, -0.1], [0.4, 0.9, 0]], [0, 0.4, 1], 0.03),
  ], l);
  const wheel = c.part([1, -1].flatMap((s) => [curve((u) => [cos(u * 2 * PI) * 0.29, sin(u * 2 * PI) * 0.29, s * 0.27], 26, [0, 0.2, 1], 0.06),
    ...[0, 1, 2].map((k) => line([[-cos(k * PI / 3) * 0.28, -sin(k * PI / 3) * 0.28, s * 0.27], [cos(k * PI / 3) * 0.28, sin(k * PI / 3) * 0.28, s * 0.27]], [0, 0.2, 1], 0.04))]), l);
  return {
    size,
    to(x, z, turn, { run = 0, on = 1 } = {}) {
      const m = M.make(x, 0, z, turn, sin(run * 1.7) * 0.02, 0, size);
      c.set(cart, m); c.show(cart, on);
      c.set(wheel, M.mul(m, M.make(-0.74, 0.29, 0, 0, -run * 0.9, 0))); c.show(wheel, on);
      team.forEach((h, i) => { const p = M.at(m, 0.34, 0, (i ? -1 : 1) * 0.17); h.to(p[0], p[2], turn, { run, on }); });
    },
  };
}

export function elephant(c, { size = 0.42, warm = 1, tower = true } = {}) {
  const l = { warm, weight: size * size * 0.8 };
  const parts = [ball(0, 0.66, 0, 0.42, 0.3, 0.25), ball(0.46, 0.8, 0, 0.17, 0.2, 0.15), ball(0.36, 0.76, 0.19, 0.13, 0.19, 0.03), ball(0.36, 0.76, -0.19, 0.13, 0.19, 0.03),
    curve((u) => [0.56 + sin(u * 2) * 0.2, 0.62 - u * 0.1 + u * u * 0.14, 0.08], 6, [0, 0.4, 1], 0.14), curve((u) => [-0.41 - u * 0.05, 0.7 - u * 0.36, 0], 5, [0, 0.4, 1], 0.05)];
  if (tower) parts.push(both(box(-0.02, 0.94, 0, 0.36, 0.17, 0.3)), ...[-0.1, 0.1].flatMap((x) => [limb([x, 1.04, 0], [x, 1.24, 0], 0.05, 0.055), ball(x, 1.3, 0, 0.04, 0.045)]), line([[-0.1, 1.2, 0.1], [0.4, 1.32, 0.1]], [0, 0.5, 1], 0.08), line([[0.1, 1.24, 0.1], [0.2, 1.62, 0.1]], [0, 0.5, 1], 0.08));
  else parts.push(limb([0.16, 0.9, 0], [0.16, 1.14, 0], 0.06, 0.07), ball(0.17, 1.21, 0, 0.045, 0.055));
  const body = c.part(parts, l);
  const trunk = c.part([limb([0, 0, 0], [0.1, -0.3, 0], 0.085, 0.055), limb([0.1, -0.3, 0], [0.2, -0.5, 0], 0.055, 0.03)], l);
  const legs = [[0.24, 0.12], [0.24, -0.12], [-0.26, 0.12], [-0.26, -0.12]].map(([x, z]) => [x, c.part(limb([0, 0, z], [0, -0.44, z], 0.1, 0.08), l)]);
  const own = rnd() * 6;
  return {
    size,
    to(x, z, turn, { walk = 0, on = 1 } = {}) {
      const g = walk + own;
      const m = M.make(x, abs(sin(g)) * 0.02 * size, z, turn, sin(g * 2) * 0.02, 0, size);
      c.set(body, m); c.show(body, on);
      c.set(trunk, M.mul(m, M.make(0.58, 0.76, 0, 0, 0.35 + sin(g * 0.8) * 0.5, 0))); c.show(trunk, on);
      legs.forEach(([lx, id], i) => { c.set(id, M.mul(m, M.make(lx, 0.44, 0, 0, sin(g + (i === 0 || i === 3 ? 0 : PI)) * 0.36, 0))); c.show(id, on); });
    },
  };
}

// ── Engines ───────────────────────────────────────────────────────
/** pull: worked by a crew on ropes. Otherwise a box of earth does it. swing 0 loaded, 1 loosed. */
export function trebuchet(c, { size = 0.5, warm = 1, pull = false } = {}) {
  const l = { warm, weight: size * size * (pull ? 1.5 : 1.1) };
  const h = pull ? 0.66 : 0.62;
  const frame = [];
  for (const z of [-0.14, 0.14]) frame.push(limb([-0.3, 0, z], [0, h, z * 0.7], 0.028), limb([0.3, 0, z], [0, h, z * 0.7], 0.028), limb([-0.42, 0.02, z], [0.42, 0.02, z], 0.03), limb([-0.16, h * 0.5, z * 0.9], [0.16, h * 0.5, z * 0.9], 0.02));
  frame.push(limb([-0.3, 0.02, -0.14], [-0.3, 0.02, 0.14], 0.024), limb([0.3, 0.02, -0.14], [0.3, 0.02, 0.14], 0.024), limb([0, h, -0.14], [0, h, 0.14], 0.026));
  const stand = c.part(frame, l);
  const beam = c.part([limb([0.24, 0, 0], [-0.78, 0, 0], 0.036, 0.014)], l);
  const weight = c.part(pull ? Array.from({ length: 6 }, (_, i) => line([[0, 0, 0], [0.16 + (i % 3) * 0.05, -0.42, (i - 2.5) * 0.08]], [0, 0.4, 1], 0.03)) : [box(0, -0.3, 0, 0.26, 0.2, 0.2), limb([0, 0, 0.06], [0, -0.1, 0.06], 0.016), limb([0, 0, -0.06], [0, -0.1, -0.06], 0.016)], l);
  const sling = c.part([line([[0, 0, 0], [0, -0.3, 0]], [0, 0.4, 1], 0.05), ball(0, -0.31, 0, 0.04)], l);
  return {
    size, h,
    /** Where the stone leaves the sling. */
    mouth: (x, z, turn) => M.at(M.make(x, 0, z, turn, 0, 0, size), -0.1, h + 0.98, 0),
    to(x, z, turn, swing) {
      const m = M.make(x, 0, z, turn, 0, 0, size);
      const a = 0.72 - swing * 2.2;
      const arm = M.mul(m, M.make(0, h, 0, 0, a, 0));
      const upright = (p, rz = 0, s = 1) => M.mul(M.make(p[0], p[1], p[2], turn, rz, 0, size), M.make(0, 0, 0, 0, 0, 0, s));
      c.set(stand, m);
      c.set(beam, arm);
      c.set(weight, upright(M.at(arm, 0.24, 0, 0), swing > 0.02 && swing < 0.98 ? -0.3 * sin(swing * PI) : 0));
      // the sling whips over after the arm
      c.set(sling, upright(M.at(arm, -0.77, 0, 0), -swing * 3.4));
    },
  };
}
/** A stone or bolt thrower worked by twisted rope: Greek and Roman. */
export function ballista(c, { size = 0.34, warm = 1 } = {}) {
  const l = { warm, weight: size * size * 1.4 };
  const body = c.part([limb([-0.62, 0.3, 0], [0.42, 0.62, 0], 0.04), box(0.26, 0.4, 0.2, 0.12, 0.34, 0.14), box(0.26, 0.4, -0.2, 0.12, 0.34, 0.14), limb([0.05, 0.42, 0], [-0.25, 0, 0.22], 0.028), limb([0.05, 0.42, 0], [-0.25, 0, -0.22], 0.028), limb([0.2, 0.5, 0], [0.34, 0, 0], 0.03)], l);
  const arms = [1, -1].map((s) => c.part([limb([0, 0, 0], [0, 0, s * 0.34], 0.026, 0.015)], l));
  return {
    size,
    mouth: (x, z, turn) => M.at(M.make(x, 0, z, turn, 0, 0, size), 0.45, 0.64, 0),
    to(x, z, turn, swing) {
      const m = M.make(x, 0, z, turn, 0, 0, size);
      c.set(body, m);
      arms.forEach((id, i) => c.set(id, M.mul(m, M.make(0.26, 0.57, (i ? -1 : 1) * 0.24, (i ? 1 : -1) * (0.9 - swing * 1.2), 0, 0))));
    },
  };
}
/** Assyrian to medieval: a roof on wheels with a beam under it. */
export function ram(c, { size = 0.36, warm = 1 } = {}) {
  const l = { warm, weight: size * size * 0.9 };
  const slope = (s) => Object.assign((i, n) => { const p = panel(0, 0, 0, 1, 1.1, 0)(i, n); const v = p[1] + 0.5; return [p[2], 0.32 + v * 0.4, s * (0.3 - v * 0.3), 0, 0.6, s * 0.8]; }, { area: 0.55 });
  const roof = c.part([slope(1), slope(-1), ...[[-0.5, 1], [0.5, 1], [-0.5, -1], [0.5, -1]].map(([x, s]) => limb([x, 0.05, s * 0.28], [x, 0.34, s * 0.28], 0.026)), box(0.44, 0.6, 0, 0.18, 0.3, 0.2)], l);
  const beam = c.part([limb([-0.5, 0.26, 0], [0.62, 0.26, 0], 0.045), limb([0.62, 0.26, 0], [0.76, 0.26, 0], 0.06, 0.015)], { ...l, glow: 0.12 });
  const wheels = [-0.36, 0.36].map((x) => [x, c.part([1, -1].flatMap((s) => [curve((u) => [cos(u * 2 * PI) * 0.12, sin(u * 2 * PI) * 0.12, s * 0.32], 14, [0, 0.2, 1], 0.08), line([[-0.1, 0, s * 0.32], [0.1, 0, s * 0.32]], [0, 0.2, 1], 0.06)]), l)]);
  return {
    size,
    to(x, z, turn, push, roll = 0) {
      const m = M.make(x, 0, z, turn, 0, 0, size);
      c.set(roof, m);
      c.set(beam, M.mul(m, M.make(push * 0.24)));
      wheels.forEach(([wx, id]) => c.set(id, M.mul(m, M.make(wx, 0.12, 0, 0, -roll, 0))));
    },
  };
}
export function siegeTower(c, { size = 0.72, warm = 1 } = {}) {
  const l = { warm, weight: size * size * 0.55 };
  const id = c.part([...[[0, 0.06, 0.4, 0.36, 0.34], [0.01, 0.43, 0.35, 0.28, 0.3], [0.02, 0.72, 0.3, 0.2, 0.26]].flatMap(([x, y, w, h, d]) => [look(box(x, y, 0, w, h, d), { glow: -0.2 }),
    look(line([[-1, 0], [1, 0], [1, 1], [-1, 1], [-1, 0]].map(([a, b]) => [x + (a * w) / 2, y + b * h, d / 2]), [0.3, 0.5, 1], 0.04), { glow: 0.2 }), look(line([[-1, 1], [-1, -1], [1, -1], [1, 1]].map(([a, b]) => [x + (a * w) / 2, y + h, (b * d) / 2]), [0, 1, 0.3], 0.03), { glow: 0.1 })]), ...[-0.1, 0, 0.1].flatMap((x) => [limb([x, 0.92, 0], [x, 1.03, 0], 0.028), ball(x, 1.06, 0, 0.022)]), line([[0.17, 0.72, 0.1], [0.44, 0.98, 0.1], [0.44, 0.98, -0.1], [0.17, 0.72, -0.1]], [0, 0.5, 1], 0.06)], l);
  return { size, to(x, z, turn, rock = 0) { c.set(id, M.make(x, 0, z, turn, rock, 0, size)); } };
}
/** field: on two wheels. Otherwise a great bombard bedded in timber. */
export function cannon(c, { size = 0.26, warm = 1, field: wheeled = true } = {}) {
  const l = { warm, weight: size * size * 1.7 };
  const a = wheeled ? 0.16 : 0.3;
  const barrel = c.part(wheeled
    ? [limb([-0.34, 0, 0], [0.56, 0, 0], 0.1, 0.066), limb([0.5, 0, 0], [0.58, 0, 0], 0.085), ball(-0.38, 0, 0, 0.045)]
    : [limb([-0.5, 0, 0], [-0.04, 0, 0], 0.13), limb([-0.04, 0, 0], [0.7, 0, 0], 0.19, 0.2), limb([0.62, 0, 0], [0.72, 0, 0], 0.225)], l);
  const bed = c.part(wheeled
    ? [limb([0, 0.28, 0.08], [-0.75, 0.03, 0.05], 0.035), limb([0, 0.28, -0.08], [-0.75, 0.03, -0.05], 0.035),
      ...[1, -1].flatMap((s) => [curve((u) => [cos(u * 2 * PI) * 0.27, 0.27 + sin(u * 2 * PI) * 0.27, s * 0.2], 26, [0, 0.2, 1], 0.08), ...[0, 1, 2, 3].map((k) => line([[-cos(k * PI / 4) * 0.26, 0.27 - sin(k * PI / 4) * 0.26, s * 0.2], [cos(k * PI / 4) * 0.26, 0.27 + sin(k * PI / 4) * 0.26, s * 0.2]], [0, 0.2, 1], 0.04))])]
    : [box(-0.5, 0, 0, 0.2, 0.18, 0.6), box(0, 0, 0, 0.2, 0.2, 0.6), box(0.42, 0, 0, 0.2, 0.32, 0.6)], l);
  return {
    size,
    mouth: (x, z, turn) => M.at(M.make(x, 0, z, turn, 0, 0, size), 0.72 * cos(a), 0.36 + 0.72 * sin(a), 0),
    to(x, z, turn, kick = 0) {
      const m = M.make(x - cos(turn) * kick * 0.2 * size, 0, z + sin(turn) * kick * 0.2 * size, turn, 0, 0, size);
      c.set(bed, m);
      c.set(barrel, M.mul(m, M.make(0, 0.36, 0, 0, a, 0)));
    },
  };
}

// ── What they fight over ──────────────────────────────────────────
/** A length of wall with towers, its face toward -x. */
export function wall(c, { h = 0.36, long = 0.7, warm = 0, towers = 2 } = {}) {
  const parts = [look(box(0, 0, 0, 0.09, h, long), { glow: -0.14 })];
  for (let i = 0; i < 9; i++) parts.push(box(0, h, ((i + 0.5) / 9 - 0.5) * long, 0.09, 0.035, (long / 9) * 0.55));
  for (let k = 0; k < towers; k++) {
    const z = towers === 1 ? 0 : (k / (towers - 1) - 0.5) * long;
    parts.push(box(0, 0, z, 0.17, h * 1.3, 0.17));
    for (const q of [-1, 1]) parts.push(look(line([[-0.085, 0, z + q * 0.085], [-0.085, h * 1.3, z + q * 0.085]], [-1, 0.4, 0.6], 0.012), { glow: 0.2 }));
    for (const [a, b] of [[-1, -1], [-1, 0], [-1, 1], [1, 1], [0, 1], [0, -1]]) parts.push(box(a * 0.065, h * 1.3, z + b * 0.065, 0.036, 0.036, 0.036));
  }
  parts.push(look(line([[-0.05, h + 0.036, -long / 2], [-0.05, h + 0.036, long / 2]], [-0.5, 0.5, 0.6], 0.012), { glow: 0.2 }));
  const id = c.part(parts, { warm, weight: 0.9 });
  let m;
  return {
    h,
    to(x, z, turn, sink = 0) { m = M.make(x, -sink, z, turn, 0, 0, 1); c.set(id, m); },
    /** A place on it: u along from -0.5 to 0.5, y up. */
    on: (u, y) => M.at(m, 0, y, u * long),
  };
}

/** kind: hall, tall (jettied timber), temple, tower, hut. */
export function house(c, { size = 0.2, warm = 0.55, kind = 'hall', glow = 0 } = {}) {
  const gable = (w, y, h, d, over = 0.05) => [1, -1].map((s) => Object.assign((i, n) => {
    const p = panel(0, 0, 0, 1, 1, 0)(i, n);
    const v = p[1] + 0.5;
    return [p[2] * (w + over), y + v * h, s * (d / 2 + over) * (1 - v), 0, d, s * h * 2].map((q, k) => (k < 3 ? q : q / Math.hypot(d, h * 2)));
  }, { area: w * Math.hypot(h, d / 2) * 1.1 }));
  // the edges, drawn a little brighter, are what make it read as a house
  const edges = (w, h, d, roof, over = 0.05, y = 0) => {
    const x = w / 2; const z = d / 2; const X = x + over / 2; const Z = z + over;
    const L = [[[-x, y, z], [-x, h, z]], [[x, y, z], [x, h, z]], [[-X, h, Z], [X, h, Z]], [[-X, h + roof, 0], [X, h + roof, 0]], [[-X, h, Z], [-X, h + roof, 0]], [[X, h, Z], [X, h + roof, 0]], [[-X, h, -Z], [-X, h + roof, 0]], [[X, h, -Z], [X, h + roof, 0]]];
    return L.map((l) => look(line(l, [0, 0.6, 1], 0.09), { glow: 0.34, size: 0.85 }));
  };
  const dim = (fn) => look(fn, { glow: glow - 0.08 }); // walls in their own shade, under a lit roof
  const S = {
    hall: () => [dim(box(0, 0, 0, 0.9, 0.5, 0.6)), ...gable(0.9, 0.5, 0.36, 0.6), ...edges(0.9, 0.5, 0.6, 0.36)],
    tall: () => [dim(box(0, 0, 0, 0.6, 0.5, 0.5)), dim(box(0, 0.5, 0, 0.68, 0.42, 0.58)), ...gable(0.68, 0.92, 0.46, 0.58), ...edges(0.68, 0.92, 0.58, 0.46, 0.05, 0.5), look(line([[-0.34, 0.5, 0.29], [0.34, 0.5, 0.29]], [0, 0.6, 1], 0.09), { glow: 0.34 })],
    hut: () => [limb([0, 0, 0], [0, 0.34, 0], 0.4), limb([0, 0.32, 0], [0, 0.86, 0], 0.5, 0.03)],
    tower: () => [dim(box(0, 0, 0, 0.42, 1.7, 0.42)), limb([0, 1.7, 0], [0, 2.5, 0], 0.24, 0.01), dim(box(0, 0, 0, 1.5, 0.7, 0.5)), ...gable(1.5, 0.7, 0.4, 0.5), ...edges(1.5, 0.7, 0.5, 0.4), ...[-0.21, 0.21].map((x) => look(line([[x, 0.7, 0.21], [x, 1.7, 0.21], [0, 2.5, 0]], [0, 0.4, 1], 0.09), { glow: 0.34 }))],
    temple: () => [dim(box(0, 0, 0, 1.5, 0.12, 0.8)), ...[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((i) => limb([i * 0.25, 0.12, 0.32], [i * 0.25, 0.72, 0.32], 0.05)), dim(box(0, 0.72, 0, 1.5, 0.12, 0.8)), ...gable(1.5, 0.84, 0.26, 0.8, 0.02), ...edges(1.5, 0.84, 0.8, 0.26, 0.02, 0.72)],
  };
  // each stands with a gable end toward the reader, as a child draws a house
  const [w, h, d, roof] = { hall: [0.9, 0.5, 0.6, 0.36], tall: [0.68, 0.92, 0.58, 0.46], tower: [1.5, 0.7, 0.5, 0.4], temple: [1.5, 0.84, 0.8, 0.26], hut: [0.8, 0, 0, 0] }[kind];
  const ends = kind === 'hut' ? [] : [1, -1].map((q) => dim(turned(panel(0, h + roof / 2, 0, roof, d, 0, (y, z) => abs(z) < (1 - y) / 2), q > 0 ? 0 : PI, (q * w) / 2)));
  if (kind === 'temple') ends.push(...[-0.3, -0.1, 0.1, 0.3].map((z) => limb([0.7, 0.12, z], [0.7, 0.72, z], 0.05)));
  const id = c.part([...S[kind](), ...ends], { warm, weight: size * size * 1.9 });
  const lit = { hall: [[-0.15, 0.27], [0.15, 0.27]], tall: [[-0.13, 0.7], [0.13, 0.7], [0, 0.26]], hut: [[0, 0.18]], tower: [[0, 0.42]], temple: [[0, 0.36]] }[kind];
  const windows = c.part(lit.map(([z, y]) => panel(w / 2 + 0.01, y, z, 0.15, 0.1, 0)), { warm: 1, weight: size * size * 9, size: 0.7, glow: 0.7 });
  return {
    size,
    to(x, z, turn = 0, { light = 1, sink = 0, y = 0 } = {}) {
      const m = M.make(x, y - sink * size, z, turn - 0.95, 0, 0, size);
      c.set(id, m);
      c.set(windows, m);
      c.show(windows, light, light - 1);
    },
  };
}

// ── Ships ─────────────────────────────────────────────────────────
const sail = (w, h, y, turn, x, l) => look(both(turned(panel(0, y, 0, h, w, 0.5), turn, x)), l);
const SHIPS = {
  galley: (l) => ({
    parts: [hull(1.5, (u) => 0.1 * (1 - abs(u) ** 5), (u) => -0.04 + 0.06 * u ** 6, (u) => 0.12 + 0.03 * u * u, 0.85), box(-0.1, 0.12, 0, 1.0, 0.015, 0.16),
      curve((u) => [-0.72 - sin(u * 2.4) * 0.1, 0.12 + u * 0.3, 0], 8, [0, 0.4, 1], 0.12), curve((u) => [0.72 + sin(u * 2) * 0.05, 0.12 + u * 0.16, 0], 6, [0, 0.4, 1], 0.1), limb([0.7, 0.0, 0], [0.92, 0.01, 0], 0.035, 0.015), look(ball(0.62, 0.09, 0.085, 0.025), { glow: 0.5 }),
      limb([0.05, 0.1, 0], [0.05, 0.72, 0], 0.014), limb([0.05, 0.7, -0.24], [0.05, 0.7, 0.24], 0.012), sail(0.48, 0.42, 0.47, -0.5, 0.07, l)],
    oars: 11, at: 0.09, reach: 0.27,
  }),
  longship: (l) => ({
    parts: [hull(1.5, (u) => 0.15 * (1 - u * u) ** 0.8, (u) => -0.05 + 0.16 * u ** 4, (u) => 0.1 + 0.16 * u ** 4, 0.8),
      ...[1, -1].map((s) => curve((u) => [s * (0.74 + sin(u * 2.4) * 0.09), 0.2 + u * 0.32, 0], 9, [0, 0.4, 1], 0.16)), ball(0.79, 0.53, 0, 0.05, 0.028),
      ...Array.from({ length: 7 }, (_, i) => turned(disc(0, 0.12, 0, 0.065, 0.3), -PI / 2, (i - 3) * 0.15, 0, 0.13)),
      limb([0, 0, 0], [0, 0.86, 0], 0.015), limb([0, 0.84, -0.32], [0, 0.84, 0.32], 0.013), sail(0.64, 0.5, 0.57, -0.6, 0.02, l)],
    oars: 8, at: 0.1, reach: 0.27,
  }),
  junk: (l) => ({
    parts: [hull(1.3, (u) => 0.17 * (1 - abs(u) ** 5 * 0.8), (u) => -0.04 + 0.05 * u ** 4, (u) => 0.13 + (u < 0 ? 0.2 : 0.09) * u * u, 1.0), box(-0.46, 0.22, 0, 0.26, 0.12, 0.24),
      ...[[-0.32, 0.5, 0.6], [0.06, 0.66, 0.8], [0.44, 0.44, 0.52]].flatMap(([x, h, y]) => [limb([x, 0.05, 0], [x, y + 0.06, 0], 0.014), sail(0.42 * (h / 0.6), h, y - h / 2 + 0.03, 0.25, x + 0.02, l), ...[0, 1, 2, 3].map((k) => turned(line([[0.02, y - h + 0.06 + (k * h) / 3.4, -0.17], [0.02, y - h + 0.06 + (k * h) / 3.4, 0.17]], [0.5, 0.4, 0.6], 0.018), 0.25, x + 0.03))])],
  }),
  galleon: (l) => ({
    parts: [hull(1.4, (u) => 0.18 * (1 - abs(u) ** 4 * 0.75), (u) => -0.05 + 0.05 * u ** 4, (u) => 0.16 + (u < -0.35 ? 0.2 : u > 0.6 ? 0.1 : 0), 1.2), limb([0.62, 0.22, 0], [1.0, 0.38, 0], 0.016),
      ...Array.from({ length: 7 }, (_, i) => look(ball((i - 3) * 0.14, 0.09, 0.175, 0.018), { glow: 0.45 })),
      ...[[-0.42, 0.62], [0.02, 0.9], [0.42, 0.74]].flatMap(([x, y]) => [limb([x, 0.1, 0], [x, y, 0], 0.016), sail(0.46, y * 0.36, y * 0.5, -0.35, x + 0.03, l), sail(0.34, y * 0.24, y * 0.84, -0.35, x + 0.03, l)])],
    ports: true,
  }),
  line: (l) => ({
    parts: [hull(1.5, (u) => 0.17 * (1 - abs(u) ** 5 * 0.75), (u) => -0.05 + 0.04 * u ** 4, (u) => 0.24 + 0.05 * u * u, 1.3), limb([0.7, 0.26, 0], [1.08, 0.42, 0], 0.016),
      ...Array.from({ length: 18 }, (_, i) => look(ball(((i % 9) - 4) * 0.13, i < 9 ? 0.08 : 0.17, 0.17, 0.015), { glow: 0.45 })),
      ...[[-0.46, 0.84], [0.02, 1.04], [0.46, 0.92]].flatMap(([x, y]) => [limb([x, 0.1, 0], [x, y, 0], 0.015), ...[[0.5, 0.27, 0.45], [0.42, 0.21, 0.71], [0.3, 0.14, 0.9]].map(([w, h, at]) => sail(w, y * h, y * at, -0.35, x + 0.03, l))])],
    ports: true,
  }),
  boat: (l) => ({ parts: [hull(1.2, (u) => 0.2 * (1 - u * u) ** 0.7, (u) => -0.05 + 0.1 * u ** 4, (u) => 0.13 + 0.1 * u ** 4, 0.9), limb([0.1, 0, 0], [0.1, 0.86, 0], 0.016), sail(0.5, 0.5, 0.56, 0.3, 0.12, l), ...[-0.3, -0.1, 0.32].flatMap((x) => [limb([x, 0.05, 0.03], [x + 0.03, 0.24, 0.03], 0.05), ball(x + 0.04, 0.3, 0.03, 0.035)])] }),
  cog: (l) => ({ parts: [hull(1.3, (u) => 0.2 * (1 - u * u) ** 0.6, (u) => -0.05 + 0.12 * u ** 4, (u) => 0.16 + 0.12 * u ** 4, 1), limb([0, 0, 0], [0, 0.95, 0], 0.017), limb([0, 0.92, -0.3], [0, 0.92, 0.3], 0.014), sail(0.62, 0.52, 0.63, -0.3, 0.02, l), box(-0.5, 0.27, 0, 0.24, 0.08, 0.24)] }),
  // a flat-fronted landing craft of 1944, with men in it
  craft: () => ({ parts: [look(box(0, 0, 0, 1.1, 0.24, 0.42), { glow: -0.25 }), look(line([[-0.55, 0.26, 0.21], [0.55, 0.26, 0.21], [0.55, 0.26, -0.21], [-0.55, 0.26, -0.21], [-0.55, 0.26, 0.21]], [0, 0.8, 0.6], 0.05), { glow: 0.3 }), both(panel(0.6, 0.2, 0, 0.34, 0.42, 0)), ...Array.from({ length: 10 }, (_, i) => ball(-0.32 + (i % 5) * 0.16, 0.3, i < 5 ? 0.1 : -0.08, 0.05, 0.035)), box(-0.46, 0.24, 0, 0.16, 0.14, 0.2)] }),
};
export function ship(c, { kind = 'galley', size = 0.4, warm = 1, glow = 0 } = {}) {
  const l = { warm, glow, weight: size * size * 1.15 };
  const s = SHIPS[kind]({ warm });
  const body = c.part(s.parts, l);
  const oars = s.oars ? [1, -1].map((k) => c.part(Array.from({ length: s.oars }, (_, i) => line([[(i - (s.oars - 1) / 2) * 0.1, 0, 0], [(i - (s.oars - 1) / 2) * 0.1 - 0.05, -0.1, k * s.reach]], [0, 0.6, 0.7], 0.022)), l)) : [];
  const own = rnd() * 6;
  return {
    size, ports: s.ports,
    to(x, z, turn, t, { y = 0, heel = 0, pitch = 0, on = 1, rough = 1 } = {}) {
      const m = M.make(x, y + sin(t * 1.3 + own) * 0.012 * rough, z, turn, pitch + sin(t * 1.1 + own) * 0.05 * rough, heel + sin(t * 0.9 + own) * 0.06 * rough, size);
      c.set(body, m); c.show(body, on);
      oars.forEach((id, i) => {
        const k = i ? -1 : 1;
        c.set(id, M.mul(m, M.make(0, s.at, k * 0.09, sin(t * 2.6) * 0.3 * k, 0, -k * cos(t * 2.6) * 0.24)));
        c.show(id, on);
      });
      return m;
    },
  };
}

/** A fighter of 1940. */
export function plane(c, { size = 0.2, warm = 1 } = {}) {
  const l = { warm, weight: size * size * 2.2 };
  const id = c.part([limb([-0.5, 0, 0], [0.12, 0, 0], 0.03, 0.075), limb([0.12, 0, 0], [0.46, 0, 0], 0.075, 0.03), ball(0.08, 0.0, 0, 0.13, 0.022, 0.56), ball(-0.44, 0.02, 0, 0.07, 0.015, 0.19), ball(-0.45, 0.1, 0, 0.07, 0.1, 0.014), look(ball(0.02, 0.07, 0, 0.1, 0.05, 0.045), { glow: 0.4 })], l);
  return { size, to(m, on = 1) { c.set(id, M.mul(m, M.make(0, 0, 0, 0, 0, 0, size))); c.show(id, on); } };
}

// ── Fire, water and flying things ─────────────────────────────────
const add = (c, fn, kind, l) => { const id = c.part(fn, { kind, ...l }); return id; };
export function fire(c, { weight = 0.1, warm = 1, glow = 0.62, size = 1.1 } = {}) {
  const id = add(c, spray(1), KIND.plume, { weight, warm, glow, size });
  return { to(x, y, z, { rate = 0.8, up = 0.3, lean = 0, spread = 0.03, wide = 0.05, on = 1 } = {}) { c.set(id, [x, y, z, rate, lean, up, 0, spread, wide, 0, wide * 0.6, 1]); c.show(id, on); } };
}
export function smoke(c, { weight = 0.1, warm = 0, glow = -0.06, size = 0.85 } = {}) {
  const id = add(c, spray(1), KIND.plume, { weight, warm, glow, size });
  return { to(x, y, z, { rate = 0.12, up = 0.8, lean = 0.2, spread = 0.12, wide = 0.04, on = 1 } = {}) { c.set(id, [x, y, z, rate, lean, up, 0, spread, wide, 0, wide * 0.6, 0]); c.show(id, on); } };
}
export function burst(c, { weight = 0.05, warm = 1, glow = 0.8, size = 1.1 } = {}) {
  const id = add(c, spray(1), KIND.burst, { weight, warm, glow, size });
  return { to([x, y, z], age, { wide = 0.12, up = 0.08, fall = 0.1 } = {}) { c.set(id, [x, y, z, age, wide, up, fall, 0, 0, 0, 0, 0]); c.show(id, age > 0 && age < 1 ? 1 : 0); } };
}
export function rain(c, { weight = 0.25, warm = 0, glow = -0.3, size = 0.55 } = {}) {
  const id = add(c, spray(1), KIND.rain, { weight, warm, glow, size });
  return { to(x, y, z, half, { speed = 1.4, slant = 0.2, on = 1 } = {}) { c.set(id, [x, y, z, speed, half[0], half[1], half[2], slant, 0, 0, 0, 0]); c.show(id, on); } };
}
export function sea(c, { weight = 1, warm = 0.02, size = 1 } = {}) {
  const id = add(c, field(1), KIND.sea, { weight, warm, size });
  return { to(x, y, z, half, { rough = 1, part = null } = {}) { c.set(id, [x, y, z, 0, half[0], rough, half[1], 0, ...(part || [0, 0, 0]), 0]); c.show(id, 1); } };
}
export function ground(c, { weight = 0.28, warm = 0.8, size = 0.8 } = {}) {
  const id = add(c, field(1), KIND.ground, { weight, warm, size });
  return { to(x, z, half, y = 0) { c.set(id, [x, y, z, 0, half[0], 0, half[1], 0, 0, 0, 0, 0]); c.show(id, 1); } };
}

// a thing in flight and the dotted trail behind it
const dart = (long, fat, tail, dots) => Object.assign((i, n) => {
  const head = Math.ceil(n * (tail ? 0.45 : 1));
  const a = i * 2.399963;
  if (i < head) {
    const u = (i + 0.5) / head;
    const y = 1 - 2 * u;
    return long > fat * 3 ? [u * long, fat, 0, 0, cos(a), sin(a)] : [0, fat, 0, cos(a) * Math.sqrt(1 - y * y), y, sin(a) * Math.sqrt(1 - y * y)];
  }
  const u = (i - head + 1) / (n - head);
  return [long + u * tail, 0.001, u, 0, cos(a), sin(a)];
}, { area: dots });
export const MISSILE = {
  spear: { long: 0.13, fat: 0.0025, tail: 0, dots: 0.006 },
  arrow: { long: 0.075, fat: 0.0015, tail: 0.09, dots: 0.002, size: 0.72 },
  stone: { long: 0.02, fat: 0.026, tail: 0.26, dots: 0.016 },
  pot: { long: 0.02, fat: 0.022, tail: 0.42, dots: 0.022, glow: 0.4 },
  shot: { long: 0.02, fat: 0.015, tail: 0.3, dots: 0.012, glow: 0.25 },
  ball: { long: 0.04, fat: 0.003, tail: 0.1, dots: 0.003, glow: 0.6 },
};
export function missile(c, { kind = 'arrow', warm = 1 } = {}) {
  const k = MISSILE[kind];
  const id = add(c, dart(k.long, k.fat, k.tail, k.dots), KIND.shot, { warm, glow: k.glow ?? 0.1, weight: 1, size: k.size ?? 1 });
  return {
    /** u: 0 leaves, 1 lands. Past 1 it stays where it fell for a while. */
    to(a, b, u, high) {
      const far = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * (1 + (high / Math.max(0.2, Math.hypot(b[0] - a[0], b[2] - a[2]))) * 1.2);
      c.set(id, [...a, min(u, 1), ...b, high, far, 0, 0, 0]);
      c.show(id, u > 0 ? 1 - ease((u - 1.6) * 2) : 0);
    },
  };
}
export const place = (a, ry, rz, rx, s = 1) => M.make(a[0], a[1], a[2], ry, rz, rx, s);
