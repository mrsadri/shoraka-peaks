// Fills rate placeholders in static copy, e.g. <span data-rate="cash"></span>, with the top rates from the data.
// Elements that also carry data-count get their target set here, before the hero count-up runs.
import { $$ } from "../lib/dom.js";
import { fa } from "../lib/format.js";
import { TOP } from "../data/rates.js";

export function fillRateText() {
  $$("[data-rate]").forEach((el) => {
    const v = TOP[el.dataset.rate];
    if (el.hasAttribute("data-count")) el.dataset.count = v;
    el.textContent = fa(v);
  });
}
