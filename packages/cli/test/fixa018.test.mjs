// File: packages/cli/test/fixa018.test.mjs
// Regression tests of the 0.18.0 fix round (part A) for OmniaCSS: style-[..]: with a ; is no variant (A40), the theme
// prints with the light tokens (A46), the selectors docs show a real utility in the media-state example (A38).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveVariants } from "../../core/src/variants.mjs";
import { generate } from "../../core/src/engine.mjs";
import { toCss } from "../../core/src/tokens.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = async (f) => (await fs.readFile(path.join(root, f), "utf8")).replace(/\r\n/g, "\n");

test("A40 style-[--a:b;x]: and other arbitrary variants with ; { } are no variant (no CSS injection)", () => {
  assert.equal(resolveVariants(["style-[--a:b;x]"]), null);
  assert.equal(resolveVariants(["style-[--a:b}x]"]), null);
  assert.equal(resolveVariants(["supports-[display:grid;color:red]"]), null);
  assert.ok(resolveVariants(["style-[--tone:dark]"]), "a normal style query still works");
  const css = generate(".flex { display: flex; }\n", new Set(["style-[--a:b;x]:flex"]));
  assert.doesNotMatch(css, /style\(--a: b;x\)/);
});

test("A46 theme tokens: a print always uses the light values, also under .dark or data-theme=dark", async () => {
  const semantic = JSON.parse(await read("packages/core/tokens/semantic.json"));
  const css = toCss(semantic, "0.18.0");
  assert.match(css, /@media print \{ :root, \[data-theme="dark"\], \.dark \{ color-scheme: light; \} \}/);
  assert.ok(css.indexOf("@media print") > css.indexOf('[data-theme="dark"], .dark { color-scheme: dark; }'), "after the fixed theme, so it wins");
});

test("A38 docs: the media-state example uses an existing utility (d-none), not hidden", async () => {
  const html = await read("apps/docs/src/content/docs/selectors/index.html");
  assert.doesNotMatch(html, /paused\\?:hidden/);
  assert.match(html, /\.paused\\:d-none:paused \{ display: none; \}/);
});

test("A37 docs selectors: the tab and form demos fit a 360px screen (tabs wrap, the form counts its padding)", async () => {
  const head = (await read("apps/docs/src/content/docs/selectors/index.html")).split("\n")[0];
  assert.match(head, /\.se-tablist \{ display: flex; flex-wrap: wrap;/);
  assert.match(head, /\.se-tabs \{[^}]*min-inline-size: 0;/);
  assert.match(head, /\.se-form \{[^}]*box-sizing: border-box;[^}]*min-inline-size: 0;/);
});
