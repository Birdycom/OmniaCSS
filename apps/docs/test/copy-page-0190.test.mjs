// File: apps/docs/test/copy-page-0190.test.mjs (same tests in OmniaUI: packages/ui/test/v0190-copy-page.test.mjs)
// Map: transform (page actions) -> built pages (every Copy page has a .md twin) -> public/js/oc-docs-v2.js (Markdown URL)
// Regression (0.19.0 rescan):
// - "Copy page" said "Copy failed" on moved pages (noindex: /docs/typography/font-families, /docs/typography/font-usage):
//   the buttons came on every docs/** page, but those pages get no .md twin (isMarkdownPage in scripts/lib/page-md.mjs).
// - "Copy page" failed on a folder page opened without its trailing slash (/docs/anchor-positioning): the script asked
//   /docs/anchor-positioning.md instead of /docs/anchor-positioning/index.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { transform } from "../src/lib/transform.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const PAGE = '<section class="oc-docs-section"><div class="oc-section-header"><h1 class="oc-section-header__title">Page</h1><p class="oc-section-header__desc">Intro.</p></div></section>';

test("no Copy page / Copy prompt on a noindex or redirect page (no .md twin there)", () => {
  const noindex = transform(PAGE, "docs/typography/font-families.html", { head: '<meta name="robots" content="noindex, follow">' }).html;
  assert.doesNotMatch(noindex, /data-oc-copy-page|ocd-page-actions/);
  const refresh = transform(PAGE, "docs/old.html", { head: '<meta http-equiv="refresh" content="0; url=new.html">' }).html;
  assert.doesNotMatch(refresh, /data-oc-copy-page|ocd-page-actions/);
  assert.match(transform(PAGE, "docs/typography/font-family.html").html, /data-oc-copy-page/);
});

test("the buttons carry the path of the twin, also for a folder page (index.html)", () => {
  const html = transform(PAGE, "docs/anchor-positioning/index.html").html;
  assert.match(html, /data-oc-copy-page(="")? data-md-href="\/docs\/anchor-positioning\/index\.md"/);
  assert.match(html, /data-oc-copy-prompt(="")? data-md-href="\/docs\/anchor-positioning\/index\.md"/);
});

test("every built page with Copy page has its .md twin next to it (after a build)", (t) => {
  const out = path.join(ROOT, "public");
  const pages = fs.globSync("**/*.html", { cwd: out }).filter((rel) => !/^(node_modules|vendor)\b/.test(rel));
  const withActions = pages.filter((rel) => /data-oc-copy-page|ocd-page-actions/.test(fs.readFileSync(path.join(out, rel), "utf8")));
  if (withActions.length < 20) return t.skip("no site build yet");
  const missing = withActions.filter((rel) => !fs.existsSync(path.join(out, rel.replace(/\.html$/, ".md"))));
  assert.deepEqual(missing, []);
});

test("the site script fetches data-md-href, not a guess from the address", async () => {
  const listeners = {};
  const fetched = [];
  const doc = {
    body: {},
    activeElement: null,
    documentElement: { classList: { add() {}, remove() {} } },
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    getElementById: () => null,
    querySelector: () => null,
  };
  const copied = [];
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "public/js/oc-docs-v2.js"), "utf8"), {
    document: doc, URL, setTimeout: () => 0, clearTimeout,
    location: { origin: "https://site.test", pathname: "/docs/anchor-positioning", href: "https://site.test/docs/anchor-positioning" },
    navigator: { clipboard: { writeText: async (text) => { copied.push(text); } } },
    fetch: async (url) => { fetched.push(String(url)); return { ok: true, text: async () => "# Page" }; },
  });
  const button = (attr) => ({ textContent: "Copy", dataset: { mdHref: "/docs/anchor-positioning/index.md" }, hasAttribute: (n) => n === attr });
  const click = async (btn) => { for (const fn of listeners.click ?? []) await fn({ target: { closest: (sel) => (/data-oc-copy-(page|prompt)/.test(sel) ? btn : null) } }); };
  const page = button("data-oc-copy-page");
  await click(page);
  assert.deepEqual(fetched, ["https://site.test/docs/anchor-positioning/index.md"]);
  assert.equal(page.textContent, "Copied");
  await click(button("data-oc-copy-prompt"));
  assert.match(copied.at(-1), /https:\/\/site\.test\/docs\/anchor-positioning\/index\.md/);
});
