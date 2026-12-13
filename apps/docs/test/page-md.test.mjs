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

// 0.19.0 bug scan: the browser support table had a two-row header (Feature / Desktop / Mobile over the browser names)
// and came out as a 3-column header followed by 11-cell rows.
const cellCount = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).length;

/** Rows of a GFM table in the Markdown with another number of cells than its header. */
function tableProblems(md) {
  const out = [];
  let inFence = false;
  let width = 0;
  for (const raw of md.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(raw)) inFence = !inFence;
    if (inFence) continue;
    if (!raw.startsWith("|")) { width = 0; continue; }
    const n = cellCount(raw);
    if (!width) width = n;
    else if (n !== width) out.push(`${n} cells instead of ${width}: ${raw.slice(0, 120)}`);
  }
  return out;
}

test("a two-row header with rowspan/colspan becomes one header row; every row has as many cells", () => {
  const md = htmlToMarkdown(`<main><table class="oc-compat__table"><thead><tr><th rowspan="2">Feature</th><th colspan="2">Desktop</th><th colspan="2">Mobile</th></tr>
    <tr><th>Chrome</th><th>Firefox</th><th>Chrome Android</th><th>Safari iOS</th></tr></thead>
    <tbody><tr><td><code>lh unit</code></td><td>109</td><td>120</td><td>109</td><td>16.4</td></tr><tr><td colspan="3">Wide note</td><td>1</td><td>2</td></tr></tbody></table></main>`);
  assert.ok(md.includes("| Feature | Chrome | Firefox | Chrome Android | Safari iOS |\n| --- | --- | --- | --- | --- |\n| `lh unit` | 109 | 120 | 109 | 16.4 |\n| Wide note |  |  | 1 | 2 |"), md);
  assert.deepEqual(tableProblems(md), []);
});

test("every table in the generated .md docs has as many cells per row as its header (after a build)", (t) => {
  const dir = path.join(root, "packages/core/docs");
  if (!fs.existsSync(dir)) return t.skip("no generated docs yet");
  const problems = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else if (f.name.endsWith(".md")) for (const msg of tableProblems(fs.readFileSync(p, "utf8"))) problems.push(`${path.relative(root, p)}: ${msg}`);
    }
  })(dir);
  assert.deepEqual(problems.slice(0, 5), [], `${problems.length} broken table rows`);
});


// Rescan 0.19.0, round 3: a browser-support cell lost its symbol in Markdown, so a partial cell ("◐ 28.0") read as
// full support ("28.0"), and the notes of a cell were only in its tooltip.
test("a browser-support cell keeps its symbol before the version; tooltip notes go under the table", () => {
  const td = (state, icon, version, tip, extra = "") => `<td class="oc-compat__cell is-${state} oc-tooltip" data-tooltip="${tip}"><span class="oc-compat__icon" aria-hidden="true">${icon}</span><span class="oc-compat__version">${version}</span>${extra}<span class="sr-only">${tip}</span></td>`;
  const md = htmlToMarkdown(`<main><div class="oc-compat"><table class="oc-compat__table"><thead><tr><th>Feature</th><th>Chrome</th><th>Samsung Internet</th><th>Firefox</th><th>Safari</th><th>Opera</th></tr></thead>
    <tbody><tr><th scope="row" class="oc-compat__feature"><a href="https://developer.mozilla.org/x"><code>position-anchor</code></a></th>${td("yes", "✓", "120", "Chrome: Supported since 120")}${td("partial", "◐", "28.0", "Samsung Internet: Partial support since 28.0 — Only with the flag &quot;anchors&quot;; earlier: partial since 27.0")}${td("no", "✕", "No", "Firefox: Not supported")}${td("flag", "⚑", "17", "Safari: Behind a flag since 17", '<span class="oc-compat__earlier">◐ 16</span>')}${td("preview", "◷", "Preview", "Opera: Coming: in preview / beta")}</tr></tbody></table>
    <p class="oc-compat__source">Version = first release with support. Hover a cell for notes. Data: MDN.</p></div></main>`);
  assert.ok(md.includes("| [`position-anchor`](https://developer.mozilla.org/x) | ✓ 120 | ◐ 28.0 | ✕ | ⚑ 17 (earlier ◐ 16) | ◷ Preview |"), md);
  assert.ok(md.includes('Notes:\n\n- position-anchor, Samsung Internet: Only with the flag "anchors"'), md);
  assert.ok(!md.includes("earlier: partial since 27.0"), "the earlier version is not repeated as a note");
  assert.ok(!md.includes("Hover a cell"), "no hover hint in Markdown");
  assert.ok(md.includes("Version = first release with support. Data: MDN."), md);
  assert.deepEqual(tableProblems(md), []);
});

test("every browser-support cell in the generated .md docs starts with its symbol (after a build)", (t) => {
  const dir = path.join(root, "packages/core/docs");
  if (!fs.existsSync(dir)) return t.skip("no generated docs yet");
  const problems = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) { walk(p); continue; }
      if (!f.name.endsWith(".md")) continue;
      let inCompat = false;
      for (const row of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
        if (row.startsWith("| Feature | Chrome |")) { inCompat = true; continue; }
        if (!row.startsWith("|")) { inCompat = false; continue; }
        if (!inCompat || row.startsWith("| ---")) continue;
        const cells = row.slice(1, -1).split(/(?<!\\)\|/).slice(1).map((c) => c.trim());
        for (const c of cells) {
          if (!/^[✓◐◷⚑✕]/.test(c) && c !== "") problems.push(`${path.relative(root, p)}: ${c}`);
        }
      }
    }
  })(dir);
  assert.deepEqual(problems.slice(0, 5), [], `${problems.length} cells without a symbol`);
});


// Rescan 0.19.0: the legend of a browser-support table kept its words but lost its symbols in Markdown, and features
// without a member (api.CustomEvent) were named by their raw key.
test("the browser-support legend keeps its symbols in Markdown", () => {
  const md = htmlToMarkdown(`<main><div class="oc-compat"><ul class="oc-compat__legend"><li class="is-yes"><span aria-hidden="true">✓</span> Supported</li><li class="is-no"><span aria-hidden="true">✕</span> Not supported</li></ul>
    <p class="oc-compat__source">Version = first release with support. Hover a cell for notes.</p></div><ul><li><span aria-hidden="true">x</span> Other list</li></ul></main>`);
  assert.ok(md.includes("- ✓ Supported\n- ✕ Not supported"), md);
  assert.ok(md.includes("- Other list"), "aria-hidden stays skipped outside the legend");
});

test("a browser-support feature without a member is named by the interface, not the raw key", async () => {
  const { featureLabel } = await import("../../../scripts/lib/bcd-support.mjs");
  assert.equal(featureLabel("api.CustomEvent"), "CustomEvent");
  assert.equal(featureLabel("api.AbortController"), "AbortController");
  assert.equal(featureLabel("api.HTMLDialogElement.showModal"), "showModal");
});


test("the deploy .htaccess serves the .md twins as text/markdown (local Herd serves them as octet-stream)", () => {
  const deploy = fs.readFileSync(path.join(root, "scripts/deploy.mjs"), "utf8");
  assert.ok(deploy.includes('AddType "text/markdown; charset=utf-8" .md'), "scripts/deploy.mjs .htaccess misses the .md type");
});

// QA 0.19.0 (item 11): the .md twins are LF only, and a kicker above the h1 ("00 Release notes") does not come before
// the "# " title line.
test("Markdown twin: LF only, even from CRLF input; the first line is the # title", () => {
  const html = "<html><body><main>\r\n<section><p class=\"rn-kicker\"><span>00</span> Release notes</p>\r\n<h1>What changed</h1>\r\n<p>Line one</p>\r\n<pre><code>a\r\nb</code></pre></section></main></body></html>";
  const { markdown } = pageToMarkdown(html, { url: "https://omniacss.eu/release-notes", version: "0.19.0" });
  assert.ok(!markdown.includes("\r"), JSON.stringify(markdown));
  assert.ok(markdown.startsWith("# What changed\n\nSource: https://omniacss.eu/release-notes (version 0.19.0)\n"), markdown);
  assert.ok(!markdown.includes("00 Release notes"), markdown);
});

test("every generated .md twin in public/ is LF only and starts with a # title (after a build)", (t) => {
  const dir = path.join(root, "public");
  const files = fs.existsSync(dir) ? fs.globSync("**/*.md", { cwd: dir }).filter((f) => /^(docs|html)[\/]|^release-notes\.md$/.test(f)) : [];
  if (!files.length) return t.skip("no site build yet");
  const bad = [];
  for (const f of files) {
    const md = fs.readFileSync(path.join(dir, f), "utf8");
    if (md.includes("\r")) bad.push(`${f}: CR`);
    if (!md.startsWith("# ")) bad.push(`${f}: starts with ${JSON.stringify(md.slice(0, 30))}`);
  }
  assert.deepEqual(bad.slice(0, 5), [], `${bad.length} problems`);
});

// QA 0.19.0 (item 1): "Copy page" / "Copy prompt" sat only on pages with a hero; reference pages get their h1 later in
// transform.mjs (step 5a), so the anchor was missing. Every built page with a .md twin has the actions.
test("every built page with a .md twin has the Copy page / Copy prompt actions (after a build)", (t) => {
  const dist = path.join(root, "apps/docs/dist");
  if (!fs.existsSync(dist)) return t.skip("no docs build yet");
  const missing = [];
  let checked = 0;
  for (const rel of fs.globSync("**/*.html", { cwd: dist })) {
    const posix = rel.split(path.sep).join("/");
    const html = fs.readFileSync(path.join(dist, rel), "utf8");
    if (!isMarkdownPage(posix, html)) continue;
    checked++;
    if (!html.includes("ocd-page-actions")) missing.push(posix);
  }
  assert.ok(checked > 100, `only ${checked} pages checked`);
  assert.deepEqual(missing.slice(0, 8), [], `${missing.length} pages without page actions`);
});
