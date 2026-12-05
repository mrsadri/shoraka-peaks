// DOM shortcuts shared by every module.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
