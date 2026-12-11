// File: scripts/json-to-scss.mjs
// Map: src/scss/json/<name>.json -> src/scss/json/<name>.scss with "$<name>: ( ... );"
// Same output as json-to-scss 1.6.2 with its default options (2-space indent, ";" suffix),
// without its dependencies (glob 7, yargs 13).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const INDENT = "  ";

function isPlainObject(value) {
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function toSass(value, level) {
  if (typeof value === "boolean" || typeof value === "number") return value.toString();
  if (typeof value === "string") return value === "" ? '""' : value;
  if (value === null) return "null";
  if (Array.isArray(value)) {
    return `(${value.filter((v) => v !== undefined).map((v) => toSass(v, level)).join(", ")})`;
  }
  if (isPlainObject(value)) {
    const pairs = [];
    for (const key of Object.keys(value)) {
      const sass = toSass(value[key], level + 1);
      if (sass !== undefined) pairs.push(`${key === "" ? '""' : key}: ${sass}`);
    }
    const inner = INDENT.repeat(level + 1);
    const outer = INDENT.repeat(level);
    return `(\n${inner}${pairs.join(`,\n${inner}`)}\n${outer})`;
  }
  return undefined;
}

/** Convert parsed JSON data to the scss text for variable $name. */
export function jsonToScss(data, name) {
  return `$${name}: ${toSass(data, 0)};\n`;
}

/** Convert one .json file; the .scss lands next to it. Returns the written path or null. */
export function convertFile(source) {
  const data = JSON.parse(fs.readFileSync(source, "utf8"));
  if (!isPlainObject(data) || Object.keys(data).length === 0) {
    console.warn(`${source}: no convertible content, skipped`);
    return null;
  }
  const name = path.basename(source, path.extname(source));
  const target = path.join(path.dirname(source), `${name}.scss`);
  fs.writeFileSync(target, jsonToScss(data, name));
  return target;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sources = process.argv.slice(2);
  if (sources.length === 0) {
    console.error("Usage: node scripts/json-to-scss.mjs <file.json> [...]");
    process.exit(1);
  }
  for (const source of sources) {
    if (path.extname(source) !== ".json") {
      console.error(`${source}: only .json files are supported`);
      process.exit(1);
    }
    const target = convertFile(source);
    if (target) console.log(`${source} -> ${target}`);
  }
}
