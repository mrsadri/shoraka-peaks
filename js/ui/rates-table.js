// Rates table: the partner's current peak next to the previous, next and highest peak.
import { $, reduced } from "../lib/dom.js";
import { fa } from "../lib/format.js";
import { PEAKS } from "../data/peaks.js";
import { CASH, INST } from "../data/rates.js";

const rt = $("#rt");
const TAG = { cur: "قله فعلی شما", prev: "قله قبلی", next: "قله بعدی", best: "بالاترین قله" };
let ratesFor = -1;
export function renderRates(pk) {
  if (pk === ratesFor) return;
  const first = ratesFor < 0;
  ratesFor = pk;
  const m = new Map();
  const add = (l, t) => { if (!m.has(l)) m.set(l, []); m.get(l).push(t); };
  add(pk, "cur"); add(pk - 1, "prev"); if (pk < 9) add(pk + 1, "next"); add(9, "best");
  const cols = [...m.entries()].sort((a, b) => a[0] - b[0]);
  let h = `<div class="c lbl hdr">شرکت بیمه</div>`;
  cols.forEach(([l, t]) => {
    h += `<div class="c hdr${t.includes("cur") ? " hl" : ""}"><span class="tg">${t.map((k) => TAG[k]).join(" · ")}</span><span class="bx">${fa(l)}</span><span class="nm">${PEAKS[l].name}</span></div>`;
  });
  [1, 2, 3].forEach((g) => {
    h += `<div class="c lbl">شرکت‌های درجه ${fa(g)}</div>`;
    cols.forEach(([l, t]) => {
      const hl = t.includes("cur") ? " hl" : "";
      h += l === 0
        ? `<div class="c${hl}"><span class="base">کارمزد پایه</span></div>`
        : `<div class="c${hl}"><span class="rate"><i>نقدی</i><b>${fa(CASH[g][l])}٪</b></span><span class="rate"><i>قسطی</i><b>${fa(INST[g][l])}٪</b></span></div>`;
    });
  });
  rt.style.setProperty("--n", cols.length);
  rt.innerHTML = h;
  // keep "my peak" column in view when the table scrolls sideways (mobile)
  const sc = rt.parentElement, hd = rt.querySelector(".hdr.hl"), lbl = rt.querySelector(".lbl");
  if (sc.scrollWidth > sc.clientWidth + 1 && hd) {
    const sr = sc.getBoundingClientRect(), hr = hd.getBoundingClientRect();
    sc.scrollLeft += (hr.left + hr.width / 2) - (sr.left + (sc.clientWidth - lbl.offsetWidth) / 2);
  }
  $("#ctxNum").textContent = fa(pk);
  $("#ctxName").textContent = PEAKS[pk].name;
  if (!first && !reduced && rt.animate) rt.animate([{ opacity: 0.2, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.16,1,.3,1)" });
}
