// File: apps/docs/test/fixes-0190.test.mjs
// Regression tests for the open points of 0.19.0 (10 December 2026).
// Map: site footer bar on a phone (fade over the text, snap, same sheet as OmniaUI) -> named container demo: the HTML
//      tab has the same elements as the preview.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const docs = path.join(root, "apps/docs/src/content/docs");
const toPx = (v) => (v.endsWith("rem") ? parseFloat(v) * 16 : parseFloat(v));

test("footer bar on a phone: the fade covers the link text, links snap, no page-wide scroll", () => {
  const css = fs.readFileSync(path.join(root, "public/css/oc-docs-v2.css"), "utf8");
  // The links scroll inside their own strip; the bar never makes the page scroll sideways.
  assert.match(css, /\.ocd-footer:not\(\.oc-theme-scope \*\) \.oc-footerbar-links \{[^}]*min-inline-size: 0;[^}]*overflow-x: auto;/);
  const narrow = css.match(/@media \(max-width: 760px\) \{([\s\S]*?)\n\}/);
  assert.ok(narrow, "phone block of the footer bar not found");
  const rule = narrow[1].match(/\.ocd-footer:not\(\.oc-theme-scope \*\) \.oc-footerbar-links \{([^}]*)\}/);
  assert.ok(rule, "phone rule of the footer links not found");
  const mask = rule[1].match(/mask-image: linear-gradient\(to left, transparent(?: [\d.]+(?:rem|px))?, #000 ([\d.]+(?:rem|px))\)/);
  assert.ok(mask, "fade of the footer links not found");
  const pad = rule[1].match(/padding-inline-end: ([\d.]+(?:rem|px))/);
  // Before: the fade (2rem) ended almost inside the end padding (1.5rem), so a cut link looked like a bar running off
  // the screen. The opaque stop has to lie at least 1.5rem past the padding.
  assert.ok(toPx(mask[1]) - toPx(pad[1]) >= 24, `fade ${mask[1]} hardly reaches past the padding ${pad[1]}`);
  assert.match(rule[1], /scroll-snap-type: x proximity/);
  assert.match(narrow[1], /\.oc-footerbar-links > li \{ scroll-snap-align: start; \}/);
});

test("footer bar sheet is the same as in OmniaUI (its only source, scripts/sync-omniaui.mjs)", { skip: !fs.existsSync(path.join(root, "../omniaUI/public/css/oc-docs-v2.css")) }, () => {
  const here = fs.readFileSync(path.join(root, "public/css/oc-docs-v2.css"), "utf8");
  const there = fs.readFileSync(path.join(root, "../omniaUI/public/css/oc-docs-v2.css"), "utf8");
  assert.equal(here, there);
});

test("container queries, named containers: the HTML tab has the same elements as the preview", () => {
  const src = fs.readFileSync(path.join(docs, "container-queries/index.html"), "utf8");
  const i = src.indexOf('<oc-demo title="@container sidebar (min-width: 26rem)"');
  assert.ok(i >= 0);
  const demo = src.slice(i, src.indexOf("</oc-demo>", i));
  const code = demo.slice(demo.indexOf("<oc-code"));
  const preview = demo.slice(0, demo.indexOf("<oc-code")).replace(/<div class="cqd-readout[^>]*><\/div>/, "");
  // Preview: the sidebar box (a div), the card container and the note; the code tab must show the same three divs.
  const box = preview.slice(preview.indexOf('<div class="cqd-box'));
  assert.equal((box.match(/<div[\s>]/g) || []).length, 3);
  assert.equal((code.match(/&lt;div[\s&]/g) || []).length, 3);
  assert.doesNotMatch(code, /&lt;aside/);
  assert.match(code, /&lt;div class="cq-inline cq-name-sidebar resize-x overflow-auto"&gt;/);
});
