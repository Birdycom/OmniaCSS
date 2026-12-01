// File: scripts/lib/search-index.mjs
// Builds public/data/search-index.json for the docs search (Ctrl K) from the generated pages.
// Shared by the OmniaCSS and OmniaUI sites (identical copy in both repos); called from scripts/sync-site.mjs.
// Entry: { t: title, u: url, g: group, h: [[id, heading], …], k: keywords (class names from reference tables), f: featured,
//         p: "Pro" / "Free + Pro" (the label after the page title, OmniaUI) }
// Map: walk dist HTML -> title + group -> h2/h3 ids -> table keywords -> write JSON

import fs from "node:fs/promises";
import path from "node:path";
import { parseHTML } from "linkedom";

/** Keywords from the first column of reference tables: class names, with a brace list spelled out, so
 *  ".scroll-pl-{0,1,4}" is found as scroll-pl-0, scroll-pl-1 and scroll-pl-4 (a range "{95…125}" stays as it is).
 *  @param {string[]} codes text of the code elements @returns {string} space separated, at most 400 words */
export function tableKeywords(codes) {
  const expand = (t) => t.replace(/([\w:.\-[\]()]*)\{([^{}…]*,[^{}…]*)\}([\w\-]*)/g, (_, pre, list, post) =>
    [pre, ...list.split(",").map((x) => `${pre}${x.trim()}${post}`)].join(" "));
  return [...new Set(codes
    .flatMap((c) => expand(c).split(/[\s/,|{}]+/))
    .map((w) => w.replace(/^\./, "").replace(/[^\w:.\-[\]()]/g, ""))
    .filter((w) => w.length > 1))].slice(0, 400).join(" ");
}

/**
 * @param {string} dist folder with the built pages
 * @param {string} outFile where to write the JSON
 * @param {{ siteName: string, featured?: string[] }} o featured = urls shown before typing
 */
export async function buildSearchIndex(dist, outFile, { siteName, featured = [] }) {
  const entries = [];
  for await (const rel of fs.glob("**/*.html", { cwd: dist })) {
    const url = "/" + rel.split(path.sep).join("/");
    if (/(^|\/)404\.html$/.test(url)) continue;
    const html = await fs.readFile(path.join(dist, rel), "utf8");
    // Moved pages ("robots": "noindex" in the page meta) only point to their new place: not in the search.
    if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
    const { document } = parseHTML(html);
    const main = document.querySelector(".oc-docs-content, .ocd-content");
    if (!main) continue;
    const rawTitle = document.querySelector("title")?.textContent || "";
    // The Pro label sits inside the title: read it apart, keep it out of the title text.
    const proLabel = main.querySelector(".oc-hero-title [data-ocd-pro]");
    const pro = proLabel?.getAttribute("data-ocd-pro") || "";
    proLabel?.remove();
    const title = (main.querySelector(".oc-hero-title, .oc-section-header__title, h1")?.textContent || rawTitle.replace(new RegExp(`^${siteName}\\s*(Docs)?\\s*[-—:]\\s*`), ""))
      .replace(/\s+/g, " ").trim();
    const parts = url.split("/").filter(Boolean);
    const folder = parts.length > 2 ? parts[parts.length - 2] : parts[0]?.replace(/\.html$/, "") || "";
    const group = folder.replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase()) || siteName;
    const headings = [...main.querySelectorAll("h2[id], h3[id]")]
      .filter((h) => !h.closest(".oc-demo, .oc-section-footer, .oc-compat"))
      .map((h) => [h.id, h.textContent.replace(/\s+/g, " ").trim()])
      .filter(([, text]) => text && text !== title && !/^(browser support|source)/i.test(text));
    const keywords = tableKeywords([...main.querySelectorAll(".oc-table-ref td:first-child code")].map((c) => c.textContent));
    entries.push({ t: title, u: url, g: group, h: headings, k: keywords, ...(featured.includes(url) ? { f: 1 } : {}), ...(pro ? { p: pro } : {}) });
  }
  entries.sort((a, b) => a.g.localeCompare(b.g) || a.t.localeCompare(b.t));
  // Featured pages first, in the order given
  entries.sort((a, b) => (featured.indexOf(a.u) + 1 || 999) - (featured.indexOf(b.u) + 1 || 999));
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, JSON.stringify(entries));
  return entries.length;
}
