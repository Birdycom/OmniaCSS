// File: apps/docs/test/story.test.mjs
// "Our story" (home section 08 and /story.html): the first version is 0.1.0 (May 2022), never 0.0.1; every screenshot
// it shows exists, the grid details are 4:3 (equal height in the grid) and each one opens in the lightbox.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const FILES = ["apps/docs/src/content/story.html", "apps/docs/src/content/index.html", "apps/docs/src/partials/story-2022.html", "apps/docs/src/partials/story-steps.html", "public/css/oc-story.css"];

/** Width and height of a PNG from its header. */
function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

test("story: the first version is 0.1.0, not 0.0.1", () => {
  for (const f of FILES) {
    const s = read(f);
    assert.doesNotMatch(s, /\b0\.0\.1\b|v001-/, `${f} still names 0.0.1`);
  }
  assert.match(read("apps/docs/src/partials/story-2022.html"), /v0\.1\.0 · May 2022/);
});

test("story: every screenshot exists, grid details are 4:3, viewer pages 16:10, and match their width/height", () => {
  const html = read("apps/docs/src/partials/story-2022.html");
  const imgs = [...html.matchAll(/<img src="\/img\/story\/([^"]+)" width="(\d+)" height="(\d+)"/g)];
  assert.ok(imgs.length >= 12, "six shots in the grid and six in the viewer");
  for (const [, name, w, h] of imgs) {
    const file = path.join(ROOT, "public/img/story", name);
    assert.ok(fs.existsSync(file), `${name} exists`);
    const size = pngSize(file);
    assert.deepEqual([size.w, size.h], [Number(w), Number(h)], `${name}: width/height attributes match the file`);
    if (name.endsWith("-360.png")) assert.equal(size.w * 3, size.h * 4, `${name} (grid detail) is 4:3`);
    else assert.equal(size.w * 10, size.h * 16, `${name} (viewer page) is 16:10`);
  }
  for (const [, name] of html.matchAll(/srcset="\/img\/story\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(ROOT, "public/img/story", name)), `${name} exists`);
});

test("story: each shot opens the lightbox at its own slide", () => {
  const html = read("apps/docs/src/partials/story-2022.html");
  const thumbs = [...html.matchAll(/commandfor="st-v010-viewer" data-oc-lightbox-slide="(st-v010-\d+)"/g)].map((m) => m[1]);
  assert.equal(thumbs.length, 6);
  for (const id of thumbs) assert.match(html, new RegExp(`<figure class="oc-lightbox__slide" id="${id}">`));
  assert.match(html, /<dialog class="oc-lightbox" id="st-v010-viewer" closedby="any"/);
});

test("story: no author names, e-mail addresses or local paths in the texts", () => {
  for (const f of FILES) {
    const s = read(f);
    assert.doesNotMatch(s, /[\w.-]+@[\w-]+\.[a-z]{2,}/i, `${f}: e-mail address`);
    assert.doesNotMatch(s, /[A-Z]:\\|\/Users\/|\\webdev\\/, `${f}: local path`);
    assert.doesNotMatch(s, /Serge|Cools/, `${f}: person name`);
  }
});

test("story: the hurdle cards leave the 4-row subgrid of .hm-figs (no cards four times their text height)", () => {
  const css = read("public/css/oc-story.css");
  assert.match(css, /\.st-figs > \.hm-fig \{ grid-row: auto; grid-template-rows: auto 1fr; \}/);
  assert.match(css, /\.st-figs > \.hm-fig > \.hm-fig-body \{ grid-row: auto;/);
  assert.match(css, /\.st-step > \.st-compare \{ align-self: start; \}/);
});

test("story: every .st-old-* class in the CSS is still used by a story partial", () => {
  const css = read("public/css/oc-story.css");
  const html = FILES.filter((f) => f.endsWith(".html")).map(read).join("\n");
  const classes = new Set([...css.matchAll(/\.(st-old(?:-[a-z]+)*)\b/g)].map((m) => m[1]));
  assert.ok(classes.size > 0);
  for (const c of classes) assert.match(html, new RegExp(`class="[^"]*\\b${c}\\b`), `${c} is not used`);
});

test("story: the real 0.1.0 test page on the old side opens the same lightbox slide", () => {
  const steps = read("apps/docs/src/partials/story-steps.html");
  const m = steps.match(/<button[^>]*class="oc-lightbox-thumb st-side-shot"[^>]*>\s*<img src="([^"]+)" width="(\d+)" height="(\d+)"/);
  assert.ok(m, "thumb missing");
  assert.match(steps, /commandfor="st-v010-viewer" data-oc-lightbox-slide="st-v010-1"/);
  const { w, h } = pngSize(path.join(ROOT, "public", m[1]));
  assert.deepEqual([w, h], [Number(m[2]), Number(m[3])]);
});
