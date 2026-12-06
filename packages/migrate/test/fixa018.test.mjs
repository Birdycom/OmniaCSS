// File: packages/migrate/test/fixa018.test.mjs
// Regression tests of the 0.18.0 fix round (A47): a Bootstrap <link> that does not start its line, Bootstrap 5.3 classes
// in the report, .container 1140 / 1320 on their own breakpoints, text-card-foreground (shadcn) resolves.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { convertClass, loadDeclIndex } from "../src/bootstrap/convert.mjs";
import { migrateBootstrap } from "../src/bootstrap/migrate.mjs";
import { compatCss } from "../src/bootstrap/compat.mjs";
import { createContext, resolveToken } from "../src/index.mjs";

const index = loadDeclIndex(process.cwd());

test("A47 a Bootstrap <link> in the middle of a line is swapped too", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "oc-mig-fixa-"));
  try {
    await fs.writeFile(path.join(dir, "index.html"), '<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="css/bootstrap.min.css"></head><body class="container"></body></html>\n');
    const r = await migrateBootstrap(dir, { write: true, cwd: process.cwd(), bs: 5 });
    const html = await fs.readFile(path.join(dir, "index.html"), "utf8");
    assert.equal(r.links, 1);
    assert.match(html, /<link rel="stylesheet" href="css\/omnia\.css">/);
    assert.doesNotMatch(html, /(?<!was )<link rel="stylesheet" href="css\/bootstrap\.min\.css">/);
    const again = await migrateBootstrap(dir, { write: true, cwd: process.cwd(), bs: 5 });
    assert.equal(again.links, 0, "a second run leaves the comment alone");
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});

test("A47 Bootstrap 5.3 classes are reported for a hand, not taken for the project's own", () => {
  for (const name of ["text-body-secondary", "bg-body-tertiary", "bg-primary-subtle", "link-underline-primary", "focus-ring", "vstack", "z-1"]) {
    const r = convertClass(name, { version: 5, breakpoints: "omnia", index });
    assert.notEqual(r.kind, "custom", name);
  }
  assert.equal(convertClass("my-own-card", { version: 5, breakpoints: "omnia", index }).kind, "custom");
});

test("A47 .container keeps 1140px and 1320px on two breakpoints", () => {
  const css = compatCss(["container"], [], { version: 5 });
  const at1140 = css.match(/@media \(min-width: ([\d.]+)rem\) \{\s*\.container \{ max-width: 1140px; \}/);
  const at1320 = css.match(/@media \(min-width: ([\d.]+)rem\) \{\s*\.container \{ max-width: 1320px; \}/);
  assert.ok(at1140 && at1320, css);
  assert.ok(Number(at1320[1]) > Number(at1140[1]), `1320 at ${at1320[1]}rem after 1140 at ${at1140[1]}rem`);
});

test("A47 text-card-foreground (shadcn) resolves to the foreground", () => {
  const r = resolveToken("text-card-foreground", createContext({}));
  assert.ok(r, "resolved");
  assert.match(r.rules[0].decls[0][1], /^var\(--oc-card-foreground, var\(--oc-foreground/);
});
