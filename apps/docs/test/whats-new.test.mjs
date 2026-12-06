// File: apps/docs/test/whats-new.test.mjs
// Map: <oc-whats-new> on the docs home (src/lib/whats-new.mjs) -> it is about OmniaCSS: the newest version badge, its
// sections and changed docs pages, with links into /docs/; no OmniaUI components or blocks.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { freshCss, whatsNewHtml } from "../src/lib/whats-new.mjs";

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oc-whats-new-"));
  fs.mkdirSync(path.join(dir, "effects"));
  fs.mkdirSync(path.join(dir, "selectors"));
  fs.writeFileSync(path.join(dir, "effects", "filters.html"), `<!--oc-page {"title":"OmniaCSS Docs - Filters & Backdrop","head":["<style>/* 9.9.9 demos */</style>"]}-->
<h3 class="oc-section-content__title" id="blur-demo">Blur <span class="oc-badge-version">v1.2.0</span></h3>
<h3 class="oc-section-content__title" id="old">Old one <span class="oc-badge-version">v0.2.0</span></h3>
<h3 id="no-badge">Plain</h3>`);
  fs.writeFileSync(path.join(dir, "selectors", "index.html"), `<!--oc-page {"title": "OmniaCSS Docs - Selectors"}-->
<h3 class="oc-section-content__title" id="modal">:modal &amp; :fullscreen <span class="oc-badge-version">v1.2.0</span></h3>`);
  fs.writeFileSync(path.join(dir, "transforms.html"), `<!--oc-page {"title":"OmniaCSS Docs - Transforms"}-->
<table><tr><td><code>.group-focus-visible:rotate-180</code></td><td>rotate on focus (v1.2.0)</td></tr></table>`);
  fs.writeFileSync(path.join(dir, "untouched.html"), `<!--oc-page {"title":"OmniaCSS Docs - Untouched, 1.2.0 in a comment"}--><!-- v1.2.0 --><p>Nothing new (v1.1.0).</p>`);
  return dir;
}

test("freshCss takes the newest badge and lists its sections and changed pages", () => {
  const f = freshCss(fixture(), "/docs/");
  assert.equal(f.version, "1.2.0");
  assert.deepEqual(f.sections.map((s) => [s.label, s.page, s.href]), [
    ["Blur", "Filters & Backdrop", "/docs/effects/filters.html#blur-demo"],
    [":modal & :fullscreen", "Selectors", "/docs/selectors/#modal"],
  ]);
  assert.deepEqual(f.pages.map((p) => p.href).sort(), ["/docs/effects/filters.html", "/docs/selectors/", "/docs/transforms.html"]);
});

test("freshCss returns null without any version badge", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oc-whats-new-empty-"));
  fs.writeFileSync(path.join(dir, "a.html"), "<h3 id=\"a\">A</h3>");
  assert.equal(freshCss(dir), null);
});

test("the panel is about the CSS: section and page chips, no OmniaUI components or blocks", () => {
  const html = whatsNewHtml(freshCss(fixture(), "/docs/"));
  assert.match(html, /class="dx-new"/);
  assert.match(html, /What is new in v1\.2\.0/);
  assert.match(html, /New in the CSS <small>2<\/small>/);
  assert.match(html, /Updated docs pages <small>3<\/small>/);
  assert.match(html, /href="\/docs\/effects\/filters\.html#blur-demo">Blur<small>Filters &amp; Backdrop<\/small>/);
  assert.doesNotMatch(html, /components|blocks|\/ui\//i);
});

test("the real docs content has a newest version with linked sections", () => {
  const f = freshCss();
  assert.ok(f, "no version badge found in the docs content");
  assert.ok(f.sections.length > 0);
  for (const s of f.sections) assert.match(s.href, /^\/docs\/[^#]*#[\w-]+$/);
  const html = whatsNewHtml(f);
  assert.doesNotMatch(html, /dx-new-chip"[^>]*href="https:\/\/omniaui/);
});
