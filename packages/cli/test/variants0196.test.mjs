// File: packages/cli/test/variants0196.test.mjs
// Tests the 0.19.6 variants for a running view transition: vt-active: and vt-type-[name]:.

import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveVariants, rankOf, VARIANT_FORMS, VARIANT_GROUPS } from "../../core/src/variants.mjs";

const sels = (variants) => resolveVariants(variants)?.map((b) => b.sel);

test("vt-active: only while a view transition runs", () => {
  assert.deepEqual(sels(["vt-active"]), [":root:active-view-transition &"]);
  assert.deepEqual(resolveVariants(["vt-active"]).map((b) => b.at), [[]]);
  assert.ok(VARIANT_GROUPS.other.includes("vt-active"), "editor completions");
});

test("vt-type-[name]: only for transitions of that type", () => {
  assert.deepEqual(sels(["vt-type-[forwards]"]), [":root:active-view-transition-type(forwards) &"]);
  assert.deepEqual(sels(["vt-type-[a,b]"]), [":root:active-view-transition-type(a,b) &"]);
  for (const bad of ["vt-type-[a b]", "vt-type-[]", "vt-type-x", "vt-type-[a)]"]) assert.equal(resolveVariants([bad]), null, bad);
  assert.ok(VARIANT_FORMS.viewTransitionType);
});

test("vt variants rank after starting: and before the screens", () => {
  for (const v of ["vt-active", "vt-type-[forwards]"]) {
    assert.ok(rankOf([v]) > rankOf(["starting"]), v);
    assert.ok(rankOf([v]) < rankOf(["md"]), v);
  }
});

test("newest CSS: one test per variant of a single engine", () => {
  assert.deepEqual(sels(["target-before"]), ["&:target-before"]);
  assert.deepEqual(sels(["target-after"]), ["&:target-after"]);
  assert.deepEqual(sels(["interest-source"]), ["&:interest-source"]);
  assert.deepEqual(sels(["interest-target"]), ["&:interest-target"]);
  assert.deepEqual(sels(["heading"]), ["&:heading"]);
  assert.deepEqual(sels(["search-text"]), ["&::search-text"]);
  assert.deepEqual(resolveVariants(["folded"]).map((b) => b.at), [["@media (device-posture: folded)"]]);
  assert.deepEqual(resolveVariants(["fold-x"]).map((b) => b.at), [["@media (horizontal-viewport-segments: 2)"]]);
  assert.deepEqual(resolveVariants(["fold-y"]).map((b) => b.at), [["@media (vertical-viewport-segments: 2)"]]);
  assert.deepEqual(resolveVariants(["anchored-[flip-block]"]).map((b) => b.at), [["@container anchored(fallback: flip-block)"]]);
  assert.equal(resolveVariants(["anchored-[a;b]"]), null);
});
