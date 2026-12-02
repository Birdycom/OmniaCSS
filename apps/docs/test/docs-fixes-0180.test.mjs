// File: apps/docs/test/docs-fixes-0180.test.mjs
// Regression tests for the docs fixes of 2 December 2026 (one test per fixed point, so the same mistake cannot return).
// Map: generated source table (no style attribute) -> border-radius heading -> release history (early versions) ->
//      sizing labels -> reading-flow readout -> ping text balance -> transition cards and races -> shadows / opacity /
//      colors without a <style> block in the HTML tab -> theme demo HTML = preview -> 0.1.0 badges -> media progress ->
//      skip link padding.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "../src/lib/transform.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const docs = path.join(root, "apps/docs/src/content/docs");
const read = (rel) => fs.readFileSync(path.join(docs, rel), "utf8");
/** The HTML code tab(s) of the demo with this title. */
function codeTabs(src, title) {
  const i = src.indexOf(`<oc-demo title="${title}"`);
  assert.ok(i >= 0, `demo "${title}" not found`);
  const demo = src.slice(i, src.indexOf("</oc-demo>", i));
  return [...demo.matchAll(/<oc-code lang="(\w+)">([\s\S]*?)<\/oc-code>/g)].map((m) => ({ lang: m[1], code: m[2] }));
}

test("source table: a file path gets .wrap-normal, never a style attribute", () => {
  // A real page with a source table (the generated <code style="overflow-wrap: normal"> was on 120 built pages)
  const src = read("effects/transitions.html").replace(/^<!--oc-page[\s\S]*?-->/, "");
  const out = transform(src, "docs/effects/transitions.html").html;
  assert.doesNotMatch(out, /<code style=/);
  assert.match(out, /<code class="wrap-normal">src\/<wbr>scss\/<wbr>/);
});

test("border-radius: the card demo has three corner sizes and the heading says so", () => {
  const src = read("borders/border-radius.html");
  assert.match(src, /In practice: one card, three corner sizes/);
  // 0.18.0 (2/12): plain words instead of the plural "radii" in the docs text
  assert.doesNotMatch(src.replace(/<oc-code[\s\S]*?<\/oc-code>/g, ""), /\bradii\b/);
  assert.doesNotMatch(src, /four radii/);
});

test("release history: the early versions from the archive, oldest 0.1.0 in May 2022", () => {
  const { releases } = JSON.parse(fs.readFileSync(path.join(root, "docs/release-history.json"), "utf8"));
  const by = Object.fromEntries(releases.map((r) => [r.version, r]));
  assert.equal(releases.at(-1).version, "0.1.0");
  assert.equal(by["0.1.0"].date.slice(0, 7), "2022-05");
  for (const [v, d] of [["0.1.5", "2026-02-14"], ["0.1.6", "2026-02-15"], ["0.2.0", "2026-02-15"], ["0.2.1", "2026-02-23"], ["0.3.0", "2026-03-27"]]) assert.equal(by[v]?.date, d, v);
  // Newest first, also across the early versions
  const key = (v) => v.split(".").map(Number).reduce((a, n) => a * 1000 + n, 0);
  for (let i = 1; i < releases.length; i++) assert.ok(key(releases[i - 1].version) > key(releases[i].version), `${releases[i - 1].version} before ${releases[i].version}`);
});

test("height: the axis labels are solid chips (no gridline through the text)", () => {
  const src = read("sizing/height.html");
  assert.match(src, /\.sz-vplot > \.sz-axis \{[^}]*background: var\(\\u002d\\u002doc-card\)[^}]*color: var\(\\u002d\\u002doc-foreground\)/);
});

test("width: the text at the end of a fraction bar sits on a solid strip", () => {
  const src = read("sizing/width.html");
  assert.match(src, /\.sz-rest \{[^}]*linear-gradient\(to left, var\(\\u002d\\u002doc-card\) 0 6rem, transparent 6rem\)[^}]*color: var\(\\u002d\\u002doc-foreground\)/);
});

test("reading-flow: each row writes down the real Tab order, in the preview and in the HTML tab", () => {
  const src = read("interactivity/performance-a11y.html");
  assert.equal((src.match(/<output class="rf-log">/g) || []).length, 2);
  assert.match(src, /row\.addEventListener\("focusin"/);
  const [html] = codeTabs(src, "reading-flow: Tab follows the order you see (Chrome 137+)");
  assert.equal((html.code.match(/Your Tab order: &lt;output&gt;/g) || []).length, 2);
});

test("animate-ping: the inbox text is balanced (no lonely 1 on the last line) and docs text wraps pretty", () => {
  const src = read("effects/animations.html");
  assert.match(src, /<span class="text-balance">1 new message from Customer 1<\/span>/);
  assert.match(src, /&lt;span class="text-balance"&gt;1 new message from Customer 1/);
  const shell = fs.readFileSync(path.join(root, "public/css/oc-docs-shell.css"), "utf8");
  assert.match(shell, /\.oc-eg, \.oc-section-content__desc \{ text-wrap: pretty; \}/);
  // Same fault elsewhere (docs sweep at 1980/360): TOC links ("lvh") and reference table cells ("(1px)") balance
  const v2 = fs.readFileSync(path.join(root, "public/css/oc-docs-v2.css"), "utf8");
  assert.match(v2, /\.oc-toc-link \{[^}]*text-wrap: balance;/);
  assert.match(v2, /\.oc-table-ref :is\(td, th\) \{[^}]*text-wrap: balance;/);
  assert.match(read("selectors/index.html"), /Safari&nbsp;17\.4\.<\/p>/);
});

test("transitions: cards fill their stage; only the button starts a race (no hover start)", () => {
  const src = read("effects/transitions.html");
  assert.match(src, /\.fx-in > \.tr-card \{ place-self: stretch; \}/);
  assert.doesNotMatch(src, /fx-track:hover|tr-chips:hover|hover the lanes|hover a lane|hover the row/);
  assert.doesNotMatch(src, /style="/);
});

test("shadows: glow and neon fade in with classes only (no <style> block in those HTML tabs)", () => {
  const src = read("effects/shadows.html");
  for (const t of ["shadow-glow and hover:shadow-glow", "shadow-neon and border-conic-spin", "text-shadow-neon and text-shadow-3d"]) {
    for (const c of codeTabs(src, t)) assert.doesNotMatch(c.code, /&lt;style|style="/, t);
  }
  assert.match(src, /focus-visible:shadow-glow/);
  assert.match(src, /text-3d-teal/);
  assert.match(src, /conic-fill-black/);
  const scss = fs.readFileSync(path.join(root, "src/scss/utilities/_effects_advanced.scss"), "utf8");
  assert.match(scss, /\.#\{\$state\}\\:shadow-glow#\{\$pseudo\}/);
  assert.match(scss, /\.#\{\$state\}\\:shadow-neon#\{\$pseudo\}/);
});

test("opacity: the last two demos use OmniaCSS classes (bg-*-mix-50, group-focus-within:) and no <style>", () => {
  const src = read("effects/opacity.html");
  for (const t of ["opacity-50 vs bg-{color}-mix-50", "group-hover:opacity-100, group-focus-within:opacity-100, hover:opacity-100"]) {
    for (const c of codeTabs(src, t)) assert.doesNotMatch(c.code, /&lt;style|oklch\(from/, t);
  }
  assert.match(src, /group-focus-within:opacity-100/);
  const scss = fs.readFileSync(path.join(root, "src/scss/utilities/_state_variants.scss"), "utf8");
  assert.match(scss, /\.group:focus-within \.group-focus-within\\:opacity-100 \{ opacity: 1; \}/);
});

test("colors: hover buttons without a <style> block; the theme demo HTML tab shows the same cards as the preview", () => {
  const src = read("colors/examples.html");
  for (const c of codeTabs(src, "Hover the buttons: each one turns clearly darker")) assert.doesNotMatch(c.code, /&lt;style|ce-btn/);
  const tabs = codeTabs(src, "Live: re-theme a component by overriding tokens on a wrapper");
  const html = tabs.find((t) => t.lang === "html").code;
  for (const cls of ['class="ce-card"', 'class="ce-card ce-promo"', 'class="ce-card ce-calm"']) assert.ok(html.includes(cls.replace(/"/g, '"')), cls);
  const css = tabs.find((t) => t.lang === "css").code;
  assert.doesNotMatch(css, /&lt;div|&lt;style/);
  assert.match(css, /\.ce-promo \{/);
});

test("badges: what 0.1.0 already had says v0.1.0", () => {
  for (const rel of ["colors/system.html", "alignment/align-items.html", "flex-grid/wrap.html", "spacing/margin.html", "sizing/width.html", "position/types.html", "tables/display.html"]) {
    assert.match(read(rel), /oc-badge-version">v0\.1\.0</, rel);
  }
  // Not in 0.1.0: place-*, borders, typography keep their later badge
  for (const rel of ["alignment/place-items.html", "borders/border-radius.html", "typography/font-size.html"]) assert.doesNotMatch(read(rel), /oc-badge-version">v0\.1\.0</, rel);
});

test("media player: a thick progress line in the preview and the HTML tab", () => {
  const src = read("selectors/index.html");
  assert.match(src, /<span class="se-mp__track" aria-hidden="true"><i class="bg-vividblue-80 group-has-playing:bg-green-50"><\/i><\/span>/);
  assert.match(src, /&lt;span class="se-mp__track"/);
  // bugscan-lokaal 2/12: Tab on the audio showed no focus ring
  assert.match(src, /<audio class="focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" controls/);
  assert.match(src, /&lt;audio class="focus-visible:outline-2 [^&]*" controls=""/);
});

test("skip link: focus padding comes back with focus:p-* classes", () => {
  const src = read("utilities.html");
  assert.match(src, /sr-only focus:not-sr-only focus:p-block-0\.6 focus:p-inline-1/);
  assert.match(src, /&lt;a class="sr-only focus:not-sr-only focus:p-block-0\.6 focus:p-inline-1"/);
});
