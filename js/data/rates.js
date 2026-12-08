// Third-party (ثالث) commission rates, in percent, per insurer group and peak.
// The ONLY place rate numbers live: every figure on the page is read or derived from here.
// Source: Confluence «Commission Landing», last edited 27 Aban 1405.
//
// Each series has 9 values in the source's column order A..I:
//   A دماوند(9) · B سبلان(8) · C هزار(7) · D دنا(6) · E شاه‌البرز(5) · F شیرکوه(4) · G توچال(3) · H سهند(2) · I الوند(1)
// Level 0 («نقطه شروع») is base commission and is not part of this data.
//
// Fields:
//   label        row name shown on the page (insurers with identical rates share a row)
//   cash         cash-sale commission (کارمزد نقدی)
//   installment  total installment-sale commission (کارمزد قسطی); null = no rate, shown as «–»
//   terms        down payment % and number of installments, kept for reference only (not shown)
//   instantInstallment  optional, same shape as installment: the part paid upfront («آنی»).
//                Not shown for now (product decision); add it here to enable «۱۸٪ (۱۲٪ آنی)».
//
// Rows are ordered by Damavand cash rate, then Damavand installment rate.
export const RATES_THIRD_PARTY = [
  { label: "معلم، تعاون", cash: [40, 36, 34, 30, 28, 26, 24, 20, 14], installment: [18, 16, 14, 13, 12, 11, 10, 9, 8],
    terms: [{ insurers: ["معلم"], downPayment: 30, count: 8 }, { insurers: ["تعاون"], downPayment: 20, count: 8 }] },
  { label: "سینا", cash: [36, 32, 28, 26, 24, 22, 20, 18, 14], installment: [22, 20, 18, 17, 16, 15, 14, 13, 12],
    terms: [{ insurers: ["سینا"], downPayment: 40, count: 6 }] },
  { label: "دی", cash: [36, 32, 28, 26, 24, 22, 20, 18, 14], installment: [20, 18, 16, 15, 14, 13, 12, 11, 10],
    terms: [{ insurers: ["دی"], downPayment: 30, count: 6 }] },
  { label: "رازی", cash: [36, 32, 28, 26, 24, 22, 20, 18, 14], installment: [18, 16, 14, 13, 12, 11, 10, 9, 8],
    terms: [{ insurers: ["رازی"], downPayment: 30, count: 8 }] },
  { label: "پارسیان", cash: [24, 24, 22, 22, 22, 20, 18, 16, 14], installment: [24, 22, 20, 18, 16, 14, 12, 10, 8],
    terms: [{ insurers: ["پارسیان"], downPayment: 50, count: 4 }] },
  { label: "حکمت صبا", cash: [24, 24, 22, 22, 22, 20, 18, 16, 14], installment: [20, 18, 16, 15, 14, 13, 12, 11, 10],
    terms: [{ insurers: ["حکمت صبا"], downPayment: 30, count: 6 }] },
  // TODO: confirm installment rates with Ali Malekmohammadi
  { label: "نوین، میهن", cash: [24, 24, 22, 22, 22, 20, 18, 16, 14], installment: null, terms: [] },
  { label: "ما، البرز", cash: [10, 10, 10, 9, 9, 8, 8, 7, 7], installment: [10, 9, 8, 7, 7, 6, 6, 5, 5],
    terms: [{ insurers: ["ما", "البرز"], downPayment: 50, count: 4 }] },
  // TODO: confirm installment rates with Ali Malekmohammadi
  { label: "دانا", cash: [10, 10, 10, 9, 9, 8, 8, 7, 7], installment: null, terms: [] },
  { label: "ایران، پردیس، آسیا", cash: [7, 6, 6, 5, 5, 5, 4, 4, 4], installment: [7, 6, 6, 5, 5, 4, 4, 3, 3],
    terms: [{ insurers: ["آسیا"], downPayment: 50, count: 4 }, { insurers: ["ایران", "پردیس"], downPayment: 50, count: 6 }] },
  { label: "سامان", cash: [4, 4, 4, 4, 4, 4, 4, 4, 4], installment: [2, 2, 2, 2, 2, 2, 2, 2, 2],
    terms: [{ insurers: ["سامان"], downPayment: 50, count: 6 }] },
];

/** Rate of one series on a peak level (1..9); null for level 0, or when the series is not announced. */
export const rateAt = (series, level) => (series && level >= 1 && level <= 9 ? series[9 - level] : null);

/** Highest rate of a kind ("cash" | "installment") on a peak level, across all insurers. */
export const maxRate = (kind, level) => {
  const v = RATES_THIRD_PARTY.map((r) => rateAt(r[kind], level)).filter((x) => x != null);
  return v.length ? Math.max(...v) : null;
};

/** Lowest and highest value of a series; null when not announced. */
export const span = (series) => (series ? { min: Math.min(...series), max: Math.max(...series) } : null);

/** Best rates on the page («تا ۴۰٪ نقدی، تا ۲۴٪ قسطی»): the top peak's maxima. */
export const TOP = { cash: maxRate("cash", 9), installment: maxRate("installment", 9) };
