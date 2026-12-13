// File: apps/docs/test/package-docs.test.mjs
// 0.19.0: scripts/build-package-docs.mjs copies the Markdown twins from public/docs into packages/core/docs,
// so the npm package ships the docs offline. Checks the host rewrite, the relative links and the package manifest.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { liveHosts, localLinks } from "../../../scripts/build-package-docs.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("liveHosts: .test hosts become the public hosts", () => {
  assert.equal(liveHosts("https://omniacss.test/docs/x"), "https://omniacss.eu/docs/x");
  assert.equal(liveHosts("https://omniaui.test/ui/components/button"), "https://omniaui.eu/ui/components/button");
  assert.equal(liveHosts("https://example.com/a"), "https://example.com/a");
});

test("localLinks: docs links become relative paths when the file ships in the package", () => {
  const have = new Set(["docs/index.md", "docs/borders/border-radius.md", "docs/borders/border-style.md"]);
  const md = "[D](https://omniacss.eu/docs/) [S](https://omniacss.eu/docs/borders/border-style) [X](https://example.com/a)";
  const out = localLinks(md, "docs/borders/border-radius.md", have);
  assert.ok(out.includes("[D](../index.md)"), out);
  assert.ok(out.includes("[S](./border-style.md)"), out);
  assert.ok(out.includes("[X](https://example.com/a)"), out);
});

test("localLinks: hash stays, .html variant works, unknown paths stay", () => {
  const have = new Set(["docs/index.md", "docs/borders/border-style.md"]);
  assert.ok(localLinks("[H](https://omniacss.eu/docs/#top)", "docs/index.md", have).includes("[H](./index.md#top)"));
  assert.ok(localLinks("[H](https://omniacss.eu/docs/borders/border-style.html)", "docs/index.md", have).includes("[H](./borders/border-style.md)"));
  // A folder page without trailing slash (clean URL) is its index.md.
  assert.ok(localLinks("[C](https://omniacss.eu/docs/colors#x)", "docs/index.md", new Set(["docs/colors/index.md"])).includes("[C](./colors/index.md#x)"));
  assert.ok(localLinks("[U](https://omniacss.eu/docs/nope/nope)", "docs/index.md", have).includes("[U](https://omniacss.eu/docs/nope/nope)"));
});

test("packages/core/package.json ships docs, skills and llms.txt", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "packages/core/package.json"), "utf8"));
  for (const entry of ["docs", "skills", "llms.txt"]) assert.ok(pkg.files.includes(entry), entry);
  assert.equal(pkg.exports["./docs/*"], "./docs/*");
  assert.equal(pkg.exports["./skills/*"], "./skills/*");
  assert.equal(pkg.exports["./llms.txt"], "./llms.txt");
});

test("packages/core/llms.txt: links point at docs/… files that ship in the package", (t) => {
  const llms = path.join(root, "packages/core/llms.txt");
  if (!fs.existsSync(llms)) {
    t.skip("run npm run gen:package-docs first");
    return;
  }
  const text = fs.readFileSync(llms, "utf8");
  assert.ok(text.includes("](docs/index.md)"), text);
  for (const m of text.matchAll(/\]\((docs\/[^)#\s]+\.md)(#[^)]*)?\)/g)) {
    assert.ok(fs.existsSync(path.join(root, "packages/core", m[1])), m[1]);
  }
  const index = path.join(root, "packages/core/docs/index.md");
  if (fs.existsSync(index)) {
    assert.ok(fs.readFileSync(index, "utf8").includes("](./"), index);
  }
});

test("packages/core/docs: no Markdown twin points at the test pages", (t) => {
  const dir = path.join(root, "packages/core/docs");
  if (!fs.existsSync(dir)) {
    t.skip("run npm run docs:build first");
    return;
  }
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
    assert.ok(!fs.readFileSync(file, "utf8").includes(".test/"), file);
  }
});
