// File: apps/docs/src/lib/site.mjs
// Site-wide constants: repository paths, version, header links, and the OmniaUI site URL.
// Map: findRepo -> paths + version -> OMNIAUI_URL + header links -> footer links -> crossLinks -> sectionOf

import fs from "node:fs";
import path from "node:path";

/** Repository root: walk up from the working directory to the workspace package.json (bundling moves this module). */
function findRepo(dir = process.cwd()) {
  for (let d = dir; ; d = path.dirname(d)) {
    const pkg = path.join(d, "package.json");
    if (fs.existsSync(pkg) && JSON.parse(fs.readFileSync(pkg, "utf8")).name === "omniacss-workspace") return d;
    if (path.dirname(d) === d) throw new Error("omniacss docs: workspace root not found from " + dir);
  }
}

export const REPO = findRepo();
export const CONTENT = path.join(REPO, "apps/docs/src/content");

export const VERSION = JSON.parse(fs.readFileSync(path.join(REPO, "package.json"), "utf8")).version;
export const RELEASES = JSON.parse(fs.readFileSync(path.join(REPO, "docs/release-history.json"), "utf8")).releases;

// Components, blocks and webicons live on the OmniaUI site (separate repo since October 2026).
// This is the ONLY place with its base URL. Change it here for production.
export const OMNIAUI_URL = "https://omniaui.test";

// The same menu, in the same order, as on omniaui.eu (apps/site/src/lib/site.mjs in the OmniaUI repo): a visitor
// who moves between the two sites keeps every item in its place. Keep both lists equal. The first item is always the
// other site (the brand on the left leads to this site's home); oc-docs-v2.css gives it a fixed width, so "OmniaCSS"
// and "OmniaUI" take the same room.
export const HEADER_LINKS = [
  { id: "omniaui", label: "OmniaUI", href: `${OMNIAUI_URL}/index.html` },
  { id: "docs", label: "Docs", href: "/docs/index.html" },
  { id: "html", label: "HTML", href: "/html/index.html" },
  { id: "components", label: "Components", href: `${OMNIAUI_URL}/ui/components.html` },
  { id: "blocks", label: "Blocks", href: `${OMNIAUI_URL}/ui/blocks.html` },
  { id: "starter-kits", label: "Starter kits", href: `${OMNIAUI_URL}/ui/starter-kits.html` },
  { id: "webicons", label: "Webicons", href: `${OMNIAUI_URL}/ui/webicons.html` },
  { id: "story", label: "Our story", href: "/story.html" },
  { id: "release-notes", label: "Release notes", href: "/release-notes.html" },
];

export const GITHUB = "https://github.com/Birdycom/OmniaCSS";

// The one bottom bar of every page (layouts/ContentPage.astro, .ocd-footer in oc-docs-v2.css): copyright + version on
// the left, these links on the right. Same labels and order as on omniaui.eu (apps/site/src/lib/site.mjs in the OmniaUI
// repo); only the GitHub repo and the terms page are this site's own. Keep both lists equal.
export const FOOTER_LINKS = [
  { label: "OmniaCSS docs", href: "/docs/index.html" },
  { label: "OmniaUI components", href: `${OMNIAUI_URL}/ui/components.html` },
  { label: "Release notes", href: "/release-notes.html" },
  { label: "GitHub", href: GITHUB },
  { label: "License", href: "/legal/terms.html#license" },
  { label: "Terms", href: "https://birdycom.be/en/terms" },
  { label: "Privacy", href: "https://birdycom.be/en/privacy" },
  { label: "Cookies", href: "https://birdycom.be/en/cookies" },
  { label: "birdycom.be", href: "https://birdycom.be/en" },
];
// Copyright years in the footer bar: from the first release (2022) to the year of the build.
export const COPYRIGHT_YEARS = { from: 2022, to: new Date().getFullYear() };

/**
 * Links in the content that still point to the old /ui/... pages ("/ui/x.html", "../ui/x.html",
 * "../../ui/x.html") go to the OmniaUI site instead.
 */
export function crossLinks(html) {
  return html.replace(/href="(?:\/|(?:\.\.\/)+)ui\//g, `href="${OMNIAUI_URL}/ui/`);
}

/** Which top-level section a page belongs to (used for the header active state and the sidebar). */
export function sectionOf(route) {
  if (route.startsWith("docs/")) return "docs";
  if (route.startsWith("html/")) return "html";
  if (route === "story.html") return "story";
  if (route === "release-notes.html") return "release-notes";
  return "home";
}
