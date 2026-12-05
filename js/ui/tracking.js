// Sends a Clarity custom event for links marked data-track="<event name>". Never throws if Clarity is missing or blocked.
import { $$ } from "../lib/dom.js";

export function initTracking() {
  $$("[data-track]").forEach((a) => a.addEventListener("click", () => {
    try { window.clarity && window.clarity("event", a.dataset.track); } catch (e) {}
  }));
}
