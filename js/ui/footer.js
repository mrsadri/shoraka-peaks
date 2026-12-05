// Footer: layered ridges that rise with scroll, and line-drawn wildflowers.
import { $, reduced } from "../lib/dom.js";
import { rng, clamp } from "../lib/math.js";

export function drawFooter() {
  const svg = $("#footRidges"), W = 1440, H = 240;
  const fills = ["#D9CDB4", "#A78F6C", "#5E4B37", "#221B15"];
  let h = "";
  for (let i = 0; i < 4; i++) {
    const r = rng(70 + i * 29);
    const domes = Array.from({ length: 5 }, (_, k) => ({ c: -0.9 + k * 0.45 + r() * 0.25, w: 0.12 + r() * 0.14 + i * 0.03, h: 0.35 + r() * 0.65, p: 1.25 + i * 0.25 }));
    if (i === 0) domes.push({ c: 0.05, w: 0.16, h: 0.92, p: 1.15 });
    const base = 0.56 + i * 0.15, amp = 0.46 - i * 0.09;
    let d = `M0 ${H + 2}`;
    for (let x = 0; x <= W; x += 8) {
      const u = (x - W / 2) / 900;
      let s = 0; for (const o of domes) { const z = Math.abs((u - o.c) / o.w); s += Math.exp(12 * o.h * Math.exp(-Math.pow(z, o.p))); }
      const y = H * (base - amp * (Math.log(s) / 12 + 0.025 * Math.sin(u * 19 + i * 2)));
      d += `L${x} ${Math.max(4, y).toFixed(1)}`;
    }
    d += `L${W} ${H + 2}Z`;
    let snow = "";
    h += `<g style="--dy:${30 + i * 26}px"><path d="${d}" fill="${fills[i]}"/>${snow}</g>`;
  }
  svg.innerHTML = h;
  const foot = $("#foot");
  let raf = 0;
  const upd = () => {
    raf = 0;
    const r = foot.getBoundingClientRect();
    const k = reduced ? 1 : clamp((innerHeight - r.top) / Math.max(1, Math.min(innerHeight, r.height)));
    foot.style.setProperty("--k", k.toFixed(3));
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  upd();
  // wildflower line drawings
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const rnd = rng(3 * 31 + 5), B = 420, count = 9;
  let out = "";
  for (let kk = 0; kk < count; kk++) {
    const x = 70 + (kk + 0.2 + rnd() * 0.6) * (1060 / count), hgt = 150 + rnd() * 230, lean = (rnd() - 0.5) * 110;
    const ax = x, ay = B, bx = x + lean, by = B - hgt, cx = x + lean * 0.1 + (rnd() - 0.5) * 40, cy = B - hgt * 0.55;
    const at = (t) => [(1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx, (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by];
    const tan = (t) => { const dx = 2 * (1 - t) * (cx - ax) + 2 * t * (bx - cx), dy = 2 * (1 - t) * (cy - ay) + 2 * t * (by - cy), l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
    const parts = [];
    const leaves = 2 + Math.floor(rnd() * 3);
    for (let j = 0; j < leaves; j++) {
      const t = 0.14 + j * (0.55 / leaves) + rnd() * 0.05, [px, py] = at(t), [tx, ty] = tan(t), ang = 0.75 * (j % 2 ? 1 : -1);
      const dx = tx * Math.cos(ang) - ty * Math.sin(ang), dy = tx * Math.sin(ang) + ty * Math.cos(ang), len = 26 + rnd() * 30;
      const ex = px + dx * len, ey = py + dy * len, nx = -dy * len * 0.28, ny = dx * len * 0.28, mx = (px + ex) / 2, my = (py + ey) / 2;
      parts.push("M" + f1(px) + " " + f1(py) + "Q" + f1(mx + nx) + " " + f1(my + ny) + " " + f1(ex) + " " + f1(ey) + "Q" + f1(mx - nx) + " " + f1(my - ny) + " " + f1(px) + " " + f1(py));
    }
    const kind = Math.floor(rnd() * 3);
    if (kind === 0) {
      const r = 15 + rnd() * 9, rot = rnd() * 6.28;
      for (let p = 0; p < 6; p++) {
        const a = rot + (p / 6) * 6.2832, ux = Math.cos(a), uy = Math.sin(a), sx = bx + ux * r * 0.22, sy = by + uy * r * 0.22, ex = bx + ux * r, ey = by + uy * r, w = r * 0.42;
        parts.push("M" + f1(sx) + " " + f1(sy) + "C" + f1(sx + ux * r * 0.3 - uy * w) + " " + f1(sy + uy * r * 0.3 + ux * w) + " " + f1(ex - uy * w * 0.6) + " " + f1(ey + ux * w * 0.6) + " " + f1(ex) + " " + f1(ey) + "C" + f1(ex + uy * w * 0.6) + " " + f1(ey - ux * w * 0.6) + " " + f1(sx + ux * r * 0.3 + uy * w) + " " + f1(sy + uy * r * 0.3 - ux * w) + " " + f1(sx) + " " + f1(sy));
      }
    } else if (kind === 1) {
      const r = 16 + rnd() * 8; let d = "";
      for (let p = 0; p < 16; p++) { const a = (p / 16) * 6.2832 + rnd() * 0.15, ux = Math.cos(a), uy = Math.sin(a), ex = bx + ux * r, ey = by + uy * r; d += "M" + f1(bx + ux * 2) + " " + f1(by + uy * 2) + "L" + f1(ex) + " " + f1(ey); }
      parts.push(d);
    } else {
      const [tx, ty] = tan(1);
      for (let p = 0; p < 6; p++) {
        const px = bx - tx * p * 7, py = by - ty * p * 7;
        for (const side of [-1, 1]) {
          const ang = 0.5 * side, dx = tx * Math.cos(ang) - ty * Math.sin(ang), dy = tx * Math.sin(ang) + ty * Math.cos(ang), len = 10 - p * 0.6;
          parts.push("M" + f1(px) + " " + f1(py) + "Q" + f1(px + dx * len * 0.5 - dy * 2.5 * side) + " " + f1(py + dy * len * 0.5 + dx * 2.5 * side) + " " + f1(px + dx * len) + " " + f1(py + dy * len));
        }
      }
    }
    const order = kk / (count - 1);
    out += `<g class="stem" style="transform-origin:${f1(ax)}px 420px;--sd:${(kk * 1.7).toFixed(1)}"><path class="draw" pathLength="1" style="--d:${Math.round(600 + order * 900)}" d="M${f1(ax)} ${f1(ay)}Q${f1(cx)} ${f1(cy)} ${f1(bx)} ${f1(by)}"/>${parts.map((d, j) => `<path class="draw" pathLength="1" style="--d:${Math.round(1300 + order * 900 + j * 90)}" d="${d}"/>`).join("")}</g>`;
  }
  $("#botany").innerHTML = out;
}
