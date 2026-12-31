// What the 3D statue does. e = the engine, s = what this picture remembers, dt = seconds since the last picture.
import { FLOOR } from './engine.js';

const TOP = 0.97; // tip of the sword
const clamp = (x, lo = 0, hi = 1) => Math.min(Math.max(x, lo), hi);
const ease = (x) => x * x * (3 - 2 * x);
const part = (x, from, to) => ease(clamp((x - from) / (to - from)));
const height = (k) => FLOOR - 0.02 + (TOP - FLOOR + 0.04) * k;

// First screen: one statue goes through the whole trade. s.stage is 0 scan, 1 sculpt, 2 print, 3 cast, 4 install,
// and s.u runs from 0 to 1 inside each stage. In the last stage the statue gives way to the film of the real one.
export function forge(e, s, dt) {
  const { stage: g, u } = s;
  s.yaw += dt * (s.still ? 0 : 0.3);
  const yaw = s.yaw + (s.lean || 0) * 0.25;
  const light = [-0.4 + (s.lean || 0) * 0.6, 0.64 - (s.leanY || 0) * 0.3, 0.65];
  const gone = g === 4 ? part(u, 0, 0.16) : 0;
  e.camera({ tilt: 0.09 + (s.leanY || 0) * 0.05, zoom: 5.1, y: 0.03 });
  if (gone < 1) e.ring({ yaw, light: 1.1 * (1 - gone), dark: 0.6 * (1 - gone) });
  const both = (look) => {
    e.statue({ yaw, light, shine: 0.9, ...look, mirror: 0.22 * (look.fade ?? 1) });
    e.statue({ yaw, light, shine: 0.9, ...look });
  };

  if (g === 0) {
    e.dots({ yaw, gather: 0.3 + 0.7 * part(u, 0, 0.5), time: s.time, shade: 1.5, size: 11 });
    e.wires({ yaw, shade: 0.34 * part(u, 0.5, 0.9) });
  } else if (g === 1) {
    const k = part(u, 0.02, 0.72);
    both({ below: 'clay', printTo: k < 1 ? height(k) : 9, printGlow: 0.8, shine: 0.3, light: [light[0] * 1.6, light[1], 0.35] });
    e.dots({ yaw, time: s.time, shade: 0.5 * (1 - k) ** 2, size: 9 });
    e.wires({ yaw, shade: 0.16 * (1 - part(u, 0.55, 0.9)) + 0.03 });
  } else if (g === 2) {
    const k = clamp((u - 0.02) / 0.64);
    const open = 1 - part(u, 0.7, 0.92);
    both({ below: 'white', printTo: k < 1 ? height(k) : 9, printGlow: 1.3, layers: 0.9 * (0.35 + open * 0.65), apart: open * 0.13, tint: open * 0.75 });
    e.wires({ yaw, shade: 0.12 * (1 - k) });
  } else if (g === 3) {
    const k = part(u, 0.02, 0.6);
    both({ below: 'bronze', above: 'white', line: k < 1 ? height(k) : 9, lineGlow: 1.4 });
    if (k < 1) e.dots({ yaw, blow: 0.1 + k * 0.5, time: s.time, shade: 0.6 * Math.sin(k * Math.PI), size: 7 });
  } else if (gone < 1) {
    both({ below: 'bronze', fade: 1 - gone });
    e.dots({ yaw, blow: gone, time: s.time, shade: 0.8 * (1 - gone), size: 8 });
  }
  if (gone < 1) e.dust({ time: s.time, amount: 0.8 * (1 - gone), size: 12 });
}

// Copies from one mould: from 1 statue to 1,000 as s.target goes from 0 to 1.
export function army(e, s, dt) {
  s.progress = (s.progress || 0) + (clamp(s.target || 0) - (s.progress || 0)) * (1 - Math.exp(-dt * 5));
  const k = ease(s.progress);
  s.count = Math.max(1, Math.round(k ** 1.6 * 1000));
  e.camera({ tilt: 0.12 + k * 0.26, dist: 5.4 + k * 13.6, zoom: 4.3 - k * 0.5, aim: 0.05 + k * 0.2, y: -0.1 - k * 0.5 });
  e.army({ count: s.count, time: s.time, size: 0.92, turn: 0.4 + (s.lean || 0) * 0.3 + Math.sin(s.time * 0.25) * 0.15, finish: 'bronze', fog: [0.13, 0.07, 0.045] });
  e.dust({ time: s.time, amount: 0.7, size: 11 });
}
