// File: packages/migrate/test/quarter-scale.test.mjs
// Map: quarterName -> convertQuarterScale (families, variants, negatives, own values, no false hits) -> runQuarterScale (manifest)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { usesCompatLayer, quarterName, convertQuarterScale, runQuarterScale, QUARTER_SCALE_MANIFEST } from "../src/quarter-scale.mjs";

test("names follow the padding scale", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 8, 40, 41, 96, 26].map(quarterName), ["0", "0.2", "0.5", "0.7", "1", "1.2", "1.5", "2", "10", "[10.25]", "[24]", "6.5"]);
});

test("families, variants and negatives", () => {
  const r = convertQuarterScale('<i class="size-4 md:top-2 -top-4 hover:-translate-y-1 min-w-96 space-x-2 inset-x-8 border-spacing-y-2 !size-5">');
  assert.equal(r.text, '<i class="size-1 md:top-0.5 -top-1 hover:-translate-y-0.2 min-w-24 space-x-0.5 inset-x-2 border-spacing-y-0.5 !size-1.2">');
  assert.equal(r.count, 9);
});

test("above 10rem: whole rems for the size families, own values elsewhere", () => {
  assert.equal(convertQuarterScale("min-w-96 max-h-48 inline-size-176 inline-size-cap-88 block-size-26 top-96 size-80 min-h-90").text, "min-w-24 max-h-12 inline-size-44 inline-size-cap-22 block-size-6.5 top-[24] size-[20] min-h-[22.5]");
});

test("no false hits", () => {
  const same = 'w-4 p-4 gap-4 top-1/2 top-px size-full space-x-reverse col-start-2 grid-cols-4 text-size-4 data-size-4 top-0.5 inset-0 size-0';
  assert.equal(convertQuarterScale(same).text, same);
});

test("runQuarterScale: dry run, write, second run refused", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quarter-scale-"));
  try {
    fs.writeFileSync(path.join(dir, "a.html"), '<i class="size-4"></i>');
    assert.equal((await runQuarterScale(dir, {})).total, 1);
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<i class="size-4"></i>');
    await runQuarterScale(dir, { write: true });
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<i class="size-1"></i>');
    assert.ok(fs.existsSync(path.join(dir, QUARTER_SCALE_MANIFEST)));
    assert.equal((await runQuarterScale(dir, { write: true })).refused, true);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("a project on the compat layer is not converted", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quarter-scale-compat-"));
  try {
    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ devDependencies: { "@birdycom/omniacss-migrate": "^0.19.0" } }));
    fs.writeFileSync(path.join(dir, "a.html"), '<i class="size-4"></i>');
    assert.equal(await usesCompatLayer(dir), true);
    const r = await runQuarterScale(dir, { write: true });
    assert.equal(r.compat, true);
    assert.equal(fs.readFileSync(path.join(dir, "a.html"), "utf8"), '<i class="size-4"></i>');
    assert.equal((await runQuarterScale(dir, { write: true, force: true })).total, 1);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
