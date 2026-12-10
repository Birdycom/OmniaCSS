// File: packages/migrate/test/esc-digit-first.test.mjs
// Regression: class names that start with a digit (2xl:, 3xl:) must escape to ONE backslash (\32 xl\:…),
// not a doubled one that never matches the class in the markup.
import test from "node:test";
import assert from "node:assert/strict";
import { esc } from "../src/variants.mjs";

test("esc: a leading digit becomes a single hex escape followed by a space", () => {
  assert.equal(esc("2xl:grid-cols-[minmax(0,1fr)_280px]"), "\\32 xl\\:grid-cols-\\[minmax\\(0\\,1fr\\)_280px\\]");
});

test("esc: a digit after a leading minus is escaped too", () => {
  assert.equal(esc("-2xl:x"), "-\\32 xl\\:x");
});

test("esc: normal names and colons stay as before", () => {
  assert.equal(esc("md:p-4"), "md\\:p-4");
  assert.equal(esc("hover:bg-blue-500"), "hover\\:bg-blue-500");
  assert.ok(!esc("2xl:flex").includes("\\\\"), "no doubled backslash");
});
