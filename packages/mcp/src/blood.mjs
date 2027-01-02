// File: packages/mcp/src/blood.mjs | Copy of packages/ui/bin/lib/blood.mjs in the OmniaUI repo (test/blood.test.mjs keeps them equal)
// Map: split off scripts, comments and templates -> icons to calls -> escape for Blood -> indent -> function

/** The Blood version the examples are checked with (npm run check:blood). */
export const BLOOD_VERSION = "0.0.30";

// Blood leaves a value out without an error inside <template>, <script> and comments: icons stay markup there.
const RAW = /(<script\b[\s\S]*?<\/script\s*>|<template\b[\s\S]*?<\/template\s*>|<!--[\s\S]*?-->)/i;
const TEMPLATE_ICON = /<template\b(?:(?!<\/template)[\s\S])*<iconify-icon\b/i;
const TEMPLATE_NOTE = "// Icons inside <template> are drawn by the iconify-icon script, as in the HTML.\n";
const ICON = /<iconify-icon((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(?:\/>|>\s*<\/iconify-icon>)/g;
const ICON_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ICON_ATTRS = new Set(["icon", "aria-hidden", "aria-label", "class"]);
const IDENT = /^[a-z_][a-z0-9_]*$/;

/** Text for inside html"""…""": a backslash, a dollar sign and a triple quote have a meaning in Blood. */
const escapeText = (s) => s.replace(/\\/g, () => "\\\\").replace(/\$/g, () => "$$").replace(/"""/g, () => '\\"\\"\\"');

/** The attributes of an icon element that becomes a call, or null when the element has to stay as it is. */
function iconAttrs(source) {
  const attrs = {};
  for (const m of source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) {
    if (!ICON_ATTRS.has(m[1])) return null;
    attrs[m[1]] = m[2] ?? "";
  }
  return ICON_NAME.test(attrs.icon ?? "") ? attrs : null;
}

/** Calls onText for the text between icons and onIcon for every icon; scripts, templates and comments are always text. */
function walk(html, onText, onIcon) {
  html.split(RAW).forEach((part, i) => {
    if (i % 2) return onText(part);
    let at = 0;
    for (const m of part.matchAll(ICON)) {
      const attrs = iconAttrs(m[1]);
      if (!attrs) continue;
      onText(part.slice(at, m.index));
      onIcon(attrs);
      at = m.index + m[0].length;
    }
    onText(part.slice(at));
  });
}

/** The names of the webicons that htmlToBlood turns into calls, sorted, each once. */
export function bloodIcons(html) {
  const names = new Set();
  walk(html, () => {}, (a) => names.add(a.icon));
  return [...names].sort();
}

/** The command that writes these webicons to icons.blood. With `npx -p` nothing is installed in the project: npm puts
 *  symbolic links in node_modules on macOS and Linux, and Blood does not build a package that has one. */
export function webiconsCommand(names) {
  const sets = [...new Set(names.map((n) => n.split(":")[0]))].sort();
  return `npx ${["@birdycom/omniaui", ...sets.map((s) => `@iconify-json/${s}`)].map((p) => `-p ${p}`).join(" ")} omniaui webicons ${names.join(" ")} --out icons.blood`;
}

/** The markup as a Blood function: `pub fn example() -> html.Html { html"""…""" }`. */
export function htmlToBlood(html, { name = "example", namespace = "my_app" } = {}) {
  if (!IDENT.test(name)) throw new Error(`invalid Blood function name "${name}"`);
  if (!namespace.split(".").every((part) => IDENT.test(part))) throw new Error(`invalid Blood namespace "${namespace}"`);
  const source = html.replace(/\r\n?/g, "\n").replace(/^(?:[ \t]*\n)+/, "").trimEnd();
  let body = "";
  walk(source, (text) => { body += escapeText(text); }, (a) => {
    const call = `\${${namespace}.icons.webicon("${a.icon}")}`;
    const cls = a.class ? ` class="${escapeText(a.class)}"` : "";
    const label = a["aria-label"] ? ` role="img" aria-label="${escapeText(a["aria-label"])}"` : "";
    body += cls || label ? `<span${cls}${label}>${call}</span>` : call;
  });
  const lines = body.split("\n").map((l) => (l.trim() ? `    ${l}` : "")).join("\n");
  const icons = bloodIcons(source);
  return `${icons.length ? `// ${webiconsCommand(icons)}\n` : ""}${TEMPLATE_ICON.test(source) ? TEMPLATE_NOTE : ""}pub fn ${name}() -> html.Html {\n    html"""\n${lines}\n    """\n}`;
}
