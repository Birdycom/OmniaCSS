// File: apps/docs/test/css-wrapped-0190.test.mjs
// Map: new 0.19.0 utilities for the newest CSS (flex-wrap balance, rule-visibility-items, scroll-axis-lock,
//      frame-sizing, border-shape, margin-trim sides, animation-range scroll, scroll-triggered animations).
// Compiles the SCSS sources directly (fast, no full build needed).
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import * as sass from "sass";
import { REPO } from "../src/lib/site.mjs";

// Comments removed, so a comment that mentions @supports does not confuse the block checks below.
const compile = (file) => sass.compile(path.join(REPO, "src/scss/utilities", file), { style: "expanded" }).css.replace(/\/\*[\s\S]*?\*\//g, "");
const experimental = compile("_experimental_css.scss");
const scroll = compile("_scroll_animations.scss");
const extras = compile("_layout_extras.scss");

/** The block of the first @supports rule whose condition contains `cond`. */
function supportsBlock(css, cond) {
  const start = css.indexOf(`@supports ${cond}`);
  assert.ok(start >= 0, `no @supports ${cond}`);
  let depth = 0;
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return css.slice(start, i + 1);
  }
  return css.slice(start);
}
const has = (css, cls, decl) => assert.match(css, new RegExp(`\\.${cls}\\s*\\{[^}]*${decl.replace(/[()%.]/g, "\\$&")}`), `.${cls} { ${decl} }`);

test("flex-wrap balance: plain wrap as fallback, balance and flex-line-count only behind @supports", () => {
  has(experimental, "flex-wrap-balance", "flex-wrap: wrap;");
  has(experimental, "flex-wrap-reverse-balance", "flex-wrap: wrap-reverse;");
  const b = supportsBlock(experimental, "(flex-wrap: balance)");
  has(b, "flex-wrap-balance", "flex-wrap: balance");
  has(b, "flex-wrap-reverse-balance", "flex-wrap: wrap-reverse balance");
  for (const n of [2, 3, 4]) has(b, `flex-line-count-${n}`, `flex-line-count: ${n}`);
});

test("rule-visibility-items: all four values", () => {
  has(experimental, "rule-visibility-around", "rule-visibility-items: around");
  const b = supportsBlock(experimental, "(rule-visibility-items: all)");
  for (const v of ["all", "between", "normal"]) has(b, `rule-visibility-${v}`, `rule-visibility-items: ${v}`);
});

test("scroll-axis-lock, frame-sizing and border-shape sit behind @supports", () => {
  const lock = supportsBlock(experimental, "(scroll-axis-lock: none)");
  for (const v of ["auto", "none"]) has(lock, `scroll-axis-lock-${v}`, `scroll-axis-lock: ${v}`);
  const frame = supportsBlock(experimental, "(frame-sizing: content-height)");
  for (const v of ["auto", "content-height", "content-width", "content-block-size", "content-inline-size"]) {
    has(frame, `frame-sizing-${v}`, `frame-sizing: ${v}`);
  }
  const shape = supportsBlock(experimental, "(border-shape: circle())");
  has(shape, "border-shape-none", "border-shape: none");
  has(shape, "border-shape-circle", "border-shape: circle()");
  has(shape, "border-shape-ellipse", "border-shape: ellipse()");
  for (const cls of ["scroll-axis-lock-none", "frame-sizing-content-height", "border-shape-circle", "flex-line-count-2"]) {
    const outside = experimental.replace(/@supports[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, "");
    assert.doesNotMatch(outside, new RegExp(`\\.${cls}\\s*\\{`), `.${cls} only inside @supports`);
  }
});

test("margin-trim: the four sides next to none, block and inline", () => {
  for (const v of ["none", "block", "inline", "block-start", "block-end", "inline-start", "inline-end"]) {
    has(extras, `margin-trim-${v}`, `margin-trim: ${v}`);
  }
});

test("all: revert-rule next to revert and revert-layer", () => {
  for (const v of ["revert", "revert-layer", "revert-rule"]) has(extras, `all-${v}`, `all: ${v};`);
});

test("animation-range with the scroll range name", () => {
  has(scroll, "animate-range-scroll", "animation-range: scroll;");
  has(scroll, "animate-range-scroll-entry", "animation-range: scroll 0% entry 0%");
  has(scroll, "animate-range-exit-scroll", "animation-range: exit 100% scroll 100%");
});

test("scroll-triggered animations: only behind @supports, preset stops with reduced motion", () => {
  const b = supportsBlock(scroll, "(timeline-trigger: none)");
  has(b, "timeline-trigger-view", "timeline-trigger: --oc-trigger view() entry 0% exit 100%");
  has(b, "timeline-trigger-none", "timeline-trigger: none");
  has(b, "animate-trigger-toggle", "animation-trigger: --oc-trigger play-forwards play-backwards");
  has(b, "animate-trigger-once", "animation-trigger: --oc-trigger play-once");
  has(b, "animate-trigger-none", "animation-trigger: none");
  has(b, "trigger-scope-oc", "trigger-scope: --oc-trigger");
  has(b, "trigger-scope-all", "trigger-scope: all");
  has(b, "trigger-scope-none", "trigger-scope: none");
  const preset = b.match(/\.animate-trigger-fade-in\s*\{[^}]*\}/);
  assert.ok(preset, "no .animate-trigger-fade-in preset");
  // Regression (0.19.0 bug scan): entry 100% exit 0% never fired for an element taller than its scroller and the
  // backwards fill ("both") kept it at opacity 0: the cover range and a forwards fill keep the content visible.
  assert.match(preset[0], /timeline-trigger:\s*--oc-trigger view\(\) entry 0% exit 100%/);
  assert.match(preset[0], /animation:\s*oc-view-fade-in [^;]*\bforwards\b/);
  assert.doesNotMatch(preset[0].match(/animation:[^;]*/)[0], /\b(both|backwards)\b/, "no backwards fill: content never stays hidden");
  assert.match(preset[0], /animation:\s*oc-view-fade-in\b/);
  assert.ok(preset[0].indexOf("animation-trigger") > preset[0].indexOf("animation:"), "animation-trigger after the animation shorthand");
  // outside @supports and outside the reduced-motion block (which only switches the preset off)
  const outside = scroll.replace(/@(?:supports|media)[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, "");
  assert.doesNotMatch(outside, /\.(timeline-trigger|animate-trigger|trigger-scope)-[\w-]+\s*\{/, "trigger classes only inside @supports");
  const reduced = scroll.slice(scroll.indexOf("@media (prefers-reduced-motion: reduce)"));
  assert.match(reduced, /\.animate-trigger-fade-in/, "the preset stops with prefers-reduced-motion");
});

test("scroll markers as tabs: plain value outside, the tabs keyword only behind @supports; the dot styling covers them", () => {
  const css = compile("_interactivity.scss");
  const b = supportsBlock(css, "(scroll-marker-group: after tabs)");
  for (const side of ["before", "after"]) {
    has(css, `scroll-markers-${side}-tabs`, `scroll-marker-group: ${side};`);
    has(b, `scroll-markers-${side}-tabs`, `scroll-marker-group: ${side} tabs`);
  }
  assert.match(css, /\.scroll-markers-after-tabs\)::scroll-marker-group/);
  assert.match(css, /\.scroll-markers-after-tabs\) > \*::scroll-marker:target-current/);
});
