// Canvas artwork for the board: styled cut-outs, placeholders and text.

const SERIF = '"Cormorant Garamond", Georgia, serif';

function make(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  return c;
}

/** Trim a cut-out to the part that is actually painted, so the figure is centred on its lane and
 *  label rather than on the empty paper around it. */
function trimAlpha(img) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const S = 256;
  const k = Math.min(1, S / Math.max(iw, ih));
  const w = Math.max(1, Math.round(iw * k));
  const h = Math.max(1, Math.round(ih * k));
  const c = make(w, h);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, w, h);
  let data;
  try { data = x.getImageData(0, 0, w, h).data; } catch { return img; }
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let i = 0; i < w; i++) {
      if (data[(y * w + i) * 4 + 3] > 24) {
        if (i < x0) x0 = i;
        if (i > x1) x1 = i;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return img;
  const sx = Math.max(0, Math.floor((x0 - 1) / k));
  const sy = Math.max(0, Math.floor((y0 - 1) / k));
  const sw = Math.min(iw, Math.ceil((x1 + 2) / k)) - sx;
  const sh = Math.min(ih, Math.ceil((y1 + 2) / k)) - sy;
  if (sw >= iw * 0.97 && sh >= ih * 0.97) return img;
  const out = make(sw, sh);
  out.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  out.naturalWidth = sw;
  out.naturalHeight = sh;
  return out;
}

function silhouette(img, w, h, color) {
  const c = make(w, h);
  const x = c.getContext('2d');
  x.drawImage(img, 0, 0, w, h);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = color;
  x.fillRect(0, 0, w, h);
  return c;
}

/** A soft white glow the shape of the scene, drawn on a canvas the size of the scene's own,
 * so the site can tint it with the lane's colour and lay it behind. */
function haloFrom(W, H, draw) {
  const c = make(W, H);
  const x = c.getContext('2d');
  x.filter = 'blur(22px)';
  draw(x);
  x.filter = 'blur(10px)';
  draw(x);
  x.filter = 'none';
  // fade to nothing before the canvas edge, so the glow never ends in a hard box
  const m = make(W, H);
  const mx = m.getContext('2d');
  const e = Math.min(36, W / 4, H / 4);
  mx.filter = `blur(${Math.round(e / 2)}px)`;
  mx.fillStyle = '#fff';
  mx.fillRect(e, e, W - 2 * e, H - 2 * e);
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(m, 0, 0);
  return c;
}

/** Make a shape mask solid: faint leftover haze in a cut-out's transparent area is dropped,
 *  so the glow follows the figure and not the rectangle of the original picture. */
function solidify(c) {
  const x = c.getContext('2d', { willReadFrequently: true });
  let img;
  try { img = x.getImageData(0, 0, c.width, c.height); } catch { return c; }
  const d = img.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0;
  x.putImageData(img, 0, 0);
  return c;
}

function drawSpaced(ctx, text, cx, y, spacing) {
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let x = cx - total / 2;
  ctx.textAlign = 'left';
  chars.forEach((ch, i) => {
    ctx.fillText(ch, x, y);
    x += widths[i] + spacing;
  });
  return total;
}

function measureSpaced(ctx, text, spacing) {
  const chars = [...text];
  return chars.reduce((a, ch) => a + ctx.measureText(ch).width, 0) + spacing * (chars.length - 1);
}

function wrap(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function caption(ctx, ev, lane, cx, top, maxW) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 14;
  ctx.textBaseline = 'top';
  ctx.font = `700 54px ${SERIF}`;
  ctx.fillStyle = '#fff6e4';
  const lines = wrap(ctx, ev.title, maxW).slice(0, 2);
  lines.forEach((l, i) => drawSpaced(ctx, l, cx, top + i * 54, 0.5));
  ctx.font = `italic 500 34px ${SERIF}`;
  ctx.fillStyle = lane.glow;
  drawSpaced(ctx, ev.date, cx, top + lines.length * 54 + 6, 0.5);
  ctx.restore();
  return lines.length * 54 + 40;
}

/**
 * A cut-out painting, styled like gilded paper: a soft cast shadow, a thin gold edge
 * and a gentle varnish. The title is drawn separately (see buildCaptionTexture).
 * Returns the canvas and where the figure's feet sit (footY, from the bottom)
 * and how much of the canvas height the figure fills (figFrac).
 */
export function buildEventTexture(img, ev, lane, { soft = false, framed = false, crop = null } = {}) {
  if (framed) return buildFramedTexture(img, lane, crop);
  img = trimAlpha(img);
  const MAX = 640;
  const k = Math.min(MAX / img.naturalWidth, MAX / img.naturalHeight);
  const fw = Math.round(img.naturalWidth * k);
  const fh = Math.round(img.naturalHeight * k);
  const pad = 40;
  const W = fw + pad * 2;
  const H = pad + fh + 36;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const fx = pad;
  const fy = pad;

  // contact shadow where it stands on the floor
  ctx.save();
  ctx.translate(W / 2, fy + fh);
  ctx.scale(1, 0.12);
  const sh = ctx.createRadialGradient(0, 0, 0, 0, 0, fw * 0.5);
  sh.addColorStop(0, 'rgba(0,0,0,0.55)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(0, 0, fw * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // cut paper casts a soft dark shadow, slightly down and right
  ctx.save();
  ctx.filter = 'blur(12px)';
  ctx.drawImage(silhouette(img, fw, fh, 'rgba(0,0,0,0.7)'), fx + 6, fy + 10);
  ctx.restore();

  // a faint wash of the lane's pigment hugging the edge (feathered scenes get no edge at all)
  if (!soft) {
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.globalAlpha = 0.55;
    ctx.drawImage(silhouette(img, fw, fh, lane.glow), fx, fy);
    ctx.restore();

    // gilded edge, a hairline
    const gold = solidify(silhouette(img, fw, fh, '#e6c27a'));
    const r = 2.5;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
      ctx.drawImage(gold, fx + Math.cos(a) * r, fy + Math.sin(a) * r);
    }
  }

  // the painting itself, under a warm varnish
  const fig = make(fw, fh);
  const gx = fig.getContext('2d');
  gx.filter = 'saturate(1.06) contrast(1.07)';
  gx.drawImage(img, 0, 0, fw, fh);
  gx.filter = 'none';
  gx.globalCompositeOperation = 'source-atop';
  const lg = gx.createLinearGradient(0, 0, fw, fh);
  lg.addColorStop(0, 'rgba(255,214,150,0.12)');
  lg.addColorStop(0.55, 'rgba(255,214,150,0)');
  lg.addColorStop(1, 'rgba(30,18,8,0.14)');
  gx.fillStyle = lg;
  gx.fillRect(0, 0, fw, fh);
  ctx.drawImage(fig, fx, fy);

  const white = solidify(silhouette(img, fw, fh, '#fff'));
  const halo = haloFrom(W, H, (x) => x.drawImage(white, fx, fy));
  return { canvas: c, halo, footY: 1 - (fy + fh) / H, figFrac: fh / H, figAspect: fw / fh };
}

/**
 * A painting that can't be cut out cleanly is shown whole instead, mounted like a leaf from
 * an album: a band of the lane's pigment, a gilded hairline, and a shadow on the floor.
 */
function buildFramedTexture(img, lane, crop) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const [sx, sy, sw, sh] = crop ? [crop[0] * iw, crop[1] * ih, crop[2] * iw, crop[3] * ih] : [0, 0, iw, ih];
  const MAX = 620;
  const k = Math.min(MAX / sw, MAX / sh);
  const fw = Math.round(sw * k);
  const fh = Math.round(sh * k);
  const mount = 9; // pigment band
  const pad = 44;
  const ow = fw + mount * 2;
  const oh = fh + mount * 2;
  const W = ow + pad * 2;
  const H = pad + oh + 40;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const ox = pad;
  const oy = pad;

  // contact shadow where it stands on the floor
  ctx.save();
  ctx.translate(W / 2, oy + oh);
  ctx.scale(1, 0.12);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ow * 0.55);
  g.addColorStop(0, 'rgba(0,0,0,0.6)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, ow * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // cast shadow, down and right like the cut-outs
  ctx.save();
  ctx.filter = 'blur(14px)';
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(ox + 7, oy + 12, ow, oh);
  ctx.restore();

  // the mount: the lane's pigment, darkened at the edges
  ctx.fillStyle = lane.color;
  ctx.fillRect(ox, oy, ow, oh);
  const mg = ctx.createLinearGradient(ox, oy, ox + ow, oy + oh);
  mg.addColorStop(0, 'rgba(255,230,190,0.18)');
  mg.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = mg;
  ctx.fillRect(ox, oy, ow, oh);

  // the painting, under the same warm varnish as the cut-outs
  const fx = ox + mount;
  const fy = oy + mount;
  ctx.save();
  ctx.filter = 'saturate(1.06) contrast(1.07)';
  ctx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh);
  ctx.restore();
  const lg = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh);
  lg.addColorStop(0, 'rgba(255,214,150,0.12)');
  lg.addColorStop(0.55, 'rgba(255,214,150,0)');
  lg.addColorStop(1, 'rgba(30,18,8,0.14)');
  ctx.fillStyle = lg;
  ctx.fillRect(fx, fy, fw, fh);

  // gilded hairlines: one round the painting, one round the mount
  ctx.strokeStyle = '#e6c27a';
  ctx.lineWidth = 2;
  ctx.strokeRect(fx - 1, fy - 1, fw + 2, fh + 2);
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(ox + 0.75, oy + 0.75, ow - 1.5, oh - 1.5);
  ctx.globalAlpha = 1;

  const halo = haloFrom(W, H, (x) => { x.fillStyle = '#fff'; x.fillRect(ox, oy, ow, oh); });
  return { canvas: c, halo, footY: 1 - (oy + oh) / H, figFrac: oh / H, figAspect: ow / oh };
}

/** A scene's title and date, drawn once and shown near the now line at a fixed screen size. */
export function buildCaptionTexture(ev, lane) {
  const m = make(4, 4).getContext('2d');
  m.font = `700 54px ${SERIF}`;
  const lines = wrap(m, ev.title, 760).slice(0, 2);
  const textW = Math.max(...lines.map((l) => measureSpaced(m, l, 0.5)));
  const c = make(800, lines.length * 54 + 60);
  caption(c.getContext('2d'), ev, lane, 400, 4, 760);
  return { canvas: c, textW };
}

/** Shown until a painting's cut-out has been made: a glowing seal with the title. */
export function buildPlaceholderTexture(ev, lane) {
  const W = 600;
  const S = 360;
  const pad = 70;
  const H = pad + S + 36;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const cx = W / 2;
  const cy = pad + S / 2;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S / 2);
  g.addColorStop(0, lane.glow);
  g.addColorStop(0.55, lane.color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(230,194,122,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  return { canvas: c, footY: 1 - (pad + S) / H, figFrac: S / H, figAspect: 1 };
}

/** Text drawn on a transparent canvas, with optional letter-spacing and a sub-line. */
export function textCanvas(text, { font, color, letterSpacing = 0, sub, subFont, subColor }) {
  const m = make(4, 4).getContext('2d');
  m.font = font;
  const size = parseInt(font.match(/(\d+)px/)[1], 10);
  const tw = measureSpaced(m, text, letterSpacing);
  let sw = 0;
  let subSize = 0;
  if (sub) {
    m.font = subFont;
    subSize = parseInt(subFont.match(/(\d+)px/)[1], 10);
    sw = measureSpaced(m, sub, 2);
  }
  const W = Math.max(tw, sw) + 40;
  const H = size * 1.25 + (sub ? subSize * 1.8 : 0) + 10;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  ctx.textBaseline = 'top';
  ctx.font = font;
  ctx.fillStyle = color;
  drawSpaced(ctx, text, W / 2, 6, letterSpacing);
  if (sub) {
    ctx.font = subFont;
    ctx.fillStyle = subColor;
    drawSpaced(ctx, sub, W / 2, size * 1.25 + subSize * 0.4, 2);
  }
  return c;
}
