// File: packages/mcp/src/agent-docs.mjs
// The OmniaUI component API (props, events, slots per React, Vue and Blade) and the Markdown docs pages of the MCP server.
// Map: AgentDocs.fromDist(dist) -> componentApi(name, { framework }) / readMd(path, { maxChars }) / listMd()
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOTS = ["omniacss", "omniaui", "omniaui-blocks"];
const PRO_NOTE = "An OmniaUI Pro component: its props, events and slots ship with the licensed Pro packages (https://omniaui.eu/ui/pro), not with this server.";

/** The component API and the Markdown docs pages; both data objects may be plain objects or lazy loaders. */
export class AgentDocs {
  #api; #docs; #apiLoaded = false; #docsLoaded = false;

  constructor({ api = null, docs = null } = {}) {
    this.#api = api;
    this.#docs = docs;
  }

  /** Loads api.json.br and docs-md.json.br from a dist folder; a missing file means null. */
  static fromDist(dist) {
    const read = (file) => {
      try { return JSON.parse(zlib.brotliDecompressSync(fs.readFileSync(path.join(dist, file))).toString("utf8")); } catch { return null; }
    };
    return new AgentDocs({ api: () => read("api.json.br"), docs: () => read("docs-md.json.br") });
  }

  /** Calls a lazy loader once and keeps the result; a plain object passes through. */
  #resolve(which) {
    const src = which === "api" ? this.#api : this.#docs;
    if (typeof src === "function") {
      const result = src();
      if (which === "api") { this.#api = result; this.#apiLoaded = true; } else { this.#docs = result; this.#docsLoaded = true; }
      return result;
    }
    if (which === "api") this.#apiLoaded = true; else this.#docsLoaded = true;
    return src;
  }

  #has(which) {
    if (which === "api") return this.#apiLoaded || typeof this.#api === "function";
    return this.#docsLoaded || typeof this.#docs === "function";
  }

  // ---------------------------------------------------------------- componentApi

  /** Props, events and slots of one component; Pro components stay name and description only. */
  componentApi(name, { framework } = {}) {
    const api = this.#resolve("api");
    if (!api) return { error: "The component API is not bundled in this build of the MCP server. Read node_modules/@birdycom/omniaui/api.json (OmniaUI 0.19.0 or newer) instead." };
    const raw = normalizeName(name);
    const input = raw.toLowerCase();
    if (!input) return { error: 'Give a component name, e.g. "accordion".' };
    const pro = findPro(api, input, raw);
    if (pro) return { name: pro.name, description: pro.description, pro: true, label: "Pro", note: PRO_NOTE };
    const component = findComponent(api, input, raw);
    if (!component) return { error: unknownComponent(input, api) };
    return frameworkResult(component, framework, api.version);
  }

  // ---------------------------------------------------------------- readMd

  /** One docs page as Markdown; without a path the page list comes back. */
  readMd(input, { maxChars = 30000 } = {}) {
    const docs = this.#resolve("docs");
    if (!docs) return { error: "The docs pages are not bundled in this build of the MCP server. Read node_modules/@birdycom/omniaui/docs or node_modules/@birdycom/omniacss/docs instead." };
    if (input === undefined || input === null || String(input).trim() === "") {
      return { ...this.listMd(), note: "Pass one of these paths to read a page." };
    }
    const raw = String(input);
    const refusal = checkPath(raw);
    if (refusal) return { error: refusal };
    const p = normalizePath(raw);
    const pages = docs.pages || {};
    let found = ROOTS.includes(p.split("/")[0]) ? (Object.hasOwn(pages, p) ? p : null) : resolveRoot(p, pages);
    if (Array.isArray(found)) return { error: `Several docs pages match "${p}": ${found.map((f) => `"${f}"`).join(", ")}. Give the full path.` };
    if (!found) return { error: unknownPage(p, pages) };
    const pro = (docs.pro || []).find((e) => e.path === found);
    if (pro) return { version: docs.version, path: found, pro: true, text: `# ${pro.name}\n\n${pro.description}\n\nPart of OmniaUI Pro: the markup, props and code ship with the licensed Pro packages (https://omniaui.eu/ui/pro), not with this server.` };
    const text = pages[found];
    return { version: docs.version, path: found, text: text.length > maxChars ? `${text.slice(0, maxChars)}\n\n[… cut at ${maxChars} characters; the page has ${text.length}. Ask with a larger max_chars.]` : text };
  }

  /** The page list, sorted. */
  listMd() {
    const docs = this.#resolve("docs");
    if (!docs) return { error: "The docs pages are not bundled in this build of the MCP server. Read node_modules/@birdycom/omniaui/docs or node_modules/@birdycom/omniacss/docs instead." };
    return { version: docs.version, pages: Object.keys(docs.pages || {}).sort() };
  }
}

// ---------------------------------------------------------------- names

/** Trim, drop < > / and the x-oc:: prefix; the case is kept so kebab() can still split "MegaMenu". */
function normalizeName(input) {
  return String(input ?? "").trim().replace(/[<>]/g, "").replace(/\//g, "").replace(/^x-oc::/i, "");
}

/** The component for a name: exact (with or without the oc- prefix), then by React/Vue component name, then kebab-case. */
function findComponent(api, input, raw) {
  const components = api.components || {};
  const get = (key) => (Object.hasOwn(components, key) ? components[key] : null);
  const exact = get(input) || get(input.replace(/^oc-/, ""));
  if (exact) return exact;
  const byCode = Object.values(components).find((c) => codeName(c, input));
  if (byCode) return byCode;
  const kebabbed = kebab(raw);
  return kebabbed && kebabbed !== input ? get(kebabbed) || get(kebabbed.replace(/^oc-/, "")) || null : null;
}

/** A React or Vue component name or a Blade tag (also of a Blade part, "toast.container") matching the input, case-insensitive. */
function codeName(component, input) {
  if (!component) return false;
  if ([...(component.react || []), ...(component.vue || [])].some((c) => String(c.component).toLowerCase() === input)) return true;
  const blade = component.blade;
  return !!blade && [blade, ...(blade.parts || [])].some((b) => String(b.tag ?? "").toLowerCase().replace(/^x-oc::/, "") === input);
}

/** "OcAlertDialog" -> "alert-dialog", "MegaMenu" -> "mega-menu". */
function kebab(input) {
  const stripped = input.replace(/^oc/i, "");
  return stripped.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/** The Pro entry for a name: exact, then the kebab-case form, then the React/Vue component names. */
function findPro(api, input, raw) {
  const pro = api.pro || [];
  const components = api.components || {};
  return pro.find((p) => p.name.toLowerCase() === input)
    || pro.find((p) => p.name.toLowerCase() === kebab(raw))
    || pro.find((p) => codeName(Object.hasOwn(components, p.name.toLowerCase()) ? components[p.name.toLowerCase()] : null, input))
    || null;
}

// ---------------------------------------------------------------- errors

function unknownComponent(input, api) {
  const names = [...Object.keys(api.components || {}), ...(api.pro || []).map((p) => p.name)];
  const suggestions = suggest(input, names, 3);
  return `No OmniaUI component "${input}".${suggestions.length ? ` Did you mean ${suggestions.map((s) => `"${s}"`).join(", ")}?` : ""} Use list_components to search.`;
}

function unknownPage(p, pages) {
  const base = p.split("/").pop().replace(/\.md$/, "");
  const suggestions = Object.keys(pages).map((path) => ({ path, base: path.split("/").pop().replace(/\.md$/, "") }))
    .filter((x) => distance(base, x.base) <= 3)
    .sort((a, b) => distance(base, a.base) - distance(base, b.base))
    .slice(0, 3).map((x) => x.path);
  return `No docs page "${p}".${suggestions.length ? ` Did you mean ${suggestions.map((s) => `"${s}"`).join(", ")}?` : ""} Call read_docs_md without a path for the list.`;
}

/** Names containing the input or contained by it first, then the smallest Levenshtein distance (max 3). */
function suggest(input, names, max) {
  const scored = names.filter((n) => n !== input && (contains(n, input) || distance(input, n) <= 3)).map((n) => ({ n, d: distance(input, n) }));
  scored.sort((a, b) => contains(b.n, input) - contains(a.n, input) || a.d - b.d);
  return [...new Set(scored.map((x) => x.n))].slice(0, max);
}

const contains = (name, input) => name.includes(input) || input.includes(name);

function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

// ---------------------------------------------------------------- paths

/** Why a path is refused, or null when it is allowed. The scheme is checked before the drive-letter rule. */
function checkPath(input) {
  if (input.includes("\0")) return `Path outside the docs: ${input}`;
  let decoded;
  try { decoded = decodeURIComponent(input); } catch { return `Path outside the docs: ${input}`; }
  const p = decoded.replace(/\\/g, "/");
  const scheme = p.match(/^([a-z][a-z0-9+.-]*):\/\//i);
  if (scheme && !/^https:\/\/(omniacss|omniaui)\.eu\//i.test(p)) return `Only omniacss.eu and omniaui.eu addresses or docs paths: ${input}`;
  if (/^[a-z]:/i.test(p) || p.startsWith("//") || p.startsWith("~")) return `Path outside the docs: ${input}`;
  if (p.split("/").some((s) => s === ".." || s === ".")) return `Path outside the docs: ${input}`;
  return null;
}

/** Site address or plain path -> "root/…/name.md". Works on the decoded input; checkPath has already checked it. */
function normalizePath(input) {
  let p = decodeURIComponent(String(input)).replace(/\\/g, "/").split(/[#?]/)[0];
  p = p.replace(/^https:\/\/omniacss\.eu\/docs\//i, "omniacss/");
  p = p.replace(/^https:\/\/omniaui\.eu\/ui\/components\//i, "omniaui/components/");
  p = p.replace(/^https:\/\/omniaui\.eu\/ui\/blocks\//i, "omniaui-blocks/");
  p = p.replace(/^https:\/\/omniaui\.eu\/ui\//i, "omniaui/");
  p = p.replace(/^\/docs\//, "omniacss/");
  p = p.replace(/^\/ui\/components\//, "omniaui/components/");
  p = p.replace(/^\/ui\/blocks\//, "omniaui-blocks/");
  p = p.replace(/^\/ui\//, "omniaui/");
  p = p.replace(/^\/+/, "").replace(/^node_modules\//, "");
  p = p.replace(/^@birdycom\/omniacss\//, "omniacss/");
  p = p.replace(/^@birdycom\/omniaui-blocks\//, "omniaui-blocks/");
  p = p.replace(/^@birdycom\/omniaui\//, "omniaui/");
  p = p.replace(/^((?:omniacss|omniaui|omniaui-blocks)\/)?docs\//, "$1");
  p = p.replace(/\/+$/, "").replace(/\.html$/, "");
  return p.endsWith(".md") ? p : `${p}.md`;
}

/** The page for a path without a known root: the exact root wins, otherwise a unique prefix match. */
function resolveRoot(p, pages) {
  const keys = Object.keys(pages);
  if (keys.includes(p)) return p;
  const matches = ROOTS.filter((root) => keys.some((k) => k === `${root}/${p}`));
  if (matches.length === 1) return `${matches[0]}/${p}`;
  if (matches.length > 1) return matches.map((root) => `${root}/${p}`);
  return null;
}

// ---------------------------------------------------------------- result

/** The full component, or just the asked framework plus name, description, events and version. */
function frameworkResult(component, framework, version) {
  const base = { version: version ?? null, name: component.name, description: component.description, events: component.events || [] };
  if (!["react", "vue", "blade"].includes(framework)) return { ...base, react: component.react || [], vue: component.vue || [], blade: component.blade ?? null };
  const list = component[framework] || null;
  const result = { ...base, [framework]: list };
  if (!list || (Array.isArray(list) && list.length === 0)) result.note = `${component.name} has no ${framework[0].toUpperCase() + framework.slice(1)} component: use its HTML (get_component).`;
  return result;
}
