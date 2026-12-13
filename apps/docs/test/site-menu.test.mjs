// File: apps/docs/test/site-menu.test.mjs
// The fixed top menu is the same on every generated page (home, docs, HTML, story, release notes, legal, 404): every
// HEADER_LINKS item, in the same order, with "HTML" right after "Docs". omniaui.eu has the same list (keep both equal).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HEADER_LINKS } from "../src/lib/site.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const PUBLIC = path.join(ROOT, "public");

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const menuLabels = (html) => {
  const nav = html.match(/<ul class="oc-navmenu oc-navmenu--site">([\s\S]*?)<\/ul>/);
  return nav ? [...nav[1].matchAll(/<a class="oc-navmenu-link"[^>]*>([^<]+)<\/a>/g)].map((m) => m[1].trim()) : null;
};

test("HEADER_LINKS has HTML right after Docs", () => {
  const ids = HEADER_LINKS.map((l) => l.id);
  assert.equal(ids[ids.indexOf("docs") + 1], "html");
});

test("every generated page with the top bar shows the full menu, HTML included", () => {
  const expected = HEADER_LINKS.map((l) => l.label);
  const pages = htmlFiles(PUBLIC).filter((f) => fs.readFileSync(f, "utf8").includes('class="oc-topbar-nav"'));
  const kinds = new Set(pages.map((f) => path.relative(PUBLIC, f).split(path.sep)[0].replace(/\.html$/, "")));
  for (const kind of ["index", "docs", "html", "story", "release-notes", "legal"]) assert.ok(kinds.has(kind), `pages of type ${kind} have the top bar`);
  for (const file of pages) {
    const labels = menuLabels(fs.readFileSync(file, "utf8"));
    assert.deepEqual(labels, expected, path.relative(ROOT, file));
  }
});
