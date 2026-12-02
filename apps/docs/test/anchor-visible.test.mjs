// File: apps/docs/test/anchor-visible.test.mjs
// position-visibility: the spec name is anchor-visible (0.18.0). Measured 1/12/2026: Chromium 158 and WebKit 27.2 accept
// anchor-visible, Firefox 159 only the older anchors-visible. So both classes write the old value first and the new one
// after it: a browser that does not know anchor-visible keeps anchors-visible. The minifier must not drop either.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const FALLBACK = /position-visibility:\s*anchors-visible;\s*position-visibility:\s*anchor-visible;?/;

test("anchor-visible: the source writes the fallback first, then the spec name, for the new and the old class", () => {
  const scss = fs.readFileSync(path.join(ROOT, "src/scss/utilities/_anchor_positioning.scss"), "utf8");
  const rule = scss.match(/\.anchor-visibility-anchor-visible,\s*\.anchor-visibility-anchors-visible\s*\{([^}]*)\}/);
  assert.ok(rule, "one rule for .anchor-visibility-anchor-visible and the older .anchor-visibility-anchors-visible");
  assert.match(rule[1], FALLBACK);
});

for (const file of ["public/css/omnia_main.css", "public/css/omnia_main.min.css"]) {
  test(`anchor-visible: ${file} keeps both declarations`, (t) => {
    const p = path.join(ROOT, file);
    if (!fs.existsSync(p)) return t.skip("not built");
    const css = fs.readFileSync(p, "utf8");
    for (const cls of [".anchor-visibility-anchor-visible", ".anchor-visibility-anchors-visible"]) {
      const i = css.indexOf(cls);
      assert.ok(i >= 0, `${cls} in ${file}`);
      const body = css.slice(css.indexOf("{", i), css.indexOf("}", i) + 1);
      assert.match(body, FALLBACK, `${cls}: anchors-visible first, anchor-visible after it`);
    }
  });
}

test("anchor-visible: the docs list the new class and the older name", () => {
  const html = fs.readFileSync(path.join(ROOT, "apps/docs/src/content/docs/anchor-positioning/index.html"), "utf8");
  assert.match(html, /<code>\.anchor-visibility-anchor-visible<\/code>/);
  assert.match(html, /<code>\.anchor-visibility-anchors-visible<\/code><\/td><td>Older name/);
});
