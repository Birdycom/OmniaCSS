// File: packages/mcp/test/agent-docs.test.mjs
// The component API and the Markdown docs pages of the MCP server, on fixed data (no build needed):
// lookups by every name form, OmniaUI Pro kept to name and description, and paths outside the docs refused.
// Author: Serge Cools | Framework: OmniaCSS

import { test } from "node:test";
import assert from "node:assert/strict";
import { AgentDocs } from "../src/agent-docs.mjs";

const accordion = {
  name: "accordion", description: "Exclusive accordion",
  react: [{ component: "Accordion", props: [{ name: "flush", type: "boolean", required: false, description: "No border" }] }],
  vue: [{ component: "OcAccordion", props: [], emits: [], models: [], slots: ["default"] }, { component: "OcAccordionItem", props: [{ name: "title", type: "string" }], emits: [], models: [], slots: ["title", "default"] }],
  blade: { tag: "x-oc::accordion", props: [{ name: "flush", default: "false" }] },
  events: [],
};
const alertDialog = {
  name: "alert-dialog", description: "Confirmation modal",
  react: [{ component: "AlertDialog", props: [] }], vue: [{ component: "OcAlertDialog", props: [], emits: ["confirm"], models: [], slots: [] }],
  blade: { tag: "x-oc::alert-dialog", props: [] }, events: [{ name: "oc-confirm" }],
};
const toast = {
  name: "toast", description: "Toast messages",
  react: [{ component: "Toast", props: [] }], vue: [{ component: "OcToastContainer", props: [], emits: [], models: [], slots: [] }],
  blade: { tag: "x-oc::toast", props: [{ name: "variant", default: "'info'" }], parts: [{ tag: "x-oc::toast.container", props: [{ name: "top", default: "false" }, { name: "static", default: "false" }, { name: "popover", default: "false" }] }] },
  events: [],
};
const htmlOnly = { name: "aspect-ratio", description: "Aspect ratio box", react: [], vue: [], blade: null, events: [] };
// A Pro entry that (by mistake) also sits in the component list: it must still come out as name + description only.
const megaLeak = { name: "mega-menu", description: "Mega menu", react: [{ component: "MegaMenu", props: [{ name: "secretProp" }] }], vue: [], blade: null, events: [] };

const api = {
  version: "9.9.9",
  components: { accordion, "alert-dialog": alertDialog, toast, "aspect-ratio": htmlOnly, "mega-menu": megaLeak },
  pro: [{ name: "mega-menu", description: "A wide header menu" }, { name: "column-menu", description: "Show or hide columns" }],
};
const docs = {
  version: "9.9.9",
  pages: {
    "omniacss/ai.md": "# AI\n\nThe MCP server.",
    "omniacss/spacing/padding.md": "# Padding\n\np-1 is 1rem.",
    "omniaui/components/accordion.md": "# Accordion\n\nDetails and summary.",
    "omniaui/components/mega-menu.md": "# Mega menu\n\n<div class=\"oc-mega\">PRO MARKUP</div>",
    "omniaui/frameworks-vue.md": "# Vue\n\nOcAccordion.",
    "omniaui-blocks/hero.md": "# Hero\n\nA hero block.",
    "omniaui-blocks/calendar-01.md": "# Calendar 01\n\n<div>PRO BLOCK MARKUP</div>",
    "omniaui/long.md": "# Long\n\n" + "x".repeat(5000),
  },
  pro: [
    { path: "omniaui/components/mega-menu.md", name: "mega-menu", description: "A wide header menu" },
    { path: "omniaui-blocks/calendar-01.md", name: "calendar-01", description: "Month calendar" },
  ],
};
const kb = new AgentDocs({ api, docs });

test("get_component_api: props, events and slots per framework", () => {
  const all = kb.componentApi("accordion");
  assert.equal(all.name, "accordion");
  assert.equal(all.react[0].props[0].name, "flush");
  assert.deepEqual(all.vue[1].slots, ["title", "default"]);
  assert.equal(all.blade.tag, "x-oc::accordion");
  assert.deepEqual(all.events, []);
  const vue = kb.componentApi("accordion", { framework: "vue" });
  assert.equal(vue.vue.length, 2);
  assert.equal(vue.react, undefined);
  assert.equal(vue.blade, undefined);
  assert.deepEqual(vue.events, []);
  const blade = kb.componentApi("accordion", { framework: "blade" });
  assert.equal(blade.blade.props[0].default, "false");
  assert.equal(blade.vue, undefined);
});

test("get_component_api: Blade parts with their own props (toast.container popover), found by the part tag", () => {
  const blade = kb.componentApi("toast", { framework: "blade" });
  const container = blade.blade.parts.find((p) => p.tag === "x-oc::toast.container");
  assert.deepEqual(container.props.map((p) => p.name), ["top", "static", "popover"]);
  for (const name of ["x-oc::toast.container", "<x-oc::toast.container>", "toast.container"]) {
    assert.equal(kb.componentApi(name).name, "toast", name);
  }
  assert.ok(kb.componentApi("x-oc::toast.missing").error, "an unknown part is not found");
});

test("get_component_api finds a component by its code names", () => {
  for (const name of ["Accordion", "OcAccordion", "OcAccordionItem", "oc-accordion", "x-oc::accordion", "<OcAccordion>", " ACCORDION "]) {
    assert.equal(kb.componentApi(name).name, "accordion", name);
  }
  assert.equal(kb.componentApi("OcAlertDialog").name, "alert-dialog");
  assert.equal(kb.componentApi("AlertDialog").name, "alert-dialog");
});

test("get_component_api: a framework without a wrapper says so", () => {
  const r = kb.componentApi("aspect-ratio", { framework: "react" });
  assert.equal(r.name, "aspect-ratio");
  assert.match(r.note, /no React/i);
});

test("get_component_api: unknown name gives an error with suggestions", () => {
  const r = kb.componentApi("acordion");
  assert.match(r.error, /No OmniaUI component "acordion"/);
  assert.match(r.error, /"accordion"/);
  assert.match(kb.componentApi("alert").error, /"alert-dialog"/);
  assert.match(kb.componentApi("").error, /name/i);
});

test("get_component_api: Pro components are name and description only", () => {
  for (const name of ["mega-menu", "MegaMenu", "column-menu"]) {
    const r = kb.componentApi(name);
    assert.equal(r.pro, true, name);
    assert.equal(r.label, "Pro");
    assert.ok(r.description);
    assert.equal(r.react, undefined, name);
    assert.equal(r.vue, undefined);
    assert.equal(r.blade, undefined);
    assert.doesNotMatch(JSON.stringify(r), /secretProp/);
  }
  assert.equal(kb.componentApi("mega-menu").description, "A wide header menu");
});

test("read_docs_md reads a page by package path, site address or plain path", () => {
  for (const p of ["omniaui/components/accordion.md", "@birdycom/omniaui/docs/components/accordion.md",
    "node_modules/@birdycom/omniaui/docs/components/accordion.md", "components/accordion.md", "components/accordion",
    "https://omniaui.eu/ui/components/accordion.md", "https://omniaui.eu/ui/components/accordion", "/ui/components/accordion#props",
    "omniaui\\components\\accordion.md"]) {
    const r = kb.readMd(p);
    assert.equal(r.error, undefined, `${p}: ${r.error}`);
    assert.equal(r.path, "omniaui/components/accordion.md", p);
    assert.match(r.text, /Details and summary/);
  }
  assert.equal(kb.readMd("https://omniacss.eu/docs/spacing/padding.md").path, "omniacss/spacing/padding.md");
  assert.equal(kb.readMd("/docs/spacing/padding").path, "omniacss/spacing/padding.md");
  assert.equal(kb.readMd("@birdycom/omniacss/docs/ai.md").path, "omniacss/ai.md");
  assert.equal(kb.readMd("https://omniaui.eu/ui/blocks/hero").path, "omniaui-blocks/hero.md");
  assert.equal(kb.readMd("@birdycom/omniaui-blocks/docs/hero.md").path, "omniaui-blocks/hero.md");
});

test("read_docs_md without a path lists the pages", () => {
  const r = kb.readMd();
  assert.ok(r.pages.includes("omniacss/ai.md"));
  assert.ok(r.pages.includes("omniaui-blocks/hero.md"));
  assert.deepEqual(r.pages, [...r.pages].sort());
});

test("read_docs_md: Pro pages are a stub with name and description, never Pro markup", () => {
  for (const p of ["omniaui/components/mega-menu.md", "https://omniaui.eu/ui/components/mega-menu", "omniaui-blocks/calendar-01.md"]) {
    const r = kb.readMd(p);
    assert.doesNotMatch(r.text, /PRO (BLOCK )?MARKUP/, p);
    assert.match(r.text, /OmniaUI Pro/, p);
    assert.equal(r.pro, true);
  }
  assert.match(kb.readMd("omniaui/components/mega-menu.md").text, /A wide header menu/);
});

test("read_docs_md refuses paths outside the docs", () => {
  for (const p of ["../package.json", "omniaui/../../package.json", "omniaui/components/../../../etc/passwd", "..\\..\\secret.md",
    "%2e%2e/%2e%2e/package.json", "omniaui/%2E%2E/x.md", "C:/Windows/win.ini", "c:\\x.md", "//server/share/x.md", "~/x.md",
    "omniaui/components/accordion.md\0.png", "https://example.com/docs/x.md", "file:///etc/passwd"]) {
    const r = kb.readMd(p);
    assert.ok(r.error, `${JSON.stringify(p)} should be refused`);
    assert.equal(r.text, undefined);
  }
  assert.match(kb.readMd("../package.json").error, /outside the docs/);
});

test("read_docs_md: unknown page gives suggestions; long pages are cut", () => {
  const r = kb.readMd("components/acordion.md");
  assert.match(r.error, /No docs page/);
  assert.match(r.error, /omniaui\/components\/accordion\.md/);
  const cut = kb.readMd("omniaui/long.md", { maxChars: 1000 });
  assert.ok(cut.text.length < 1200);
  assert.match(cut.text, /cut at 1000 characters/);
});

test("without bundled data both tools say so instead of failing", () => {
  const empty = new AgentDocs({});
  assert.match(empty.componentApi("accordion").error, /not bundled/);
  assert.match(empty.readMd("omniacss/ai.md").error, /not bundled/);
});

test("data can be loaded lazily", () => {
  let calls = 0;
  const lazy = new AgentDocs({ api: () => { calls++; return api; }, docs: () => { calls++; return docs; } });
  assert.equal(calls, 0);
  lazy.componentApi("accordion");
  lazy.componentApi("accordion");
  assert.equal(calls, 1);
});
