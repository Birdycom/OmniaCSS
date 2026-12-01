// File: apps/docs/test/scroll-utilities.test.mjs
// Map: packages/core/dist/omnia.css scroll-margin / scroll-padding classes <-> the "Scroll Margin & Padding" table on
//      docs/utilities.html (both ways) -> the search keywords spell the brace lists out (scripts/lib/search-index.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CONTENT, REPO } from "../src/lib/site.mjs";
import { tableKeywords } from "../../../scripts/lib/search-index.mjs";

const css = fs.readFileSync(path.join(REPO, "packages/core/dist/omnia.css"), "utf8");
const page = fs.readFileSync(path.join(CONTENT, "docs/utilities.html"), "utf8");
const inCss = new Set([...css.matchAll(/\.(scroll-(?:m|p)(?:[trblxyse]|bs|be)?-(?:inline-|block-)?\d+)(?![\w-])/g)].map((m) => m[1]));
const section = page.slice(page.indexOf('id="scroll-margin-padding"'), page.indexOf("</table>", page.indexOf('id="scroll-margin-padding"')));
const codes = [...section.matchAll(/<td><code>([^<]+)<\/code><\/td>/g)].map((m) => m[1]);
const documented = new Set(tableKeywords(codes).split(" ").filter((w) => /^scroll-[mp][a-z]*-(?:inline-|block-)?\d+$/.test(w)));

test("the scroll table documents every scroll-margin and scroll-padding class of the build", () => {
  assert.ok(inCss.size > 100, `only ${inCss.size} classes found`);
  const missing = [...inCss].filter((c) => !documented.has(c));
  assert.deepEqual(missing, [], "in the CSS but not in the docs");
});

test("the scroll table names no class that the build does not have", () => {
  const extra = [...documented].filter((c) => !inCss.has(c));
  assert.deepEqual(extra, [], "in the docs but not in the CSS");
});

test("search keywords spell brace lists out, ranges stay", () => {
  const k = tableKeywords([".scroll-pl-{0,1,4}", ".focus-visible:scale-{95…125}"]).split(" ");
  for (const w of ["scroll-pl-0", "scroll-pl-1", "scroll-pl-4", "scroll-pl-"]) assert.ok(k.includes(w), w);
  assert.ok(!k.includes("scroll-pl-{0"), "raw brace");
});
