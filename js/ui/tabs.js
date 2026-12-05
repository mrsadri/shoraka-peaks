// Insurance-type tabs above the rates table, with a sliding pill under the selected tab.
import { $, $$ } from "../lib/dom.js";

function placePill(group) {
  const on = group.querySelector('[aria-selected="true"]');
  const pill = group.querySelector(".pill");
  if (!on || !pill) return;
  const gr = group.getBoundingClientRect(), r = on.getBoundingClientRect();
  pill.style.width = r.width + "px";
  pill.style.insetInlineStart = (gr.right - r.right) + "px";
}

export function initTabs() {
  const list = $(".tabs");
  const tabsEls = $$(".tab", list);
  const select = (t) => {
    tabsEls.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
    placePill(list);
  };
  tabsEls.forEach((t) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const i = tabsEls.indexOf(t);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); const n = tabsEls[(i + (e.key === "ArrowLeft" ? 1 : -1) + tabsEls.length) % tabsEls.length]; n.focus(); select(n); }
    });
  });
  requestAnimationFrame(() => placePill(list));
  addEventListener("resize", () => placePill(list));
  document.fonts && document.fonts.ready.then(() => placePill(list));
}
