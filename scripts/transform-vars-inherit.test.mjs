// File: scripts/transform-vars-inherit.test.mjs
// Map: transform variables must be registered with @property so they do not inherit

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const scssPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "scss", "utilities", "_motion_transforms.scss");
const scss = fs.readFileSync(scssPath, "utf8");

for (const name of ["--oc-translate-x", "--oc-translate-y", "--oc-translate-z", "--oc-skew-x", "--oc-skew-y"]) {
  test(`${name} is registered with @property and does not inherit`, () => {
    const re = new RegExp(`@property\\s+${name}\\s*\\{\\s*syntax:\\s*"\\*";\\s*inherits:\\s*false;\\s*initial-value:\\s*0;\\s*\\}`);
    assert.ok(re.test(scss), `missing @property registration for ${name}`);
  });
}
