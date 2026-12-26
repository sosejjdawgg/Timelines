// Each lane is a string, and each scene that passes plucks it.
const NOTES = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0]; // D F G A C D F G

export function createSound(lanes) {
  let ctx = null;
  let out = null;
  let on = false;
  let last = 0;
  const strings = new Map();

  // Karplus–Strong: a burst of noise going round a loop, a little duller each time
  function string(hz) {
    if (strings.has(hz)) return strings.get(hz);
    const rate = ctx.sampleRate;
    const n = Math.round(rate / hz);
    const buf = ctx.createBuffer(1, rate * 2.6, rate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    for (let k = 0; k < 2; k++) for (let i = 1; i < n; i++) d[i] = (d[i] + d[i - 1]) / 2;
    for (let i = n; i < d.length; i++) d[i] = 0.4985 * (d[i - n] + (d[i - n - 1] || 0));
    strings.set(hz, buf);
    return buf;
  }
  function start() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain();
    out.gain.value = 0.55;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.31;
    const back = ctx.createGain();
    back.gain.value = 0.34;
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 1500;
    out.connect(ctx.destination);
    out.connect(echo).connect(soft).connect(back).connect(echo);
    back.connect(ctx.destination);
  }
  return {
    get on() { return on; },
    toggle() {
      on = !on;
      if (on && !ctx) start();
      if (on) ctx.resume();
      else ctx.suspend();
      return on;
    },
    pluck(ev) {
      if (!on || !ctx) return;
      const now = ctx.currentTime;
      if (now - last < 0.045) return; // rushing past centuries is a strum, not a wall of noise
      last = now;
      const lane = lanes.indexOf(ev.lane);
      const src = ctx.createBufferSource();
      src.buffer = string(NOTES[lane % NOTES.length] * (ev.tier === 'major' ? 1 : 2));
      const g = ctx.createGain();
      g.gain.value = ev.tier === 'major' ? 0.7 : 0.32;
      const pan = ctx.createStereoPanner();
      pan.pan.value = (lane / Math.max(1, lanes.length - 1)) * 1.2 - 0.6;
      src.connect(g).connect(pan).connect(out);
      src.start();
    },
  };
}
