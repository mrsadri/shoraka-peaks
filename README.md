# قله‌های شرکا — Commission landing page

Static single-page site (RTL, Persian) deployed with GitHub Pages from `main`.
No build step and no dependencies: plain HTML, CSS files and native ES modules.

## Structure

```
index.html            markup only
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
fonts/                DanaVF (variable) and Vazirmatn fallback
.nojekyll             serve files as-is, no Jekyll build
```

Microsoft Clarity is loaded by the inline snippet in `<head>`.

## Run locally

ES modules do not load from `file://`, so serve the folder:

```sh
npx serve .
# or: python3 -m http.server 8000  (works, but its small connection queue can
#     occasionally drop one of the many module requests; reload if a section is blank)
```

When adding a module under `js/`, also add a `<link rel="modulepreload">` for it in `index.html`.

## Deploy

Commit and push to `main`; GitHub Pages redeploys automatically.
