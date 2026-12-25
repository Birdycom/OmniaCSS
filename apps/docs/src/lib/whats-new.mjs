// File: apps/docs/src/lib/whats-new.mjs
// <oc-whats-new> on the docs home: the green "What is new" panel (.dx-new) about OmniaCSS itself: the release line, then
// the new CSS of the newest version (the sections marked with <span class="oc-badge-version">vX.Y.Z</span>) and the docs
// pages that version changed, as chips that link to the right section or page. Components and blocks are OmniaUI: they
// stay in the same panel at the top of the OmniaUI overview pages (/ui/components.html and /ui/blocks.html).
// Map: docs content (apps/docs/src/content/docs/**.html) -> newest version badge -> its sections + the pages that name
//      that version (badge or "(v0.18.0)" in a table row or text) -> HTML. No badge at all: only the release line shows.

import fs from "node:fs";
import path from "node:path";
import { CONTENT, RELEASES } from "./site.mjs";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const unesc = (s) => String(s).replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[e]);
const date = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const semver = (v) => v.split(".").map(Number);
const newer = (a, b) => { const x = semver(a), y = semver(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(full) : e.name.endsWith(".html") ? [full] : [];
  });
}

/** Page label from the <!--oc-page {"title": "OmniaCSS Docs - X"}--> header, else from the file name. */
function pageLabel(src, rel) {
  const t = src.match(/^<!--oc-page\s+(\{[\s\S]*?\})-->/);
  let title = "";
  try { title = t ? JSON.parse(t[1]).title || "" : ""; } catch { title = (t?.[1].match(/"title":\s*"([^"]*)"/) || [])[1] || ""; }
  title = title.replace(/^OmniaCSS Docs\s*-\s*/, "").trim();
  return title || rel.replace(/(\/index)?\.html$/, "").split("/").pop();
}

/** The new CSS of the newest version found in the docs content:
 *  { version, sections: [{ label, page, href, older }], pages: [{ label, href }] }, or null when no page has a version badge.
 *  dir is the docs content folder (default apps/docs/src/content/docs); urls start with base (default "/docs/"). */
export function freshCss(dir = path.join(CONTENT, "docs"), base = "/docs/") {
  const pages = htmlFiles(dir).map((file) => {
    const rel = path.relative(dir, file).split(path.sep).join("/");
    const src = fs.readFileSync(file, "utf8");
    // Comments (the oc-page header with its <style>, notes) are not content.
    const body = src.replace(/<!--[\s\S]*?-->/g, "");
    return { rel, src, body, href: base + rel.replace(/(^|\/)index\.html$/, "$1"), label: pageLabel(src, rel) };
  });
  let version = "";
  for (const p of pages) for (const m of p.body.matchAll(/class="oc-badge-version">v(\d+\.\d+\.\d+)</g)) if (!version || newer(m[1], version)) version = m[1];
  if (!version) return null;
  const v = reEsc(version);
  const badge = new RegExp(`<span class="oc-badge-version">v${v}</span>`);
  const anyBadge = /<span class="oc-badge-version">v\d+\.\d+\.\d+<\/span>/g;
  const sections = [];
  const changed = [];
  for (const p of [...pages].sort((a, b) => a.rel.localeCompare(b.rel))) {
    for (const m of p.body.matchAll(/<h([2-4])\b([^>]*)>([\s\S]*?)<\/h\1>/g)) {
      const id = (m[2].match(/\bid="([^"]+)"/) || [])[1];
      if (!id || !badge.test(m[3])) continue;
      // Remove ALL version badges from the heading, not just the newest one.
      const label = unesc(m[3].replace(anyBadge, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
      // A heading has an older badge if it contains a version badge that is not the newest.
      const older = new RegExp(`<span class="oc-badge-version">v(?!${v}<)`).test(m[3]);
      if (label) sections.push({ label, page: p.label, href: `${p.href}#${id}`, older });
    }
    // A page changed in this version: a badge, or the version named in a row or a sentence ("(v0.18.0)", "(0.18.0)").
    if (new RegExp(`oc-badge-version">v${v}<|\\(v?${v}[),]|, v${v}\\)`).test(p.body)) changed.push({ label: p.label, href: p.href });
  }
  return { version, sections, pages: changed };
}

/** Fresh data for the HTML page: same as freshCss but pages=[], no "page" on sections, and an extra "updated" list. */
export function freshHtml() {
  const fresh = freshCss(path.join(CONTENT, "html"), "/html/");
  if (!fresh) return null;
  return {
    version: fresh.version,
    sections: fresh.sections.filter((s) => !s.older).map(({ label, href }) => ({ label, href })),
    updated: fresh.sections.filter((s) => s.older).map(({ label, href }) => ({ label, href })),
    pages: [],
  };
}

export function whatsNewHtml(fresh = freshCss(), scope = "docs") {
  const latest = RELEASES[0];
  if (!latest) return "";
  const version = fresh?.version || "";
  const byLabel = (a, b) => a.label.localeCompare(b.label);
  const chip = (i) => `<a class="dx-new-chip" href="${esc(i.href)}">${esc(i.label)}${i.page ? `<small>${esc(i.page)}</small>` : ""}</a>`;
  const group = (title, items) => items.length ? `<div class="dx-new-group"><h3>${title} <small>${items.length}</small></h3><div class="dx-new-chips">${[...items].sort(byLabel).map(chip).join("")}</div></div>` : "";
  const groups = fresh && scope === "html"
    ? [group("New on this page", fresh.sections), group("Updated on this page", fresh.updated)].join("")
    : fresh ? [group("New in the CSS", fresh.sections), group("Updated docs pages", fresh.pages)].join("") : "";
  return `<aside class="dx-new" id="whats-new" aria-labelledby="whats-new-title">
          <div class="dx-new-head"><span class="dx-new-badge">New</span><h2 id="whats-new-title">What is new${version ? ` in v${esc(version)}` : ""}</h2>
          <p>Latest release <a href="/release-notes.html#v${esc(latest.version.replace(/\./g, "-"))}"><b>v${esc(latest.version)}</b></a> on ${esc(date(latest.date))}. <a href="/docs/css-catalog.html">CSS catalog</a> · <a href="/release-notes.html">All release notes</a></p></div>
          ${groups}
        </aside>`;
}
