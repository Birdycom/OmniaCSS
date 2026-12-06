// File: apps/docs/test/btn-color-classes-0180.test.mjs
// Map: colour lesson (oc-btn + colour classes, preview = HTML tab, contrast-safe steps) -> utilities, colours overview and
//      gradients use .oc-btn with colour classes -> page-local button helpers gone -> release note
// Since 0.18.0 colour classes on an .oc-btn win (OmniaUI), so the docs show them on real Omnia buttons.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const docs = path.join(root, "apps/docs/src/content/docs");
const read = (rel) => fs.readFileSync(path.join(docs, rel), "utf8");
const unescape = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
/** The demo block with this title. */
function demo(src, title) {
  const i = src.indexOf(`<oc-demo title="${title}"`);
  assert.ok(i >= 0, `demo "${title}" not found`);
  return src.slice(i, src.indexOf("</oc-demo>", i));
}
const buttons = (html) => [...html.matchAll(/<button type="button" class="([^"]+)"/g)].map((m) => m[1]);

test("colors lesson: hover buttons are .oc-btn with colour classes, preview and HTML tab identical", () => {
  const d = demo(read("colors/examples.html"), "Hover the buttons: each one turns clearly darker");
  const preview = buttons(d.slice(0, d.indexOf("<oc-code")));
  const code = buttons(unescape(d.slice(d.indexOf("<oc-code"))));
  assert.deepEqual(preview, code);
  assert.deepEqual(preview, [
    "oc-btn oc-btn--lg bg-royalblue-60 hover:bg-royalblue-95 text-white transition-colors duration-200",
    "oc-btn oc-btn--lg bg-green-60 hover:bg-green-95 text-white transition-colors duration-200",
    "oc-btn oc-btn--lg bg-red-70 hover:bg-red-95 text-white transition-colors duration-200",
  ]);
  // white text on 16px: only steps with at least 4.5:1 (vividblue-80 and red-60 were below)
  assert.doesNotMatch(d, /bg-vividblue-80|bg-red-60\b/);
  // the focus ring is the button's own (.oc-btn:focus-visible), no outline utilities needed
  assert.doesNotMatch(d, /focus-visible:outline/);
});

test("utilities, colours overview and gradients: coloured buttons are .oc-btn, page-local button styles removed", () => {
  const ut = read("utilities.html");
  assert.equal(buttons(ut).filter((c) => /\bbg-vividblue-90\b/.test(c) && /^oc-btn oc-btn--lg /.test(c)).length, 4);
  assert.equal(buttons(unescape(ut)).filter((c) => /^oc-btn oc-btn--lg bg-vividblue-90/.test(c)).length, 8);
  assert.doesNotMatch(ut, /ut-btn|ut-badge-btn/);
  assert.match(ut, /\.ut-layer > \.oc-btn \{ grid-area: 1 \/ 1; \}/);
  const ov = read("colors/index.html");
  assert.deepEqual(buttons(ov).filter((c) => c.startsWith("oc-btn bg-")), [
    "oc-btn bg-vividblue-90 hover:bg-vividblue-95 text-white",
    "oc-btn bg-green-70 hover:bg-green-80 text-white",
    "oc-btn bg-red-70 hover:bg-red-80 text-white",
  ]);
  assert.doesNotMatch(ov, /\.ov-btns button \{/);
  const gr = read("gradients/index.html");
  assert.ok(buttons(gr).includes("oc-btn oc-btn--pill bg-linear-to-r from-blue to-indigo text-white"));
  assert.ok(unescape(gr).includes('<button type="button" class="oc-btn oc-btn--pill bg-linear-to-r from-blue to-indigo text-white">'));
  assert.doesNotMatch(gr, /gr-btn/);
});

test("release notes: colour classes on .oc-btn win, listed under changed", () => {
  // Before "npm run release" the notes are in release-notes-next.json; the release moves them into release-history.json.
  const next = JSON.parse(fs.readFileSync(path.join(root, "docs/release-notes-next.json"), "utf8"));
  const history = JSON.parse(fs.readFileSync(path.join(root, "docs/release-history.json"), "utf8"));
  // 0.18.1: once 0.18.0 is in the history, release-notes-next.json holds the notes of the next version.
  const notes = history.releases.find((r) => r.version === "0.18.0")?.notes ?? next;
  const line = (notes.changed ?? []).find((l) => l.startsWith("Button: colour classes on an .oc-btn now win"));
  assert.ok(line);
  assert.match(line, /can look different now/);
});
