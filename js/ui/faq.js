// FAQ accordion.
import { $, $$ } from "../lib/dom.js";
import { FAQ } from "../data/faq.js";

export function renderFaq() {
  const list = $("#faqList");
  list.innerHTML = FAQ.map(([q, a], i) => `<div class="qa rv${i === 0 ? " open" : ""}" style="--d:${200 + i * 70}">
    <button type="button" aria-expanded="${i === 0}" aria-controls="ans${i}" id="q${i}"><span>${q}</span>
      <svg class="chev" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 7l4.5 4.5L13.5 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="ans" id="ans${i}" role="region" aria-labelledby="q${i}" aria-hidden="${i !== 0}"><div><p>${a}</p></div></div></div>`).join("");
  $$(".qa button", list).forEach((b) => b.addEventListener("click", () => {
    const qa = b.parentElement, open = !qa.classList.contains("open");
    qa.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
    qa.querySelector(".ans").setAttribute("aria-hidden", String(!open));
  }));
}
