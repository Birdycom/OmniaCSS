// File: scripts/json-to-scss.test.mjs
// Map: json -> scss map, same layout as json-to-scss 1.6.2

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { convertFile, jsonToScss } from "./json-to-scss.mjs";

test("nested objects become an indented sass map with a ; suffix", () => {
  const scss = jsonToScss({ colors: { Red: { hex: "#FF0000", rgb: { r: 255, g: 0 } } } }, "demo-colors");
  assert.equal(
    scss,
    [
      "$demo-colors: (",
      "  colors: (",
      "    Red: (",
      "      hex: #FF0000,",
      "      rgb: (",
      "        r: 255,",
      "        g: 0",
      "      )",
      "    )",
      "  )",
      ");",
      "",
    ].join("\n"),
  );
});

test("lists, empty strings, booleans and null keep the json-to-scss form", () => {
  assert.equal(
    jsonToScss({ a: [1, "x"], b: "", c: true, d: null }, "v"),
    '$v: (\n  a: (1, x),\n  b: "",\n  c: true,\n  d: null\n);\n',
  );
});

test("convertFile writes <name>.scss next to the json and names the variable after the file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "json-to-scss-"));
  try {
    const source = path.join(dir, "ral-colors.json");
    fs.writeFileSync(source, JSON.stringify({ ral: { RAL1000: { hex: "#CCC58F" } } }));
    const target = convertFile(source);
    assert.equal(target, path.join(dir, "ral-colors.scss"));
    assert.equal(
      fs.readFileSync(target, "utf8"),
      "$ral-colors: (\n  ral: (\n    RAL1000: (\n      hex: #CCC58F\n    )\n  )\n);\n",
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("convertFile skips an empty json object", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "json-to-scss-"));
  try {
    const source = path.join(dir, "empty.json");
    fs.writeFileSync(source, "{}");
    assert.equal(convertFile(source), null);
    assert.equal(fs.existsSync(path.join(dir, "empty.scss")), false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
