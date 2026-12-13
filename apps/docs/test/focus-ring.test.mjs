// File: apps/docs/test/focus-ring.test.mjs
// Every focusable demo element must show a visible focus ring: Chrome gives focus to the
// document inside the frame, so the iframe ring lives in the srcdoc (body:focus-visible +
// <body tabindex='0'>); focusable <ul tabindex="0"> lists carry focus-visible:outline-2.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const RING = "focus-visible:outline-2";

const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");
const classes = (tag) => (tag.match(/class="([^"]*)"/) || [, ""])[1];

test("focus ring: every real <iframe> with a srcdoc carries the ring inside the srcdoc", () => {
  for (const file of ["apps/docs/src/content/html/index.html", "apps/docs/src/content/docs/experimental-css/index.html"]) {
    const tags = read(file).match(/<iframe\b[^]*?srcdoc="[^"]*"[^>]*>/g) || [];
    assert.ok(tags.length >= 1, `${file}: at least one real <iframe>`);
    const withSrcdoc = tags.filter((tag) => /\bsrcdoc="/.test(tag));
    assert.ok(withSrcdoc.length >= 1, `${file}: at least one <iframe> with a srcdoc`);
    for (const tag of withSrcdoc) {
      assert.ok(tag.includes("body:focus-visible"), `${file}: srcdoc has body:focus-visible`);
      assert.ok(tag.includes("<body tabindex='0'>"), `${file}: srcdoc has <body tabindex='0'>`);
    }
  }
});

test("focus ring: every focusable <ul tabindex=\"0\"> in experimental-css has focus-visible:outline-2", () => {
  const tags = read("apps/docs/src/content/docs/experimental-css/index.html").match(/<ul\b[^>]*tabindex="0"[^>]*>/g) || [];
  for (const tag of tags) {
    assert.ok(classes(tag).split(/\s+/).includes(RING), `experimental-css: <ul tabindex="0"> has ${RING}`);
  }
});
