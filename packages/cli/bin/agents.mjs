// File: packages/ui/bin/lib/agents.mjs (OmniaUI) and packages/cli/bin/agents.mjs (OmniaCSS), kept identical
// `omniaui agents` / `omniacss agents`: install the skill of a product (a folder with SKILL.md) in .agents/skills/<product>
// and keep one marker block for it in the project's AGENTS.md. Generic: the same file is used by both CLIs, so nothing product-specific belongs here (product, body and skill source come from the caller).
// Map: markerBlock -> upsertBlock / removeBlock (AGENTS.md text) -> installAgents (skill folders + AGENTS.md)
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";

export const DEFAULT_SKILL_DIRS = [".agents/skills"];

/** The block that goes between the markers of AGENTS.md: "<!-- {product}:start -->\n{body}\n<!-- {product}:end -->". */
export function markerBlock(product, body) {
  return `<!-- ${product}:start -->\n${body.trim()}\n<!-- ${product}:end -->`;
}

/**
 * The AGENTS.md text with the block of this product: replace the existing block (markers included), else append it
 * (one blank line before it when the file has content). Keeps the line endings of `text` (CRLF stays CRLF).
 */
export function upsertBlock(text, product, body) {
  const block = markerBlock(product, body);
  const crlf = text.includes("\r\n");
  const lf = (s) => s.replace(/\r\n/g, "\n");
  const plain = lf(text);
  const start = plain.indexOf(`<!-- ${product}:start -->`);
  const end = plain.indexOf(`<!-- ${product}:end -->`);
  let out;
  if (start !== -1 && end > start) {
    out = plain.slice(0, start) + block + plain.slice(end + `<!-- ${product}:end -->`.length);
  } else {
    const base = plain.replace(/\n+$/, "");
    out = base ? `${base}\n\n${block}\n` : `${block}\n`;
  }
  return crlf ? out.replace(/\n/g, "\r\n") : out;
}

/** The AGENTS.md text without the block of this product (markers and the blank line before it go too). */
export function removeBlock(text, product) {
  const crlf = text.includes("\r\n");
  const plain = text.replace(/\r\n/g, "\n");
  const re = new RegExp(`\\n?\\n?<!-- ${product}:start -->[\\s\\S]*?<!-- ${product}:end -->[ \\t]*\\n?`, "g");
  const out = plain.replace(re, "");
  return crlf ? out.replace(/\n/g, "\r\n") : out;
}

/** Copy a folder recursively (files only); existing files of the skill are overwritten, nothing else is touched. */
async function copyTree(from, to) {
  for (const entry of await fs.readdir(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) {
      await copyTree(src, dest);
    } else if (entry.isFile()) {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.copyFile(src, dest);
    }
  }
}

/** Remove a folder (recursively); a missing one is fine. */
async function rmTree(dir) {
  await fs.rm(dir, { recursive: true, force: true });
}

/**
 * Install the skill of a product: copy `skillSource` (a folder with SKILL.md) to <cwd>/<dir>/<product> for every dir in
 * skillDirs, and put the marker block in <cwd>/AGENTS.md. With `remove`: delete the skill folder and the block.
 * Only AGENTS.md and the skill folders are touched. Returns { written: [paths relative to cwd] }.
 */
export async function installAgents({ cwd, product, skillSource, body, skillDirs = DEFAULT_SKILL_DIRS, dryRun = false, remove = false, log = console.log }) {
  const root = path.resolve(cwd);
  const source = path.resolve(skillSource);
  const written = [];
  const rel = (p) => path.relative(root, p).split(path.sep).join("/");

  // Skill folders: every dir must stay inside the project.
  const dirs = [];
  for (const dir of skillDirs) {
    const target = path.resolve(root, dir, product);
    if (target !== root && !target.startsWith(root + path.sep)) throw new Error(`Skill folder "${dir}" is outside the project (${root}).`);
    dirs.push(target);
  }

  if (remove) {
    for (const target of dirs) {
      if (!dryRun) await rmTree(target);
      log(`  remove skill  ${rel(target)}`);
    }
  } else {
    for (const target of dirs) {
      if (!dryRun) await copyTree(source, target);
      log(`  skill  ${rel(target)}`);
      for (const file of await listFiles(source)) written.push(rel(path.join(target, file)));
    }
  }

  // AGENTS.md: read ("" when missing), upsert or remove the block, write only when the content changes.
  const file = path.join(root, "AGENTS.md");
  const current = await fs.readFile(file, "utf8").catch(() => "");
  const next = remove ? removeBlock(current, product) : upsertBlock(current, product, body);
  if (next !== current) {
    if (!dryRun) await fs.writeFile(file, next);
    log(`  ${remove ? "remove" : "update"} AGENTS.md (${product} block)`);
    written.push("AGENTS.md");
  }
  return { written };
}

/** Every file below a folder, as paths relative to it (posix separators). */
async function listFiles(dir, base = "") {
  const out = [];
  for (const entry of await fs.readdir(path.join(dir, base), { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(dir, rel)));
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}
