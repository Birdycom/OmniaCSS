// File: packages/mcp/scripts/build.mjs
// Collects the knowledge the MCP server ships with into packages/mcp/dist.
// The class index and the lookup code are the ones the editor extension uses, so both answer the same way.
// Map: ../vscode/dist (index, components, variants.mjs) + ../vscode/src/lib (omnia, components, color)
//      + public/data/search-index.json (docs pages)
//      + OmniaUI (components, blocks, their HTML, the React/Vue names, the Pro list, omniaui.eu docs) -> dist/
//      + the component API (api.json, api/<name>.json) -> dist/api.json.br, the Markdown docs -> dist/docs-md.json.br
// OmniaUI comes from ../omniaUI next to this repo (or $OMNIAUI_DIR) when present, otherwise from jsDelivr (CI).
// Run: "npm run build" here, after "npm run vscode:build" in the repository root. Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(pkgDir, "../..");
const vscode = path.join(repo, "packages/vscode");
const omniaUI = process.env.OMNIAUI_DIR ?? path.resolve(repo, "../omniaUI");
const out = path.join(pkgDir, "dist");
const version = JSON.parse(await fs.readFile(path.join(repo, "packages/core/package.json"), "utf8")).version;

const FILES = [
  [path.join(vscode, "dist/index.json.gz"), "index.json.gz"],
  [path.join(vscode, "dist/components.json.gz"), "components.json.gz"],
  [path.join(vscode, "dist/variants.mjs"), "variants.mjs"],
  [path.join(vscode, "src/lib/omnia.cjs"), "lib/omnia.cjs"],
  [path.join(vscode, "src/lib/components.cjs"), "lib/components.cjs"],
  [path.join(vscode, "src/lib/color.cjs"), "lib/color.cjs"],
  [path.join(repo, "public/data/search-index.json"), "search-index.json"],
];

const missing = [];
for (const [from] of FILES) await fs.access(from).catch(() => missing.push(path.relative(repo, from)));
if (missing.length) {
  console.error(`[mcp] missing: ${missing.join(", ")}\n[mcp] run "npm run vscode:build" (and the docs build) in the repository root first.`);
  process.exit(1);
}

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(path.join(out, "lib"), { recursive: true });
for (const [from, to] of FILES) await fs.copyFile(from, path.join(out, to));

// ---- OmniaUI ----------------------------------------------------------------------------------------------
// A package file from ../omniaUI/<folder>, else from jsDelivr (this version, then the latest release: OmniaUI is
// released after OmniaCSS, so on a fresh tag the same version may not be on npm yet).
const LOCAL = { "@birdycom/omniaui": "packages/ui", "@birdycom/omniaui-blocks": "packages/blocks", "@birdycom/omniaui-react": "packages/react", "@birdycom/omniaui-vue": "packages/vue" };
const cdnTag = {};
/** The latest version number on npm. jsDelivr caches "@latest" files for days (it served a 0.14.0 manifest while
 *  0.14.1 was out), so files are fetched by exact version; "latest" only when the registry cannot be reached. */
async function latestVersion(pkg) {
  const res = await fetch(`https://registry.npmjs.org/${pkg}/latest`).catch(() => null);
  const data = res?.ok ? await res.json().catch(() => null) : null;
  return data?.version || "latest";
}
async function read(pkg, file) {
  const local = await fs.readFile(path.join(omniaUI, LOCAL[pkg], file), "utf8").catch(() => null);
  if (local !== null) return local;
  for (const tag of cdnTag[pkg] ? [cdnTag[pkg]] : [version, await latestVersion(pkg)]) {
    const res = await fetch(`https://cdn.jsdelivr.net/npm/${pkg}@${tag}/${file}`).catch(() => null);
    // jsDelivr can answer 200 with an HTML page (rate limit, error): only a real file counts.
    if (res?.ok && !(res.headers.get("content-type") || "").includes("text/html")) { cdnTag[pkg] = tag; return res.text(); }
  }
  return null;
}
/** JSON from text, or the fallback when it is not JSON (a CDN or host can answer with an HTML error page). */
function parseJson(text, fallback, what) {
  if (text == null) return fallback;
  try { return JSON.parse(text); } catch { console.warn(`[mcp] ${what}: not JSON (an HTML page?), left out`); return fallback; }
}
const readJson = async (pkg, file) => parseJson(await read(pkg, file), null, `${pkg}/${file}`);

/** Component name used in code: "src/components/OcAccordion.vue" -> "OcAccordion". */
const codeName = (file) => path.basename(file).replace(/\.[^.]+$/, "");

// One name per component for every flavour: names.json of @birdycom/omniaui (OmniaUI 0.18.0+) has per name the React,
// Vue, Blade and Livewire names, the aliases and the guides. Older releases: from the React/Vue manifests.
const names = await readJson("@birdycom/omniaui", "names.json");
const kebab = (s) => s.replace(/^Oc(Block)?/, "").replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();
/** The main name in code: the wrapper named like the page (OcAccordion, not OcAccordionItem), else the first. */
const mainOf = (codes, name) => codes.find((c) => kebab(c) === name) || codes[0];
function frameworksOf(kind, name) {
  const n = names?.[kind]?.[name];
  if (!n) return null;
  const blade = n.blade.length ? `x-oc::${kind === "block" ? "block." : ""}${n.blade.includes(name) ? name : n.blade[0]}` : null;
  return Object.fromEntries(Object.entries({
    react: n.react.length ? mainOf(n.react, name) : null, vue: n.vue.length ? mainOf(n.vue, name) : null, blade,
    livewire: n.livewire?.length ? `x-oc::${n.livewire[0]}` : null,
    ...(n.react.length > 1 ? { reactAll: n.react } : {}), ...(n.vue.length > 1 ? { vueAll: n.vue } : {}),
    ...(n.aliases?.length ? { aliases: n.aliases } : {}),
  }).filter(([, v]) => v));
}
const wrappers = {};
if (!names) {
  for (const [fw, pkg] of [["react", "@birdycom/omniaui-react"], ["vue", "@birdycom/omniaui-vue"]]) {
    for (const item of (await readJson(pkg, "manifest.json"))?.items || []) {
      if (!item.snippet) continue;
      const own = wrappers[item.snippet] ??= {};
      // The main name: the wrapper named like the snippet wins over its parts (OcAccordion, not OcAccordionItem).
      const isMain = kebab(codeName(item.file)) === path.basename(item.snippet, ".html");
      if (!own[fw] || isMain) own[fw] = codeName(item.file);
    }
  }
}

const items = [];
for (const [pkg, kind] of [["@birdycom/omniaui", "component"], ["@birdycom/omniaui-blocks", "block"]]) {
  const manifest = await readJson(pkg, "manifest.json");
  if (!manifest) { console.warn(`[mcp] ${pkg}: manifest not found (../omniaUI or jsDelivr), left out`); continue; }
  for (const item of manifest.items) {
    const html = await read(pkg, item.file);
    if (html === null) { console.warn(`[mcp] ${pkg}: ${item.file} not found, left out`); continue; }
    items.push({ name: item.name, kind, package: pkg, description: item.description, requires: item.requires, html: html.replace(/\r\n/g, "\n").trim(), frameworks: frameworksOf(kind, item.name) || wrappers[`${pkg}/${item.file}`] || {} });
  }
}
// The Pro blocks and components by name and description only: their HTML is licensed and comes from the customer's own
// install. "extends": the free component a Pro addition belongs to (tint card, data table): that one is "Free + Pro".
const proJson = await readJson("@birdycom/omniaui-blocks", "pro.json");
// frameworks: the name in the licensed React, Vue and Blade packages (BlockCalendar01, OcBlockCalendar01, <x-oc::block.calendar-01 />).
const pro = (proJson?.items || []).map(({ name, description, frameworks }) => ({ name, description, ...(frameworks ? { frameworks } : {}) }));
const proComponents = (proJson?.components || []).map(({ name, extends: base, description, frameworks }) => ({ name, ...(base ? { extends: base } : {}), description, ...(frameworks ? { frameworks } : {}) }));

// The OmniaUI docs search index: ../omniaUI, else the committed file in the OmniaUI repo (this version's tag, then
// main), else the live site. The live site alone failed CI while omniaui.eu was being deployed (it served HTML).
async function uiSearchIndex() {
  const local = await fs.readFile(path.join(omniaUI, "public/data/search-index.json"), "utf8").catch(() => null);
  if (local !== null) return local;
  for (const url of [
    `https://raw.githubusercontent.com/Birdycom/OmniaUI/v${version}/public/data/search-index.json`,
    "https://raw.githubusercontent.com/Birdycom/OmniaUI/main/public/data/search-index.json",
    "https://omniaui.eu/data/search-index.json",
  ]) {
    const text = await fetch(url).then((r) => (r.ok ? r.text() : null), () => null);
    if (text && parseJson(text, null, url)) return text;
  }
  return "[]";
}
const uiDocs = parseJson(await uiSearchIndex(), [], "omniaui.eu search index");

// Guides: OmniaUI docs pages that explain (forms, theming …) without a component of their own: listed with their URL.
const guides = (names?.guides || []).map((name) => {
  const page = uiDocs.find((d) => d.u === `/ui/components/${name}`);
  return { name, title: page?.t || name, url: `https://omniaui.eu/ui/components/${name}` };
});

await fs.writeFile(path.join(out, "omniaui.json.gz"), zlib.gzipSync(JSON.stringify({ items, pro, proComponents, guides }), { level: 9 }));
await fs.writeFile(path.join(out, "search-index-ui.json"), JSON.stringify(uiDocs));

// ---- Component API and Markdown docs ---------------------------------------------------------------------------------
// Brotli, as tight as it gets: the server ships these two files and decompresses them once at startup.
const brotli = (value) => zlib.brotliCompressSync(Buffer.from(JSON.stringify(value)), {
  params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 24, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: Buffer.byteLength(JSON.stringify(value)) },
});
/** Every *.md under dir, as paths relative to it with "/" (also on Windows). A missing folder gives []. */
async function mdFiles(dir) {
  const found = [];
  async function walk(current, prefix) {
    let entries;
    try { entries = await fs.readdir(current, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      if (entry.isDirectory()) await walk(path.join(current, entry.name), prefix ? `${prefix}/${entry.name}` : entry.name);
      else if (entry.isFile() && entry.name.endsWith(".md")) found.push(prefix ? `${prefix}/${entry.name}` : entry.name);
    }
  }
  await walk(dir, "");
  return found;
}

// The component API: one entry per free component (props, events, slots of the React, Vue and Blade wrappers). The Pro
// components come from the Pro list by name and description only: their API is licensed and ships with the Pro packages.
const apiIndex = await readJson("@birdycom/omniaui", "api.json");
const proNames = [...new Set([...(apiIndex?.pro || []).map((p) => p.name), ...proComponents.map((p) => p.name)])];
let apiCount = 0;
if (!apiIndex) {
  console.warn("[mcp] @birdycom/omniaui/api.json not found (OmniaUI before 0.19.0?): get_component_api has no data");
} else {
  const components = {};
  for (const c of apiIndex.components || []) {
    if (proNames.includes(c.name)) continue;
    const full = await readJson("@birdycom/omniaui", c.file);
    if (!full) { console.warn(`[mcp] @birdycom/omniaui/${c.file} not found, left out`); continue; }
    components[c.name] = { name: c.name, description: full.description ?? c.description, react: full.react ?? [], vue: full.vue ?? [], blade: full.blade ?? null, events: full.events ?? [] };
    apiCount++;
  }
  // The Pro list by name and description: api.json of OmniaUI plus the Pro components of pro.json, without duplicates.
  const proList = [...new Map([...(apiIndex.pro || []), ...proComponents].map(({ name, description }) => [name, { name, description }])).values()];
  await fs.writeFile(path.join(out, "api.json.br"), brotli({ version: apiIndex.version, components, pro: proList }));
}

// The Markdown docs of the three roots, keyed "<root>/<path>": OmniaCSS (always from this repo), OmniaUI and
// OmniaUI Blocks (from ../omniaUI, else the links in their llms.txt). Pro pages are replaced by a stub: their content is licensed.
const mdPages = {};
for (const [pkg, root, dir] of [
  [null, "omniacss", path.join(repo, "packages/core/docs")],
  ...["@birdycom/omniaui", "@birdycom/omniaui-blocks"].map((p) => [p, p.endsWith("blocks") ? "omniaui-blocks" : "omniaui", path.join(omniaUI, LOCAL[p], "docs")]),
]) {
  let files = await mdFiles(dir);
  const local = files.length > 0;
  if (!local && pkg) {
    // CI: no local checkout, so the docs come from the package itself, listed by its llms.txt.
    const llms = await read(pkg, "llms.txt");
    if (llms === null) { console.warn(`[mcp] ${pkg}: no docs (llms.txt not found), left out`); continue; }
    files = [...new Set([...llms.matchAll(/\]\((docs\/[^)\s]+\.md)\)/g)].map((m) => m[1]))];
  }
  for (const file of files) {
    // Local files are relative to the docs folder; llms.txt paths start with "docs/" and are read from the package.
    const text = local ? await fs.readFile(path.join(dir, file), "utf8") : await read(pkg, file);
    if (text === null) { console.warn(`[mcp] ${pkg}: ${file} not found, left out`); continue; }
    mdPages[`${root}/${local ? file : file.replace(/^docs\//, "")}`] = text.replace(/\r\n/g, "\n");
  }
}
// Pro pages: never Pro content. Each one becomes a stub that points at the licensed Pro packages.
const docsPro = [];
for (const [page, name] of [...proNames.map((name) => [`omniaui/components/${name}.md`, name]), ...pro.map(({ name }) => [`omniaui-blocks/${name}.md`, name])]) {
  if (!(page in mdPages)) continue;
  const description = [...(apiIndex?.pro || []), ...pro, ...proComponents].find((p) => p.name === name)?.description ?? "";
  mdPages[page] = `# ${name}\n\n${description}\n\nPart of OmniaUI Pro: the markup, props and code ship with the licensed Pro packages (https://omniaui.eu/ui/pro), not with this server.\n`;
  docsPro.push({ path: page, name, description });
}
if (Object.keys(mdPages).length) {
  const sorted = {};
  for (const key of Object.keys(mdPages).sort()) sorted[key] = mdPages[key];
  await fs.writeFile(path.join(out, "docs-md.json.br"), brotli({ version, pages: sorted, pro: docsPro }));
}
const pageCount = Object.keys(mdPages).length;
const proPageCount = docsPro.length;

const pages = JSON.parse(await fs.readFile(path.join(out, "search-index.json"), "utf8")).length;
const count = (k) => items.filter((i) => i.kind === k).length;
console.log(`[mcp] dist ready: class index, ${count("component")} components + ${count("block")} blocks + ${guides.length} guides (${pro.length} Pro blocks and ${proComponents.length} Pro components listed), ` +
  `${pages} + ${uiDocs.length} docs pages, ${apiCount} component APIs, ${pageCount} Markdown pages (${proPageCount} Pro stubs)`);
