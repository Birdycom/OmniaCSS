// File: packages/cli/test/quarter-scale019.test.mjs
// Tests the 0.19.1 size scale: the former quarter families (size, top, inset, translate, min-w, space-x, ...) use the padding scale.
// Map: dist/omnia.css (npm run build first; "npm test" does that) -> rule lookup by class -> declarations
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = (await fs.readFile(path.join(root, "packages/core/dist/omnia.css"), "utf8")).replace(/\r\n/g, "\n");
// the class as written in the CSS (dot escaped), then escaped again for the regular expression
const esc = (c) => c.replace(/[.\/:[\]]/g, (m) => "\\" + m).replace(/[\\.]/g, (m) => "\\" + m);
const rule = (cls) => {
  const m = new RegExp(`(?:^|\\n)\\.${esc(cls)}\\s*\\{([^}]*)\\}`).exec(css);
  return m ? m[1].replace(/\s+/g, " ").trim() : null;
};

test("name = size in rem, like padding", () => {
  assert.equal(rule("size-1"), "width: 1rem; height: 1rem;");
  assert.equal(rule("size-0.2"), "width: 0.25rem; height: 0.25rem;");
  assert.equal(rule("top-1.5"), "top: 1.5rem;");
  assert.equal(rule("top-0"), "top: 0;");
  assert.equal(rule("min-w-3"), "min-width: 3rem;");
  assert.equal(rule("max-h-10"), "max-height: 10rem;");
  assert.equal(rule("inline-size-2"), "inline-size: 2rem;");
  assert.equal(rule("block-size-0.5"), "block-size: 0.5rem;");
  assert.equal(rule("border-spacing-y-0.5"), "border-spacing: 0 0.5rem;");
  assert.equal(rule("indent-1"), "text-indent: 1rem;");
  assert.equal(rule("shape-m-1"), "shape-margin: 1rem;");
  assert.equal(rule("inset-x-2"), "left: 2rem; right: 2rem;");
});

test("negative and translate steps", () => {
  assert.equal(rule("-top-1"), "top: calc(1rem * -1);");
  assert.match(rule("translate-y-1"), /--oc-translate-y: 1rem;/);
  assert.match(rule("-translate-x-0.5"), /--oc-translate-x: calc\(0\.5rem \* -1\);/);
});

test("the old quarter names are gone", () => {
  for (const c of ["size-24", "min-w-96", "max-h-96", "inline-size-176", "top-12", "inline-size-cap-176", "min-w-45"]) assert.equal(rule(c), null, c);
  assert.equal(rule("inline-size-cap-10"), "inline-size: min(100%, 10rem);");
});

test("the size families go on in whole rems above 10rem", () => {
  assert.equal(rule("min-w-24"), "min-width: 24rem;");
  assert.equal(rule("max-h-12"), "max-height: 12rem;");
  assert.equal(rule("inline-size-44"), "inline-size: 44rem;");
  assert.equal(rule("inline-size-cap-22"), "inline-size: min(100%, 22rem);");
});
