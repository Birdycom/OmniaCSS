// File: packages/core/src/engine.mjs
// On-demand OmniaCSS: scan content files for class names and keep only the CSS that is used.
// Map: candidates (scan) -> rule filter -> keyframes -> custom properties (tokens) -> empty at-rules -> layer
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import { esc, parseCandidate, rankOf, resolveVariants } from "./variants.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Default location of the full OmniaCSS build shipped with @birdycom/omniacss. */
export const DIST = path.resolve(here, "../dist");

/** Classes that are always kept (state classes toggled by scripts, theme hooks). */
export const ALWAYS_KEEP = ["dark", "is-open", "is-active", "is-expanded", "sr-only"];

const CLASS_IN_SELECTOR = /\.((?:\\.|[A-Za-z0-9_-])+)/g;
const unescape = (s) => s.replace(/\\(.)/g, "$1");

/**
 * Collect every token that could be a class name from the content files.
 * Works for HTML, Blade, Vue, JSX/TSX, PHP, Markdown … (no framework-specific parsing needed).
 * @param {string[]} patterns glob patterns, relative to cwd
 * @param {string} [cwd]
 * @returns {Promise<{ candidates: Set<string>, files: string[], projectFiles: string[], wrapperFiles: string[] }>}
 *   files: every scanned file (project + wrappers); projectFiles: only the files matched by the patterns;
 *   wrapperFiles: only the files added by the wrapper scan (node_modules).
 */
export async function collectCandidates(patterns, cwd = process.cwd(), { wrappers = true } = {}) {
  const candidates = new Set(ALWAYS_KEEP);
  const files = [];
  const projectFiles = [];
  const wrapperFiles = [];
  const texts = [];
  for (const pattern of [].concat(patterns)) {
    // node_modules is skipped, unless the pattern itself points into it (the source of a component wrapper package).
    const intoModules = /node_modules/.test(pattern);
    const exclude = (p) => /(^|[\\/])\.git([\\/]|$)/.test(p) || (!intoModules && /node_modules/.test(p));
    for await (const rel of fs.glob(pattern, { cwd, exclude })) {
      const file = path.resolve(cwd, rel);
      const stat = await fs.stat(file).catch(() => null);
      if (!stat || !stat.isFile()) continue;
      files.push(file);
      projectFiles.push(file);
      const text = await fs.readFile(file, "utf8");
      texts.push(text);
      addCandidates(text, candidates);
    }
  }
  // The React/Vue wrappers write their oc-classes in node_modules: scan the source of the components you import.
  if (wrappers) {
    for (const file of await wrapperSources(texts, cwd)) {
      if (files.includes(file)) continue;
      files.push(file);
      wrapperFiles.push(file);
      addCandidates(await fs.readFile(file, "utf8"), candidates);
    }
  }
  return { candidates, files, projectFiles, wrapperFiles };
}

/** OmniaUI wrapper packages whose source ships in the package (src/), so their class names can be scanned. */
export const WRAPPER_PACKAGES = ["@birdycom/omniaui-react", "@birdycom/omniaui-vue", "@birdycom/omniaui-pro-react", "@birdycom/omniaui-pro-vue"];
const SOURCE_EXT = [".tsx", ".ts", ".jsx", ".js", ".vue"];

/**
 * Source files of the wrapper components that the content imports, plus every file they import themselves
 * (ConfirmDialog -> AlertDialog). Read on every build, so a newly imported component counts without a restart.
 * `import { Button, PriceCard } from "@birdycom/omniaui-react"` -> src/components/Button.tsx, PriceCard.tsx …
 * A namespace or default import of the whole package (`import * as UI`, `app.use(OmniaUI)`) scans all components.
 * @param {string[]} texts content of the scanned files
 * @param {string} cwd project root (resolves the installed packages)
 * @returns {Promise<string[]>} absolute file paths
 */
export async function wrapperSources(texts, cwd = process.cwd()) {
  const wanted = new Map(); // package -> Set of imported names ("*" = all)
  const importRe = /import\s+([^'";]*?)\s+from\s*['"](@birdycom\/omniaui(?:-pro)?-(?:react|vue))['"]/g;
  for (const text of texts) {
    for (const m of text.matchAll(importRe)) {
      const set = wanted.get(m[2]) ?? new Set();
      wanted.set(m[2], set);
      const braces = m[1].match(/\{([^}]*)\}/);
      if (braces) {
        for (const raw of braces[1].split(",")) {
          const name = raw.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim();
          if (name) set.add(name);
        }
      }
      if (/\*\s+as\s+\w+/.test(m[1]) || /^\s*[A-Za-z_$][\w$]*\s*(,|$)/.test(m[1])) set.add("*");
    }
  }
  if (!wanted.size) return [];

  const { createRequire } = await import("node:module");
  const require = createRequire(path.join(cwd, "package.json"));
  const out = new Set();
  for (const [pkg, names] of wanted) {
    let src;
    try { src = path.join(path.dirname(require.resolve(`${pkg}/package.json`)), "src"); } catch { continue; }
    const all = [];
    for await (const rel of fs.glob("**/*.{tsx,ts,jsx,js,vue}", { cwd: src })) all.push(path.join(src, rel));
    if (!all.length) continue;
    // Which file exports which name: `export function Button`, `export const X`, `export { A, B }`, OcButton.vue.
    const owner = new Map();
    for (const file of all) {
      const text = await fs.readFile(file, "utf8");
      if (file.endsWith(".vue")) owner.set(path.basename(file, ".vue"), file);
      for (const m of text.matchAll(/export\s+(?:default\s+)?(?:async\s+)?(?:const|let|function|class|interface|type|enum)\s+([A-Za-z_$][\w$]*)/g)) if (!owner.has(m[1])) owner.set(m[1], file);
    }
    const queue = names.has("*") ? all.filter((f) => /[\\/](components|blocks)[\\/]/.test(f)) : [...names].map((n) => owner.get(n)).filter(Boolean);
    while (queue.length) {
      const file = queue.pop();
      if (out.has(file)) continue;
      out.add(file);
      const text = await fs.readFile(file, "utf8");
      // A wrapper that imports a script of @birdycom/omniaui (`../../../ui/src/data-table.js`): that script writes
      // class names at runtime (the card view of the data table), so scan the installed copy of it too.
      for (const m of text.matchAll(/(?:from|import)\s*['"](?:\.{1,2}\/)+ui\/src\/([\w-]+\.js)['"]/g)) {
        try {
          const script = path.join(path.dirname(require.resolve("@birdycom/omniaui/package.json")), "dist", m[1]);
          await fs.access(script);
          out.add(script);
        } catch { /* @birdycom/omniaui is not installed, or the script is not shipped */ }
      }
      for (const m of text.matchAll(/(?:from|import)\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
        const base = path.resolve(path.dirname(file), m[1]);
        const hit = [base, ...SOURCE_EXT.map((e) => base + e), ...SOURCE_EXT.map((e) => path.join(base, "index" + e))].find((p) => all.includes(p));
        if (hit && !out.has(hit)) queue.push(hit);
      }
    }
  }
  return [...out];
}

/** Split source text into class-like tokens (keeps `:`, `/`, `.` and `%` used in OmniaCSS class names). */
export function addCandidates(text, set = new Set()) {
  const add = (raw) => {
    if (!raw || raw.length > 120) return;
    const token = raw.replace(/^[.:]+|[.:]+$/g, "");
    if (token) set.add(token);
  };
  // Plain tokens (`cq-md:flex`, `w-perc-1/3`) ...
  for (const raw of text.split(/[^A-Za-z0-9_\-:/.%@!]+/)) add(raw);
  // ... and variant tokens with brackets (`has-[img]:flex`, `[&>*]:p-2`, `group-aria-[sort=asc]:x`).
  for (const raw of text.split(/[^A-Za-z0-9_\-:/.%@!\[\]()=&>*~+,#$^|]+/)) if (/[\[\]()=&>*~+,#$^|]/.test(raw)) add(raw);
  // Component modifiers built in code keep the whole family: 'oc-btn--'.$variant (PHP), 'oc-btn--' + v (JS),
  // `oc-btn--${v}` (template literal), oc-btn--{{ $v }} (Blade) -> "oc-btn--*". Only BEM modifiers/elements (-- or __):
  // utilities are never built from pieces, so `text-${color}` keeps nothing extra.
  // The name may hold an element (oc-terminal-log__line--{{ $level }}): "_" is part of it, else only "line--" was kept.
  for (const m of text.matchAll(/([A-Za-z][A-Za-z0-9_-]*(?:--|__))(?:['"`]\s*(?:\.|\+)|\$\{|\{\{)/g)) set.add(`${m[1]}*`);
  return set;
}

/** The prefixes of the "oc-btn--*" candidates that addCandidates records for modifiers built in code. */
const prefixesOf = (candidates) => [...candidates].filter((c) => /^[A-Za-z][A-Za-z0-9_-]*(?:--|__)\*$/.test(c)).map((c) => c.slice(0, -1));

/** Classes a selector depends on; classes inside :not()/:where()/:is()/:has() are optional. */
function requiredClasses(selector) {
  const stripped = selector.replace(/:(?:not|where|is|has)\((?:[^()]|\([^()]*\))*\)/g, "");
  return [...stripped.matchAll(CLASS_IN_SELECTOR)].map((m) => unescape(m[1]));
}

/**
 * Whether a selector stays. Its own classes must all be used. A selector with no classes of its own but a class list
 * in :is()/:where() (`:is(.scroll-markers-before, .scroll-markers-after)::scroll-marker`) needs one used class in it;
 * without that rule it always stayed, unused.
 */
function selectorUsed(sel, used) {
  const own = requiredClasses(sel);
  if (own.length) return own.every(used);
  const lists = [...sel.matchAll(/:(?:is|where)\(((?:[^()]|\([^()]*\))*)\)/g)].map((m) => m[1]);
  return lists.every((list) => {
    const options = postcss.list.comma(list).map(requiredClasses);
    return options.some((classes) => classes.every(used));
  });
}

/**
 * Generate the used subset of OmniaCSS.
 * @param {string} css full OmniaCSS (with tokens inlined)
 * @param {Set<string>} candidates
 * @param {{ layer?: string|false, baseLayer?: string|false, keep?: string[], referencedBy?: string[] }} [options]
 *   referencedBy: other stylesheets (components, site CSS) whose var(--…) tokens must stay available.
 *   baseLayer: with layer, the classless rules (reset, :root tokens) go to this separate layer, written first.
 */
export function generate(css, candidates, options = {}) {
  const keep = new Set([...(options.keep || []), ...ALWAYS_KEEP]);
  const prefixes = prefixesOf(candidates);
  const used = (c) => candidates.has(c) || keep.has(c) || prefixes.some((p) => c.startsWith(p));
  const root = postcss.parse(css);

  // 0a. Own values (p-[12.5], md:w-[24px]): the base rules are made first, the variants below derive from them.
  for (const node of deriveArbitraryValueRules(root, candidates)) root.append(node);

  // 0. Variants: hover:, md:, group-hover:, has-[..]:, dark: … derived from the base utility's rules (before the filter removes them).
  const variantRules = deriveVariantRules(root, candidates);

  // 1. Rules: keep selectors whose classes are all used; selectors without classes (:root, html, *) stay.
  root.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes$/i.test(rule.parent.name)) return;
    const selectors = rule.selectors.filter((sel) => selectorUsed(sel, used));
    if (!selectors.length) rule.remove();
    else if (selectors.length !== rule.selectors.length) rule.selectors = selectors;
  });

  for (const node of variantRules) root.append(node);

  // 2. Keyframes: only those referenced by a remaining animation.
  const animationNames = new Set();
  root.walkDecls(/^animation(-name)?$/, (decl) => decl.value.split(/[\s,]+/).forEach((n) => animationNames.add(n)));
  root.walkAtRules(/keyframes$/i, (at) => {
    if (!animationNames.has(at.params.trim())) at.remove();
  });

  // 3. Custom properties: drop token definitions nobody references (repeat for var() chains).
  //    var(--…) in the content itself (inline styles, <style> blocks) counts as a reference too.
  pruneCustomProperties(root, options.referencedBy || [], [...candidates].filter((c) => c.startsWith("--")));

  // 4. Remove at-rules that became empty (@media, @supports, @container, @layer …).
  let removed;
  do {
    removed = 0;
    root.walkAtRules((at) => {
      if (at.nodes && at.nodes.length === 0) { at.remove(); removed++; }
    });
    root.walkRules((rule) => {
      if (rule.nodes.length === 0) { rule.remove(); removed++; }
    });
  } while (removed);

  // @charset / @import must stay at the very top, outside any @layer block.
  root.walkAtRules("charset", (at) => { at.remove(); });
  const imports = [];
  root.walkAtRules("import", (at) => { imports.push(at.toString() + ";"); at.remove(); });

  // Base layer: top-level rules without a class (the reset, :root tokens) go to their own, earlier layer, so the
  // reset does not override component styles (`.oc-block-hero p { margin: … }`) in a layer between them.
  let base = "";
  if (options.layer && options.baseLayer) {
    const baseRoot = postcss.root();
    for (const node of [...root.nodes]) {
      if (node.type === "rule" && node.selectors.every((sel) => !sel.includes("."))) baseRoot.append(node.remove());
    }
    if (baseRoot.nodes.length) base = `@layer ${options.baseLayer} {\n${baseRoot.toString()}\n}\n`;
  }

  let out = root.toString();

  // Web font imports: keep only the families the remaining CSS actually uses (no render-blocking requests for unused fonts).
  for (let i = imports.length - 1; i >= 0; i--) {
    const m = imports[i].match(/fonts\.googleapis\.com\/css2\?([^"')]+)/);
    if (!m) continue;
    const params = m[1].split("&");
    const families = params.filter((p) => p.startsWith("family=")).filter((p) => {
      const name = decodeURIComponent(p.slice(7).split(":")[0]).replace(/\+/g, " ");
      return out.includes(name) || base.includes(name);
    });
    if (!families.length) imports.splice(i, 1);
    else imports[i] = `@import url("https://fonts.googleapis.com/css2?${[...families, ...params.filter((p) => !p.startsWith("family="))].join("&")}");`;
  }
  if (options.layer) {
    out = `@layer ${options.layer} {\n${out}\n}\n`;
  }
  return (imports.length ? imports.join("\n") + "\n" : "") + base + out;
}

/**
 * 0.19.1: own values for the spacing-like utilities, `p-[12.5]`, `-mt-[3]`, `w-[2.5]`, `gap-[12.5px]`, `md:p-[12.5]`.
 * The rule is copied from an existing class with the same prefix (`p-1`), with its value replaced:
 * - a plain number is a step of that utility's own scale (`p-[12.5]` = 12.5rem; `inline-size-[24]` is 24rem);
 * - `12.5px` becomes rem (`/ 16`: 0.78125rem); any other value (`calc()`, `var()`, `%`, `vw`, `2em`) stays as written, with _ as space.
 * A prefix without a numeric sibling class (no rule to copy) gives nothing. Only in this on-demand build: the ready-made CSS has no such classes.
 */
/**
 * 0.19.1 fluid(): `p-[fluid(1,3)]` = from 1rem on a 20rem (320px) screen to 3rem on an 80rem (1280px) screen, in between linear, outside clamped.
 * `fluid(min,max)` or `fluid(min,max,fromWidth,toWidth)`; every number follows the own-value rules (plain = step of the scale, 12px = rem).
 * Result: clamp(min, calc(min + (max - min) * (100vw - from) / (to - from)), max). Returns null when it cannot be read.
 */
function fluidValue(args, factor) {
  const parts = args.split(",").map((x) => x.trim());
  if (parts.length !== 2 && parts.length !== 4) return null;
  const rem = (t, f) => (/^\d+(?:\.\d+)?$/.test(t) ? Number(t) * f : /^(\d+(?:\.\d+)?)px$/.test(t) ? parseFloat(t) / 16 : /^(\d+(?:\.\d+)?)rem$/.test(t) ? parseFloat(t) : null);
  const [lo, hi] = [rem(parts[0], factor), rem(parts[1], factor)];
  const [from, to] = parts.length === 4 ? [rem(parts[2], 1), rem(parts[3], 1)] : [20, 80];
  if ([lo, hi, from, to].some((x) => x === null) || to <= from) return null;
  const n = (x) => String(Number(x.toFixed(5)));
  const [a, b] = lo <= hi ? [lo, hi] : [hi, lo];
  const slope = (hi - lo) / (to - from);
  return `clamp(${n(a)}rem, calc(${n(lo)}rem + ${n(slope * 100)}vw - ${n(slope * from)}rem), ${n(b)}rem)`;
}

const ARBITRARY = /^(-?)([a-z][a-z0-9-]*?)-\[([^\]]+)\]$/;
export function deriveArbitraryValueRules(root, candidates) {
  const wanted = new Map(); // base class -> { neg, prefix, raw }
  for (const token of candidates) {
    if (!token.includes("[")) continue;
    const p = token.includes(":") || token.startsWith("!") || token.endsWith("!") ? parseCandidate(token) : { base: token };
    const m = p && ARBITRARY.exec(p.base);
    if (m) wanted.set(p.base, { neg: m[1] === "-", prefix: m[2], raw: m[3] });
  }
  if (!wanted.size) return [];
  const prefixes = new Set([...wanted.values()].map((w) => w.prefix));
  const sample = new Map(); // prefix -> { props, factor }
  root.walkRules((rule) => {
    if (rule.parent?.type !== "root" && !(rule.parent?.type === "atrule" && rule.parent.name === "layer")) return;
    if (rule.selectors.length !== 1) return;
    const m = /^\.((?:\\.|[A-Za-z0-9_-])+)$/.exec(rule.selector);
    if (!m) return;
    const name = unescape(m[1]);
    const n = /^(.+)-(\d+(?:\.\d+)?)$/.exec(name);
    if (!n || !prefixes.has(n[1]) || sample.has(n[1]) || !Number(n[2])) return;
    const decls = rule.nodes.filter((d) => d.type === "decl");
    const values = new Set(decls.map((d) => d.value));
    const rem = decls.length && values.size === 1 ? /^(-?\d+(?:\.\d+)?)rem$/.exec(decls[0].value) : null;
    if (rem) sample.set(n[1], { props: decls.map((d) => d.prop), factor: Number(rem[1]) / Number(n[2]) });
  });
  const out = [];
  for (const [base, w] of wanted) {
    const s = sample.get(w.prefix);
    if (!s) continue;
    const fl = /^fluid\(([^)]+)\)$/.exec(w.raw);
    const flv = fl ? fluidValue(fl[1], s.factor) : null;
    if (fl && !flv) continue;
    const num = fl ? null : /^\d+(?:\.\d+)?$/.test(w.raw) ? Number(w.raw) * s.factor : /^(\d+(?:\.\d+)?)px$/.test(w.raw) ? parseFloat(w.raw) / 16 : null;
    const round = (x) => String(Number(x.toFixed(5)));
    let value = flv ? flv : num !== null ? `${round(num)}${num === 0 ? "" : "rem"}` : w.raw.replace(/_/g, " ");
    if (w.neg) value = flv ? `calc(${flv} * -1)` : num !== null ? (num === 0 ? "0" : `-${value}`) : `calc(${value} * -1)`;
    const rule = postcss.rule({ selector: `.${esc(base)}` });
    for (const prop of s.props) rule.append({ prop, value });
    out.push(rule);
  }
  return out;
}

/** At-rule chain around a rule (outermost first), without keyframes. */
function atChain(rule) {
  const chain = [];
  for (let p = rule.parent; p && p.type === "atrule"; p = p.parent) chain.unshift({ name: p.name, params: p.params });
  return chain;
}

/** Replace the (top-level) class `.base` in a selector by `target`. */
function replaceClass(sel, base, target) {
  for (const m of sel.matchAll(CLASS_IN_SELECTOR)) {
    if (unescape(m[1]) !== base) continue;
    let depth = 0;
    for (const ch of sel.slice(0, m.index)) { if (ch === "(") depth++; else if (ch === ")") depth--; }
    if (depth === 0) return sel.slice(0, m.index) + target + sel.slice(m.index + m[0].length);
  }
  return sel;
}

function wrapAt(rules, chain) {
  // @starting-style has to wrap the rule directly, so it goes innermost.
  const ordered = [...chain.filter((a) => a.name !== "starting-style"), ...chain.filter((a) => a.name === "starting-style")];
  let nodes = rules;
  for (let i = ordered.length - 1; i >= 0; i--) nodes = [postcss.atRule({ name: ordered[i].name, params: ordered[i].params, nodes })];
  return nodes;
}

/**
 * Variants on demand: for every candidate like `md:hover:bg-primary` whose base utility exists in the full CSS and
 * whose full name does not, derive the rule from the base utility's declarations. Returns rule nodes in cascade order.
 */
export function deriveVariantRules(root, candidates) {
  const parsed = [];
  for (const token of candidates) {
    if (!token.includes(":") && !token.startsWith("!") && !token.endsWith("!")) continue;
    const p = parseCandidate(token);
    if (!p) continue;
    const branches = resolveVariants(p.variants);
    if (branches) parsed.push({ ...p, branches });
  }
  if (!parsed.length) return [];

  const wanted = new Set(parsed.map((p) => p.token));
  const bases = new Set(parsed.map((p) => p.base));
  const native = new Set();
  const byBase = new Map();
  root.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes$/i.test(rule.parent.name)) return;
    let chain;
    for (const sel of rule.selectors) {
      const classes = requiredClasses(sel);
      for (const c of classes) if (wanted.has(c)) native.add(c);
      if (classes.length === 1 && bases.has(classes[0])) {
        chain ??= atChain(rule);
        if (!byBase.has(classes[0])) byBase.set(classes[0], []);
        byBase.get(classes[0]).push({ rule, sel, chain });
      }
    }
  });

  const out = [];
  for (const p of parsed) {
    if (native.has(p.token) || !byBase.has(p.base)) continue;
    const baseHits = byBase.get(p.base);
    const nodes = [];
    for (const branch of p.branches) {
      const target = branch.sel.replace(/&/g, `.${esc(p.token)}`);
      const atRules = branch.at.map((a) => { const m = a.match(/^@([A-Za-z-]+)\s*([\s\S]*)$/); return { name: m[1], params: m[2] }; });
      for (const hit of baseHits) {
        const selector = replaceClass(hit.sel, p.base, target);
        const rule = postcss.rule({ selector });
        for (const d of hit.rule.nodes) if (d.type === "decl") rule.append(d.clone({ important: p.important || d.important }));
        if (/::(?:before|after)$/.test(branch.sel) && !rule.some((d) => d.type === "decl" && d.prop === "content")) rule.prepend({ prop: "content", value: '""' });
        if (!rule.nodes.length) continue;
        nodes.push(...wrapAt([rule], [...hit.chain, ...atRules]));
      }
    }
    if (nodes.length) out.push({ rank: rankOf(p.variants), token: p.token, nodes });
  }
  out.sort((a, b) => a.rank - b.rank || (a.token < b.token ? -1 : 1));
  return out.flatMap((o) => o.nodes);
}

function pruneCustomProperties(root, externalCss, contentVars = []) {
  const external = new Set(contentVars);
  for (const text of externalCss) for (const m of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/g)) external.add(m[1]);
  for (let pass = 0; pass < 6; pass++) {
    const referenced = new Set(external);
    root.walkDecls((decl) => {
      for (const m of decl.value.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/g)) referenced.add(m[1]);
    });
    // Registered properties (@property --x) count as referenced: they are part of the public API.
    root.walkAtRules("property", (at) => { referenced.add(at.params.trim()); });
    let removed = 0;
    root.walkDecls(/^--/, (decl) => {
      // Only prune global token definitions; component-scoped custom properties stay.
      const sel = decl.parent?.selector || "";
      if (!/^(:root|:host|html)\b/.test(sel)) return;
      if (!referenced.has(decl.prop)) { decl.remove(); removed++; }
    });
    if (!removed) break;
  }
}

/**
 * Read the full OmniaCSS build and inline the color tokens it imports.
 * @param {{ dist?: string, minified?: boolean }} [options]
 */
export async function loadFullCss(options = {}) {
  const dist = options.dist || DIST;
  const main = await fs.readFile(path.join(dist, "omnia.css"), "utf8");
  const tokens = await fs.readFile(path.join(dist, "oc-colors.css"), "utf8").catch(() => "");
  return main.replace(/@import\s+url\("oc-colors\.css(?:\?[^"]*)?"\);?/, () => tokens);
}

/** One call: scan content and return the used CSS plus some statistics. */
export async function buildCss({ content, cwd = process.cwd(), layer = "omnia", baseLayer = layer && `${layer}-base`, keep = [], dist, referencedBy = [] } = {}) {
  if (!content || !content.length) throw new Error("omniacss: no content globs given (e.g. ['src/**/*.{html,vue,jsx,tsx,php}'])");
  const [{ candidates, files }, full] = await Promise.all([collectCandidates(content, cwd), loadFullCss({ dist })]);
  const css = generate(full, candidates, { layer, baseLayer, keep, referencedBy });
  return { css, files, stats: { files: files.length, candidates: candidates.size, inputBytes: full.length, outputBytes: css.length } };
}
