// Prerenders the site's main pages into HTML at build time, so the text is in the page
// before JavaScript runs (for AI crawlers, Bing, and faster first paint). Runs after
// `vite build` (see the "build" script). api/render.js inserts these files into each page.
//
// Output: dist/prerender/<page>.html   e.g. dist/prerender/products/oee-dashboard.html
//         ("/" is saved as dist/prerender/index.html)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "dist", "prerender");

// Pages to prerender
export const PRERENDER_PATHS = ["/", "/products/oee-dashboard", "/services/iiot"];

// Serve the homepage through api/render.js too (Vercel would otherwise send the static
// dist/index.html for "/" and skip the page text). api/render.js uses shell.html as its template.
const shell = path.join(root, "dist", "index.html");
if (fs.existsSync(shell)) fs.renameSync(shell, path.join(root, "dist", "shell.html"));

// Prerendering only adds text for crawlers. If anything here fails, the deploy still goes
// ahead and the affected pages simply render in the browser, exactly as before.
fs.mkdirSync(outDir, { recursive: true });
const writeManifest = (entries) =>
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(Object.fromEntries(entries), null, 2));
const cleanUp = () => fs.rmSync(path.join(root, "dist-prerender"), { recursive: true, force: true });

let render;
try {
  ({ render } = await import(pathToFileURL(path.join(root, "dist-prerender", "entry-prerender.js")).href));
} catch (err) {
  console.error("PRERENDER SKIPPED: the prerender bundle could not load (usually browser-only code", err);
  console.error("running at import time). Pages will render in the browser as before.");
  writeManifest([]);
  cleanUp();
  process.exit(0);
}

/**
 * The browser replaces this HTML as soon as React starts, so nothing in it may start
 * downloads the live app wouldn't: apart from the header logo, images keep their alt text
 * (what crawlers read) but their file is only fetched once React draws the page, exactly
 * as today. Embedded videos and iframes don't load either.
 */
function tidy(html) {
  let images = 0;
  return html
    .replace(/<img\b[^>]*>/g, (tag) =>
      ++images === 1 ? tag : tag.replace(/\s(src|srcset)=/g, " data-prerender-$1=")
    )
    .replace(/<iframe\b[^>]*>/g, (tag) => tag.replace(/\ssrc=/, " data-prerender-src="))
    .replace(/<video\b(?![^>]*\bpreload=)/g, '<video preload="none"')
    .replace(/<source\b[^>]*>/g, (tag) => tag.replace(/\ssrc=/, " data-prerender-src="));
}

const fileFor = (p) => path.join(outDir, p === "/" ? "index.html" : `${p.slice(1)}.html`);

const done = [];
const failed = [];
for (const p of PRERENDER_PATHS) {
  try {
    const html = tidy(await render(p));
    const file = fileFor(p);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    console.log(`prerendered ${p}  (${Math.round(html.length / 1024)} KB, ~${words} words)`);
    done.push([p.toLowerCase(), path.relative(outDir, file).split(path.sep).join("/")]);
  } catch (err) {
    failed.push(p);
    console.error(`PRERENDER FAILED for ${p} (it will render in the browser as before):`, err);
  }
}
// Which page has which file, read by api/render.js (failed pages are left out)
writeManifest(done);
cleanUp();
console.log(`prerender: ${done.length} page(s) done${failed.length ? `, ${failed.length} failed: ${failed.join(", ")}` : ""}`);
