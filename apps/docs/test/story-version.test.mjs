// File: apps/docs/test/story-version.test.mjs
// "Today · v…" in the story steps follows the version: the partial carries the <!--oc-version-minor--> placeholder
// (no hard-coded version) and ContentPage.astro replaces it with the MAJOR.MINOR of package.json.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (rel) => fs.readFileSync(new URL(rel, import.meta.url), "utf8");

test("story: the partial has no hard-coded version, only the placeholder", () => {
  const html = read("../src/partials/story-steps.html");
  assert.doesNotMatch(html, /Today · v0\.\d/, "no fixed version in the partial");
  assert.match(html, /Today · v<!--oc-version-minor-->/);
});

test("story: ContentPage.astro replaces the placeholder with the MAJOR.MINOR of package.json", () => {
  const astro = read("../src/layouts/ContentPage.astro");
  assert.match(astro, /\.replace\(\/<!--oc-version-minor-->\/g, VERSION\.split\("\."\)\.slice\(0, 2\)\.join\("\."\)\)/);
});
