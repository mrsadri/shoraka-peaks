// Table of the nine peaks: requirements and top commission of each.
import { $, $$ } from "../lib/dom.js";
import { fa, pct } from "../lib/format.js";
import { PEAKS, SALES_TXT, SCORE_TXT } from "../data/peaks.js";
import { maxRate } from "../data/rates.js";
import { bindCard } from "./peak-card.js";

export function renderPeaksTable() {
  const t = $("#ptable");
  let h = `<div class="prow head" role="row"><span role="columnheader">قله</span><span role="columnheader">کل فروش ماهانه (تومان)</span><span role="columnheader">امتیاز خوش‌حسابی</span><span role="columnheader">کارمزد نقدی تا</span><span role="columnheader">کارمزد قسطی تا</span></div>`;
  for (let l = 9; l >= 0; l--) {
    const p = PEAKS[l];
    h += `<div class="prow rv" role="row" style="--d:${300 + (9 - l) * 60}">
      <span class="peak" role="cell"><button type="button" class="chip${l ? "" : " zero"}" data-l="${l}"><span class="b">${fa(l)}</span><span>${p.name}</span></button><span class="meta">${l ? fa(p.h.toLocaleString("en-US")) + " متر · " + p.prov : "جشنواره متوقف"}</span></span>
      <span class="v" role="cell" data-k="کل فروش ماهانه (تومان)">${SALES_TXT[l]}</span>
      <span class="v" role="cell" data-k="امتیاز خوش‌حسابی">${SCORE_TXT(l)}</span>
      <span class="p" role="cell" data-k="کارمزد نقدی تا">${l ? pct(maxRate("cash", l)) : "پایه"}</span>
      <span class="p" role="cell" data-k="کارمزد قسطی تا">${l ? pct(maxRate("installment", l)) : "پایه"}</span>
    </div>`;
  }
  t.innerHTML = h;
  $$(".chip").forEach((c) => bindCard(c, +c.dataset.l));
}
