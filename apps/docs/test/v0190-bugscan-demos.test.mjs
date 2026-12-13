// File: apps/docs/test/v0190-bugscan-demos.test.mjs
// Map: page sources -> trigger demo (small cards) -> border-shape (solid border) -> flex balance (four tags in 12rem)
//      -> navigation-source (one column on a phone) -> element-scoped transition (no unhandled rejection)
//      -> base-select pair in the synced oc-components.css
// Regression (0.19.0 bug scan): demos that hid their content, drew no border, showed no difference, broke words
// at 360 px or threw "Transition was skipped" on a double click; .oc-select won over .appearance-base-select.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const experimental = read("apps/docs/src/content/docs/experimental-css/index.html");
const vt = read("apps/docs/src/content/docs/view-transitions/index.html");

/** The <oc-demo> that follows the heading with this id: [preview, code tabs]. */
function demoAfter(html, id) {
  const at = html.indexOf(`id="${id}"`);
  assert.ok(at >= 0, `no #${id}`);
  const start = html.indexOf("<oc-demo", at);
  const end = html.indexOf("</oc-demo>", start);
  const demo = html.slice(start, end);
  const codeAt = demo.indexOf("<oc-code");
  return { preview: demo.slice(0, codeAt), code: demo.slice(codeAt).replace(/&lt;/g, "<").replace(/&gt;/g, ">") };
}

test("trigger demo: the cards are small enough to fit the 12rem box, preview and code tab agree", () => {
  const { preview, code } = demoAfter(experimental, "trigger-demo");
  const cards = [...preview.matchAll(/class="animate-trigger-fade-in ([^"]*)"/g)].map((m) => m[1]);
  assert.equal(cards.length, 3);
  for (const c of cards) assert.doesNotMatch(c, /\bp-4\b|\bmt-4\b/, "4rem padding made a card taller than the box");
  for (const c of cards) assert.ok(code.includes(`class="animate-trigger-fade-in ${c}"`), "code tab = preview");
  assert.match(code, /entry 0% exit 100%/);
  assert.doesNotMatch(code, /ease-out both/);
});

test("border-shape demo: the boxes have a solid border with a colour (border-2 alone draws nothing)", () => {
  const { preview, code } = demoAfter(experimental, "border-shape");
  const boxes = [...preview.matchAll(/class="(ex-shape [^"]*)"/g)].map((m) => m[1]);
  assert.equal(boxes.length, 2);
  for (const b of boxes) {
    assert.match(b, /\bborder-solid\b/);
    assert.match(b, /\bborder-teal-\d+\b/);
    assert.ok(code.includes(`class="${b}"`), "code tab = preview");
  }
});

test("flex balance demo: four fixed tags in a 12rem row (wrap 3+1, balance 2+2, line-count-3 three lines)", () => {
  const { preview, code } = demoAfter(experimental, "flex-balance");
  const rows = [...preview.matchAll(/<div class="(flex flex-wrap[^"]*)">((?:<span[^>]*>[^<]*<\/span>)+)<\/div>/g)];
  assert.deepEqual(rows.map((r) => r[1]), ["flex flex-wrap gap-0.5 w-12", "flex flex-wrap-balance gap-0.5 w-12", "flex flex-wrap-balance flex-line-count-3 gap-0.5 w-12"]);
  for (const r of rows) {
    assert.equal((r[2].match(/<span class="w-3 /g) || []).length, 4, "four tags of 3rem");
    assert.ok(code.includes(`<div class="${r[1]}">`), "code tab = preview");
  }
  assert.match(preview, /sup-note--balance/, "a note where flex-wrap: balance is not supported");
});

test("navigation-source demo: one column on a phone, three from sm up (preview and code tab)", () => {
  const { preview, code } = demoAfter(vt, "navigation-source");
  assert.match(preview, /<div class="grid grid-cols-1 sm:grid-cols-3 gap-0.5">/);
  assert.match(code, /<div class="grid grid-cols-1 sm:grid-cols-3 gap-0.5">/);
  assert.doesNotMatch(preview + code, /class="grid grid-cols-3 gap-0.5"/);
});

test("element-scoped demo: one transition at a time, the promises of a skipped transition are caught (preview and code)", () => {
  const { preview, code } = demoAfter(vt, "element-scoped");
  for (const part of [preview, code]) {
    assert.match(part, /if \(running\) return;/);
    assert.match(part, /transition\.ready\.catch\(/);
    assert.match(part, /transition\.finished\.catch\(\(\) => \{\}\)\.finally\(/);
    assert.doesNotMatch(part, /if \(scoped\) list\.startViewTransition\(change\);/);
  }
});

test("synced oc-components.css: .oc-select.appearance-base-select keeps base-select (after sync:omniaui)", (t) => {
  const file = path.join(root, "public/css/oc-components.css");
  if (!fs.existsSync(file)) return t.skip("no built oc-components.css");
  const css = fs.readFileSync(file, "utf8");
  assert.match(css, /\.oc-select\.appearance-base-select,?\s*[^{]*\{[^}]*appearance: base-select/);
});
