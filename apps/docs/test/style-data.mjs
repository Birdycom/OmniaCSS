// File: packages/ui/test/style-data.mjs
// Map: which style attributes may stay on the site pages (used by no-style-attr.test.mjs and the clean-up scripts)
// 0.18.0 rule: layout and look come from classes. A style attribute may only stay when EVERY declaration in it is a
// custom property that carries a per-element data value (a chart point, a bar length, a rating, a delay of one
// particle, the color of one swatch …): those values differ per element, so a class per value makes no sense.
// Custom properties that set a fixed layout or look (--eg-min: 15rem, --oc-card-gap: 1rem, --oc-logo-w: 10rem …)
// are NOT data: they get a modifier class (.oc-eg__panels--min-15). Only the names below count as data.

/** Custom properties that carry per-element data. Anything else in a style attribute is layout or look. */
export const DATA_PROPS = new Set([
  // charts and plots: a point, a bar, a stop, a count of points or grid rows
  "--x", "--y", "--n", "--oc-bar", "--oc-meter", "--oc-radial", "--oc-pie-stops", "--oc-chart-line-rows",
  // progress and position of one element
  "--oc-slider-progress", "--oc-attachment-progress", "--oc-step-view-left", "--oc-orbit-angle",
  "--oc-progress-value", "--oc-progress-at", "--oc-meter-fill",
  // values shown by the element
  "--oc-rating", "--oc-counter-from", "--oc-counter-to", "--oc-counter-prefix", "--oc-counter-suffix",
  "--oc-copy-chars", "--oc-otp-length", "--oc-otp-group", "--oc-icon-ratio",
  // the frame size of a live preview (the device it shows)
  "--oc-live-w", "--oc-live-h",
  // per-particle timing and spread of an animated scene (each particle its own value)
  "--d", "--t", "--f",
  // the color an element stands for (a swatch, a module, a status, a type or step of a list)
  "--oc-swatch", "--oc-color-field-bg", "--oc-color-field-fg", "--oc-color-field-dot", "--oc-module", "--oc-status-dot-color", "--oc-block-type-color", "--oc-step-color",
  // the picture an element shows (content, not look)
  "--oc-authduo-photo", "--oc-authsplit-photo", "--oc-profile-banner", "--oc-lazy-preview",
]);

/** Markup that keeps its inline styles: HTML for e-mail (mail programs ignore classes and style sheets). Exactly these
 *  fragments, in exactly this file, as many times as listed; everything else on the page follows the normal rule. */
export const EMAIL_MARKUP = [
  { file: "apps/site/src/content/ui/components/rich-text.html", start: '&lt;table style="border-collapse: collapse"&gt;', end: "&lt;/table&gt;", count: 4 },
];

// style="…", style='…', style={…} (JSX), :style="…" and v-bind:style="…" (Vue) as an attribute.
export const STYLE_ATTR = /(?<=[\s"'])(?:v-bind:|:)?style\s*=\s*["'{]/g;

/** Split on a separator outside quotes, template literals and brackets. */
function splitTop(s, sep) {
  const out = [];
  let depth = 0, q = "", cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === "\\") { cur += s[++i] ?? ""; continue; } if (c === q) q = ""; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; cur += c; continue; }
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    if (c === sep && depth === 0) { out.push(cur); cur = ""; continue; }
    cur += c;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

/** The value of the style attribute that starts at `at` (the index of the match): { kind, body } or null. */
function attrValue(src, at) {
  const eq = src.indexOf("=", at);
  let i = eq + 1;
  while (/\s/.test(src[i])) i++;
  const open = src[i];
  if (open === '"' || open === "'") {
    const end = src.indexOf(open, i + 1);
    return end < 0 ? null : { kind: src[at] === ":" || src[at] === "v" ? "vue" : "css", body: src.slice(i + 1, end), end: end + 1 };
  }
  if (open === "{") {
    let depth = 0, q = "";
    for (let k = i; k < src.length; k++) {
      const c = src[k];
      if (q) { if (c === "\\") { k++; continue; } if (c === q) q = ""; continue; }
      if (c === '"' || c === "'" || c === "`") q = c;
      else if (c === "{") depth++;
      else if (c === "}" && --depth === 0) return { kind: "jsx", body: src.slice(i + 1, k), end: k + 1 };
    }
  }
  return null;
}

/** Keys of a JS object literal "{ '--x': 3, ... }" (null when it is not a plain literal with quoted keys). */
function objectKeys(body) {
  // a TypeScript cast after the literal ({ "--oc-bar": "40%" } as CSSProperties) changes nothing at run time
  const t = body.trim().replace(/\s+as\s+(?:React\.)?CSSProperties$/, "");
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const keys = [];
  for (const part of splitTop(t.slice(1, -1), ",")) {
    const m = part.match(/^(["'])(--[\w-]+)\1\s*:/);
    if (!m) return null;
    keys.push(m[2]);
  }
  return keys;
}

/** The property names of one style attribute, or null when they cannot be read (a variable, a spread …). */
export function styleKeys(src, at) {
  const v = attrValue(src, at);
  if (!v) return null;
  if (v.kind === "css") {
    // Blade / Vue interpolation in a value is fine ({{ $x }}), the names must be plain
    const parts = splitTop(v.body.replace(/\{\{[\s\S]*?\}\}/g, "0"), ";");
    const keys = parts.map((p) => (p.match(/^([\w-]+)\s*:/) || [])[1]);
    return keys.length && keys.every(Boolean) ? keys : null;
  }
  // JSX: style={{ … }} ; Vue: :style="{ … }"
  return objectKeys(v.kind === "jsx" ? v.body : v.body.replaceAll("&quot;", '"'));
}

/** Is this style attribute allowed: every declaration a data custom property? */
export function isDataStyle(src, at) {
  const keys = styleKeys(src, at);
  return !!keys && keys.every((k) => DATA_PROPS.has(k));
}

/** Character ranges of the e-mail markup of a file (empty for other files). Throws when the count is off. */
export function emailRanges(file, src) {
  const ranges = [];
  for (const e of EMAIL_MARKUP.filter((x) => x.file === file)) {
    let from = 0, n = 0;
    for (let a; (a = src.indexOf(e.start, from)) >= 0; ) {
      const b = src.indexOf(e.end, a);
      if (b < 0) break;
      ranges.push([a, b + e.end.length]);
      from = b;
      n++;
    }
    if (n !== e.count) throw new Error(`${file}: ${n} e-mail fragments instead of ${e.count}; update EMAIL_MARKUP`);
  }
  return ranges;
}

/** Every style attribute of a page that is not allowed: "file:line text". */
export function forbiddenStyles(file, src) {
  const mail = emailRanges(file, src);
  const out = [];
  for (const m of src.matchAll(STYLE_ATTR)) {
    if (mail.some(([a, b]) => m.index > a && m.index < b)) continue;
    if (isDataStyle(src, m.index)) continue;
    const line = src.slice(0, m.index).split("\n").length;
    out.push(`${file}:${line} ${src.split("\n")[line - 1].trim().slice(0, 100)}`);
  }
  return out;
}
