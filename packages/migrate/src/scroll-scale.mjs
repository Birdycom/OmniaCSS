// File: packages/migrate/src/scroll-scale.mjs
// Codemod for OmniaCSS 0.19.1: scroll-margin and scroll-padding classes moved to the padding scale (.scroll-p-1 = 1rem).
// Old steps 1, 2, 4, 8, 12, 16 (1 = 0.25rem) become 0.2, 0.5, 1, 2, 3, 4 (same size). 0 stays 0.
// Map: convertScrollScale(text) -> { text, count } -> runScrollScale(dir, { write }) -> manifest (a second run is refused)
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";
import { walk, DEFAULT_EXTENSIONS } from "./extract.mjs";

export const SCROLL_SCALE_MANIFEST = "omniacss-migrate.scroll-scale.json";
const STEPS = { 1: "0.2", 2: "0.5", 4: "1", 8: "2", 12: "3", 16: "4" };
// A class token: optional variants (md:, hover:, dark:), the class, and no more word characters after it.
const CLASS = /(?<![\w.-])((?:[\w[\]()=&>*-]+:)*)(scroll-(?:m|p)(?:-(?:inline|block)|t|r|b|l|x|y|s|e|bs|be)?)-(1|2|4|8|12|16)(?![\w.-])/g;

/** One pass over the text: every old step becomes its new name (never converted twice in the same run). */
export function convertScrollScale(text) {
  let count = 0;
  const out = text.replace(CLASS, (_, variants, base, step) => { count++; return `${variants}${base}-${STEPS[step]}`; });
  return { text: out, count };
}

/**
 * @param {string} dir
 * @param {{ write?: boolean, force?: boolean, extensions?: string[] }} o
 * @returns {Promise<{ dir: string, write: boolean, files: { file: string, count: number }[], total: number, refused: boolean }>}
 */
export async function runScrollScale(dir, o = {}) {
  const manifest = path.join(dir, SCROLL_SCALE_MANIFEST);
  const done = await fs.stat(manifest).then(() => true, () => false);
  if (done && !o.force) return { dir, write: false, files: [], total: 0, refused: true };
  const extensions = o.extensions || [...DEFAULT_EXTENSIONS, "css", "scss", "md", "json"];
  const files = [];
  let total = 0;
  for (const file of await walk(dir, { extensions })) {
    if (path.basename(file) === SCROLL_SCALE_MANIFEST) continue;
    let text;
    try { text = await fs.readFile(file, "utf8"); } catch { continue; }
    const r = convertScrollScale(text);
    if (!r.count) continue;
    files.push({ file: path.relative(dir, file), count: r.count });
    total += r.count;
    if (o.write) await fs.writeFile(file, r.text);
  }
  if (o.write) await fs.writeFile(manifest, JSON.stringify({ converted: total, files: files.length, note: "scroll-scale codemod ran; a second run would convert the new names again" }, null, 2) + "\n");
  return { dir, write: !!o.write, files, total, refused: false };
}

export function formatScrollScale(r) {
  if (r.refused) return `Already converted (${SCROLL_SCALE_MANIFEST} exists). A second run would turn the new names into other sizes; pass --force only for a folder that was not converted.`;
  const lines = r.files.map((f) => `  ${f.file}: ${f.count}`);
  return `${r.write ? "Rewrote" : "Would rewrite"} ${r.total} scroll-margin / scroll-padding class(es) in ${r.files.length} file(s)${lines.length ? ":\n" + lines.join("\n") : "."}${r.write ? "" : "\nRun again with --write to apply."}`;
}
