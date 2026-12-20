// Canvas artwork for the board: styled cut-outs, placeholders and text.

const SERIF = '"Cormorant Garamond", Georgia, serif';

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
export function buildEventTexture(img, ev, lane, { soft = false } = {}) {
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
    const gold = silhouette(img, fw, fh, '#e6c27a');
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

  return { canvas: c, footY: 1 - (fy + fh) / H, figFrac: fh / H, figAspect: fw / fh };
}

/** A scene's title and date, drawn once and shown near the now line at a fixed screen size. */
export function buildCaptionTexture(ev, lane) {
  const m = make(4, 4).getContext('2d');
  m.font = `700 54px ${SERIF}`;
  const n = wrap(m, ev.title, 760).slice(0, 2).length;
  const c = make(800, n * 54 + 60);
  caption(c.getContext('2d'), ev, lane, 400, 4, 760);
  return c;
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
