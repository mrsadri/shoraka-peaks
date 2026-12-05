// Golden tree drawn inside the arch of the closing call-to-action, lit by a lamp that follows the pointer.
import { $, reduced } from "../lib/dom.js";

export function drawTree() {
  const svg = $("#tree"), arch = $("#arch"), section = $("#cta");
  const f = (v) => (Math.round(v * 10) / 10).toString();
  const cubic = (a, b, c, d) => (t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
  const tan = (fn, t) => { const a = fn(Math.max(0, t - 0.01)), b = fn(Math.min(1, t + 0.01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const from = (fn, t, c1, c2, end) => { const s0 = fn(t); return cubic(s0, [s0[0] + c1[0], s0[1] + c1[1]], [end[0] + c2[0], end[1] + c2[1]], end); };
  const trunk = cubic([256, 472], [234, 404], [272, 318], [257, 168]);
  const b1 = from(trunk, 0.36, [-24, -6], [26, 26], [174, 320]);
  const b2 = from(trunk, 0.27, [26, -4], [-28, 30], [356, 314]);
  const b3 = from(trunk, 0.6, [-14, -10], [18, 22], [198, 234]);
  const b4 = from(trunk, 0.7, [14, -8], [-14, 22], [322, 204]);
  const t1 = from(b2, 0.5, [4, -14], [-6, 16], [318, 262]);
  const t2 = from(b1, 0.55, [-2, -14], [6, 16], [218, 276]);
  const LIMBS = [[trunk, 14, 4, 10], [b1, 6.8, 2.2], [b2, 7.2, 2.2], [b3, 5.2, 1.9], [b4, 4.8, 1.8], [t1, 3.4, 1.6], [t2, 3.2, 1.6]];
  const LEAVES = [[trunk, 1, 0, 46], [trunk, 0.86, 1, 40], [trunk, 0.77, -1, 38], [b1, 1, 0, 42], [b1, 0.42, 1, 36], [b1, 0.75, -1, 38],
    [b2, 1, 0, 42], [b2, 0.4, -1, 36], [b2, 0.74, 1, 38], [b3, 1, 0, 38], [b3, 0.55, 1, 34], [b3, 0.25, -1, 30],
    [b4, 1, 0, 38], [b4, 0.5, -1, 34], [b4, 0.2, 1, 30], [t1, 1, 0, 34], [t2, 1, 0, 34]];
  const limb = ([fn, w0, w1, flare = 0]) => {
    const N = 28, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = fn(t), [dx, dy] = tan(fn, t), w = (w0 + (w1 - w0) * t + flare * Math.pow(1 - t, 8)) / 2;
      L.push(f(p[0] - dy * w) + " " + f(p[1] + dx * w)); R.push(f(p[0] + dy * w) + " " + f(p[1] - dx * w));
    }
    const e = fn(1);
    return `<path d="M${L.join("L")}L${R.reverse().join("L")}Z"/><circle cx="${f(e[0])}" cy="${f(e[1])}" r="${f(w1 / 2)}"/>`;
  };
  const leaf = ([fn, t, side, L0]) => {
    const L = L0 * 1.2;
    const p = fn(t), [dx, dy] = tan(fn, t), a = Math.atan2(dy, dx) + side * 0.95, W = L * 0.46;
    const lit = -0.35 * Math.sin(a) + Math.cos(a) > 0;
    const up = `M0 0C${f(L * 0.22)} ${f(-W)} ${f(L * 0.68)} ${f(-W * 0.86)} ${f(L)} 0Z`, dn = `M0 0C${f(L * 0.22)} ${f(W)} ${f(L * 0.68)} ${f(W * 0.86)} ${f(L)} 0Z`;
    const d = Math.round(700 + ((472 - p[1]) / 300) * 1000);
    return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a * 57.2958)})"><g class="lf" style="--d:${d}"><path d="${up}" fill="url(#${lit ? "lfL" : "lfD"})"/><path d="${dn}" fill="url(#${lit ? "lfD" : "lfL"})"/><path class="rib" d="M${f(L * 0.05)} 0Q${f(L * 0.5)} ${f(-W * 0.08)} ${f(L * 0.9)} 0"/></g></g>`;
  };
  const body = `<g fill="url(#bark)">${LIMBS.map(limb).join("")}</g>${LEAVES.map(leaf).join("")}`;
  svg.innerHTML = `<defs>
    <linearGradient id="bark" gradientUnits="userSpaceOnUse" x1="226" y1="0" x2="292" y2="0"><stop offset="0" stop-color="#D6BF98"/><stop offset="1" stop-color="#AE8F64"/></linearGradient>
    <linearGradient id="lfL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E6B24E"/><stop offset="1" stop-color="#F3CC6E"/></linearGradient>
    <linearGradient id="lfD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C98F33"/><stop offset="1" stop-color="#DCA847"/></linearGradient>
    <filter id="tsh" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="matrix" values="0 0 0 0 .42  0 0 0 0 .3  0 0 0 0 .16  0 0 0 .3 0"/><feGaussianBlur stdDeviation="4.5"/></filter>
    <filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <g class="grow">
    <ellipse cx="260" cy="472" rx="44" ry="5" fill="rgba(110,80,40,.3)" filter="url(#soft)"/>
    <g transform="translate(258 472) scale(1.1) translate(-258 -472)"><g class="shadow"><g filter="url(#tsh)"><g class="sw">${body}</g></g></g>
    <g class="sw">${body}</g></g>
  </g>`;
  if (reduced) return;
  section.addEventListener("pointermove", (e) => { const r = arch.getBoundingClientRect(); arch.style.setProperty("--lx", Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)).toFixed(3)); });
  section.addEventListener("pointerleave", () => arch.style.setProperty("--lx", "0"));
}
