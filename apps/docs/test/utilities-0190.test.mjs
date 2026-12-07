// File: apps/docs/test/utilities-0190.test.mjs
// Map: new 0.19.0 utilities in the build (packages/core/dist/omnia.css)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { REPO } from "../src/lib/site.mjs";

const css = fs.readFileSync(path.join(REPO, "packages/core/dist/omnia.css"), "utf8");

test("animate-float--subtle floats 6px without scale and stops with reduced motion", () => {
  const rule = css.match(/\.animate-float--subtle\s*\{[^}]*\}/);
  assert.ok(rule, "no .animate-float--subtle rule in the build");
  assert.match(rule[0], /--oc-float-scale:\s*1\b/);
  assert.match(rule[0], /animation:\s*oc-float\b/);
  assert.match(rule[0], /--oc-float-y:\s*-0\.375rem\b/);
  assert.match(rule[0], /--oc-float-x:\s*0\b/);

  const blocks = [...css.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{/g)].map((m) => m.index);
  assert.ok(blocks.length > 0, "no prefers-reduced-motion block in the build");
  const stopped = blocks.some((start) => {
    const block = css.slice(start, css.indexOf("\n}", start));
    return /\.animate-float--subtle[^{]*\{[^}]*animation:\s*none/.test(block);
  });
  assert.ok(stopped, ".animate-float--subtle does not stop with prefers-reduced-motion");
});

test("font-mono follows the theme token --oc-font-mono", () => {
  const rule = css.match(/\.font-mono\s*\{[^}]*\}/);
  assert.ok(rule, "no .font-mono rule in the build");
  assert.match(rule[0], /font-family:\s*var\(--oc-font-mono/);
});

test("viewport steps: h- and min-h- for 25 to 300 in svh, lvh and dvh", () => {
  for (const n of [25, 50, 75, 200, 300]) {
    for (const u of ["svh", "lvh", "dvh"]) {
      const h = css.match(new RegExp(`\\.h-${n}${u}\\s*\\{[^}]*\\}`));
      assert.ok(h, `no .h-${n}${u} rule in the build`);
      assert.match(h[0], new RegExp(`height:\\s*${n}${u}\\b`));
      const minH = css.match(new RegExp(`\\.min-h-${n}${u}\\s*\\{[^}]*\\}`));
      assert.ok(minH, `no .min-h-${n}${u} rule in the build`);
      assert.match(minH[0], new RegExp(`min-height:\\s*${n}${u}\\b`));
    }
  }
});

test("negative margins mirror the positive scale", () => {
  const value = (cls, prop) => {
    const m = css.match(new RegExp(`(?:^|[\\s,}])${cls.replace(/[.\\]/g, "\\$&")}\\s*\\{[^}]*?${prop}:\\s*(-?[\\d.]+)rem`));
    assert.ok(m, `no ${cls} { ${prop} } in the build`);
    return Number(m[1]);
  };
  for (const step of ["0\\.1", "0\\.5", "1", "2", "5"]) {
    for (const [axis, prop] of [["m", "margin"], ["mt", "margin-top"], ["mr", "margin-right"], ["mb", "margin-bottom"], ["ml", "margin-left"]]) {
      assert.equal(value(`.-${axis}-${step}`, prop), -value(`.${axis}-${step}`, prop), `.-${axis}-${step}`);
    }
  }
  assert.equal(value(".-mh-2", "margin-left"), -2);
  assert.equal(value(".-mv-2", "margin-bottom"), -2);
});
