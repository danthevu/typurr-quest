// Tiny synthesized sound effects (no audio files needed).
let ctx = null;
let enabled = true;

export function setSound(on) { enabled = on; }

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'square', vol = 0.05, to = null, delay = 0 } = {}) {
  const a = ac(), t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

function noise(dur, { vol = 0.08, filter = 'highpass', freq = 1500, delay = 0 } = {}) {
  const a = ac(), t = a.currentTime + delay;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = filter; f.frequency.value = freq;
  const g = a.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(a.destination);
  src.start(t);
}

function meow(pitch = 1, delay = 0) {
  const a = ac(), t = a.currentTime + delay;
  const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(420 * pitch, t);
  o.frequency.linearRampToValueAtTime(720 * pitch, t + 0.12);
  o.frequency.linearRampToValueAtTime(480 * pitch, t + 0.42);
  f.type = 'bandpass'; f.Q.value = 3;
  f.frequency.setValueAtTime(700, t);
  f.frequency.linearRampToValueAtTime(1900, t + 0.14);
  f.frequency.linearRampToValueAtTime(800, t + 0.42);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.12, t + 0.05);
  g.gain.linearRampToValueAtTime(0.08, t + 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  o.connect(f).connect(g).connect(a.destination);
  o.start(t); o.stop(t + 0.5);
}

const run = fn => (...args) => { if (!enabled) return; try { fn(...args); } catch { /* audio not available */ } };

export const sfx = {
  key: run(() => tone(900 + Math.random() * 300, 0.025, { vol: 0.012 })),
  error: run(() => tone(160, 0.14, { type: 'sawtooth', vol: 0.04, to: 90 })),
  hit: run(() => { noise(0.07, { vol: 0.06 }); tone(320, 0.08, { vol: 0.03, to: 140 }); }),
  crit: run(() => { noise(0.1, { vol: 0.08 }); tone(660, 0.12, { vol: 0.04, to: 1320 }); }),
  hurt: run(() => { noise(0.18, { vol: 0.07, freq: 3000 }); tone(220, 0.15, { type: 'triangle', vol: 0.05, to: 110 }); }),
  block: run(() => tone(1200, 0.08, { type: 'triangle', vol: 0.05 })),
  meow: run((p = 1) => meow(p)),
  coin: run(() => { tone(988, 0.08, { vol: 0.04 }); tone(1319, 0.18, { vol: 0.04, delay: 0.08 }); }),
  heal: run(() => [523, 659, 784].forEach((f, i) => tone(f, 0.15, { type: 'triangle', vol: 0.05, delay: i * 0.07 }))),
  victory: run(() => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, { vol: 0.045, delay: i * 0.1 })); meow(1.1, 0.5); }),
  levelup: run(() => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.14, { type: 'triangle', vol: 0.06, delay: i * 0.07 }))),
  unlock: run(() => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.25, { type: 'sine', vol: 0.07, delay: i * 0.09 }))),
  defeat: run(() => { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, { type: 'triangle', vol: 0.05, delay: i * 0.15 })); }),
  click: run(() => tone(660, 0.04, { vol: 0.03 })),
};
