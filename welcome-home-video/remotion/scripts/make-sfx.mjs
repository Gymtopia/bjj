// Procedurally synthesizes the subtle SFX kit (44.1kHz mono 16-bit WAV).
// No third-party samples, so no licensing questions.
import { writeFileSync, mkdirSync } from "node:fs";

const SR = 44100;
const dir = new URL("../public/sfx/", import.meta.url);
mkdirSync(dir, { recursive: true });

const env = (t, a, d) => (t < a ? t / a : Math.exp(-(t - a) / d));
let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

function write(name, dur, fn, gain = 0.8) {
  const n = Math.floor(SR * dur);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let s = fn(t, (x, k) => (lp += k * (x - lp)));
    // 5ms fade-out guard so nothing clicks at the tail
    s *= Math.min(1, (dur - t) / 0.005);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s * gain)) * 32767), 44 + i * 2);
  }
  writeFileSync(new URL(name, dir), buf);
}

const sine = (f, t) => Math.sin(2 * Math.PI * f * t);

write("ping.wav", 0.35, (t) => (sine(1760, t) + 0.4 * sine(2640, t)) * env(t, 0.002, 0.07), 0.35);
write("stop.wav", 0.4, (t, lpf) => (lpf(noise(), 0.08) * 1.5 + sine(70, t)) * env(t, 0.001, 0.06), 0.9);
write("whoosh.wav", 0.7, (t, lpf) => lpf(noise(), 0.02 + 0.25 * Math.sin(Math.PI * t / 0.7)) * Math.sin(Math.PI * t / 0.7) ** 2 * 2.2, 0.7);
write("click.wav", 0.12, (t, lpf) => (lpf(noise(), 0.4) + sine(1200, t)) * env(t, 0.0005, 0.012), 0.6);
write("tap.wav", 0.15, (t) => (sine(900, t) + 0.5 * sine(450, t)) * env(t, 0.001, 0.02), 0.6);
write("chime.wav", 1.2, (t) => (sine(1318.5, t) + 0.6 * sine(1975.5, t) + 0.3 * sine(2637, t)) * env(t, 0.004, 0.35), 0.28);
write("tick.wav", 0.18, (t) => sine(2200, t) * env(t, 0.001, 0.03), 0.35);
write("rise.wav", 0.9, (t) => sine(440 * Math.pow(2, t / 0.9), t) * Math.sin(Math.PI * t / 0.9) * 0.8, 0.35);
write("blip.wav", 0.4, (t) => (t < 0.12 ? sine(1046.5, t) : sine(1568, t)) * env(t % 0.12, 0.002, 0.05), 0.4);
write("settle.wav", 2.2, (t, lpf) => (sine(55, t) * 1.2 + sine(110, t) * 0.5 + lpf(noise(), 0.01)) * env(t, 0.01, 0.6), 0.8);
console.log("sfx written");
