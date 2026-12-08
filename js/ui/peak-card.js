// Floating card with a peak's height, region, minimum sales and profit. Opened from the hero bars and peak chips.
import { $, $$ } from "../lib/dom.js";
import { fa, money, pct } from "../lib/format.js";
import { PEAKS, SALES_MIN } from "../data/peaks.js";
import { maxRate } from "../data/rates.js";

const card = $("#peakcard");
let cardFor = null;
export function peakStats(l) {
  if (l === 0) return null;
  const rate = maxRate("cash", l);
  if (l === 1) return { sales: "بدون حداقل", profit: pct(rate) + " از فروش ثالث", cap: "با بالاترین نرخ نقدی این قله در بیمه ثالث" };
  return { sales: money(SALES_MIN[l]) + " تومان", profit: money(SALES_MIN[l] * rate / 100) + " تومان", cap: "اگر همه این فروش ثالث نقدی باشد، با بالاترین نرخ این قله (" + pct(rate) + ")" };
}
function showCard(el, l) {
  const p = PEAKS[l], st = peakStats(l);
  $(".nm", card).textContent = l === 0 ? p.name : p.name + " · قله " + fa(l);
  $(".ht", card).textContent = p.h ? fa(p.h.toLocaleString("en-US")) + " متر" : "";
  $(".rg", card).textContent = p.region;
  $(".st", card).hidden = !st;
  if (st) { $(".s1", card).textContent = st.sales; $(".s2", card).textContent = st.profit; $(".cap", card).textContent = st.cap; }
  $(".ds", card).textContent = p.desc;
  card.classList.add("show"); card.setAttribute("aria-hidden", "false");
  cardFor = el;
  place();
}
function place() {
  if (!cardFor) return;
  const r = cardFor.getBoundingClientRect();
  const bar = cardFor.querySelector(".bar") || cardFor;
  const br = bar.getBoundingClientRect();
  const cw = card.offsetWidth, ch = card.offsetHeight;
  let x = r.left + r.width / 2 - cw / 2;
  x = Math.max(12, Math.min(innerWidth - cw - 12, x));
  let y = (cardFor.classList.contains("col") ? br.top : r.top) - ch - 12;
  if (y < 84 && cardFor.classList.contains("col")) {
    y = Math.min(innerHeight - ch - 12, br.top + 24);
    x = r.right + 12 + cw < innerWidth - 12 ? r.right + 12 : r.left - cw - 12;
    x = Math.max(12, x);
  } else if (y < 84) y = r.bottom + 12;
  card.style.left = x + "px"; card.style.top = y + "px";
}
function hideCard() { card.classList.remove("show"); card.setAttribute("aria-hidden", "true"); cardFor = null; $$(".col.act").forEach((c) => c.classList.remove("act")); }

export function initPeakCard() {
  addEventListener("scroll", () => { if (cardFor) place(); }, { passive: true });
  addEventListener("resize", () => { if (cardFor) place(); });
  document.addEventListener("pointerdown", (e) => { if (cardFor && !e.target.closest(".col,.chip")) hideCard(); });
}

// Three ways in, kept apart so they don't undo each other:
//   mouse/pen: hover shows, leaving hides (only on devices that can really hover, so a phone's
//              synthetic mouse events after a scroll can't pop the card open);
//   keyboard:  focus shows only when it is keyboard focus (:focus-visible), blur hides;
//   touch:     a tap toggles. (A tap also focuses the button on Android; if focus opened the card,
//              the click that follows would close it again, which made taps look dead.)
const canHover = matchMedia("(hover: hover)");
const isHover = (e) => (e.pointerType === "mouse" || e.pointerType === "pen") && canHover.matches;

export function bindCard(el, l) {
  let downType = "";
  el.addEventListener("pointerdown", (e) => { downType = e.pointerType; });
  el.addEventListener("pointerenter", (e) => { if (isHover(e)) showCard(el, l); });
  el.addEventListener("pointerleave", (e) => { if (isHover(e)) hideCard(); });
  el.addEventListener("focus", () => { if (el.matches(":focus-visible")) showCard(el, l); });
  el.addEventListener("blur", () => { if (cardFor === el) hideCard(); });
  el.addEventListener("click", () => {
    const type = downType; downType = "";
    if ((type === "mouse" || type === "pen") && canHover.matches) return; // hover already handles these
    if (type === "") return; // keyboard Enter/Space: focus already shows the card
    if (cardFor === el) { hideCard(); return; }
    hideCard(); el.classList.add("act"); showCard(el, l);
  });
}
