// File: packages/mcp/src/knowledge.mjs
// What the MCP tools know about OmniaCSS: the class index (same as the editor extension), OmniaUI component classes,
// OmniaUI components and blocks with their HTML, variants, color tokens, Tailwind conversion
// (@birdycom/omniacss-migrate) and the docs pages on omniacss.eu and omniaui.eu.
// Map: load() -> lookup / search / variants / tokens / tailwind / listComponents / getComponent / componentApi / searchDocs / readDocs / readDocsMd
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { AgentDocs } from "./agent-docs.mjs";

const require = createRequire(import.meta.url);
export const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
export const SITE = "https://omniacss.eu";
export const UI_SITE = "https://omniaui.eu";
const PRO_URL = `${UI_SITE}/ui/pro`;

/** Splits "p-4 md:flex, oc-btn" or ["p-4", …] into class tokens. */
export const tokensOf = (input) => [...new Set([].concat(input).flatMap((s) => String(s).split(/[\s,]+/)).filter(Boolean))];

/**
 * @param {{ dist?: string, project?: string }} [o] project: folder whose node_modules may hold OmniaUI (Pro) packages
 */
export async function load({ dist = DIST, project = process.cwd() } = {}) {
  const { load: loadOmnia } = require(path.join(dist, "lib/omnia.cjs"));
  const { loadComponents } = require(path.join(dist, "lib/components.cjs"));
  const omnia = await loadOmnia(dist);
  const components = loadComponents([project], dist);
  const pages = (file, site) => JSON.parse(fs.readFileSync(path.join(dist, file), "utf8")).map((p) => ({ ...p, site }));
  const docs = [...pages("search-index.json", SITE), ...pages("search-index-ui.json", UI_SITE)];
  return new Knowledge({ omnia, components, docs, theme: await loadTheme(omnia.index.version), ui: loadUi(dist, project), agent: AgentDocs.fromDist(dist) });
}

/** OmniaUI packages whose components the project may have installed: these replace the bundled copy. */
const UI_PACKAGES = [
  ["@birdycom/omniaui", "component"],
  ["@birdycom/omniaui-blocks", "block"],
  ["@birdycom/omniaui-pro", "block"],
];
/** The label the docs site shows: "Pro" (licence needed) or "Free + Pro" (free, with a Pro addition). */
const TIER = { pro: "Pro", some: "Free + Pro" };

/**
 * Components and blocks with their HTML: bundled at build time, overlaid with the versions installed in the project.
 * Pro blocks have HTML only when @birdycom/omniaui-pro is installed there; otherwise just their name and description.
 */
function loadUi(dist, project) {
  const bundled = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dist, "omniaui.json.gz"))).toString("utf8"));
  const items = new Map(bundled.items.map((i) => [`${i.kind}:${i.name}`, { ...i, source: "bundled" }]));
  const installed = {};
  // Pro components from the bundled list and from an installed @birdycom/omniaui-pro (its manifest is newer when the
  // MCP was built against an OmniaUI release without them).
  const proComponents = new Map((bundled.proComponents || []).map((p) => [p.name, p]));
  for (const [pkg, kind] of UI_PACKAGES) {
    const dir = findPackage(project, pkg);
    if (!dir) continue;
    let manifest;
    try { manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8")); } catch { continue; }
    installed[pkg] = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).version;
    if (pkg.endsWith("-pro")) for (const c of manifest.components || []) proComponents.set(c.name, { name: c.name, ...(c.extends ? { extends: c.extends } : {}), description: c.description });
    // The Pro package also lists its components (column menu, mega menu …) next to the blocks.
    const list = [...(manifest.items || []).map((i) => [i, kind]), ...(pkg.endsWith("-pro") ? (manifest.components || []).map((i) => [i, "component"]) : [])];
    for (const [item, itemKind] of list) {
      let html;
      try { html = fs.readFileSync(path.join(dir, item.file), "utf8").replace(/\r\n/g, "\n").trim(); } catch { continue; }
      const key = `${itemKind}:${item.name}`;
      items.set(key, {
        name: item.name, kind: itemKind, package: pkg, description: item.description, requires: item.requires, html,
        frameworks: items.get(key)?.frameworks || {}, ...(pkg.endsWith("-pro") ? { pro: true } : {}), source: `${pkg}@${installed[pkg]} (installed)`,
      });
    }
  }
  const proFrameworks = new Map([...(bundled.pro || []).map((p) => [`block:${p.name}`, p.frameworks]), ...(bundled.proComponents || []).map((p) => [`component:${p.name}`, p.frameworks])]);
  for (const p of bundled.pro) {
    const key = `block:${p.name}`;
    if (!items.has(key)) items.set(key, { name: p.name, kind: "block", package: "@birdycom/omniaui-pro", description: p.description, pro: true, locked: true });
  }
  for (const p of proComponents.values()) {
    const key = `component:${p.name}`;
    if (!items.has(key)) items.set(key, { name: p.name, kind: "component", package: "@birdycom/omniaui-pro", description: p.description, pro: true, locked: true, ...(p.extends ? { extends: p.extends } : {}) });
    else if (p.extends) items.get(key).extends = p.extends;
    // The free component it adds to gets the site's "Free + Pro" label and the name of its Pro addition.
    const base = p.extends && items.get(`component:${p.extends}`);
    if (base) Object.assign(base, { tier: TIER.some, proAddition: p.name });
  }
  for (const i of items.values()) {
    if (i.pro) i.tier = TIER.pro;
    // The licensed React, Vue and Blade names of a Pro block or component (from the bundled Pro list).
    if (i.pro && proFrameworks.get(`${i.kind}:${i.name}`)) i.proFrameworks = proFrameworks.get(`${i.kind}:${i.name}`);
  }
  // Guides (forms, theming …): explanation pages without a component of their own. Listed, with their URL, never added.
  for (const g of bundled.guides || []) {
    if (!items.has(`guide:${g.name}`)) items.set(`guide:${g.name}`, { name: g.name, kind: "guide", description: `Guide: ${g.title}`, url: g.url, guide: true });
  }
  return { items: [...items.values()], installed };
}

/** The folder of a package in the project's node_modules (or a parent's: monorepos keep it higher up). */
function findPackage(from, pkg) {
  for (let dir = path.resolve(from), n = 0; n < 6; dir = path.dirname(dir), n++) {
    const candidate = path.join(dir, "node_modules", pkg);
    if (fs.existsSync(path.join(candidate, "package.json"))) return candidate;
    if (path.dirname(dir) === dir) break;
  }
  return null;
}

/** The semantic theme (--oc-primary …) resolved per mode, from the installed @birdycom/omniacss; {} when unavailable. */
async function loadTheme(version) {
  try {
    const t = await import("@birdycom/omniacss/tokens/export");
    return t.buildExport(await t.loadSemantic(), await t.loadPalette(), version).colors;
  } catch {
    return {};
  }
}

export class Knowledge {
  constructor({ omnia, components, docs, theme = {}, ui = { items: [], installed: {} }, agent = new AgentDocs() }) {
    this.omnia = omnia;
    this.components = components;
    this.docs = docs;
    this.theme = theme;
    this.ui = ui;
    this.agent = agent;
    this.version = omnia.index.version;
  }

  /** Components and blocks whose name or description matches every word of the query. */
  listComponents(query = "", { kind = "all", limit = 60 } = {}) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = this.ui.items
      .filter((i) => kind === "all" || i.kind === kind)
      .filter((i) => words.every((w) => `${i.name} ${i.description || ""}`.toLowerCase().includes(w)))
      .map((i) => ({ score: words.filter((w) => i.name.includes(w)).length, item: i }))
      .sort((a, b) => b.score - a.score || a.item.kind.localeCompare(b.item.kind) || a.item.name.localeCompare(b.item.name, "en", { numeric: true }));
    return {
      total: hits.length,
      installed: this.ui.installed,
      results: hits.slice(0, limit).map(({ item: i }) => ({
        name: i.name, kind: i.kind, description: i.description, package: i.package,
        ...(i.pro ? { pro: true } : {}), ...(i.tier ? { label: i.tier } : {}), ...(i.proAddition ? { proAddition: i.proAddition } : {}),
        ...(i.locked ? { locked: "OmniaUI Pro licence needed" } : {}), ...(i.guide ? { guide: i.url } : {}),
      })),
    };
  }

  /** One component or block: its HTML, the packages it needs and how to add it (CSS, React, Vue, Blade). */
  getComponent(name, { kind } = {}) {
    const n = name.trim().toLowerCase().replace(/^oc-(block-)?/, "");
    let matches = this.ui.items.filter((i) => i.name === n && (!kind || i.kind === kind));
    // A guide shares its name with a block (showcase): the block or component wins.
    if (matches.length > 1 && matches.some((i) => i.guide)) matches = matches.filter((i) => !i.guide);
    if (!matches.length && !kind) matches = this.ui.items.filter((i) => (i.frameworks?.aliases || []).includes(n));
    if (matches.length > 1) return { error: `"${n}" is both a component and a block: pass kind "component" or "block".` };
    const item = matches[0];
    if (!item) {
      const near = closest(n, this.ui.items.map((i) => i.name));
      return { error: `No OmniaUI component or block "${n}".${near ? ` Did you mean "${near}"?` : ""} Use list_components to search.` };
    }
    if (item.guide) {
      return { name: item.name, kind: "guide", description: item.description, docs: item.url, note: "A guide (an explanation page), not a component: there is nothing to add. Read it with read_docs; it links the components it uses." };
    }
    // Pro in React, Vue and Blade: not copied by the CLI, imported from the licensed package.
    const proAdd = (pf) => ({
      ...(pf?.react ? { react: `import { ${pf.react} } from "@birdycom/omniaui-pro-react";   # licensed package, not copied` } : {}),
      ...(pf?.vue ? { vue: `import { ${pf.vue} } from "@birdycom/omniaui-pro-vue";   # licensed package, not copied` } : {}),
      ...(pf?.blade ? { blade: `${pf.blade}   # composer require birdycom/omniaui-pro-laravel (licensed)` } : {}),
    });
    if (item.locked) {
      return {
        name: item.name, kind: item.kind, pro: true, label: TIER.pro, description: item.description,
        locked: `This is an OmniaUI Pro ${item.kind}. Its HTML comes with a Pro licence (${PRO_URL}). With @birdycom/omniaui-pro installed in the project, this tool returns it.`,
        ...(item.extends ? { extends: `An addition to the free "${item.extends}": get_component("${item.extends}")` } : {}),
        ...(item.proFrameworks ? { use: proAdd(item.proFrameworks) } : {}),
      };
    }
    // --kind when the name is both a component and a block (site-header, site-footer, data-table): the CLI cannot choose.
    const both = this.ui.items.filter((i) => i.name === item.name && !i.guide && i.kind !== item.kind).length > 0;
    const flag = item.kind === "block" || both ? ` --kind ${item.kind}` : "";
    const packages = [...new Set(item.requires || [item.package])];
    const free = packages.filter((p) => !p.endsWith("-pro"));
    const fw = item.frameworks || {};
    // Every flavour takes the same name. Without a wrapper there, the CLI copies the HTML (oc- classes work everywhere).
    const free4 = {
      css: `npx omniaui add ${item.name}${flag}`,
      react: `npx omniaui add ${item.name}${flag} -f react   # ${fw.react ? `<${fw.react}>` : "HTML (no React component)"}`,
      vue: `npx omniaui add ${item.name}${flag} -f vue   # ${fw.vue ? `<${fw.vue}>` : "HTML (no Vue component)"}`,
      blade: `npx omniaui add ${item.name}${flag} -f blade   # ${fw.blade ? `<${fw.blade}>` : "HTML as a Blade view"}`,
      ...(fw.livewire ? { livewire: `<${fw.livewire} wire:model="…">   # birdycom/omniaui-livewire` } : {}),
    };
    return {
      name: item.name, kind: item.kind, description: item.description, package: item.package, source: item.source,
      ...(item.pro ? { pro: true } : {}), ...(item.tier ? { label: item.tier } : {}),
      ...(item.proAddition ? { proAddition: `${item.proAddition} (OmniaUI Pro): get_component("${item.proAddition}")` } : {}),
      ...(fw.aliases ? { aliases: fw.aliases } : {}),
      install: `npm install -D ${free.join(" ")}${item.pro ? "  # and @birdycom/omniaui-pro from your Pro release" : ""}`,
      add: item.pro ? { css: `npx omniaui add ${item.name}${flag}   # with @birdycom/omniaui-pro installed`, ...proAdd(item.proFrameworks) } : free4,
      note: "The CSS comes from the package (or from the OmniaCSS build when @birdycom/omniaui is installed). The HTML is the reference markup; interactive parts use native HTML (dialog, popover, invoker commands), no JavaScript.",
      html: item.html,
    };
  }

  /** Props, events, v-model and slots of one component in React, Vue and Blade (Pro: name and description only). */
  componentApi(name, options) { return this.agent.componentApi(name, options); }

  /** One docs page as Markdown from the bundled docs; without a path the list of pages. */
  readDocsMd(path, options) { return this.agent.readMd(path, options); }

  /** Per token: known or not, the CSS it produces, or the closest correct name. */
  lookup(tokens) {
    return tokens.map((token) => {
      const base = token.slice(token.lastIndexOf(":") + 1).replace(/^!|!$/g, "");
      if (base.startsWith("oc-") && token === base) {
        if (this.components.has(token)) return { token, known: true, kind: "component", origin: this.components.origin(token), css: this.components.cssFor(token) };
        const near = closest(token, this.components.names);
        return { token, known: false, kind: "component", hint: near ? `Did you mean ${near}?` : "Not an OmniaUI class." };
      }
      const a = this.omnia.analyze(token);
      if (!a) return { token, known: false, hint: "Empty class." };
      if (a.unknownVariant !== undefined) {
        const near = a.unknownVariant ? this.omnia.suggest(a.unknownVariant, "variant") : null;
        return { token, known: false, hint: a.unknownVariant ? `Unknown variant "${a.unknownVariant}:"${near ? `, did you mean "${near}:"?` : "."}` : "Empty variant (::)." };
      }
      if (!a.known) {
        const near = this.omnia.suggest(a.base);
        return { token, known: false, hint: near ? `Unknown utility "${a.base}", did you mean "${token.slice(0, token.length - a.base.length - (a.important ? 1 : 0))}${near}"?` : `Unknown utility "${a.base}".` };
      }
      return { token, known: true, kind: "utility", css: this.omnia.cssFor(token, { pixels: true }) ?? "" };
    });
  }

  /** Utilities (and OmniaUI classes) whose name or CSS matches every word of the query. */
  search(query, { limit = 40, components = true } = {}) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const hits = [];
    for (const name of this.omnia.names) {
      const css = this.omnia.summary(name).toLowerCase();
      const inName = words.every((w) => name.includes(w));
      if (!inName && !words.every((w) => name.includes(w) || css.includes(w))) continue;
      hits.push({ name, css: this.omnia.summary(name), score: (inName ? 0 : 100) + name.length });
    }
    if (components) {
      for (const name of this.components.names) {
        if (!words.every((w) => name.includes(w))) continue;
        hits.push({ name, css: this.components.summary(name), origin: this.components.origin(name), score: 50 + name.length });
      }
    }
    return hits.sort((a, b) => a.score - b.score || a.name.localeCompare(b.name, "en", { numeric: true })).slice(0, limit)
      .map(({ score, ...hit }) => hit);
  }

  /** One variant explained, or the full catalogue. */
  variants(name) {
    if (name) {
      const v = name.replace(/:$/, "");
      const what = this.omnia.describeVariant(v);
      if (what) return { name: v, produces: what };
      const near = this.omnia.suggest(v, "variant");
      return { name: v, unknown: true, hint: near ? `Did you mean "${near}:"?` : "Unknown variant." };
    }
    const g = this.omnia.index.variants;
    return {
      usage: "Variants prefix a utility with a colon and stack left to right: md:hover:bg-primary. A ! before the utility makes it !important (md:!p-0).",
      states: g.pseudoClass,
      pseudoElements: g.pseudoElement,
      media: g.media,
      scrollState: { names: g.scrollState, note: "needs a container-scroll-state ancestor" },
      mediaState: {
        names: g.mediaState ?? [],
        note: "<audio>/<video> states. Each writes two rules: the native :paused/:playing … (Safari 15.4+, Firefox 150+, Chrome/Edge 158+) and [data-paused] … set by the optional script @birdycom/omniacss/media-states (dist/media-states.js) for browsers without them (older Chrome and Edge). volume-locked: is native only.",
        forms: ["paused:", "playing:", "group-paused:", "peer-playing:", "has-paused:", "not-paused:"],
      },
      selectParts: { names: ["picker", "checkmark", "picker-icon"], note: "::picker(select), ::checkmark, ::picker-icon of a customizable <select>: put appearance-base-select on the select (it also opts the picker in). Chrome 135+, Safari 27; Firefox shows the normal select." },
      other: g.other,
      breakpoints: { names: g.breakpoints, forms: ["md:", "max-md:", "min-[600px]:", "max-[600px]:"] },
      containers: { names: g.containers, forms: ["cq-md:", "cq-max-md:", "cq-[400px]:", "cq-md/sidebar: (named container)", "@md: (short form)"], note: "needs a container ancestor (container / cq-inline)" },
      aria: { names: g.aria, forms: ["aria-expanded:", "aria-[sort=ascending]:"] },
      patterns: [
        "group-<state>: / group-<state>/<name>: (parent with class group)",
        "peer-<state>: (earlier sibling with class peer)",
        "has-<state>: / has-[img]: (:has())",
        "not-<state>: / not-md: / not-supports-[…]: (:not() or negated query)",
        "in-[.card]: (inside an ancestor)",
        "data-open: / data-[state=open]:",
        "supports-grid: / supports-[display:grid]:",
        "nth-3: / nth-last-2: / nth-of-type-[2n+1]:",
        "[&>svg]: / [&_p]: / [@media(min-width:900px)]: (arbitrary)",
        "dark: (class .dark, data-theme=\"dark\" or the system setting)",
        "starting: (@starting-style, entry animations)",
        "state-[loading]: (:state(loading), custom states of a custom element)",
        "modal: / fullscreen: / pip: (:modal, :fullscreen, :picture-in-picture)",
        "style-[--tone:dark]: / style-[--tone:dark]/card: (@container style(--tone: dark), needs a container ancestor)",
      ],
    };
  }

  /**
   * Without a query: the semantic theme (--oc-*), per mode with its hex and the palette color behind it.
   * With a query: matching theme tokens plus matching palette tokens (--color-*), with value and hex.
   */
  tokens(query = "", { limit = 80 } = {}) {
    const q = query.toLowerCase().replace(/^--(oc-)?/, "");
    const mode = (m) => m && { hex: m.hex, palette: m.palette };
    const theme = Object.entries(this.theme).filter(([name]) => !q || name.includes(q))
      .map(([name, m]) => ({ name: `--oc-${name}`, light: mode(m.light), dark: mode(m.dark) }));
    const palette = q ? Object.entries(this.omnia.tokens).filter(([name]) => name.toLowerCase().includes(q)) : [];
    return {
      usage: "Theme tokens switch with light/dark mode; use them in your own CSS as var(--oc-primary). " +
        "Utility classes use the palette: bg-<palette>, text-<palette>, border-<palette> (e.g. palette teal-80 -> bg-teal-80).",
      theme: theme.slice(0, limit),
      palette: { total: palette.length, tokens: palette.slice(0, limit).map(([name, [value, hex]]) => (hex ? { name, value, hex } : { name, value })) },
    };
  }

  /** Tailwind classes -> native OmniaCSS class, or the CSS the migrate plugin generates for them. */
  async tailwind(tokens, { v4 = true } = {}) {
    const migrate = await import("@birdycom/omniacss-migrate");
    // Releases up to 0.12.0 do not export the native-class lookup yet: load it from the package files.
    const native = migrate.nativeFor ? migrate : await import(pathToFileURL(path.join(path.dirname(require.resolve("@birdycom/omniacss-migrate/package.json")), "src/native.mjs")).href);
    const ctx = migrate.createContext({ v4 });
    const index = native.loadOmniaIndex();
    return tokens.map((token) => {
      const hit = native.nativeFor(token, ctx, index);
      if (hit?.native) return { tailwind: token, omnia: hit.native, how: hit.native === token ? "same name in OmniaCSS" : "native OmniaCSS class" };
      const css = migrate.compileToken(token, ctx);
      if (css) return { tailwind: token, omnia: null, how: "no native class; keep the name with the @birdycom/omniacss-migrate PostCSS/Vite plugin", css };
      return { tailwind: token, omnia: null, how: "not supported (no OmniaCSS equivalent)" };
    });
  }

  /** Docs pages whose title, section headings or keywords match the query. */
  searchDocs(query, { limit = 10 } = {}) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = [];
    for (const page of this.docs) {
      const heads = page.h || [];
      const hay = [page.t, page.g, page.k, ...heads.map((h) => h[1])].join(" ").toLowerCase();
      if (!words.every((w) => hay.includes(w))) continue;
      const title = page.t.toLowerCase();
      const score = words.filter((w) => title.includes(w)).length * 10 + words.filter((w) => (page.g || "").toLowerCase().includes(w)).length;
      const sections = heads.filter((h) => words.some((w) => h[1].toLowerCase().includes(w))).slice(0, 6)
        .map(([id, text]) => ({ title: text, url: `${page.site}${page.u}#${id}` }));
      hits.push({ score, page: { title: page.t, group: page.g, site: page.site, url: page.site + page.u, sections } });
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, limit).map((h) => h.page);
  }

  /** The text of one docs page (or one section of it), fetched live from omniacss.eu. */
  async readDocs(url, { section, maxChars = 15000 } = {}) {
    const target = docsUrl(url);
    const res = await fetch(target, { headers: { "user-agent": `omniacss-mcp/${this.version}` } });
    if (!res.ok) throw new Error(`${target}: HTTP ${res.status}`);
    const html = await res.text();
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
    const id = section || new URL(target).hash.slice(1);
    const part = id ? sectionOf(main, id) : main;
    if (part === null) throw new Error(`Section "${id}" not found on ${target}`);
    const text = htmlToText(part);
    return { url: target.split("#")[0] + (id ? `#${id}` : ""), text: text.length > maxChars ? text.slice(0, maxChars) + "\n\n[… truncated: ask for one section]" : text };
  }
}

/** Only pages of omniacss.eu and omniaui.eu: a path (a "/ui/…" path is on omniaui.eu) or a full URL. */
function docsUrl(input) {
  const u = new URL(input, /^\/ui(\/|$)/.test(input) ? UI_SITE : SITE);
  if (u.origin !== SITE && u.origin !== UI_SITE) throw new Error(`Only ${SITE} and ${UI_SITE} pages can be read.`);
  return u.href;
}

/**
 * The HTML of the element with this id: a heading runs to the next heading of the same or a higher level,
 * any other element to its own closing tag.
 */
export function sectionOf(html, id) {
  const open = new RegExp(`<([a-z][a-z0-9]*)\\b[^>]*\\bid="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*>`, "i").exec(html);
  if (!open) return null;
  const tag = open[1].toLowerCase();
  const from = open.index;
  const heading = tag.match(/^h([1-6])$/);
  if (heading) {
    const next = new RegExp(`<h[1-${heading[1]}][\\s>]`, "gi");
    next.lastIndex = from + open[0].length;
    const m = next.exec(html);
    return html.slice(from, m ? m.index : undefined);
  }
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = from + open[0].length;
  for (let depth = 1, m; (m = re.exec(html));) {
    depth += m[1] ? -1 : 1;
    if (!depth) return html.slice(from, m.index + m[0].length);
  }
  return html.slice(from);
}

/** Docs HTML -> readable text: headings as #, code blocks fenced, tables as rows, the rest plain. */
export function htmlToText(html) {
  const entity = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/g, "&");
  const strip = (s) => s.replace(/<[^>]+>/g, "");
  let s = html
    .replace(/<(script|style|svg|template|noscript)[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<button[\s\S]*?<\/button>/gi, "");
  const blocks = [];
  s = s.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, code) => {
    // The line-number gutter next to a code sample.
    if (/^[\d\s]*$/.test(strip(code))) return "";
    const lang = code.match(/class="[^"]*language-([\w-]+)/)?.[1] || "";
    blocks.push("```" + lang + "\n" + entity(strip(code)).replace(/\n+$/, "") + "\n```");
    return `\n\u0000${blocks.length - 1}\u0000\n`;
  });
  s = s
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${"#".repeat(+n)} ${strip(t).trim()}\n`)
    .replace(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => "\n| " + [...row.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) => strip(c[1]).replace(/\s+/g, " ").trim()).join(" | ") + " |")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, c) => "`" + strip(c) + "`")
    .replace(/<(br|\/p|\/div|\/section|\/table|\/ul|\/ol|\/dl|dt|dd)[^>]*>/gi, "\n");
  s = entity(strip(s))
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[+i]);
  return s.trim();
}

function closest(name, list) {
  let best = null, bestD = Math.max(2, Math.floor(name.length / 4)) + 1;
  for (const c of list) {
    if (Math.abs(c.length - name.length) >= bestD) continue;
    const d = distance(name, c);
    if (d < bestD) { best = c; bestD = d; }
  }
  return best;
}

function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
