// File: packages/migrate/test/scroll-scale.test.mjs
// Map: convertScrollScale (names, variants, no double conversion) -> runScrollScale (dry run, write, second run refused)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { convertScrollScale, runScrollScale, SCROLL_SCALE_MANIFEST } from "../src/scroll-scale.mjs";

test("old steps become the padding-scale names of the same size", () => {
  const r = convertScrollScale('<div class="scroll-p-1 scroll-pt-2 scroll-m-4 scroll-mx-8 scroll-pl-12 scroll-py-16 scroll-m-0">');
  assert.equal(r.text, '<div class="scroll-p-0.2 scroll-pt-0.5 scroll-m-1 scroll-mx-2 scroll-pl-3 scroll-py-4 scroll-m-0">');
  assert.equal(r.count, 6);
});

test("logical sides and variants are converted, other classes are not", () => {
  const r = convertScrollScale('md:scroll-ms-4 hover:scroll-p-block-2 dark:md:scroll-pbe-8 scroll-smooth scroll-pl-0.5 snap-x p-4 scroll-p-10 xscroll-p-4');
  assert.equal(r.text, 'md:scroll-ms-1 hover:scroll-p-block-0.5 dark:md:scroll-pbe-2 scroll-smooth scroll-pl-0.5 snap-x p-4 scroll-p-10 xscroll-p-4');
  assert.equal(r.count, 3);
});

test("one pass never converts a name twice (4 -> 1, not 1 -> 0.2)", () => {
  assert.equal(convertScrollScale("scroll-p-4 scroll-p-1").text, "scroll-p-1 scroll-p-0.2");
});

test("runScrollScale: dry run, write, then the second run is refused", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "scroll-scale-"));
  try {
    fs.writeFileSync(path.join(dir, "a.html"), '<ul class="scroll-p-4 snap-x"></ul>');
    fs.writeFileSync(path.join(dir, "b.html"), "<p>nothing</p>");
    const dry = await runScrollScale(dir, {});
    assert.equal(dry.total, 1);
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<ul class="scroll-p-4 snap-x"></ul>');
    const done = await runScrollScale(dir, { write: true });
    assert.equal(done.total, 1);
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<ul class="scroll-p-1 snap-x"></ul>');
    assert.ok(fs.existsSync(path.join(dir, SCROLL_SCALE_MANIFEST)));
    const again = await runScrollScale(dir, { write: true });
    assert.equal(again.refused, true);
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<ul class="scroll-p-1 snap-x"></ul>');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
