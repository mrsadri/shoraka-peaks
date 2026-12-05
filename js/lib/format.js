// Persian number and money formatting.
const FA = "۰۱۲۳۴۵۶۷۸۹";

/** Latin digits → Persian digits, with Persian decimal and thousands separators. */
export const fa = (v) => String(v).replace(/\d/g, (d) => FA[d]).replace(/\./g, "٫").replace(/,/g, "٬");

/** Toman amount → short Persian text (e.g. «۱٫۲ میلیارد»). */
export function money(v) {
  if (v <= 0) return "صفر";
  if (v >= 1e9) { const b = Math.round(v / 1e8) / 10; return fa(b % 1 ? b.toFixed(1) : b) + " میلیارد"; }
  const m = Math.round(v / 1e6);
  return m < 1 ? "کمتر از ۱ میلیون" : fa(m) + " میلیون";
}

/** Percent in Persian digits: 24 → «۲۴٪». */
export const pct = (v) => fa(v) + "٪";

export const NOT_ANNOUNCED = "اعلام نشده";

/** A {min, max} span as text: «از ۱۴٪ تا ۴۰٪», a single «۴٪» when flat, or «اعلام نشده» when null. */
export const spanText = (s) => (!s ? NOT_ANNOUNCED : s.min === s.max ? pct(s.max) : "از " + pct(s.min) + " تا " + pct(s.max));
