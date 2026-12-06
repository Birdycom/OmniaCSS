// File: apps/docs/test/typing-caret-0180.test.mjs
// .animate-typing: the caret is a 0.6ch border. With border-box sizing it took the room of the last character, so the
// finished line was cut off (meet-uitlijning 4/12/2026: "npx omniacss build --watch" 9 px wider than its box at 1980).
// The width now counts the caret too.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("animate-typing: width = characters + the 0.6ch caret", () => {
  const scss = fs.readFileSync(path.join(ROOT, "src/scss/utilities/_motion_transforms.scss"), "utf8");
  const rule = scss.match(/\.animate-typing\s*\{([^}]*)\}/)[1];
  assert.match(rule, /inline-size:\s*calc\(\(var\(--oc-typing-chars,\s*20\)\s*\+\s*0\.6\)\s*\*\s*1ch\)/);
  assert.match(rule, /border-inline-end:\s*0\.6ch solid/);
});

for (const file of ["public/css/omnia_main.css", "public/css/omnia_main.min.css"]) {
  test(`animate-typing: ${file} has the caret in the width`, (t) => {
    const p = path.join(ROOT, file);
    if (!fs.existsSync(p)) return t.skip("not built");
    const css = fs.readFileSync(p, "utf8");
    const i = css.indexOf(".animate-typing{") >= 0 ? css.indexOf(".animate-typing{") : css.indexOf(".animate-typing {");
    assert.ok(i >= 0);
    // the minifier may reorder it: calc(1ch * (.6 + var(--oc-typing-chars,20)))
    const rule = css.slice(i, css.indexOf("}", i)).replace(/\s+/g, "");
    assert.match(rule, /inline-size:calc\((\(var\(--oc-typing-chars,20\)\+0?\.6\)\*1ch|1ch\*\(0?\.6\+var\(--oc-typing-chars,20\)\))\)/);
  });
}
