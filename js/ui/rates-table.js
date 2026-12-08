// Rates table (third-party insurance): one row per insurer group.
// Cash and installment columns show the span from Alvand to Damavand; the last column shows the
// rates on the peak the calculator currently puts the partner on. Built once; only that column updates.
import { $, $$, reduced } from "../lib/dom.js";
import { fa, pct, spanText } from "../lib/format.js";
import { PEAKS } from "../data/peaks.js";
import { RATES_THIRD_PARTY, rateAt, span } from "../data/rates.js";

const VISIBLE_ROWS = 4;
// A rate the insurer has no figure for: a dash on screen, words for screen readers.
const NO_RATE = '<span aria-hidden="true">–</span><span class="sr">بدون نرخ قسطی</span>';
const table = $("#rt");
const more = $("#rtMoreBtn");
let shownPeak = -1;

const spanCell = (series, k) => (series ? `<td data-k="${k}">${spanText(span(series))}</td>` : `<td data-k="${k}" class="na">${NO_RATE}</td>`);
const row = (r, i) => `<tr data-i="${i}"><th scope="row">${r.label}</th>${spanCell(r.cash, "کارمزد نقدی")}${spanCell(r.installment, "کارمزد قسطی")}<td class="you" data-k="روی قله شما"></td></tr>`;

export function renderRatesTable() {
  const rows = RATES_THIRD_PARTY.map(row);
  table.innerHTML = `<thead><tr>
      <th scope="col">شرکت بیمه</th>
      <th scope="col">کارمزد نقدی<small>از الوند تا دماوند</small></th>
      <th scope="col">کارمزد قسطی<small>از الوند تا دماوند</small></th>
      <th scope="col" class="you">روی قله شما<small class="pkn"></small></th>
    </tr></thead>
    <tbody>${rows.slice(0, VISIBLE_ROWS).join("")}</tbody>
    <tbody id="rtMore" hidden>${rows.slice(VISIBLE_ROWS).join("")}</tbody>`;
  const rest = RATES_THIRD_PARTY.length - VISIBLE_ROWS;
  if (rest <= 0) { more.hidden = true; return; }
  const label = $(".lb", more);
  more.addEventListener("click", () => {
    const open = more.getAttribute("aria-expanded") !== "true";
    more.setAttribute("aria-expanded", String(open));
    $("#rtMore").hidden = !open;
    label.textContent = open ? "نمایش کمتر" : "نمایش همه شرکت‌ها";
  });
}

const youCell = (r, pk) => {
  if (pk === 0) return `<span class="base">کارمزد پایه</span>`;
  const c = rateAt(r.cash, pk), q = rateAt(r.installment, pk);
  return `<span class="pair"><span class="rate"><i>نقدی</i><b>${pct(c)}</b></span><span class="rate"><i>قسطی</i>${q == null ? `<b class="na">${NO_RATE}</b>` : `<b>${pct(q)}</b>`}</span></span>`;
};

/** Shows the rates of peak `pk` in the «روی قله شما» column. */
export function showRatesFor(pk) {
  if (pk === shownPeak) return;
  const first = shownPeak < 0;
  shownPeak = pk;
  const name = PEAKS[pk].name;
  $(".pkn", table).textContent = pk ? fa(pk) + " · " + name : name;
  $$("tbody tr", table).forEach((tr) => {
    const td = $(".you", tr);
    td.innerHTML = youCell(RATES_THIRD_PARTY[+tr.dataset.i], pk);
    td.dataset.k = "روی قله شما: " + name;
  });
  $("#ctxNum").textContent = fa(pk);
  $("#ctxName").textContent = name;
  if (!first && !reduced && table.animate) {
    $$("td.you", table).forEach((td) => td.animate([{ opacity: 0.25, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" }));
  }
}
