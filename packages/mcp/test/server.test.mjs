// File: packages/mcp/test/server.test.mjs
// The MCP server end to end: a real MCP client talks to it over an in-memory transport.
// Needs dist/ (npm run build). read_docs is tested offline: fetch is replaced by a fixed page.
// Author: Serge Cools | Framework: OmniaCSS

import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { load, htmlToText, sectionOf } from "../src/knowledge.mjs";
import { createServer } from "../src/server.mjs";

let client;
const call = async (name, args = {}) => {
  const res = await client.callTool({ name, arguments: args });
  const text = res.content[0].text;
  return { error: !!res.isError, text, json: (() => { try { return JSON.parse(text); } catch { return null; } })() };
};

before(async () => {
  const server = createServer(await load());
  const [a, b] = InMemoryTransport.createLinkedPair();
  client = new Client({ name: "test", version: "1.0.0" });
  await Promise.all([server.connect(a), client.connect(b)]);
});
after(() => client?.close());

test("lists the tools and the guide, with instructions", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), [
    "color_tokens", "convert_tailwind", "get_component", "get_component_api", "getting_started", "list_components", "list_variants",
    "lookup_classes", "read_docs", "read_docs_md", "search_docs", "search_utilities",
  ]);
  assert.ok(tools.every((t) => t.annotations?.readOnlyHint));
  const { resources } = await client.listResources();
  assert.equal(resources[0].uri, "omniacss://guide");
  assert.match(client.getInstructions(), /OmniaCSS is NOT Tailwind/);
});

test("lookup_classes: CSS for known classes, corrections for typos", async () => {
  const { json } = await call("lookup_classes", { classes: "p-1 md:hover:bg-vividblue-80 hovr:flex felx oc-btn oc-buton" });
  const by = Object.fromEntries(json.results.map((r) => [r.token, r]));
  assert.match(by["p-1"].css, /padding: 1rem;/);
  assert.match(by["md:hover:bg-vividblue-80"].css, /@media \(min-width: 50rem\)[\s\S]*:hover/);
  assert.match(by["hovr:flex"].hint, /did you mean "hover:"/);
  assert.match(by["felx"].hint, /"flex"/);
  assert.equal(by["oc-btn"].kind, "component");
  assert.match(by["oc-buton"].hint, /oc-btn/);
  assert.equal(json.summary, "3 known, 3 unknown");
});

test("lookup_classes accepts a list and rejects an empty one", async () => {
  assert.equal((await call("lookup_classes", { classes: ["flex", "grid"] })).json.results.length, 2);
  assert.equal((await call("lookup_classes", { classes: " " })).error, true);
});

test("search_utilities matches names and CSS", async () => {
  const names = (await call("search_utilities", { query: "anchor", limit: 50 })).json.results.map((r) => r.name);
  assert.ok(names.includes("anchor-none"));
  const byCss = (await call("search_utilities", { query: "position-area", limit: 200 })).json.results;
  assert.ok(byCss.length > 0 && byCss.every((r) => /position-area/.test(r.name + r.css)));
});

test("list_variants explains one variant or lists all", async () => {
  assert.equal((await call("list_variants", { name: "cq-md" })).json.produces, "@container (min-width: 28rem)");
  assert.match((await call("list_variants", { name: "hovr" })).json.hint, /hover/);
  assert.ok((await call("list_variants")).json.breakpoints.names.includes("md"));
});

test("color_tokens: theme per mode, palette by query", async () => {
  const theme = (await call("color_tokens")).json.theme;
  const primary = theme.find((t) => t.name === "--oc-primary");
  assert.match(primary.light.hex, /^#[0-9a-f]{6}$/);
  assert.ok(primary.dark.palette);
  const red = (await call("color_tokens", { query: "red-50" })).json.palette.tokens;
  assert.ok(red.some((t) => t.name === "--color-red-50" && t.hex));
});

test("convert_tailwind: native class, compat CSS or unsupported", async () => {
  const { json } = await call("convert_tailwind", { classes: "bg-blue-500 p-4 space-x-4" });
  const by = Object.fromEntries(json.results.map((r) => [r.tailwind, r]));
  assert.equal(by["bg-blue-500"].omnia, "bg-vividblue-80");
  assert.equal(by["p-4"].omnia, "p-1");
  assert.equal(by["space-x-4"].omnia, null);
  assert.match(by["space-x-4"].css, /margin-inline-start: 1rem/);
});

test("list_components finds components and blocks, Pro ones marked", async () => {
  const { json } = await call("list_components", { query: "pricing" });
  const by = Object.fromEntries(json.results.map((r) => [r.name, r]));
  assert.equal(by.pricing.kind, "block");
  assert.equal(by["pricing-plans"].pro, true);
  assert.ok(by["pricing-plans"].locked);
  const components = (await call("list_components", { kind: "component", limit: 250 })).json;
  assert.ok(components.total > 100 && components.results.every((r) => r.kind === "component"));
});

test("Pro components get the label Pro; the free component they add to is Free + Pro", async (t) => {
  // From an installed Pro manifest (a fixture): this does not depend on the OmniaUI data the build bundled, which in
  // CI comes from the last OmniaUI release on npm and can predate the Pro component list.
  const os = await import("node:os");
  const fs = await import("node:fs");
  const path = await import("node:path");
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "omnia-mcp-"));
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  const pkg = path.join(project, "node_modules/@birdycom/omniaui-pro");
  fs.mkdirSync(path.join(pkg, "components"), { recursive: true });
  fs.writeFileSync(path.join(pkg, "package.json"), JSON.stringify({ name: "@birdycom/omniaui-pro", version: "9.9.9" }));
  const req = ["@birdycom/omniaui-pro", "@birdycom/omniaui"];
  fs.writeFileSync(path.join(pkg, "manifest.json"), JSON.stringify({ items: [], components: [
    { name: "column-menu", file: "components/column-menu.html", description: "Column menu", requires: req },
    { name: "tint-card-fill", extends: "tint-card", file: "components/tint-card-fill.html", description: "Tint card fill", requires: req },
    { name: "data-table-pro", extends: "data-table", file: "components/data-table-pro.html", description: "Data table widths", requires: req },
  ] }));
  for (const n of ["column-menu", "tint-card-fill", "data-table-pro"]) fs.writeFileSync(path.join(pkg, `components/${n}.html`), `<div class="oc-${n}">licensed</div>\n`);
  // The free components too: the bundle may come from an older OmniaUI release (or a stale CDN copy) without them.
  const free = path.join(project, "node_modules/@birdycom/omniaui");
  fs.mkdirSync(path.join(free, "snippets"), { recursive: true });
  fs.writeFileSync(path.join(free, "package.json"), JSON.stringify({ name: "@birdycom/omniaui", version: "9.9.9" }));
  fs.writeFileSync(path.join(free, "manifest.json"), JSON.stringify({ items: ["tint-card", "data-table", "modal"].map((n) => ({ name: n, file: `snippets/${n}.html`, description: n, requires: ["@birdycom/omniaui"] })) }));
  for (const n of ["tint-card", "data-table", "modal"]) fs.writeFileSync(path.join(free, `snippets/${n}.html`), `<div class="oc-${n}"></div>\n`);
  const kb = await load({ project });
  const by = Object.fromEntries(kb.listComponents("", { kind: "component", limit: 1000 }).results.map((r) => [r.name, r]));
  for (const name of ["column-menu", "tint-card-fill", "data-table-pro"]) assert.equal(by[name]?.label, "Pro", name);
  assert.equal(by["tint-card"].label, "Free + Pro");
  assert.equal(by["tint-card"].proAddition, "tint-card-fill");
  assert.equal(by["data-table"].label, "Free + Pro");
  assert.equal(by.modal.label, undefined, "a free component has no label");
});

test("Pro components from the bundled data are listed and locked (when the bundled OmniaUI has them)", async (t) => {
  const { json } = await call("list_components", { query: "mega", kind: "component" });
  const mega = json.results.find((r) => r.name === "mega-menu");
  // The bundle comes from ../omniaUI or from the last OmniaUI release on npm; before 0.14.2 that has no Pro components.
  if (!mega) return t.skip("the bundled OmniaUI data has no Pro components yet (OmniaUI before 0.14.2 on npm)");
  assert.equal(mega.label, "Pro");
  assert.ok(mega.locked);
  const locked = (await call("get_component", { name: "mega-menu" })).json;
  assert.match(locked.locked, /OmniaUI Pro component/);
});

test("get_component returns the markup and the add commands", async () => {
  const modal = await call("get_component", { name: "oc-modal" });
  assert.equal(modal.error, false);
  assert.match(modal.text, /"css": "npx omniaui add modal"/);
  assert.match(modal.text, /-f vue {3}# <OcModal>/);
  assert.match(modal.text, /```html\n[\s\S]*<dialog class="oc-modal"/);
  const block = await call("get_component", { name: "pricing" });
  assert.match(block.text, /npx omniaui add pricing --kind block/);
  assert.match(block.text, /@birdycom\/omniaui-blocks/);
  const locked = (await call("get_component", { name: "calendar-01" })).json;
  assert.match(locked.locked, /Pro licence/);
  assert.equal(locked.html, undefined);
  assert.match((await call("get_component", { name: "modl" })).text, /Did you mean "modal"/);
});

test("Pro blocks and components come with their HTML when the project has @birdycom/omniaui-pro installed", async (t) => {
  const os = await import("node:os");
  const fs = await import("node:fs");
  const path = await import("node:path");
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "omnia-mcp-"));
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  const pkg = path.join(project, "node_modules/@birdycom/omniaui-pro");
  fs.mkdirSync(path.join(pkg, "blocks"), { recursive: true });
  fs.writeFileSync(path.join(pkg, "package.json"), JSON.stringify({ name: "@birdycom/omniaui-pro", version: "9.9.9" }));
  fs.writeFileSync(path.join(pkg, "manifest.json"), JSON.stringify({
    items: [{ name: "calendar-01", file: "blocks/calendar-01.html", description: "Calendar", requires: ["@birdycom/omniaui-pro", "@birdycom/omniaui"] }],
    components: [{ name: "mega-menu", file: "components/mega-menu.html", description: "Mega menu", requires: ["@birdycom/omniaui-pro", "@birdycom/omniaui"] }],
  }));
  fs.writeFileSync(path.join(pkg, "blocks/calendar-01.html"), '<div class="oc-block-calendar">licensed</div>\n');
  fs.mkdirSync(path.join(pkg, "components"), { recursive: true });
  fs.writeFileSync(path.join(pkg, "components/mega-menu.html"), '<div class="oc-mega" popover>licensed</div>\n');
  const kb = await load({ project });
  const c = kb.getComponent("calendar-01");
  assert.equal(c.html, '<div class="oc-block-calendar">licensed</div>');
  assert.equal(c.source, "@birdycom/omniaui-pro@9.9.9 (installed)");
  assert.match(c.install, /npm install -D @birdycom\/omniaui {2}# and @birdycom\/omniaui-pro/);
  assert.equal(kb.listComponents("", { limit: 1 }).installed["@birdycom/omniaui-pro"], "9.9.9");
  const mega = kb.getComponent("mega-menu");
  assert.equal(mega.kind, "component");
  assert.equal(mega.html, '<div class="oc-mega" popover>licensed</div>', "a Pro component comes with its HTML too");
  assert.equal(mega.label, "Pro");
});

test("search_docs finds pages with section links", async () => {
  const pages = (await call("search_docs", { query: "container queries" })).json;
  assert.equal(pages[0].url, "https://omniacss.eu/docs/container-queries/");
  assert.ok(pages[0].sections.every((s) => s.url.startsWith(pages[0].url + "#")));
  const ui = (await call("search_docs", { query: "modal" })).json;
  assert.equal(ui[0].url, "https://omniaui.eu/ui/components/modal");
});

test("read_docs reads only omniacss.eu, and one section when asked", async () => {
  const page = `<html><main class="oc-docs-content"><h2 id="a">Alpha</h2><p>First &amp; best</p>
    <pre><code class="language-html">&lt;div class="p-1"&gt;</code></pre><h3 id="a1">Sub</h3><p>Inside</p>
    <h2 id="b">Beta</h2><table><tr><th>Class</th><th>CSS</th></tr><tr><td>p-1</td><td>padding: 1rem</td></tr></table>
    <script>x()</script></main></html>`;
  const real = globalThis.fetch;
  globalThis.fetch = async (url) => ({ ok: true, status: 200, text: async () => page, url });
  try {
    const all = await call("read_docs", { url: "/docs/spacing/padding" });
    assert.match(all.text, /^https:\/\/omniacss\.eu\/docs\/spacing\/padding/);
    assert.match(all.text, /## Alpha\nFirst & best/);
    assert.match(all.text, /```html\n<div class="p-1">\n```/);
    assert.match(all.text, /\| p-1 \| padding: 1rem \|/);
    assert.doesNotMatch(all.text, /x\(\)/);
    const one = await call("read_docs", { url: "https://omniacss.eu/docs/spacing/padding#a" });
    assert.match(one.text, /Inside/);
    assert.doesNotMatch(one.text, /Beta/);
    assert.equal((await call("read_docs", { url: "/docs/x", section: "nope" })).error, true);
    assert.equal((await call("read_docs", { url: "https://example.com/docs" })).error, true);
    assert.match((await call("read_docs", { url: "/ui/components/modal" })).text, /^https:\/\/omniaui\.eu\/ui\/components\/modal/);
  } finally {
    globalThis.fetch = real;
  }
});

test("sectionOf follows nested sections", () => {
  const html = '<section id="s"><section><p>in</p></section><p>still</p></section><p>out</p>';
  assert.equal(htmlToText(sectionOf(html, "s")), "in\n\nstill");
});

test("get_component_api returns the props per framework (when the API is bundled)", async (t) => {
  const all = await call("get_component_api", { name: "accordion" });
  if (all.error && /not bundled/.test(all.text)) return t.skip("the component API is not bundled yet (OmniaUI before 0.19.0 on npm)");
  assert.equal(all.error, false);
  assert.equal(all.json.name, "accordion");
  assert.ok(Array.isArray(all.json.react));
  const vue = await call("get_component_api", { name: "accordion", framework: "vue" });
  assert.ok(vue.json.vue);
  assert.equal(vue.json.react, undefined);
  const typo = await call("get_component_api", { name: "acordion" });
  assert.equal(typo.error, true);
  assert.match(typo.text, /accordion/);
  // A Pro component gives its name and description only, no framework lists.
  const pro = await call("get_component_api", { name: "mega-menu" });
  if (!pro.error && pro.json.pro) {
    assert.equal(pro.json.react, undefined);
    assert.equal(pro.json.vue, undefined);
    assert.equal(pro.json.blade, undefined);
  }
});

test("read_docs_md reads the bundled Markdown docs offline (when they are bundled)", async (t) => {
  const list = await call("read_docs_md");
  if (list.error && /not bundled/.test(list.text)) return t.skip("the docs pages are not bundled yet (OmniaUI before 0.19.0 on npm)");
  assert.ok(list.json.pages.includes("omniacss/ai.md"));
  const page = await call("read_docs_md", { path: "omniacss/ai.md" });
  assert.match(page.text, /^omniacss\/ai\.md/);
  const outside = await call("read_docs_md", { path: "../package.json" });
  assert.equal(outside.error, true);
  assert.match(outside.text, /outside the docs/);
  const pro = await call("read_docs_md", { path: "omniaui/components/mega-menu.md" });
  if (!pro.error) assert.match(pro.text, /OmniaUI Pro/);
});
