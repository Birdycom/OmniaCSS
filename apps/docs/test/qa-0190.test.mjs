// File: apps/docs/test/qa-0190.test.mjs
// Map: findings of the full QA round before 0.19.0 on omniacss.eu
// - /docs/sizing/height "Parts and multiples of a screen": the 25svh / 50svh bars ran out of a fixed-height plot
//   (225 and 450 px in a box of 132 px); now shown at half size in a box that grows with them, HTML tab = preview
// - /html/: the v0.19.0 badge stood under the page title instead of on the demo titles
// (Copy page / Copy prompt on every page and LF-only Markdown twins: page-md.test.mjs)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8").replace(/\r\n/g, "\n");
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

test("height: the svh demo fits its box (no fixed plot height) and the HTML tab shows the same bars", () => {
  const src = read("apps/docs/src/content/docs/sizing/height.html");
  const start = src.indexOf('<oc-demo title="h-25svh, h-50svh">');
  assert.ok(start >= 0);
  const body = src.slice(start, src.indexOf("</oc-demo>", start));
  const preview = body.split("<oc-code")[0];
  assert.doesNotMatch(preview, /sz-h--10lvh|sz-vplot/, "the bars sit in a fixed-height plot again");
  assert.match(preview, /class="zoom-50"><div class="bg-teal-70 w-8 h-25svh">/);
  assert.match(preview, /class="zoom-50"><div class="bg-teal-70 w-8 h-50svh">/);
  const code = decode(body.match(/<oc-code lang="html">([\s\S]*?)<\/oc-code>/)[1]);
  for (const cls of ["h-25svh", "h-50svh"]) {
    assert.ok(code.includes(`<div class="zoom-50"><div class="bg-teal-70 w-8 ${cls}"></div></div><span class="sz-val">.${cls}</span>`), `HTML tab misses ${cls}`);
  }
});

test("/html/: the version badge sits on the demo titles, not under the page title", () => {
  const src = read("apps/docs/src/content/html/index.html");
  assert.doesNotMatch(src, /oc-section-header__badge-version/, "badge under the page title");
  const sections = src.split(/(?=<h3 class="oc-section-content__title)/).slice(1);
  let withDemo = 0;
  for (const s of sections) {
    if (!/<oc-demo\b/.test(s)) continue;
    withDemo++;
    assert.match(s, /^<h3[^>]*>[^\n]*<span class="oc-badge-version">v\d+\.\d+\.\d+<\/span><\/h3>/, s.slice(0, 120));
  }
  assert.ok(withDemo >= 8, `${withDemo} demo sections`);
});
