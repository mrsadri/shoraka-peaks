// Reveals each section as it scrolls into view, and starts the hero once fonts are ready.
import { $$ } from "../lib/dom.js";
import { startHero } from "./hero.js";

export function initReveal() {
  const revealIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".sec").filter((s) => s.id !== "hero").forEach((s) => revealIO.observe(s));
  let heroStarted = false;
  const go = () => { if (heroStarted) return; heroStarted = true; requestAnimationFrame(() => requestAnimationFrame(startHero)); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
  setTimeout(go, 700);
}
