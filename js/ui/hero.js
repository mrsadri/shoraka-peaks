// Hero: the nine-bar peak chart, the backdrop ridges, pointer parallax and the count-up numbers.
import { $, $$, reduced } from "../lib/dom.js";
import { fa } from "../lib/format.js";
import { rng, ease } from "../lib/math.js";
import { PEAKS, COL, NUMC } from "../data/peaks.js";
import { peakStats, bindCard } from "./peak-card.js";

const chart = $("#chart");

function renderChart() {
  chart.innerHTML = `<div class="stage"><span class="horizon"></span><div class="cols">${PEAKS.map((p) => {
    const bar = p.l === 0 ? 44 : 98 + (p.l - 1) * 34;
    const st = peakStats(p.l);
    const label = p.name + (p.h ? "، " + fa(p.h) + " متر" : "") + (st ? "، حداقل فروش " + st.sales + "، حداقل سود " + st.profit : "");
    return `<button type="button" class="col lv${p.l}" data-l="${p.l}" aria-label="${label}" style="--r:${(bar / 420).toFixed(4)};--i:${p.l};--c:${COL[p.l]};--nc:${NUMC[p.l]};z-index:${20 - p.l}">
      <span class="col-name">${p.l === 0 ? "نقطه<br>شروع" : p.name}</span>
      <span class="bar">${p.l === 9 ? '<span class="snow"></span>' : ""}<span class="num">${fa(p.l)}</span></span>
    </button>`;
  }).join("")}</div></div>`;
  $$(".col", chart).forEach((c) => bindCard(c, +c.dataset.l));
}

function heroRidges() {
  const svg = $(".hero-ridges");
  const W = 1400, H = 520;
  const fills = ["#EDE4D2", "#E7DCC6", "#E0D3BA"];
  let html = "";
  for (let i = 0; i < 3; i++) {
    const r = rng(40 + i * 17);
    const domes = Array.from({ length: 4 }, (_, k) => ({ c: -0.8 + k * 0.55 + r() * 0.3, w: 0.18 + r() * 0.16, h: 0.4 + r() * 0.6 }));
    const base = 0.62 + i * 0.14, amp = 0.5 - i * 0.12;
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 10) {
      const u = (x - W / 2) / 900;
      let s = 0; for (const o of domes) { const z = Math.abs((u - o.c) / o.w); s += Math.exp(12 * o.h * Math.exp(-Math.pow(z, 1.3))); }
      const top = Math.log(s) / 12 + 0.03 * Math.sin(u * 22 + i);
      d += `L${x} ${(H * (base - amp * top)).toFixed(1)}`;
    }
    d += `L${W} ${H}Z`;
    html += `<g data-depth="${i + 1}"><path d="${d}" fill="${fills[i]}" style="--d:${200 + i * 180}"/></g>`;
  }
  svg.innerHTML = html;
}

function heroPointer() {
  const hero = $(".hero-card"), bg = $(".hero-bg");
  const gs = $$(".hero-ridges g");
  let tx = 0, ty = 0, px = 0, py = 0, raf = 0;
  const tick = () => {
    px += (tx - px) * 0.07; py += (ty - py) * 0.07;
    bg.style.setProperty("--gx", (28 + px * 40) + "%");
    bg.style.setProperty("--gy", (8 + py * 20) + "%");
    gs.forEach((g) => { const d = +g.dataset.depth; g.style.transform = `translate(${(-px * d * 10).toFixed(2)}px,${(-py * d * 3).toFixed(2)}px)`; });
    raf = Math.abs(tx - px) + Math.abs(ty - py) > 0.002 ? requestAnimationFrame(tick) : 0;
  };
  if (reduced) return;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  });
  hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
}

function countUp(el) {
  const to = +el.dataset.count, t0 = performance.now(), dur = 1300;
  if (reduced) { el.textContent = fa(to); return; }
  const step = (now) => { const k = ease((now - t0) / dur); el.textContent = fa(Math.round(to * k)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

export function initHero() {
  renderChart();
  heroRidges();
  heroPointer();
}

/** Starts the hero entrance: bars rise, then the numbers count up. */
export function startHero() {
  const hero = $("#hero");
  hero.classList.add("in");
  chart.classList.add("go");
  setTimeout(() => chart.classList.add("settled"), reduced ? 0 : 260 + 9 * 85 + 1200);
  setTimeout(() => $$("[data-count]").forEach(countUp), reduced ? 0 : 1000);
}
