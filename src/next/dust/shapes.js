// Dots spread evenly over simple solids, each knowing which way its bit of surface faces.
// Every shape is (i, n) => [x, y, z, nx, ny, nz] for dot i of n, with an `area` to share dots out by.
const GOLD = 2.399963;
const R2A = 0.7548776662;
const R2B = 0.5698402909;
const fr = (x) => x - Math.floor(x);
const shape = (area, fn) => Object.assign(fn, { area });
const unit = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };

export const ball = (cx, cy, cz, rx, ry = rx, rz = rx) => shape(4 * Math.PI * ((rx * ry + ry * rz + rz * rx) / 3), (i, n) => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const x = Math.cos(i * GOLD) * r;
  const z = Math.sin(i * GOLD) * r;
  return [cx + x * rx, cy + y * ry, cz + z * rz, ...unit(x / rx, y / ry, z / rz)];
});

/** A limb or a mast: from a to b, thickness ra to rb. */
export function limb(a, b, ra, rb = ra, flat = 1) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const len = Math.hypot(...d);
  const w = unit(...d);
  const u = Math.abs(w[1]) > 0.9 ? unit(0, w[2], -w[1]) : unit(w[2], 0, -w[0]);
  const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
  return shape(Math.PI * (ra + rb) * len, (i, n) => {
    const h = (i + 0.5) / n;
    const c = Math.cos(i * GOLD);
    const s = Math.sin(i * GOLD) * flat;
    const r = (ra + (rb - ra) * h) * (0.75 + 0.25 * Math.sqrt(Math.max(0, 1 - (2 * h - 1) ** 6)));
    const nn = [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s];
    return [a[0] + d[0] * h + nn[0] * r, a[1] + d[1] * h + nn[1] * r, a[2] + d[2] * h + nn[2] * r, ...unit(...nn)];
  });
}

/** A line of dots, through as many points as it is given, facing `n`. */
export function line(pts, n = [0, 0.4, 0.9], weight = 0.018) {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2]));
  const len = seg.reduce((a, b) => a + b, 0);
  const face = unit(...n);
  return shape(len * weight, (i, m) => {
    let at = ((i + 0.5) / m) * len;
    let k = 0;
    while (k < seg.length - 1 && at > seg[k]) at -= seg[k++];
    const f = at / seg[k];
    return [0, 1, 2].map((j) => pts[k][j] + (pts[k + 1][j] - pts[k][j]) * f).concat(face);
  });
}
export const curve = (fn, steps = 14, n, weight) => line(Array.from({ length: steps + 1 }, (_, i) => fn(i / steps)), n, weight);

/** A round shield, bulging along +x. */
export const disc = (cx, cy, cz, r, bulge = 0.3) => shape(Math.PI * r * r * 1.5, (i, n) => {
  const q = Math.sqrt((i + 0.5) / n);
  const y = Math.cos(i * GOLD) * q;
  const z = Math.sin(i * GOLD) * q;
  return [cx + (1 - q * q) * r * bulge, cy + y * r, cz + z * r, ...unit(1, y * bulge * 2, z * bulge * 2)];
});

/** A flat or curved panel facing +x: tall shields, sails. `cut(y, z)` in -1..1 may trim it. */
export const panel = (cx, cy, cz, h, w, bend = 0.4, cut = null) => shape(h * w * 1.3, (i, n) => {
  let y = 0;
  let z = 0;
  for (let k = 0, j = i; k < 6; k++, j += n) {
    y = fr(0.5 + j * R2A) * 2 - 1;
    z = fr(0.5 + j * R2B) * 2 - 1;
    if (!cut || cut(y, z)) break;
  }
  return [cx - z * z * w * bend * 0.5, cy + (y * h) / 2, cz + (z * w) / 2, ...unit(1, 0, z * bend * 2)];
});

/** A box standing on y0. The bottom gets no dots. */
export function box(cx, y0, cz, w, h, d) {
  const faces = [
    [w * h, (a, b) => [a * w, b * h, d / 2, 0, 0, 1]], [w * h, (a, b) => [a * w, b * h, -d / 2, 0, 0, -1]],
    [d * h, (a, b) => [w / 2, b * h, a * d, 1, 0, 0]], [d * h, (a, b) => [-w / 2, b * h, a * d, -1, 0, 0]],
    [w * d, (a, b) => [a * w, h, (b - 0.5) * d, 0, 1, 0]],
  ];
  const area = faces.reduce((s, f) => s + f[0], 0);
  return shape(area, (i, n) => {
    let at = fr((i + 0.5) * 0.618034) * area;
    const f = faces.find((g) => (at -= g[0]) <= 0) || faces[4];
    const p = f[1](fr(0.5 + i * R2A) - 0.5, fr(0.5 + i * R2B));
    return [cx + p[0], y0 + p[1], cz + p[2], p[3], p[4], p[5]];
  });
}

/** Anything turned on a lathe: radius(h) for h in 0..1, from y0 up by `tall`. */
export const lathe = (cx, y0, cz, tall, radius, area, rough = 0) => shape(area, (i, n) => {
  const h = 1 - Math.sqrt(1 - ((i + 0.5) / n) * 0.985);
  const a = i * GOLD;
  const r = radius(h) * (1 + rough * (Math.sin(a * 7) + Math.sin(a * 13 + h * 9) * 0.6));
  const slope = (radius(h + 0.02) - radius(h - 0.02)) / (0.04 * tall);
  return [cx + Math.cos(a) * r, y0 + h * tall, cz + Math.sin(a) * r, ...unit(Math.cos(a), -slope, Math.sin(a))];
});

/** A hull along x. half(u) is its half-width and keel(u) its lowest point, for u in -1..1 stern to bow. */
export const hull = (len, half, keel, rail, area) => shape(area, (i, n) => {
  const u = fr(0.5 + i * R2A) * 2 - 1;
  const v = fr(0.5 + i * R2B);
  const side = i % 2 ? 1 : -1;
  const y = keel(u) + (rail(u) - keel(u)) * v;
  const w = half(u) * Math.sqrt(v) * side;
  const taper = (half(Math.min(1, u + 0.05)) - half(Math.max(-1, u - 0.05))) / (0.1 * (len / 2));
  return [(u * len) / 2, y, w, ...unit(-taper, -0.45 * (1 - v), side)];
});

/** Dots over a patch of ground or sea, -1..1 each way. */
export const field = (area) => shape(area, (i) => [fr(0.5 + i * R2A) * 2 - 1, 0, fr(0.5 + i * R2B) * 2 - 1, 0, 1, 0]);
/** Dots flung every way, for smoke, sparks and rain. x, z: where in the source; the facing is the way it is thrown. */
export const spray = (area) => shape(area, (i, n) => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  return [fr(0.5 + i * R2A) * 2 - 1, fr(i * 0.618034), fr(0.5 + i * R2B) * 2 - 1, Math.cos(i * GOLD) * r, y, Math.sin(i * GOLD) * r];
});
