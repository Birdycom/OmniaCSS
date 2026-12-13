// File: apps/docs/test/nav-badges.test.mjs
// Map: page source (oc-page meta "since" / version badges) -> page-version.mjs (freshness) -> nav.mjs (sidebar badges)
// - newestOnPages picks the newest version named on any page; a page brought by it is "new", an older page with a
//   part brought by it is "updated", a page without the version stays "".
// - leftSidebar('docs', …) renders the "ocd-nav-updated" badge for a page that got a new part in the newest release.
import { test } from "node:test";
import assert from "node:assert/strict";
import { freshness, newestOnPages } from "../src/lib/page-version.mjs";
import { leftSidebar } from "../src/lib/nav.mjs";

const A = '<!--oc-page {"since":"0.19.0"}-->';
const B = '<h3 id="demo-1">Demo <span class="oc-badge-version">v0.19.0</span></h3>';
const B2 = '<!--oc-page {"since":"0.12.0"}-->' + B;
const C = '<!--oc-page {"since":"0.12.0"}-->';

test("newestOnPages finds the newest version; freshness marks new / updated / none", () => {
  const newest = newestOnPages([A, B2, C]);
  assert.equal(newest, "0.19.0");
  assert.equal(freshness(A, newest), "new");
  assert.equal(freshness(B2, newest), "updated");
  assert.equal(freshness(C, newest), "");
});

test("the left sidebar carries the updated badge for a page with a new part", () => {
  const html = leftSidebar("docs", "docs/gradients/index.html");
  assert.match(html, /ocd-nav-updated/);
  assert.match(html, /oc-sidebar-menu-badge/);
});
