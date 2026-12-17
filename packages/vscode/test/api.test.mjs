// File: packages/vscode/test/api.test.mjs
// Map: lookup keys -> tagContextAt (JSX, Vue, Blade, values, closed tags) -> propsToOffer -> propAtWord -> loadApi
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";

const { buildLookup, tagContextAt, propNameFor, propsToOffer, propAtWord, loadApi } = createRequire(import.meta.url)("../src/lib/api.cjs");

const data = {
  version: "9.9.9",
  components: {
    "alpha-tabs": {
      description: "Letter filter",
      react: [{ component: "AlphaTabs", description: "nav", props: [{ name: "letters", type: "string[]" }, { name: "defaultValue", type: "string", required: true }, { name: "onChange", type: "() => void", default: "x" }] }],
      vue: [{ component: "OcAlphaTabs", description: "nav", props: [{ name: "letters", type: "string[]" }, { name: "defaultValue", type: "string" }] }],
      blade: { tag: "x-oc::alpha-tabs", props: [{ name: "letters", default: "[]" }, { name: "defaultValue", default: "'a'" }] },
    },
    toast: { description: "T", react: [], vue: [], blade: [{ tag: "x-oc::toast", props: [] }, { tag: "x-oc::toast.container", props: [{ name: "popover" }] }] },
  },
};
const lookup = buildLookup(data);

test("lookup keys for React, Vue (both spellings) and Blade, also as an array", () => {
  assert.equal(lookup.version, "9.9.9");
  for (const key of ["react:AlphaTabs", "vue:ocalphatabs", "vue:oc-alpha-tabs", "blade:x-oc::alpha-tabs", "blade:x-oc::toast.container"]) assert.ok(lookup.byTag.has(key), key);
  assert.equal(lookup.byTag.get("react:AlphaTabs").props[1].required, true);
  assert.equal(lookup.byTag.get("blade:x-oc::alpha-tabs").props[1].default, "'a'");
});

test("tagContextAt: in the attributes of an open tag", () => {
  const t = "<AlphaTabs wr";
  assert.deepEqual(tagContextAt(t, t.length), { name: "AlphaTabs", attrs: [], prefix: "wr", prefixStart: 11, inValue: false });
  const u = '<AlphaTabs letters={["A"]} ';
  const c = tagContextAt(u, u.length);
  assert.deepEqual(c.attrs, ["letters"]);
  assert.equal(c.prefix, "");
  const v = '<x-oc::alpha-tabs :href="a" @click="b" plain ';
  assert.deepEqual(tagContextAt(v, v.length).attrs, ["href", "click", "plain"]);
  assert.equal(tagContextAt("<x-oc::toast.container pop", 26).name, "x-oc::toast.container");
});

test("tagContextAt: a `>` inside a JSX expression does not close the tag", () => {
  const t = "<AlphaTabs onChange={(a) => a > 1} ";
  assert.deepEqual(tagContextAt(t, t.length).attrs, ["onChange"]);
});

test("tagContextAt: values, closed tags, the name itself and plain text give null or inValue", () => {
  assert.equal(tagContextAt('<x-oc::alpha-tabs href="ab', 26).inValue, true);
  assert.equal(tagContextAt("<AlphaTabs letters={[", 21).inValue, true);
  assert.equal(tagContextAt("<AlphaTabs /> ", 14), null);
  assert.equal(tagContextAt("<AlphaTabs>text ", 16), null);
  assert.equal(tagContextAt("<AlphaTa", 8), null);
  assert.equal(tagContextAt("a < b and c", 11), null);
});

test("propNameFor: React keeps the name, Vue and Blade use kebab-case", () => {
  assert.equal(propNameFor("react", "defaultValue"), "defaultValue");
  assert.equal(propNameFor("vue", "defaultValue"), "default-value");
  assert.equal(propNameFor("blade", "defaultValue"), "default-value");
});

test("propsToOffer leaves out props already on the tag, in any spelling", () => {
  const react = lookup.byTag.get("react:AlphaTabs");
  assert.deepEqual(propsToOffer(react, { attrs: [] }).map((o) => o.label), ["letters", "defaultValue", "onChange"]);
  assert.deepEqual(propsToOffer(react, { attrs: ["default-value", "LETTERS"] }).map((o) => o.label), ["onChange"]);
  const vue = lookup.byTag.get("vue:oc-alpha-tabs");
  assert.deepEqual(propsToOffer(vue, { attrs: [] }).map((o) => o.label), ["letters", "default-value"]);
  const [, dv, oc] = propsToOffer(react, { attrs: [] });
  assert.match(dv.documentation, /Required\./);
  assert.match(oc.documentation, /Default: x/);
});

test("propAtWord: the attribute name under the cursor, not the tag name or a value", () => {
  const t = '<AlphaTabs letters={["A"]} defaultValue="a" />';
  const i = t.indexOf("letters");
  assert.deepEqual(propAtWord(t, i + 3), { tag: "AlphaTabs", word: "letters", start: i, end: i + 7 });
  const j = t.indexOf("defaultValue");
  assert.equal(propAtWord(t, j + 2).word, "defaultValue");
  assert.equal(propAtWord(t, 3), null);
  assert.equal(propAtWord(t, t.indexOf('"a"') + 1), null);
  assert.equal(propAtWord("plain text", 3), null);
});

test("loadApi reads dist/api.json.gz and gives null without it", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omnia-api-"));
  try {
    assert.equal(loadApi(dir), null);
    fs.writeFileSync(path.join(dir, "api.json.gz"), zlib.gzipSync(JSON.stringify(data)));
    assert.equal(loadApi(dir).byTag.get("react:AlphaTabs").props.length, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("the real component API: React, Vue, Blade and Blade parts give props", () => {
  const real = loadApi();
  if (!real) return; // dist is built by `npm run build`
  for (const key of ["react:Button", "vue:oc-button", "blade:x-oc::button", "blade:x-oc::toast.container"]) {
    assert.ok(real.byTag.get(key)?.props.length > 0, key);
  }
});
