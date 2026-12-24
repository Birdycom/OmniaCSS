// scripts/sync-site.mjs
// After "astro build": copy the generated pages into public/ (served by Herd) and build the site's
// utility CSS on demand with @birdycom/omniacss — the docs use exactly the engine they document.
// Map: copy dist HTML -> copy redirect stubs -> search index -> Markdown twins (.md, scripts/lib/page-md.mjs) -> on-demand public/css/omnia-site.css
// Run: "npm run docs:build".

import fs from "node:fs/promises";
import path from "node:path";
import { buildCss } from "../packages/core/src/engine.mjs";
import { buildSearchIndex } from "./lib/search-index.mjs";
import { isMarkdownPage, pageToMarkdown } from "./lib/page-md.mjs";

const root = process.cwd();
const dist = path.join(root, "apps/docs/dist");
const statics = path.join(root, "apps/docs/static");
const out = path.join(root, "public");

async function copyHtml(from) {
  let n = 0;
  for await (const rel of fs.glob("**/*.html", { cwd: from })) {
    const target = path.join(out, rel);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(path.join(from, rel), target);
    n++;
  }
  return n;
}

const pages = await copyHtml(dist);
const redirects = await copyHtml(statics);
console.log(`[site] ${pages} pages + ${redirects} redirects → public/`);

// Search index for the Ctrl K dialog (public/js/oc-docs-v2.js)
const indexed = await buildSearchIndex(dist, path.join(out, "data/search-index.json"), {
  siteName: "OmniaCSS",
  featured: ["/docs/index.html", "/docs/colors/system.html", "/docs/functions/index.html", "/docs/selectors/index.html", "/docs/at-rules/index.html", "/docs/creative/index.html", "/docs/migrate.html"],
});
console.log(`[site] data/search-index.json ${indexed} pages`);

// Markdown twins: the main content of every docs page as a .md file next to the HTML (agents, "Open as Markdown").
const version = JSON.parse(await fs.readFile(path.join(root, "package.json"), "utf8")).version;
const siteUrl = "https://omniacss.eu"; // the live site, same default as siteUrl in scripts/deploy.mjs
// Pro-only classes: in oc-blocks-pro.css but not in the free component and block sheets (the Pro sheet also styles free parts).
const classesIn = async (file) => new Set([...(await fs.readFile(path.join(out, "css", file), "utf8").catch(() => "")).matchAll(/\.(oc-[a-z0-9_-]+)/gi)].map((m) => m[1]));
const freeClasses = new Set([...(await classesIn("oc-components.css")), ...(await classesIn("oc-blocks.css"))]);
const proClasses = new Set([...(await classesIn("oc-blocks-pro.css"))].filter((name) => !freeClasses.has(name)));
let twins = 0;
for await (const rel of fs.glob("**/*.html", { cwd: dist })) {
  const posix = rel.split(path.sep).join("/");
  const html = await fs.readFile(path.join(dist, rel), "utf8");
  if (!isMarkdownPage(posix, html)) continue;
  const url = siteUrl + "/" + posix.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  const page = pageToMarkdown(html, { url, version });
  if (!page) continue;
  // Pro guard: a fenced code block must not show Pro markup (oc-blocks-pro classes) on the public site.
  for (const block of page.markdown.matchAll(/```[\s\S]*?```/g)) {
    for (const attr of block[0].matchAll(/class="([^"]*)"/g)) {
      for (const name of attr[1].split(/\s+/)) {
        if (proClasses.has(name)) throw new Error(`[site] ${posix}: Pro markup in the Markdown twin (${name})`);
      }
    }
  }
  const target = path.join(out, posix.replace(/\.html$/, ".md"));
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, page.markdown);
  twins++;
}
console.log(`[site] ${twins} Markdown twins (.md)`);

// The media-state fallback (paused:, playing: … in browsers without :paused) that the selectors page loads.
await fs.copyFile(path.join(root, "packages/core/src/media-states.js"), path.join(out, "js/oc-media-states.js"));

// Site CSS: only the utilities used by the generated pages and the remaining page scripts.
// Tokens (var(--color-…)) used by the component and site stylesheets must stay in the utility build.
const siteSheets = ["oc-components.css", "oc-code-syntax.css", "oc-blocks.css", "omnia_site.css", "oc-docs-shell.css", "oc-docs-v2.css", "oc-layout-module.css", "oc-home.css", "oc-home-color.css", "oc-story.css", "oc-release-notes.css", "oc-page-parts.css", "oc-docs-tool.css"];
const referencedBy = await Promise.all(siteSheets.map((f) => fs.readFile(path.join(out, "css", f), "utf8").catch(() => "")));
const { css, stats } = await buildCss({
  content: ["apps/docs/dist/**/*.html", "public/js/**/*.js"],
  cwd: root,
  layer: false,
  referencedBy,
});
// Fonts come from our own server (scripts/self-host-fonts.mjs), never from Google: no visitor IP goes to a third party.
let siteCss = css.replace(/@import url\(["']https:\/\/fonts\.googleapis\.com\/[^)]*\);?/g, '@import url("oc-google-fonts.css");');
// The npm package drops the @font-face rules that point at this site's /fonts folder (Lucida Console, Noto); the
// site does serve those files, so take them back from the full site build.
const fullSite = await fs.readFile(path.join(out, "css/omnia_main.css"), "utf8");
const localFaces = fullSite.match(/@font-face\s*\{[^}]*url\(\s*["']?\/fonts\/[^}]*\}/g) ?? [];
if (localFaces.length) siteCss = siteCss.replace(/(@import[^;]*;\s*)*/, (imports) => imports + localFaces.join("\n") + "\n");
if (/fonts\.googleapis\.com/.test(siteCss)) throw new Error("[site] css/omnia-site.css still loads Google Fonts");
await fs.writeFile(path.join(out, "css/omnia-site.css"), siteCss);
console.log(`[site] css/omnia-site.css ${(stats.outputBytes / 1024).toFixed(0)} KB (full build ${(stats.inputBytes / 1024 / 1024).toFixed(1)} MB)`);
