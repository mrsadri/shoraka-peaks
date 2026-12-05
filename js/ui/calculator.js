// Calculator: two sliders (sales, on-time score) place the partner on a peak and show what the next peak needs.
import { $, $$, reduced } from "../lib/dom.js";
import { fa, money } from "../lib/format.js";
import { clamp } from "../lib/math.js";
import { PEAKS, SALES_MIN, SALES_TXT, SCORE_GT, SCORE_TXT } from "../data/peaks.js";
import { CASH, INST } from "../data/rates.js";
import { renderRates } from "./rates-table.js";

const salesEl = $("#sales"), scoreEl = $("#score"), ladder = $("#ladder"), flag = $("#flag"), nextEl = $("#next");
const RUNG_BG = ["", "rgba(62,49,35,.45)", "rgba(85,65,44,.4)", "rgba(108,82,54,.36)", "rgba(132,102,63,.32)", "rgba(156,122,71,.28)", "rgba(179,140,74,.26)", "rgba(199,157,75,.24)", "rgba(215,170,72,.22)", "rgba(226,180,74,.22)"];

function buildLadder() {
  for (let l = 9; l >= 1; l--) {
    const r = document.createElement("div");
    r.className = "rung"; r.dataset.l = l; r.style.setProperty("--rb", RUNG_BG[l]);
    r.innerHTML = `<span class="dots"><i class="dot s"></i><i class="dot q"></i></span><span class="nm">${PEAKS[l].name}</span><span class="rg"><span>${SALES_TXT[l]}</span><i>·</i><span class="sc">امتیاز ${SCORE_TXT(l)}</span></span>`;
    ladder.appendChild(r);
  }
}

const salesFromPos = (p) => { const v = 3e9 * Math.pow(p / 1000, 2); return v < 1e8 ? Math.round(v / 1e6) * 1e6 : Math.round(v / 1e7) * 1e7; };
const salesLvl = (s) => { let l = 1; for (let k = 2; k <= 9; k++) if (s >= SALES_MIN[k]) l = k; return l; };
const scoreLvl = (q) => { let l = 1; for (let k = 2; k <= 9; k++) if (q > SCORE_GT[k]) l = k; return l; };
function rangeTxt(lo, hi) {
  if (hi < 1e9 && lo >= 1e6) {
    const a = Math.round(lo / 1e6), b = Math.round(hi / 1e6);
    return "حدود " + fa(a) + (a === b ? "" : " الی " + fa(b)) + " میلیون تومان";
  }
  const a = money(lo), b = money(hi);
  return "حدود " + a + (a === b ? "" : " الی " + b) + " تومان";
}
let lastPeak = -1, now = null;
function nextShell(pk) {
  if (pk === 9) return `<div class="nx-hd"><span class="nx-eb">بام شرکا</span><h3>شما بر بلندترین قله ایستاده‌اید</h3></div>
    <div class="nx-grid top">
      <div class="nx-blk"><p class="nx-big">بالاترین نرخ‌ها مال شماست.<span class="nx-sm">با همین فروش و خوش‌حسابی، دماوند را نگه دارید. جابه‌جایی هر ماه حداکثر یک قله است.</span></p></div>
      <div class="nx-blk gain"><span class="nx-lb">کارمزد شما روی دماوند</span><p class="nx-big">تا ۴۰٪ نقدی و تا ۲۱٪ قسطی</p></div>
    </div>`;
  const nx = pk + 1;
  const req = (k, lb) => `<div class="nx-blk req" data-k="${k}"><div class="nx-row"><span class="nx-lb">${lb}</span><span class="nx-ok"></span></div><p class="nx-big"></p><div class="meter"><i></i></div><div class="nx-row nx-ft"><span class="now"></span><span class="tgt"></span></div></div>`;
  return `<div class="nx-hd"><span class="nx-eb">قله بعدی · ${fa(nx)}</span><h3>چه چیزی مرا به ${PEAKS[nx].name} می‌برد؟</h3></div>
    <div class="nx-grid">${req("s", "فروش ماهانه")}${req("q", "امتیاز خوش‌حسابی")}
      <div class="nx-blk gain"><span class="nx-lb">سود بیشتر در هر ماه، روی ${PEAKS[nx].name}</span><p class="nx-big"></p><span class="nx-sm">کف بازه با نرخ قسطی و سقف آن با نرخ نقدی شرکت‌های درجه ۱ در بیمه ثالث</span></div>
    </div>`;
}
function fillNext() {
  const { pk, S, Q, sl, ql } = now;
  if (pk === 9 || +nextEl.dataset.pk !== pk) return;
  const nx = pk + 1;
  const set = (k, ok, big, w, a, b) => {
    const el = nextEl.querySelector(`.req[data-k="${k}"]`);
    el.classList.toggle("ok", ok);
    $(".nx-ok", el).textContent = ok ? "برقرار است ✓" : "";
    $(".nx-big", el).innerHTML = big;
    $(".meter i", el).style.setProperty("--w", clamp(w).toFixed(3));
    $(".now", el).textContent = a; $(".tgt", el).textContent = b;
  };
  const sOk = sl >= nx, qOk = ql >= nx;
  set("s", sOk, sOk ? "شرط فروش برقرار است" : `<b>${money(SALES_MIN[nx] - S)} تومان</b> فروش بیشتر`,
    S / SALES_MIN[nx], "اکنون: " + (S <= 0 ? "صفر" : money(S)), "هدف: " + money(SALES_MIN[nx]));
  const tq = SCORE_GT[nx] + 1, pts = tq - Q;
  set("q", qOk, qOk ? "شرط خوش‌حسابی برقرار است" : `<b>${fa(pts)} امتیاز</b> بیشتر` + (S > 0 ? `<span class="nx-sm">یعنی حدود ${money(pts / 100 * S)} تومان قسط معوق کمتر</span>` : ""),
    (Q - 84) / (tq - 84), "اکنون: " + fa(Q), "هدف: بالای " + fa(SCORE_GT[nx]));
  const Sn = Math.max(S, SALES_MIN[nx]);
  const lo = Sn * INST[1][nx] / 100 - S * INST[1][pk] / 100;
  const hi = Sn * CASH[1][nx] / 100 - S * CASH[1][pk] / 100;
  $(".gain .nx-big", nextEl).textContent = rangeTxt(lo, hi);
}
function setNext(pk) {
  const html = nextShell(pk);
  const put = () => { nextEl.innerHTML = html; nextEl.dataset.pk = pk; fillNext(); };
  if (lastPeak < 0 || reduced) { put(); return; }
  nextEl.classList.add("fade-swap", "out");
  setTimeout(() => { if (now.pk === pk) put(); nextEl.classList.remove("out"); }, 160);
}
function calc() {
  const S = salesFromPos(+salesEl.value), Q = +scoreEl.value;
  salesEl.style.setProperty("--p", (salesEl.value / 10) + "%");
  scoreEl.style.setProperty("--p", ((Q - 84) / 16 * 100) + "%");
  $("#salesOut").textContent = S <= 0 ? "صفر" : money(S) + " تومان";
  $("#scoreOut").textContent = fa(Q);
  const sl = salesLvl(S), ql = scoreLvl(Q), pk = Math.min(sl, ql);
  now = { pk, S, Q, sl, ql };
  $$(".rung", ladder).forEach((r) => { const l = +r.dataset.l; r.classList.toggle("cur", l === pk); r.classList.toggle("has-s", l === sl); r.classList.toggle("has-q", l === ql); });
  const cur = ladder.querySelector(`.rung[data-l="${pk}"]`);
  flag.style.transform = `translateY(${cur.offsetTop + 2}px)`;
  if (pk !== lastPeak) {
    const names = [$("#pkName"), $("#mineName")];
    if (lastPeak >= 0 && !reduced) { names.forEach((n) => n.classList.add("swap")); setTimeout(() => names.forEach((n) => { n.textContent = PEAKS[pk].name; n.classList.remove("swap"); }), 160); }
    else names.forEach((n) => (n.textContent = PEAKS[pk].name));
    $("#mineCash").textContent = fa(CASH[1][pk]) + "٪";
    $("#mineInst").textContent = fa(INST[1][pk]) + "٪";
    renderRates(pk);
    setNext(pk);
    lastPeak = pk;
  } else fillNext();
}

export function initCalculator() {
  buildLadder();
  salesEl.addEventListener("input", calc);
  scoreEl.addEventListener("input", calc);
  calc();
}
