// File: packages/cli/test/variants019.test.mjs
// Tests the 0.19.0 CSS-roadmap batch of variants: scroll-state(scrolled: …) (scrolled:, scrolled-up: …),
// column: (::column) and navigation-source: (:navigation-source).
// Map: variants (applyVariant/resolveVariants/rankOf/VARIANT_GROUPS) -> engine output

import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveVariants, rankOf, VARIANT_GROUPS } from "../../core/src/variants.mjs";

const sels = (variants) => resolveVariants(variants)?.map((b) => b.sel);
const ats = (variants) => resolveVariants(variants)?.map((b) => b.at);

test("scrolled-*: wraps in @container scroll-state(scrolled: …)", () => {
  const map = {
    scrolled: "not scroll-state(scrolled: none)",
    "scrolled-up": "scroll-state(scrolled: top)",
    "scrolled-down": "scroll-state(scrolled: bottom)",
    "scrolled-left": "scroll-state(scrolled: left)",
    "scrolled-right": "scroll-state(scrolled: right)",
  };
  for (const [name, query] of Object.entries(map)) {
    assert.deepEqual(ats([name]), [[`@container ${query}`]], name);
    assert.deepEqual(sels([name]), ["&"], name);
    assert.ok(VARIANT_GROUPS.scrollState.includes(name), `${name} in scrollState group (editor completions)`);
    assert.equal(rankOf([name]), rankOf(["stuck-top"]), `${name} ranks with the other scroll-state variants`);
  }
  assert.deepEqual(ats(["md", "scrolled-down"]).length, 1);
  // the existing scroll-state variants are unchanged
  assert.deepEqual(ats(["stuck-top"]), [["@container scroll-state(stuck: top)"]]);
  assert.deepEqual(ats(["scrollable-bottom"]), [["@container scroll-state(scrollable: bottom)"]]);
});

test("column: targets the ::column pseudo-element", () => {
  assert.deepEqual(sels(["column"]), ["&::column"]);
  assert.deepEqual(sels(["hover", "column"]), ["&:hover::column"]);
  assert.ok(VARIANT_GROUPS.pseudoElement.includes("column"));
  assert.equal(rankOf(["column"]), rankOf(["before"]));
});

test("navigation-source: matches the element that started the navigation", () => {
  assert.deepEqual(sels(["navigation-source"]), ["&:navigation-source"]);
  assert.deepEqual(sels(["group-navigation-source"]), ["&:is(:where(.group):navigation-source *)"]);
  assert.ok(VARIANT_GROUPS.pseudoClass.includes("navigation-source"));
  assert.ok(rankOf(["navigation-source"]) >= 300 && rankOf(["navigation-source"]) < 400, "ranks as a state");
});
