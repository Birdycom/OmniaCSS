// File: apps/docs/src/lib/whats-new.mjs
// <oc-whats-new> on the docs home: the green "What is new" panel of the latest release, the same panel (.dx-new) as at
// the top of the OmniaUI overview pages (/ui/components.html#whats-new and /ui/blocks.html#whats-new, made by
// scripts/build-galleries.mjs in the OmniaUI repo): the release line, then the new and the updated components and blocks
// as chips that link to their pages (Pro ones marked).
// Map: latest release (docs/release-history.json) -> new and updated OmniaUI pages (../omniaUI/public/data/oc-*-nav.json,
//      "new" / "updated" set by its build-nav.mjs) -> HTML. Without the OmniaUI checkout next to this repo (CI) only the
//      release line shows, in the same panel.

import fs from "node:fs";
import path from "node:path";
import { OMNIAUI_URL, RELEASES, REPO } from "./site.mjs";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const date = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Items of one OmniaUI nav file that its newest release brought ("new") or added to ("updated"):
 *  [{ label, href, pro, since, updated }]; pro only for a page that is OmniaUI Pro as a whole ("all"), not Free + Pro. */
function freshItems(file) {
  const full = path.join(REPO, "..", "omniaUI", "public", "data", file);
  if (!fs.existsSync(full)) return [];
  const nav = JSON.parse(fs.readFileSync(full, "utf8"));
  return nav.leftSections.flatMap((g) => g.items).filter((i) => i.new || i.updated)
    .map((i) => ({ label: i.label, href: i.href, pro: i.pro === "all", since: i.new || i.updated, updated: !i.new }));
}

export function whatsNewHtml() {
  const latest = RELEASES[0];
  if (!latest) return "";
  const components = freshItems("oc-components-nav.json");
  const blocks = freshItems("oc-blocks-nav.json");
  const since = components[0]?.since || blocks[0]?.since || "";
  const byLabel = (a, b) => a.label.localeCompare(b.label);
  const chip = (i) => `<a class="dx-new-chip" href="${OMNIAUI_URL}${esc(i.href)}">${esc(i.label)}${i.pro ? "<em>Pro</em>" : ""}</a>`;
  const group = (title, items) => items.length ? `<div class="dx-new-group"><h3>${title} <small>${items.length}</small></h3><div class="dx-new-chips">${[...items].sort(byLabel).map(chip).join("")}</div></div>` : "";
  const groups = [
    group("New components", components.filter((i) => !i.updated)),
    group("Updated components", components.filter((i) => i.updated)),
    group("New blocks", blocks.filter((i) => !i.updated)),
    group("Updated blocks", blocks.filter((i) => i.updated)),
  ].join("");
  return `<aside class="dx-new" id="whats-new" aria-labelledby="whats-new-title">
          <div class="dx-new-head"><span class="dx-new-badge">New</span><h2 id="whats-new-title">What is new${since ? ` in v${esc(since)}` : ""}</h2>
          <p>Latest release <a href="/release-notes.html#v${esc(latest.version.replace(/\./g, "-"))}"><b>v${esc(latest.version)}</b></a> on ${esc(date(latest.date))}. <a href="${OMNIAUI_URL}/ui/components.html">All components</a> · <a href="${OMNIAUI_URL}/ui/blocks.html">All blocks</a></p></div>
          ${groups}
        </aside>`;
}
