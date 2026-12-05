// Sticky nav: mobile menu sheet and the active-section underline.
import { $, $$ } from "../lib/dom.js";

export function initNav() {
  const navEl = $(".nav"), btn = $(".nav-menu"), sheet = $("#sheet");
  btn.addEventListener("click", () => { const o = sheet.hidden; sheet.hidden = !o; btn.setAttribute("aria-expanded", String(o)); });
  $$("a", sheet).forEach((a) => a.addEventListener("click", () => { sheet.hidden = true; btn.setAttribute("aria-expanded", "false"); }));
  addEventListener("scroll", () => navEl.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const links = $$(".nav-links a");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["how", "peaks", "calc", "rates", "faq"].forEach((id) => io.observe(document.getElementById(id)));
}
