// File: apps/docs/test/functions-omniaui.test.mjs
// Map: docs/functions/index.html, the four "In OmniaUI" demos -> links go to the OmniaUI site (crossLinks + OMNIAUI_URL),
//      every demo has its explanation (package + stylesheet + link), the progress preview uses the real value property.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CONTENT, OMNIAUI_URL, crossLinks } from "../src/lib/site.mjs";

const src = fs.readFileSync(path.join(CONTENT, "docs/functions/index.html"), "utf8");

test("every /ui/ link becomes an OmniaUI url; none stays relative", () => {
  const out = crossLinks(src);
  assert.doesNotMatch(out, /href="(?:\/|(?:\.\.\/)+)ui\//);
  for (const c of ["progress", "meter-row", "chart", "status-dot", "severity-card", "accordion"]) assert.ok(out.includes(`href="${OMNIAUI_URL}/ui/components/${c}.html"`), c);
});

test("each In OmniaUI demo has an explanation with the package, the stylesheet and a link", () => {
  for (const name of ["Progress", "Chart tokens", "Status dot", "Accordion"]) {
    const at = src.indexOf(`<oc-demo title="In OmniaUI: ${name}">`);
    assert.ok(at > 0, name);
    const before = src.slice(src.lastIndexOf("<h3", at), at);
    assert.match(before, /@birdycom\/omniaui\/dist\/components\.css/, name);
    assert.match(before, /Use <code>[^<]+<\/code>[^;]*; use /, name);
    assert.match(before, /href="\/ui\/components\/[\w-]+\.html">[^<]+ in OmniaUI<\/a>/, name);
  }
});

test("the progress preview and its html tab set the width with --oc-progress-value, like the components", () => {
  const demo = src.slice(src.indexOf('<oc-demo title="In OmniaUI: Progress">'), src.indexOf('<oc-code lang="tsx">', src.indexOf('<oc-demo title="In OmniaUI: Progress">')));
  for (const v of ["100%", "80%", "95%"]) {
    assert.ok(demo.includes(`style="--oc-progress-value: ${v}"></div>`), `preview ${v}`);
    assert.ok(demo.includes(`style="--oc-progress-value: ${v}"&gt;`), `code ${v}`);
  }
  assert.doesNotMatch(demo, /w-perc-|w-full/);
});
