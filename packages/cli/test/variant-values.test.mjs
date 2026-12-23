// File: packages/cli/test/variant-values.test.mjs
// A ready-made variant (md:p-1, hover:bg-white) has the same value as the class without the variant (p-1, bg-white).
// Map: dist/omnia.css -> declarations per class (px/mx pairs come from their two sides) -> comparison per variant
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = (await fs.readFile(path.join(root, "packages/core/dist/omnia.css"), "utf8")).replace(/\r\n/g, "\n");
const values = (selector) => {
  const at = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = new RegExp(`(?:^|[\\s,}])${at}\\s*(?:,[^{]*)?\\{([^}]*)\\}`).exec(css);
  return m && [...m[1].matchAll(/:\s*([^;]+)/g)].map((x) => x[1].trim().replace(/^0rem$/, "0"));
};

test("sm:, md: and lg: spacing uses the same scale as the plain class", () => {
  let checked = 0;
  for (const bp of ["sm", "md", "lg"]) {
    for (const [, name, step] of css.matchAll(new RegExp(`\\.${bp}\\\\:((?:gap|p|px|py|m|mx|my|mt|mb)-)(\\d+)\\s*\\{`, "g"))) {
      const variant = values(`.${bp}\\:${name}${step}`);
      assert.deepEqual([...new Set(variant)], [step === "0" ? "0" : `${step}rem`], `${bp}:${name}${step}`);
      if (/^(gap|p|m|mt|mb)-$/.test(name)) assert.deepEqual(variant, values(`.${name}${step}`), `${bp}:${name}${step} against ${name}${step}`);
      checked++;
    }
  }
  assert.ok(checked > 100, `only ${checked} classes checked`);
});

test("white, black and gray-50 are the same color with and without a variant", () => {
  const pairs = [
    ...["bg-white", "text-white", "bg-gray-50"].flatMap((c) => [[`.hover\\:${c}:hover`, c], [`.focus\\:${c}:focus`, c], [`.dark .dark\\:${c}`, c]]),
    [".dark .dark\\:bg-black", "bg-black"], [".dark .dark\\:text-black", "text-black"], [".group:hover .group-hover\\:text-white", "text-white"],
  ];
  for (const [selector, plain] of pairs) assert.deepEqual(values(selector), values(`.${plain}`), selector);
});
