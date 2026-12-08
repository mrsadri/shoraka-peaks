# قله‌های شرکا: Commission landing page

Single-page site (RTL, Persian) for Bimebazar partners, published on GitHub Pages.

The source is plain HTML, CSS files and native ES modules, readable and runnable as-is.
For production, a small build inlines everything into one `index.html` (one request instead of ~35),
which keeps the page fast on high-latency mobile connections.

## Structure

```
index.html            markup only (links the stylesheets and js/main.js)
css/
  base.css            fonts, design tokens, reset, buttons, headings, reveal motion
  nav.css … footer.css   one file per page section, each with its own breakpoints
js/
  main.js             entry point: starts each section in order
  data/rates.js       RATES_THIRD_PARTY: the only place commission numbers live.
                      Every rate on the page (hero, tables, calculator) is read or derived from it.
  data/               peaks, FAQ and other content
  lib/                helpers: DOM shortcuts, Persian number formatting, math
  ui/                 one module per section or widget
fonts/                DanaVF (variable); Vazirmatn-dot is a 1 KB subset for the «·» Dana lacks
tools/build.mjs       production build → dist/
.github/workflows/    builds and deploys dist/ to GitHub Pages on every push to main
```

Microsoft Clarity is loaded by the inline snippet in `<head>`.

## Run locally

ES modules do not load from `file://`, so serve the folder:

```sh
npx serve .           # the source, as you edit it
```

## Build

```sh
npm ci
npm run build         # → dist/index.html (+ fonts, favicon): everything needed to host the page
npx serve dist        # check the built page
```

The build stops with an error rather than ship a page it could not assemble.

## Deploy

Push to `main`. The workflow builds and publishes `dist/` to GitHub Pages
(repo setting: Pages → Source → GitHub Actions). To host elsewhere, run the build and serve `dist/` as static files.
