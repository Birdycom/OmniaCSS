// File: apps/docs/test/page-md.test.mjs
// 0.19.0: scripts/lib/page-md.mjs (Markdown twin of a docs page) on OmniaCSS pages. The full converter tests live in
// OmniaUI (packages/ui/test/page-md.test.mjs); the file must stay identical in both repos.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pageToMarkdown, isMarkdownPage, htmlToMarkdown } from "../../../scripts/lib/page-md.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("docs page: title, source line, code tab, class table; no sidebar or badges", () => {
  const html = `<html><body><aside class="oc-sidebar"><a href="/docs/x">Sidebar</a></aside><main class="oc-docs-content">
    <section class="oc-docs-section"><div class="oc-section-header"><h1 class="oc-section-header__title">Border-radius </h1>
    <span class="oc-section-header__badge-version oc-badge-version">v0.2.0</span><p>Rounds <code>.round-4</code> corners.</p></div>
    <div class="oc-demo oc-demo--v2"><div class="oc-demo__bar"><h4 class="oc-demo__title">Scale</h4><div class="oc-demo__tablist">
    <label class="oc-demo__tab"><input type="radio" value="preview"><span>Preview</span></label><label class="oc-demo__tab"><input type="radio" value="code-1"><span>HTML</span></label></div></div>
    <div class="oc-demo__preview"><div class="round-4">PREVIEW</div></div>
    <div class="oc-demo__code" data-code="1"><div class="oc-code-block" data-lang="html"><pre class="code-preview"><code>&lt;div class="round-4"&gt;&lt;/div&gt;</code></pre></div></div></div>
    <table><tr><th>Class</th><th>CSS</th></tr><tr><td><code>.round-4</code></td><td>border-radius: 0.5rem</td></tr></table></section></main></body></html>`;
  const { title, markdown } = pageToMarkdown(html, { url: "https://omniacss.eu/docs/borders/border-radius", version: "0.19.0" });
  assert.equal(title, "Border-radius");
  assert.ok(markdown.startsWith("# Border-radius\n\nSource: https://omniacss.eu/docs/borders/border-radius (version 0.19.0)\n"), markdown);
  assert.ok(markdown.includes('HTML:\n\n```html\n<div class="round-4"></div>\n```'), markdown);
  assert.ok(markdown.includes("| `.round-4` | border-radius: 0.5rem |"), markdown);
  for (const bad of ["Sidebar", "v0.2.0", "PREVIEW", "Preview"]) assert.ok(!markdown.includes(bad), bad);
});

test("links in Markdown use clean URLs for our own sites; other links stay", () => {
  const html = `<main><p><a href="/docs/editor.html#x">E</a> <a href="/docs/index.html">D</a> <a href="https://omniaui.eu/ui/components/button.html">B</a> <a href="https://example.com/a.html">X</a></p></main>`;
  const md = htmlToMarkdown(html, { url: "https://omniacss.eu/docs/ai" });
  assert.ok(md.includes("[E](https://omniacss.eu/docs/editor#x)"), md);
  assert.ok(md.includes("[D](https://omniacss.eu/docs/)"), md);
  assert.ok(md.includes("[B](https://omniaui.eu/ui/components/button)"), md);
  assert.ok(md.includes("[X](https://example.com/a.html)"), md);
});

test("inline code with a backtick gets a double-backtick span (also in a table cell)", () => {
  const md = htmlToMarkdown("<main><table><tr><th>Type</th></tr><tr><td><code>`${string}px`</code></td></tr></table></main>");
  assert.ok(md.includes("| `` `${string}px` `` |"), md);
});

test("which OmniaCSS pages get a .md twin", () => {
  for (const rel of ["docs/index.html", "docs/borders/border-radius.html", "release-notes.html"]) assert.equal(isMarkdownPage(rel, "<main></main>"), true, rel);
  for (const rel of ["index.html", "story.html", "404.html", "legal/terms.html"]) assert.equal(isMarkdownPage(rel, "<main></main>"), false, rel);
});

test("identical to ../omniaUI/scripts/lib/page-md.mjs (when that checkout exists)", (t) => {
  const other = path.resolve(root, "../omniaUI/scripts/lib/page-md.mjs");
  if (!fs.existsSync(other)) return t.skip("no ../omniaUI checkout");
  const norm = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  assert.equal(norm(path.join(root, "scripts/lib/page-md.mjs")), norm(other), "page-md.mjs differs between OmniaCSS and OmniaUI");
});
