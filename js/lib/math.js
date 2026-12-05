// Small math helpers for motion and generative drawings.

/** Seeded PRNG (mulberry32-style), so generated ridges and plants look the same on every visit. */
export function rng(seed) {
  let a = (seed | 0) ^ 0x9e3779b9;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const ease = (t) => { const c = clamp(t); return 1 - Math.pow(1 - c, 4); };
