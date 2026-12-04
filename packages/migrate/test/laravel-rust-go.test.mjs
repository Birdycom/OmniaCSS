// File: packages/migrate/test/laravel-rust-go.test.mjs
// Regression (0.18.0): defaultContent detects Laravel for Rust (Cargo.toml) and Laravel for Go (go.mod) with their
// resources/views/*.html and resources/js (incl. .svelte), and the plugin warns when it finds 0 files or 0 classes.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import postcss from "postcss";
import omniaMigrate, { defaultContent, detectProject, contentWarning } from "../src/postcss.mjs";

async function project(files) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "omnia-migrate-rg-"));
  for (const [rel, text] of Object.entries(files)) {
    await fs.mkdir(path.dirname(path.join(dir, rel)), { recursive: true });
    await fs.writeFile(path.join(dir, rel), text);
  }
  return dir;
}
const build = (dir, options = {}) => postcss([omniaMigrate({ cwd: dir, core: "tokens", ...options })])
  .process('@import "tailwindcss";\n', { from: path.join(dir, "resources/css/app.css") });

for (const [kind, marker] of [["laravel-rust", "Cargo.toml"], ["laravel-go", "go.mod"]]) {
  test(`${kind}: classes in resources/js and resources/views are generated`, async () => {
    const dir = await project({
      [marker]: "",
      "resources/views/app.html": '<body class="min-h-screen"><div id="app"></div></body>',
      "resources/js/pages/Home.tsx": 'export default () => <div className="grid grid-cols-3 gap-4" />;',
      "resources/js/Widget.svelte": '<p class="text-sm">x</p>',
      "target/debug/doc.html": '<div class="bg-red-500"></div>',
    });
    assert.equal((await detectProject(dir)).kind, kind);
    const out = await build(dir);
    for (const cls of ["min-h-screen", "grid-cols-3", "gap-4", "text-sm"]) assert.match(out.css, new RegExp(`\\.${cls}\\b`), cls);
    assert.equal(out.warnings().length, 0, out.warnings().map((w) => w.text).join("\n"));
  });
}

test("Laravel (artisan) also scans .svelte in resources/js", async () => {
  const dir = await project({ artisan: "" });
  assert.ok((await defaultContent(dir)).some((g) => g.startsWith("resources/js/") && g.includes("svelte")));
});

test("Cargo.toml without resources/ stays a plain project", async () => {
  const dir = await project({ "Cargo.toml": "" });
  assert.equal((await detectProject(dir)).kind, "default");
});

test("0 source files: clear warning instead of silent empty CSS", async () => {
  const dir = await project({ "README.md": "" });
  const out = await build(dir);
  assert.ok(out.warnings().some((w) => /found 0 source files/.test(w.text)), out.warnings().map((w) => w.text).join("\n"));
});

test("files but 0 classes: warning", async () => {
  const dir = await project({ "index.html": "<p>plain</p>" });
  const out = await build(dir, { content: ["index.html"] });
  assert.ok(out.warnings().some((w) => /found 0 classes/.test(w.text)));
});

test("contentWarning: null when files and classes are found", () => {
  assert.equal(contentWarning({ content: ["a"], files: 2, classes: 5, explicit: true }), null);
  assert.match(contentWarning({ content: ["a"], files: 0, classes: 0, explicit: false }), /Pass your own globs/);
});
