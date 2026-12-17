// File: packages/cli/test/arbitrary019.test.mjs
// Tests the 0.19.1 own values: p-[12.5], -mt-[3], gap-[12.5px], w-[calc(100%_-_2rem)], md:p-[12.5] (on-demand build only).
// Map: generate() -> deriveArbitraryValueRules (copies the rule of p-1 and replaces the value) -> variants derive from it.

import { test } from "node:test";
import assert from "node:assert/strict";
import { generate } from "../../core/src/engine.mjs";

const BASE = ".p-1{padding:1rem}\n.p-2{padding:2rem}\n.mt-3{margin-top:3rem}\n.w-4{width:1rem}\n.w-8{width:2rem}\n";
const css = async (...tokens) => generate(BASE, new Set(tokens));

test("p-[12.5] = 12.5rem, p-[12.5px] = 0.78125rem", async () => {
  const out = String(await css("p-[12.5]", "p-[12.5px]"));
  assert.match(out, /\.p-\\\[12\\\.5\\\]\s*\{\s*padding:\s*12\.5rem/);
  assert.match(out, /\.p-\\\[12\\\.5px\\\]\s*\{\s*padding:\s*0\.78125rem/);
});

test("negative and free values", async () => {
  const out = String(await css("-mt-[3]", "w-[calc(100%_-_2rem)]", "-mt-[2vh]"));
  assert.match(out, /margin-top:\s*-3rem/);
  assert.match(out, /calc\(100% - 2rem\)/);
  assert.match(out, /calc\(2vh \* -1\)/);
});

test("variants derive from the own value", async () => {
  const out = String(await css("md:p-[12.5]"));
  assert.match(out, /@media[^{]*\{[^}]*padding:\s*12\.5rem/s);
});

test("unknown prefix gives nothing", async () => {
  const out = String(await css("nope-[3]"));
  assert.doesNotMatch(out, /nope/);
});

test("fluid(): clamp between two sizes over a screen range", async () => {
  const out = String(await css("p-[fluid(1,3)]", "w-[fluid(16px,32px,30,60)]", "md:p-[fluid(1,3)]"));
  assert.match(out, /padding:\s*clamp\(1rem, calc\(1rem \+ 3\.33333vw - 0\.66667rem\), 3rem\)/);
  assert.match(out, /width:\s*clamp\(1rem, calc\(1rem \+ 3\.33333vw - 1rem\), 2rem\)/);
  assert.match(out, /@media/);
});

test("fluid() with unreadable arguments gives nothing", async () => {
  assert.doesNotMatch(String(await css("p-[fluid(1)]")), /fluid/);
});
