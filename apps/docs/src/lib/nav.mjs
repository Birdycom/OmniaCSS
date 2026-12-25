// File: apps/docs/src/lib/nav.mjs
// Build-time sidebars from the navigation JSON files (public/data/oc-*-nav.json) — the docs use the
// OmniaCSS components themselves: .oc-sidebar--docs (left) and .oc-toc (right). No JavaScript in the page.

import fs from "node:fs";
import path from "node:path";
import { REPO } from "./site.mjs";
import { freshness, newestOnPages } from "./page-version.mjs";

// The CSS docs and the HTML page have a sidebar here; the components/blocks/icons navs moved to the OmniaUI site.
const NAV_FILES = {
  docs: "oc-docs-nav.json",
  html: "oc-html-nav.json",
};
const cache = {};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const DOCS_DIR = path.join(REPO, "apps/docs/src/content/docs");
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.endsWith(".html") ? [path.join(dir, d.name)] : []);
let docsNewest;
let htmlNewest;
let htmlSource;

/** Badge markup helper for both freshBadge and htmlBadge. */
function badgeMarkup(version, type) {
  const cls = type === "new" ? "ocd-nav-new" : "ocd-nav-updated";
  const label = type === "new" ? "New" : "Updated";
  const tooltip = type === "new" ? `New in v${version}` : `Updated in v${version}`;
  return `<span class="oc-sidebar-menu-badge ${cls} oc-tooltip" data-tooltip="${tooltip}">${label}</span>`;
}

/** "New in vX" / "Updated in vX" badge for a docs page (same markup as the OmniaUI site sidebar), "" when neither. */
function freshBadge(href) {
  const rel = String(href || "").replace(/^\/?docs\//, "").replace(/#.*$/, "");
  if (!rel || rel.startsWith("http")) return "";
  docsNewest ??= newestOnPages(walk(DOCS_DIR).map((f) => fs.readFileSync(f, "utf8")));
  const file = [rel, rel.endsWith("/") ? rel + "index.html" : rel + ".html"].map((r) => path.join(DOCS_DIR, r)).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) return "";
  const fresh = freshness(fs.readFileSync(file, "utf8"), docsNewest);
  if (fresh === "new") return badgeMarkup(docsNewest, "new");
  if (fresh === "updated") return badgeMarkup(docsNewest, "updated");
  return "";
}

/** The badge of an item in the HTML menu, from the version badges in its heading: only the newest version = New, the newest
 *  next to an older one = Updated. The page itself (no "#") is Updated. */
function htmlBadge(item) {
  htmlSource ??= fs.readFileSync(path.join(REPO, "apps/docs/src/content/html/index.html"), "utf8");
  htmlNewest ??= newestOnPages([htmlSource]);
  if (!htmlNewest) return "";
  const id = String(item.href || "").split("#")[1];
  if (!id) return badgeMarkup(htmlNewest, "updated");
  const heading = htmlSource.match(new RegExp(`<h3[^>]*id="${id}"[^>]*>(.*?)</h3>`, "i"))?.[1] || "";
  const versions = [...heading.matchAll(/oc-badge-version">v(\d+\.\d+\.\d+)</g)].map((m) => m[1]);
  if (!versions.includes(htmlNewest)) return "";
  return badgeMarkup(htmlNewest, versions.length === 1 ? "new" : "updated");
}

function navData(section) {
  const file = NAV_FILES[section];
  if (!file) return null;
  cache[section] ??= JSON.parse(fs.readFileSync(path.join(REPO, "public/data", file), "utf8"));
  return cache[section];
}

/** Docs nav JSON uses hrefs relative to /docs/ and children relative to their module folder. */
function docsHref(href, folder) {
  if (!href || href.startsWith("#") || href.startsWith("/") || href.startsWith("http")) return href || "#";
  if (href.includes("/")) return `/docs/${href}`;
  return folder ? `/docs/${folder}/${href}` : `/docs/${href}`;
}

const samePage = (href, route) => {
  const target = href.endsWith("/") ? href + "index.html" : href;
  return target === "/" + route;
};

/** Left sidebar HTML for a page. */
export function leftSidebar(section, route) {
  const data = navData(section);
  if (!data) return "";
  const isDocs = section === "docs";
  const groups = (data.leftSections || []).map((group) => {
    const items = (group.items || []).map((item) => {
      const folder = isDocs && item.href?.includes("/") ? item.href.split("/")[0] : "";
      const href = isDocs ? docsHref(item.href, "") : item.href;
      const inModule = isDocs ? (folder ? route.startsWith(`docs/${folder}/`) : samePage(href, route)) : samePage(href, route);
      const active = inModule ? `${samePage(href, route) ? ' aria-current="page"' : ' class="oc-sidebar-menu-button is-active"'} data-ocd-active="true"` : "";
      let children = "";
      if (Array.isArray(item.children) && item.children.length) {
        children = `<ul class="oc-sidebar-menu-sub">${item.children.map((child) => {
          const childHref = isDocs ? docsHref(child.href, folder) : child.href;
          const childActive = samePage(childHref, route) ? ' aria-current="page" data-ocd-active="true"' : "";
          return `<li><a class="oc-sidebar-menu-button" href="${esc(childHref)}"${childActive}>${esc(child.label || "")}${isDocs ? freshBadge(folder ? `${folder}/${child.href}` : child.href) : ""}</a></li>`;
        }).join("")}</ul>`;
      }
      return `<li><a${active.includes("class=") ? "" : ' class="oc-sidebar-menu-button"'} href="${esc(href)}"${active}>${esc(item.label)}${isDocs ? freshBadge(item.href) : section === "html" ? htmlBadge(item) : ""}</a>${children}</li>`;
    }).join("");
    return `<p class="oc-sidebar-group-label">${esc(group.title)}</p><ul class="oc-sidebar-menu">${items}</ul>`;
  }).join("");
  return `<nav class="oc-sidebar oc-sidebar--docs" aria-label="${esc(data.sidebarTitle || "Navigation")}"><h2 class="oc-sidebar-title">${esc(data.sidebarTitle || "OmniaCSS Docs")}</h2>${groups}</nav>`;
}

/** Right sidebar ("On this page") from the headings found in the page content. */
export function tocSidebar(toc) {
  if (!toc.length) return "";
  const items = toc.map((h) => `<li${h.level === 3 ? ' class="oc-toc-item--sub"' : ""}><a class="oc-toc-link" href="#${esc(h.id)}">${esc(h.text)}</a></li>`).join("");
  return `<nav class="oc-toc" aria-label="On this page"><p class="oc-toc-title">On This Page</p><ul class="oc-toc-list">${items}</ul></nav>`;
}
