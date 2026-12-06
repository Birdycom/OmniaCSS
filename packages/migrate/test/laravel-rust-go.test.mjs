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

// 0.18.1: a Laravel Rust app (Cargo.toml, resources/js with .ts/.tsx, resources/views/app.html, a fixed @layer order and
// @import "@birdycom/omniacss-migrate" in resources/css/app.css) needs no omniaMigrate({ content }) any more: the detected
// globs give exactly the CSS of the explicit globs such an app used to pass, without warnings. Checked on a real app too.
test("laravel-rust: the detected content gives the same CSS as the explicit globs of a Rust app", async () => {
  const dir = await project({
    "Cargo.toml": "[package]\nname = \"app\"\n",
    "resources/views/app.html": '<!doctype html><html><body class="font-sans antialiased"><div id="app"></div></body></html>',
    "resources/js/app.tsx": 'export const App = () => <main className="flex min-h-screen flex-col gap-6 p-6 md:p-10" />;',
    "resources/js/pages/Dashboard.tsx": 'export default () => <section className="grid auto-rows-min gap-4 md:grid-cols-3 rounded-xl border" />;',
    "resources/js/lib/utils.ts": 'export const cls = "text-muted-foreground text-sm truncate";',
    "resources/routes/web.json": '{"home":"/"}',
    "target/debug/build/out.html": '<div class="bg-red-500"></div>',
  });
  const css = "@layer omnia, theme, base, omnia-components, components, utilities;\n@import '@birdycom/omniacss-migrate';\n";
  const run = (options) => postcss([omniaMigrate({ cwd: dir, core: "tokens", ...options })]).process(css, { from: path.join(dir, "resources/css/app.css") });
  const auto = await run({});
  const explicit = await run({ content: ["resources/js/**/*.{ts,tsx}", "resources/views/**/*.html"] });
  assert.equal(auto.css, explicit.css);
  assert.equal(auto.warnings().length, 0, auto.warnings().map((w) => w.text).join("\n"));
  for (const cls of ["min-h-screen", "gap-4", "truncate", "antialiased"]) assert.match(auto.css, new RegExp(`\\.${cls}\\b`), cls);
  assert.doesNotMatch(auto.css, /\.bg-red-500/, "target/ is not scanned");
});
