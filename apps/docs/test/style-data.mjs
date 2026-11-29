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
  // the color of a chart series or of a status (a legend item, a badge for a status of your own)
  "--oc-chart-color", "--oc-badge-status",
  // set by the scripts while the element is used: the mouse position, the time left of a countdown, the active cell
  "--oc-spot-x", "--oc-spot-y", "--oc-context-x", "--oc-context-y", "--oc-countdown-left", "--oc-otp-active",
  // CSS docs: the value a demo element shows or stands for. A palette swatch (--c: its color, its number), a tone
  // percentage (--p), the position of a marker (--at), the spacing a marker measures (--sp-m, --sp-g), the step of a
  // type scale (--step), the angle of a gradient sample (--gr-rot), the widths of a screen and its container (--vw,
  // --cw), the number of typed characters (--oc-typing-chars), the colors a demo is about (--bg of a contrast sample,
  // --mix-a / --mix-b of a mix, --sw / --eg-c of a swatch, --dot of a state) and a state read by a style query
  // (--tone, --status, --fn-state). Decoration (--fx-c, --sz-c …) and frame sizes (--fx-rw, --eg-h …) are not data.
  "--c", "--p", "--at", "--sp-m", "--sp-g", "--step", "--gr-rot", "--vw", "--cw", "--oc-typing-chars",
  "--bg", "--mix-a", "--mix-b", "--sw", "--eg-c", "--dot", "--tone", "--status", "--fn-state",
  // 0.18.0 component code: the scale of a rating out of another number than 3 to 10 (those are .oc-rating--max-N), the
  // index of a node of a graph (its entry delay), the background a showcase item asks for, and the place of a floating
  // list measured by the script in browsers without CSS anchor positioning (top / left / width of a combobox list in
  // the top layer). The shape of a barcode comes from the viewBox of its SVG (no --oc-barcode-ratio since 0.18.0).
  "--oc-rating-max", "--oc-graph-i", "--oc-browser-frame-bg",
  "--oc-portal-top", "--oc-portal-left", "--oc-portal-width",
]);

/** Sizes a component takes as a prop and hands to its CSS as a custom property. Allowed only when the value comes in
 *  from that prop (an expression: {{ $cardMin }}, cardMin, `${min}rem`), never as a fixed value in the markup:
 *  style="--oc-card-min: 15rem" is a modifier class (.oc-card-grid--min-15). */
export const PROP_SIZES = new Set([
  "--oc-card-min", "--oc-card-gap", "--oc-logo-w", "--oc-logo-h", "--oc-shot-min", "--oc-terminal-log-height",
  "--oc-block-shell-height", "--oc-block-sb-height", "--oc-rich-text-min-height", "--oc-scrim-size",
  "--oc-popover-offset", "--oc-chart-line-axis-width", "--oc-data-table-truncate",
  // 0.18.0 component code: props of a component handed to its CSS (a duration, a ratio, a zoom level, a scrim, a
  // fly-in distance, a tooltip delay, the tracks of a card grid) and the width / min-width of a table column
  "--oc-orbit-duration", "--oc-aspect", "--oc-browser-frame-ratio", "--oc-card-tracks", "--oc-zoom", "--oc-image-zoom-ratio",
  "--oc-lazy-ratio", "--oc-fly-x", "--oc-scrim-strength", "--oc-scrim-color", "--oc-shot-ratio", "--oc-tooltip-delay",
  "--oc-col-width", "--oc-col-min",
]);

/** Code examples that teach design tokens: in exactly this file, only inside its code tabs (<oc-code>), a style
 *  attribute whose names are all in `props` may stay (setting the tokens on a parent IS the lesson), exactly `count`
 *  times. The live demo next to it uses classes; any other style attribute follows the normal rule. */
export const TOKEN_EXAMPLES = [
  { file: "apps/site/src/content/ui/components/theming.html", props: ["--oc-primary", "--oc-ring", "--oc-radius"], count: 4 },
  { file: "apps/site/src/content/ui/components/mode-badge.html", props: ["--oc-mode-test", "--oc-mode-live", "--oc-mode-ink"], count: 5 },
  // CSS docs: the settings of a utility (shadow color, conic fill, wave color, glass, gradient stops, mask ring, fluid
  // caps) and the custom properties of the variables page
  { file: "apps/docs/src/content/docs/effects/shadows.html", props: ["--oc-shadow-color", "--oc-conic-fill", "--oc-3d-c1", "--oc-3d-c2", "--oc-3d-c3", "--oc-3d-c4", "--oc-3d-c5"], count: 4 },
  { file: "apps/docs/src/content/docs/creative/index.html", props: ["--oc-conic-fill", "--oc-wave-color"], count: 2 },
  { file: "apps/docs/src/content/docs/effects/animations.html", props: ["--oc-wave-color"], count: 1 },
  { file: "apps/docs/src/content/docs/effects/filters.html", props: ["--oc-glass-tint", "--oc-glass-alpha", "--oc-glass-backdrop"], count: 2 },
  { file: "apps/docs/src/content/docs/gradients/index.html", props: ["--oc-gradient-from", "--oc-gradient-to"], count: 1 },
  { file: "apps/docs/src/content/docs/layout/extras.html", props: ["--oc-mask-ring"], count: 2 },
  { file: "apps/docs/src/content/docs/variables/index.html", props: ["--va-accent", "--oc-fan"], count: 3 },
  { file: "apps/docs/src/content/docs/fluid.html", props: ["--w-cap-a", "--w-cap-b"], count: 1 },
];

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

/** Declarations of a JS object literal "{ '--x': 3, ... }": [[name, dynamic]] (null when it is not a plain literal
 *  with quoted keys). dynamic: the value is an expression (a prop, a variable), not a plain string or number. */
function objectDecls(body) {
  // a TypeScript cast after the literal ({ "--oc-bar": "40%" } as CSSProperties) changes nothing at run time
  const t = body.trim().replace(/\s+as\s+(?:React\.)?CSSProperties$/, "");
  if (!t.startsWith("{") || !t.endsWith("}")) return null;
  const out = [];
  for (const part of splitTop(t.slice(1, -1), ",")) {
    const m = part.match(/^(["'])(--[\w-]+)\1\s*:\s*([\s\S]*)$/);
    if (!m) return null;
    out.push([m[2], !/^(?:"[^"]*"|'[^']*'|-?\d+(?:\.\d+)?)$/.test(m[3].trim())]);
  }
  return out;
}

/** The declarations of one style attribute as [[name, dynamic]], or null when they cannot be read (a variable, a
 *  spread …). dynamic: the whole value comes from an expression ({{ $x }} in Blade, a variable in JSX or Vue). */
export function styleDecls(src, at) {
  const v = attrValue(src, at);
  if (!v) return null;
  if (v.kind === "css") {
    // Blade / Vue interpolation in a value is fine ({{ $x }}), the names must be plain
    const parts = splitTop(v.body.replace(/\{\{[\s\S]*?\}\}/g, "\u0000"), ";");
    const decls = parts.map((p) => { const m = p.match(/^([\w-]+)\s*:([\s\S]*)$/); return m && [m[1], /^\s*\u0000\s*$/.test(m[2])]; });
    return decls.length && decls.every(Boolean) ? decls : null;
  }
  // JSX: style={{ … }} ; Vue: :style="{ … }"
  return objectDecls(v.kind === "jsx" ? v.body : v.body.replaceAll("&quot;", '"'));
}

/** The property names of one style attribute, or null when they cannot be read (a variable, a spread …). */
export function styleKeys(src, at) {
  const d = styleDecls(src, at);
  return d && d.map(([k]) => k);
}

/** Is this style attribute allowed: every declaration a data custom property, or a size that comes in from a prop? */
export function isDataStyle(src, at) {
  const decls = styleDecls(src, at);
  return !!decls && decls.every(([k, dynamic]) => DATA_PROPS.has(k) || (dynamic && PROP_SIZES.has(k)));
}

/** Character ranges of the code tabs of a page: <oc-code …>…</oc-code>. */
export function codeRanges(src) {
  return [...src.matchAll(/<oc-code\b[^>]*>[\s\S]*?<\/oc-code>/g)].map((m) => [m.index, m.index + m[0].length]);
}

/** The TOKEN_EXAMPLES entry that allows the style attribute at `at` of this file (in a code tab, only its tokens), or null. */
export function tokenExample(file, src, at, ranges = codeRanges(src)) {
  const e = TOKEN_EXAMPLES.find((x) => x.file === file);
  if (!e || !ranges.some(([a, b]) => at > a && at < b)) return null;
  const keys = styleKeys(src, at);
  return keys && keys.every((k) => e.props.includes(k)) ? e : null;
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

/** Every style attribute of a page that is not allowed: "file:line text". Throws when a token example count is off. */
export function forbiddenStyles(file, src) {
  const mail = emailRanges(file, src);
  const code = codeRanges(src);
  const tokens = TOKEN_EXAMPLES.find((x) => x.file === file);
  let taught = 0;
  const out = [];
  for (const m of src.matchAll(STYLE_ATTR)) {
    if (mail.some(([a, b]) => m.index > a && m.index < b)) continue;
    if (isDataStyle(src, m.index)) continue;
    if (tokens && tokenExample(file, src, m.index, code)) { taught++; continue; }
    const line = src.slice(0, m.index).split("\n").length;
    out.push(`${file}:${line} ${src.split("\n")[line - 1].trim().slice(0, 100)}`);
  }
  if (tokens && taught !== tokens.count) throw new Error(`${file}: ${taught} token examples instead of ${tokens.count}; update TOKEN_EXAMPLES`);
  return out;
}
