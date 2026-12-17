// File: packages/migrate/src/quarter-scale.mjs
// Codemod for OmniaCSS 0.19.1: the "quarter" families moved to the padding scale (name = size in rem).
// Before, .size-4 = 1rem (name = rem * 4); now .size-1 = 1rem, .top-0.2 = 0.25rem, .min-w-[24] for 24rem (above the scale, 10rem).
// Families: size, min-w, min-h, max-h, (min-/max-)inline-size, (min-/max-)block-size, inline-size-cap, top/right/bottom/left (also -top ...),
//           inset(-x/-y/-bs/-be/-inline/-block), start, end, translate-x/y/z (also -translate), border-spacing(-y), indent, shape-m,
//           overflow-clip-margin, column-rule-inset, row-rule-inset, space-x, space-y.
// Map: quarterName(n) -> convertQuarterScale(text) -> runQuarterScale(dir, { write }) -> manifest (a second run is refused)
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";
import { walk, DEFAULT_EXTENSIONS } from "./extract.mjs";

export const QUARTER_SCALE_MANIFEST = "omniacss-migrate.quarter-scale.json";

export const QUARTER_FAMILIES = [
  "min-inline-size", "max-inline-size", "min-block-size", "max-block-size", "inline-size-cap", "inline-size", "block-size",
  "size", "min-w", "min-h", "max-h",
  "top", "right", "bottom", "left",
  "inset-x", "inset-y", "inset-bs", "inset-be", "inset-inline", "inset-block", "inset", "start", "end",
  "translate-x", "translate-y", "translate-z",
  "border-spacing-y", "border-spacing", "indent", "shape-m", "overflow-clip-margin", "column-rule-inset", "row-rule-inset",
  "space-x", "space-y",
];

const WIDE_FAMILIES = new Set(["min-w", "min-h", "max-h", "min-inline-size", "max-inline-size", "min-block-size", "max-block-size", "inline-size-cap", "inline-size", "block-size"]);
const WIDE_STEPS = new Set([11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 26, 28, 30, 32, 34, 36, 40, 44]);

/** Old step n (quarters of a rem) -> new name or own value: 4 -> "1", 1 -> "0.2", 3 -> "0.7", 6 -> "1.5", 96 -> "[24]". */
export function quarterName(n, family = "") {
  if (n === 0) return "0";
  const rem = n / 4;
  if (rem > 10) return WIDE_FAMILIES.has(family) && WIDE_STEPS.has(rem) ? String(rem) : `[${rem}]`;
  const whole = Math.floor(n / 4);
  const frac = n % 4;
  return frac === 0 ? String(whole) : `${whole}.${["", "2", "5", "7"][frac]}`;
}

const FAMILY = QUARTER_FAMILIES.join("|");
// A class token: optional variants (md:, hover:), optional minus, the family, a whole number and nothing word-like after it.
const CLASS = new RegExp(`(?<![\\w.-])((?:[\\w[\\]()=&>*-]+:)*)(-?)(${FAMILY})-(\\d+)(?![\\w./\\[-])`, "g");

// Class names written with a leading dot (docs tables, CSS selectors): ".size-4", ".-top-2", but not ".hover:-top-2".
const DOTTED = new RegExp(`(?<![\\w-])\\.(-?)(${FAMILY})-(\\d+)(?![\\w./\\[-])`, "g");

/**
 * One pass over the text: every old step becomes its new name (never converted twice in the same run).
 * With { dotted: true } only the names with a leading dot are converted (docs); run it after the normal pass on the same text.
 */
export function convertQuarterScale(text, { dotted = false } = {}) {
  let count = 0;
  if (dotted) {
    const out = text.replace(DOTTED, (all, minus, family, step) => {
      const name = quarterName(Number(step), family);
      if (name === step) return all;
      count++;
      return `.${minus}${family}-${name}`;
    });
    return { text: out, count };
  }
  const out = text.replace(CLASS, (all, variants, minus, family, step) => {
    const name = quarterName(Number(step), family);
    if (name === step) return all;
    count++;
    return `${variants}${minus}${family}-${name}`;
  });
  return { text: out, count };
}

/**
 * A project that writes Tailwind class names and resolves them through the compat layer (the omniacss-migrate Vite plugin,
 * or Tailwind itself) is not touched by the new core scale: its classes keep the Tailwind values. Converting them would make everything 4x too small.
 */
export async function usesCompatLayer(dir) {
  try {
    const pkg = JSON.parse(await fs.readFile(path.join(dir, "package.json"), "utf8"));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    return Boolean(deps["@birdycom/omniacss-migrate"] || deps.tailwindcss || deps["@tailwindcss/vite"]);
  } catch { return false; }
}

export async function runQuarterScale(dir, o = {}) {
  if (!o.force && (await usesCompatLayer(dir))) return { dir, write: false, files: [], total: 0, refused: false, compat: true };
  const manifest = path.join(dir, QUARTER_SCALE_MANIFEST);
  const done = await fs.stat(manifest).then(() => true, () => false);
  if (done && !o.force) return { dir, write: false, files: [], total: 0, refused: true };
  const extensions = o.extensions || [...DEFAULT_EXTENSIONS, "css", "scss", "md", "json"];
  const files = [];
  let total = 0;
  for (const file of await walk(dir, { extensions })) {
    if (path.basename(file) === QUARTER_SCALE_MANIFEST) continue;
    let text;
    try { text = await fs.readFile(file, "utf8"); } catch { continue; }
    const r = convertQuarterScale(text);
    if (!r.count) continue;
    files.push({ file: path.relative(dir, file), count: r.count });
    total += r.count;
    if (o.write) await fs.writeFile(file, r.text);
  }
  if (o.write) await fs.writeFile(manifest, JSON.stringify({ converted: total, files: files.length, note: "quarter-scale codemod ran; a second run would convert the new names again" }, null, 2) + "\n");
  return { dir, write: !!o.write, files, total, refused: false };
}

export function formatQuarterScale(r) {
  if (r.compat) return "This project uses the compat layer (@birdycom/omniacss-migrate or Tailwind): it writes Tailwind class names, which keep their Tailwind sizes, so nothing is converted. quarter-scale is only for projects that use the OmniaCSS core classes directly. Pass --force to convert anyway.";
  if (r.refused) return `Already converted (${QUARTER_SCALE_MANIFEST} exists). A second run would turn the new names into other sizes; pass --force only for a folder that was not converted.`;
  const lines = r.files.map((f) => `  ${f.file}: ${f.count}`);
  return `${r.write ? "Rewrote" : "Would rewrite"} ${r.total} size class(es) in ${r.files.length} file(s)${lines.length ? ":\n" + lines.join("\n") : "."}${r.write ? "" : "\nRun again with --write to apply."}`;
}
