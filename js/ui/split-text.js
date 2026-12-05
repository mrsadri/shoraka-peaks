// Splits [data-split] headings into masked words for the word-by-word reveal.
import { $$ } from "../lib/dom.js";

export function splitHeadings() {
  $$("[data-split]").forEach((el) => {
    const base = +el.dataset.split || 0;
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const wi = document.createElement("span"); wi.className = "wi"; wi.style.setProperty("--d", base + i++ * 70); wi.textContent = p;
            w.appendChild(wi); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !(n instanceof SVGElement)) {
          if (n.classList.contains("acc")) { n.style.setProperty("--d", base + i * 70); }
          walk(n);
        }
      });
    };
    walk(el);
  });
}
