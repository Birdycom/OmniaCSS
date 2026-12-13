// File: apps/docs/test/demo-balance.test.mjs
// Every docs page must have balanced demo, section and code blocks: a stray closing
// tag (e.g. a duplicated demo tail) would render preview elements that are not in the code.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const contentDir = fileURLToPath(new URL("../src/content/", import.meta.url));

const htmlFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(full) : entry.name.endsWith(".html") ? [full] : [];
  });

const count = (html, tag) => {
  const open = html.match(new RegExp(`<${tag}[\\s>]`, "g"));
  const close = html.match(new RegExp(`</${tag}>`, "g"));
  return [(open ? open.length : 0), (close ? close.length : 0)];
};

test("docs: every page has balanced oc-demo, section and oc-code blocks", () => {
  const fouten = [];
  for (const file of htmlFiles(contentDir).sort()) {
    const html = fs.readFileSync(file, "utf8");
    for (const tag of ["oc-demo", "section", "oc-code"]) {
      const [open, close] = count(html, tag);
      if (open !== close) fouten.push(`${path.relative(contentDir, file)}: <${tag}> ${open} open, ${close} close`);
    }
  }
  assert.deepEqual(fouten, []);
});
