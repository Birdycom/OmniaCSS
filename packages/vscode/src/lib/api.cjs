// File: packages/vscode/src/lib/api.cjs
// Props of the OmniaUI components for the editor: completion after a tag name and hover on a prop name, in React (JSX),
// Vue templates and Blade (<x-oc::…>). The data is the same as the MCP tool get_component_api (dist/api.json.gz).
// Map: buildLookup(data) -> tag index -> tagContextAt(text, offset) -> propsToOffer / propAtWord -> loadApi(dist)
// Author: Serge Cools | Framework: OmniaCSS

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const DIST = path.resolve(__dirname, "../../dist");
const TAG_NAME = /^[A-Za-z][\w:.-]*/;
const WORD = /[\w:@.-]/;

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/** Same prop under any spelling: `defaultValue`, `default-value`, `:default-value`, `v-bind:default-value`. */
const normal = (name) => name.replace(/^(?:v-bind:|[:@])/, "").replace(/-/g, "").toLowerCase();

const propOf = (p) => ({
  name: p.name, type: p.type || "", required: !!p.required, description: p.description || "",
  ...(p.default !== undefined ? { default: p.default } : {}),
});

/** One entry per tag: React `react:AlphaTabs`, Vue `vue:ocalphatabs` and `vue:oc-alpha-tabs`, Blade `blade:x-oc::alpha-tabs`. */
function buildLookup(data) {
  const byTag = new Map();
  for (const comp of Object.values(data?.components || {})) {
    for (const e of comp.react || []) {
      byTag.set(`react:${e.component}`, { framework: "react", name: e.component, description: e.description || "", props: (e.props || []).map(propOf) });
    }
    for (const e of comp.vue || []) {
      const entry = { framework: "vue", name: e.component, description: e.description || "", props: (e.props || []).map(propOf) };
      byTag.set(`vue:${e.component.toLowerCase()}`, entry);
      byTag.set(`vue:${kebab(e.component)}`, entry);
    }
    const blade = comp.blade == null ? [] : Array.isArray(comp.blade) ? comp.blade : [comp.blade];
    for (const e of blade) {
      if (!e.tag) continue;
      byTag.set(`blade:${e.tag.toLowerCase()}`, {
        framework: "blade", name: e.tag, description: comp.description || "",
        props: (e.props || []).map((p) => propOf({ name: p.name, default: p.default })),
      });
    }
  }
  return { version: data?.version || "", byTag };
}

/**
 * The open start tag around `offset`: `{ name, attrs, prefix, prefixStart, inValue }`, or null when the cursor is not in the
 * attribute part of a start tag (before the first space after the name, after the `>`, in text).
 */
function tagContextAt(text, offset) {
  const before = text.slice(0, offset);
  for (let from = before.lastIndexOf("<"); from !== -1; from = from === 0 ? -1 : before.lastIndexOf("<", from - 1)) {
    const m = TAG_NAME.exec(before.slice(from + 1));
    if (!m) continue;
    const state = scan(before, from + 1 + m[0].length);
    if (state === "closed") return null;
    if (state === null) continue;
    const afterName = from + 1 + m[0].length;
    if (offset === afterName) return null;
    const prefix = before.slice(state.wordStart);
    return { name: m[0], attrs: state.attrs, prefix: state.inValue ? "" : prefix, prefixStart: state.inValue ? offset : state.wordStart, inValue: state.inValue };
  }
  return null;
}

/** Walks the tag from just after its name to the end of `text`: quotes and braces are tracked, a bare `>` closes the tag. */
function scan(text, i) {
  let quote = "", brace = 0, valueOpen = false, expectValue = false, wordStart = i, cur = "";
  const attrs = [];
  const push = () => { if (cur) attrs.push(cur.replace(/^(?:v-bind:|[:@])/, "")); cur = ""; };
  for (; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote && text[i - 1] !== "\\") { quote = ""; if (!brace) valueOpen = false; } continue; }
    if (brace) {
      if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") brace++;
      else if (c === "}" && --brace === 0) valueOpen = false;
      continue;
    }
    if (c === '"' || c === "'") { push(); quote = c; valueOpen = true; expectValue = false; continue; }
    if (c === "{") { push(); brace = 1; valueOpen = true; expectValue = false; continue; }
    if (c === ">") return "closed";
    if (c === "=") { push(); expectValue = true; continue; }
    if (/\s/.test(c)) { if (!expectValue) { push(); wordStart = i + 1; } continue; }
    if (c === "/") { push(); continue; }
    if (expectValue) { expectValue = false; continue; }
    if (!WORD.test(c)) return null;
    cur += c;
  }
  if (quote || brace || valueOpen || expectValue) return { inValue: true, wordStart, attrs };
  return { inValue: false, wordStart, attrs: attrs.slice(0, cur ? -1 : undefined) };
}

/** The name an attribute gets: React keeps the prop name, Vue and Blade write it in kebab-case. */
function propNameFor(framework, propName) {
  return framework === "react" ? propName : kebab(propName);
}

/** The props not yet on the tag, ready for a completion list. */
function propsToOffer(entry, context) {
  const used = new Set((context?.attrs || []).map(normal));
  return entry.props
    .filter((p) => !used.has(normal(p.name)))
    .map((p) => ({
      label: propNameFor(entry.framework, p.name),
      detail: p.type,
      documentation: (p.description || "") + (p.required ? "\n\nRequired." : "") + (p.default !== undefined ? `\n\nDefault: ${p.default}` : ""),
      prop: p,
    }));
}

/** For hover: the attribute name under `offset` inside a start tag, or null. */
function propAtWord(text, offset) {
  let s = offset, e = offset;
  while (s > 0 && WORD.test(text[s - 1])) s--;
  while (e < text.length && WORD.test(text[e])) e++;
  if (s === e) return null;
  const word = text.slice(s, e);
  const ctx = tagContextAt(text, s);
  if (!ctx || ctx.inValue) return null;
  // The word must be an attribute name: not the tag name itself and not a value.
  if (word === ctx.name) return null;
  return { tag: ctx.name, word, start: s, end: e };
}

/** Reads dist/api.json.gz; null when the file is missing. */
function loadApi(dist = DIST) {
  try {
    return buildLookup(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dist, "api.json.gz"))).toString("utf8")));
  } catch {
    return null;
  }
}

module.exports = { buildLookup, tagContextAt, propNameFor, propsToOffer, propAtWord, loadApi };
