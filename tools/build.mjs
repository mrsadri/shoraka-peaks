// Builds dist/ for deployment: one index.html with every stylesheet and module inlined and minified,
// plus fonts and favicon. The source (index.html + css/ + js/) stays modular and still runs as-is
// on a local server; this only cuts ~35 requests down to the page and its font, which matters on
// high-latency mobile connections.
//
// Usage: npm run build   → dist/
import { build, transform } from "esbuild";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const read = (f) => fs.readFile(path.join(root, f), "utf8");
const browsers = ["chrome90", "safari14", "firefox90", "edge90"];

/** Replace exactly `count` matches, or stop the build: a silent miss would ship a broken page. */
function replaceExact(text, pattern, replacement, count, what) {
  const found = (text.match(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g")) || []).length;
  if (found !== count) throw new Error(`build: expected ${count} × ${what}, found ${found}`);
  return text.replace(pattern, () => replacement);
}

let html = await read("index.html");

// 1. CSS, in the order index.html links it. Font URLs move from css/../fonts/ to fonts/.
const cssFiles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((m) => m[1]);
if (!cssFiles.length) throw new Error("build: no stylesheets found in index.html");
const cssSource = (await Promise.all(cssFiles.map(read))).join("\n").replaceAll('url("../fonts/', 'url("fonts/');
const css = (await transform(cssSource, { loader: "css", minify: true, target: browsers })).code;

// 2. JS: bundle the module graph from js/main.js into one module.
const bundle = await build({
  entryPoints: [path.join(root, "js/main.js")], bundle: true, minify: true, format: "esm", target: "es2020", write: false, legalComments: "none",
});
const js = bundle.outputFiles[0].text.replaceAll("</script", "<\\/script");

// 3. Inline: stylesheet links become one <style> where they were; the module script moves inline.
html = replaceExact(html, /<link rel="stylesheet" href="[^"]+">\n/g, "", cssFiles.length, "stylesheet links");
html = replaceExact(html, /<\/title>\n/, `</title>\n<style>${css}</style>\n`, 1, "</title> (styles go right after it, where the links were)");
// The inline module goes at the end of <body>: in <head> its 40+ KB would arrive before any visible
// markup and delay the first paint. (Module scripts run after parsing either way.)
html = replaceExact(html, /<script type="module" src="js\/main\.js"><\/script>\n/, "", 1, "module entry script");
html = replaceExact(html, /<\/body>/, `<script type="module">${js}</script>\n</body>`, 1, "</body>");

// 4. Write dist/.
await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(path.join(dist, "fonts"), { recursive: true });
await fs.writeFile(path.join(dist, "index.html"), html);
for (const f of await fs.readdir(path.join(root, "fonts"))) await fs.copyFile(path.join(root, "fonts", f), path.join(dist, "fonts", f));
await fs.copyFile(path.join(root, "favicon.svg"), path.join(dist, "favicon.svg"));

const kb = (n) => (n / 1024).toFixed(1) + " KB";
console.log(`dist/index.html ${kb(Buffer.byteLength(html))} (css ${kb(css.length)}, js ${kb(js.length)}) from ${cssFiles.length} stylesheets`);
