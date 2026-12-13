// File: packages/migrate/src/semantic.mjs
// The OmniaCSS semantic theme tokens (primary, foreground, muted-foreground, border …) as CSS values that follow
// light and dark mode. Source: @birdycom/omniacss tokens/semantic.json, the same file that generates oc-theme.css.
// Every value is `var(--oc-<name>, <fallback>)`: OmniaUI (or oc-theme.css) wins when it is loaded and can be themed;
// without it the fallback is the same light-dark() pair of palette tokens, so a migrated `text-primary` never
// freezes into one fixed palette color.
// Map: load semantic.json -> fallback expression per token -> semanticColor(name)
// Author: Serge Cools | Framework: OmniaCSS

import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));

function loadSemantic() {
  const files = [];
  try { files.push(require.resolve("@birdycom/omniacss/tokens/semantic.json")); } catch { /* monorepo fallback */ }
  files.push(path.resolve(here, "../../core/tokens/semantic.json"));
  for (const f of files) {
    try { return JSON.parse(fs.readFileSync(f, "utf8")).color || {}; } catch { /* next */ }
  }
  return {};
}

const COLORS = loadSemantic();

/** Names of the semantic color tokens (e.g. "primary", "muted-foreground"). */
export const SEMANTIC_NAMES = new Set(Object.keys(COLORS));

const paletteValue = (v) => {
  if (typeof v === "string") return v.startsWith("@") ? semanticColor(v.slice(1)) : `var(--color-${v})`;
  if (v && typeof v === "object" && v.color) return `oklab(from var(--color-${v.color}) l a b / ${v.alpha ?? 1})`;
  return null;
};

/**
 * CSS value for a semantic token that follows the theme, or null for an unknown name.
 * @param {string} name e.g. "primary"
 * @returns {string|null}
 */
export function semanticColor(name) {
  const def = COLORS[name];
  if (!def) return null;
  const v = def.value;
  let fallback;
  if (v && typeof v === "object" && "light" in v && "dark" in v) {
    const light = paletteValue(v.light), dark = paletteValue(v.dark);
    fallback = light === dark ? light : `light-dark(${light}, ${dark})`;
  } else fallback = paletteValue(v);
  return fallback ? `var(--oc-${name}, ${fallback})` : `var(--oc-${name})`;
}
