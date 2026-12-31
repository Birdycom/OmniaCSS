// File: packages/cli/test/laravel-rust-go.test.mjs
// Regression (0.18.0): init detects Laravel for Rust (Cargo.toml) and Laravel for Go (go.mod), and build warns
// when it finds 0 source files instead of writing an empty stylesheet without a word.
// Needs packages/core/dist (run "npm run build" in the repo root first; "npm test" does that).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const bin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../bin/omniacss.mjs");

async function project(files = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "omnia-cli-rg-"));
  for (const [name, content] of Object.entries(files)) {
    await fs.mkdir(path.dirname(path.join(dir, name)), { recursive: true });
    await fs.writeFile(path.join(dir, name), content);
  }
  return dir;
}
const run = (cwd, ...args) => spawnSync(process.execPath, [bin, ...args], { cwd, encoding: "utf8" });

for (const [kind, marker] of [["Laravel for Rust", "Cargo.toml"], ["Laravel for Go", "go.mod"]]) {
  test(`init: ${kind} (${marker} + resources/) scans resources/views/*.html and resources/js incl. .svelte`, async () => {
    const dir = await project({ [marker]: "", "resources/views/app.html": "<div></div>" });
    assert.equal(run(dir, "init").status, 0);
    const config = JSON.parse(await fs.readFile(path.join(dir, "omnia.config.json"), "utf8"));
    assert.ok(config.content.includes("resources/views/**/*.html"), config.content.join(", "));
    assert.ok(config.content.some((g) => g.startsWith("resources/js/") && g.includes("svelte") && g.includes("tsx")));
  });
}

test("init: Cargo.toml without resources/ is not taken for Laravel", async () => {
  const dir = await project({ "Cargo.toml": "", "src/index.html": "" });
  run(dir, "init");
  const config = JSON.parse(await fs.readFile(path.join(dir, "omnia.config.json"), "utf8"));
  assert.ok(!config.content.includes("resources/views/**/*.html"));
});

test("build: 0 source files gives a clear warning", async () => {
  const dir = await project({ "omnia.config.json": JSON.stringify({ content: ["nothing/**/*.html"], output: "out.css" }) });
  const r = run(dir, "build");
  assert.equal(r.status, 0);
  assert.match(r.stderr, /0 source files found/);
});

test("build: files with classes give no warning", async () => {
  const dir = await project({ "index.html": '<div class="flex"></div>', "omnia.config.json": JSON.stringify({ content: ["*.html"], output: "out.css" }) });
  const r = run(dir, "build");
  assert.doesNotMatch(r.stderr, /warning/);
});

test("init: a Blood package scans the .blood files, and build finds the classes in them", async () => {
  const dir = await project({ "package.blood": 'Package { name: "app" }', "main.blood": 'let h = html"""\n<p class="md:grid-cols-3 mt-2">x</p>\n"""\n' });
  assert.equal(run(dir, "init").status, 0);
  const config = JSON.parse(await fs.readFile(path.join(dir, "omnia.config.json"), "utf8"));
  assert.ok(config.content.includes("**/*.blood"), config.content.join(", "));
  assert.equal(run(dir, "build", "--no-components").status, 0);
  const css = await fs.readFile(path.join(dir, config.output), "utf8");
  assert.match(css, /md\\:grid-cols-3/);
  assert.match(css, /\.mt-2/);
});
