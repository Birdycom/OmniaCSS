// File: apps/docs/test/height-demo-0190.test.mjs
// Map: docs/sizing/height.html, demo "Parts and multiples of a screen" -> preview bars = HTML tab bars
// Regression (0.19.0 rescan): the preview colored the bars with the docs-only class .sz-fill, the HTML tab did not, so the
// copied code gave invisible bars. Both now use a real OmniaCSS background class.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const page = fs.readFileSync(path.join(ROOT, "apps/docs/src/content/docs/sizing/height.html"), "utf8");
const demo = page.slice(page.indexOf('id="viewport-steps"'), page.indexOf('id="browser-support"'));
const [preview, code] = demo.split('<oc-code lang="html">');
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const bars = (html) => [...html.matchAll(/<div class="([^"]*\bh-\d+svh\b[^"]*)"/g)].map((m) => m[1]);

test("the bars carry the same classes in preview and HTML tab, with a real background class", () => {
  assert.ok(preview && code);
  const shown = bars(preview);
  assert.equal(shown.length, 2);
  assert.deepEqual(bars(decode(code)), shown);
  for (const cls of shown) {
    assert.doesNotMatch(cls, /\bsz-fill\b/);
    assert.match(cls, /\bbg-[a-z]+-\d+\b/);
  }
  const css = fs.readFileSync(path.join(ROOT, "public/css/omnia_main.css"), "utf8");
  for (const cls of shown) assert.ok(css.includes(`.${cls.match(/\bbg-[a-z]+-\d+\b/)[0]} {`), `${cls}: background class exists`);
});
