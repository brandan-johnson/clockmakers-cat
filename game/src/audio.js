// Tiny synthesized sounds (no audio files): clicks with weight, a lock's clunk, dawn chimes.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type = "sine", gain = 0.12, when = 0, slideTo = null) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  click: () => tone(660, 0.07, "triangle", 0.08),
  dial: () => { tone(220, 0.09, "square", 0.05); tone(1180, 0.05, "triangle", 0.06, 0.02); },
  pickup: () => { tone(880, 0.12, "sine", 0.1); tone(1320, 0.16, "sine", 0.09, 0.08); },
  unlock: () => { tone(160, 0.18, "square", 0.09); tone(523, 0.2, "triangle", 0.12, 0.1); tone(784, 0.28, "triangle", 0.12, 0.2); },
  buzz: () => tone(140, 0.28, "sawtooth", 0.07, 0, 110),
  meow: () => tone(620, 0.32, "sine", 0.09, 0, 920),
  dawn: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.5, "triangle", 0.11, i * 0.13)),
};
