// Entry point. Order matters: headings are split before reveal starts watching sections.
import { splitHeadings } from "./ui/split-text.js";
import { initPeakCard } from "./ui/peak-card.js";
import { initHero } from "./ui/hero.js";
import { initTabs } from "./ui/tabs.js";
import { renderPeaksTable } from "./ui/peaks-table.js";
import { initCalculator } from "./ui/calculator.js";
import { renderFaq } from "./ui/faq.js";
import { initNav } from "./ui/nav.js";
import { initReveal } from "./ui/reveal.js";
import { drawTree } from "./ui/tree.js";
import { drawFooter } from "./ui/footer.js";

splitHeadings();
initPeakCard();
initHero();
initTabs();
renderPeaksTable();
renderFaq();
initNav();
initReveal();
drawTree();
drawFooter();
initCalculator();
