// File: apps/docs/test/anchor-visible.test.mjs
// position-visibility: the spec name is anchor-visible (0.18.0). Measured 1/12/2026: Chromium 158 and WebKit 27.2 accept
// anchor-visible, Firefox 159 only the older anchors-visible. Measured 4/12/2026: Chromium logs a deprecation warning
// for a plain anchors-visible value while parsing, also as the first of two declarations and also inside a @supports
// block that does not apply. So both classes write anchor-visible, and only a browser without it gets the older value
// through a custom property inside @supports not (...): Chromium stays quiet, Firefox keeps anchors-visible.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const CLASSES = [".anchor-visibility-anchor-visible", ".anchor-visibility-anchors-visible"];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Checks one stylesheet text (source, expanded or minified). */
function checkCss(css, where) {
  for (const cls of CLASSES) {
    const base = new RegExp(`${esc(cls)}[^{]*\\{\\s*position-visibility:\\s*anchor-visible;?\\s*\\}`);
    assert.match(css, base, `${where}: ${cls} writes position-visibility: anchor-visible`);
  }
  const sup = css.match(/@supports\s+not\s*\(\s*position-visibility:\s*anchor-visible\s*\)\s*\{([\s\S]*?\})\s*\}/);
  assert.ok(sup, `${where}: @supports not (position-visibility: anchor-visible) block`);
  for (const cls of CLASSES) assert.ok(sup[1].includes(cls), `${where}: ${cls} in the fallback block`);
  assert.match(sup[1], /--oc-anchor-visible-old:\s*anchors-visible;\s*position-visibility:\s*var\(--oc-anchor-visible-old\)/, `${where}: older value only through the custom property`);
  // No plain anchors-visible value anywhere (that is what makes Chromium warn)
  assert.doesNotMatch(css, /position-visibility:\s*anchors-visible/, `${where}: no plain position-visibility: anchors-visible`);
}

test("anchor-visible: the source writes the spec name and the quiet fallback", () => {
  checkCss(fs.readFileSync(path.join(ROOT, "src/scss/utilities/_anchor_positioning.scss"), "utf8"), "scss");
});

for (const file of ["public/css/omnia_main.css", "public/css/omnia_main.min.css"]) {
  test(`anchor-visible: ${file} keeps the spec name and the fallback`, (t) => {
    const p = path.join(ROOT, file);
    if (!fs.existsSync(p)) return t.skip("not built");
    checkCss(fs.readFileSync(p, "utf8"), file);
  });
}

test("anchor-visible: the docs list the new class and the older name", () => {
  const html = fs.readFileSync(path.join(ROOT, "apps/docs/src/content/docs/anchor-positioning/index.html"), "utf8");
  assert.match(html, /<code>\.anchor-visibility-anchor-visible<\/code>/);
  assert.match(html, /<code>\.anchor-visibility-anchors-visible<\/code><\/td><td>Older name/);
});
