// Canvas artwork for the board: styled cut-outs, placeholders and text.

const SERIF = '"Cormorant Garamond", Georgia, serif';
const SANS = 'Inter, system-ui, sans-serif';

function make(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  return c;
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
  ctx.font = `600 22px ${SANS}`;
  ctx.fillStyle = lane.glow;
  drawSpaced(ctx, ev.date.toUpperCase(), cx, top + lines.length * 54 + 8, 3);
  ctx.restore();
  return lines.length * 54 + 40;
}

/**
 * A cut-out painting, styled: coloured aura, gilded edge, warm grade,
 * a soft reflection on the floor and a caption.
 * Returns the canvas and where the figure's feet sit (footY, from the bottom)
 * and how much of the canvas height the figure fills (figFrac).
 */
export function buildEventTexture(img, ev, lane) {
  const MAX = 620;
  const k = Math.min(MAX / img.naturalWidth, MAX / img.naturalHeight);
  const fw = Math.round(img.naturalWidth * k);
  const fh = Math.round(img.naturalHeight * k);
  const pad = 90;
  const reflH = Math.round(fh * 0.32);
  const capH = 170;
  const W = Math.max(fw + pad * 2, 600);
  const H = pad + fh + Math.max(reflH, capH);
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const fx = (W - fw) / 2;
  const fy = pad;

  // floor shadow
  ctx.save();
  ctx.translate(W / 2, fy + fh);
  ctx.scale(1, 0.16);
  const sh = ctx.createRadialGradient(0, 0, 0, 0, 0, fw * 0.55);
  sh.addColorStop(0, 'rgba(0,0,0,0.6)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(0, 0, fw * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // reflection
  const refl = make(fw, reflH);
  const rx = refl.getContext('2d');
  rx.save();
  rx.translate(0, fh);
  rx.scale(1, -1);
  rx.drawImage(img, 0, 0, fw, fh);
  rx.restore();
  rx.globalCompositeOperation = 'destination-in';
  const rg = rx.createLinearGradient(0, 0, 0, reflH);
  rg.addColorStop(0, 'rgba(0,0,0,0.38)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  rx.fillStyle = rg;
  rx.fillRect(0, 0, fw, reflH);
  ctx.save();
  ctx.filter = 'blur(1.5px)';
  ctx.drawImage(refl, fx, fy + fh + 2);
  ctx.restore();

  // aura
  const aura = silhouette(img, fw, fh, lane.glow);
  ctx.save();
  // backlight behind the figure
  const blR = Math.min(W / 2, (fy + fh) * 0.55) * 0.98;
  const bl = ctx.createRadialGradient(W / 2, fy + fh * 0.5, 0, W / 2, fy + fh * 0.5, blR);
  bl.addColorStop(0, lane.glow + '50');
  bl.addColorStop(1, lane.glow + '00');
  ctx.fillStyle = bl;
  ctx.beginPath();
  ctx.arc(W / 2, fy + fh * 0.5, blR, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = lane.glow;
  ctx.shadowBlur = 64;
  ctx.globalAlpha = 1;
  ctx.drawImage(aura, fx, fy);
  ctx.shadowBlur = 22;
  ctx.drawImage(aura, fx, fy);
  ctx.restore();

  // gilded edge
  const gold = silhouette(img, fw, fh, '#ffe2a0');
  const r = 5;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
    ctx.drawImage(gold, fx + Math.cos(a) * r, fy + Math.sin(a) * r);
  }

  // the painting itself, warmly graded
  const fig = make(fw, fh);
  const gx = fig.getContext('2d');
  gx.filter = 'saturate(1.3) contrast(1.16) brightness(1.06)';
  gx.drawImage(img, 0, 0, fw, fh);
  gx.filter = 'none';
  gx.globalCompositeOperation = 'source-atop';
  const lg = gx.createLinearGradient(0, 0, fw, fh);
  lg.addColorStop(0, 'rgba(255,214,150,0.16)');
  lg.addColorStop(0.55, 'rgba(255,214,150,0)');
  lg.addColorStop(1, 'rgba(40,20,60,0.18)');
  gx.fillStyle = lg;
  gx.fillRect(0, 0, fw, fh);
  ctx.drawImage(fig, fx, fy);

  caption(ctx, ev, lane, W / 2, fy + fh + 22, W - 40);

  return { canvas: c, footY: 1 - (fy + fh) / H, figFrac: fh / H, figAspect: fw / fh };
}

/** Shown until a painting's cut-out has been made: a glowing seal with the title. */
// A whole painting in an arched, gilded frame, for scenes that don't cut out cleanly.
export function buildPlateTexture(img, ev, lane) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const aspect = Math.min(1.3, Math.max(0.78, iw / ih));
  const pw = 620;
  const ph = Math.round(pw / aspect);
  const pad = 90;
  const capH = 170;
  const W = pw + pad * 2;
  const H = pad + ph + capH;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const x = pad;
  const y = pad;
  const a = pw * 0.2;
  const arch = (i) => {
    ctx.beginPath();
    ctx.moveTo(x + i, y + ph - i);
    ctx.lineTo(x + i, y + a);
    ctx.ellipse(x + pw / 2, y + a, pw / 2 - i, a - i, 0, Math.PI, 0);
    ctx.lineTo(x + pw - i, y + ph - i);
    ctx.closePath();
  };
  // lane-coloured aura behind the frame
  ctx.save();
  ctx.shadowColor = lane.glow;
  ctx.shadowBlur = 56;
  arch(0);
  ctx.fillStyle = '#120e0b';
  ctx.fill();
  ctx.restore();
  const crop = ev.painting?.crop;
  const [fx, fy] = ev.painting?.focus || (crop ? [crop[0] + crop[2] / 2, crop[1] + crop[3] / 2] : [0.5, 0.5]);
  const s = Math.max(pw / iw, ph / ih) * (ev.painting?.zoom || 1);
  const dw = iw * s;
  const dh = ih * s;
  const dx = Math.min(x, Math.max(x + pw - dw, x + pw / 2 - fx * dw));
  const dy = Math.min(y, Math.max(y + ph - dh, y + ph / 2 - fy * dh));
  ctx.save();
  arch(0);
  ctx.clip();
  ctx.filter = 'saturate(1.25) contrast(1.14) brightness(1.05)';
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.filter = 'none';
  const v = ctx.createRadialGradient(W / 2, y + ph * 0.55, ph * 0.3, W / 2, y + ph * 0.55, ph * 0.85);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(20,10,0,0.45)');
  ctx.fillStyle = v;
  ctx.fillRect(x, y, pw, ph);
  ctx.restore();
  ctx.strokeStyle = '#e9c27a';
  ctx.lineWidth = 7;
  arch(0);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,226,160,0.55)';
  ctx.lineWidth = 1.5;
  arch(14);
  ctx.stroke();
  caption(ctx, ev, lane, W / 2, y + ph + 22, W - 40);
  return { canvas: c, footY: 1 - (y + ph) / H, figFrac: ph / H, figAspect: pw / ph };
}

export function buildPlaceholderTexture(ev, lane) {
  const W = 600;
  const S = 360;
  const pad = 70;
  const H = pad + S + 150;
  const c = make(W, H);
  const ctx = c.getContext('2d');
  const cx = W / 2;
  const cy = pad + S / 2;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S / 2);
  g.addColorStop(0, lane.glow);
  g.addColorStop(0.55, lane.color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.shadowColor = lane.glow;
  ctx.shadowBlur = 60;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,240,210,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  caption(ctx, ev, lane, cx, pad + S + 22, W - 40);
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
