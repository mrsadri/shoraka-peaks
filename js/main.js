// Entry point. Order matters: rate numbers are filled in before headings are split and the hero counts up;
// the rates table exists before the calculator first updates it.
import { fillRateText } from "./ui/rate-text.js";
import { splitHeadings } from "./ui/split-text.js";
import { initPeakCard } from "./ui/peak-card.js";
import { initHero } from "./ui/hero.js";
import { renderPeaksTable } from "./ui/peaks-table.js";
import { renderRatesTable } from "./ui/rates-table.js";
import { initCalculator } from "./ui/calculator.js";
import { renderFaq } from "./ui/faq.js";
import { initNav } from "./ui/nav.js";
import { initReveal } from "./ui/reveal.js";
import { drawTree } from "./ui/tree.js";
import { drawFooter } from "./ui/footer.js";
import { initTracking } from "./ui/tracking.js";

fillRateText();
splitHeadings();
initPeakCard();
initHero();
renderPeaksTable();
renderRatesTable();
renderFaq();
initNav();
initReveal();
drawTree();
drawFooter();
initTracking();
initCalculator();
