// File: apps/docs/test/overview-0196.test.mjs
// Map: transform (overview table, list of headings) -> menu of the HTML page -> card "What is new" of the HTML page
import { test } from "node:test";
import assert from "node:assert/strict";
import { transform } from "../src/lib/transform.mjs";
import { leftSidebar } from "../src/lib/nav.mjs";
import { freshHtml, whatsNewHtml } from "../src/lib/whats-new.mjs";

const page = (compat) => `<section class="oc-docs-section"><div class="oc-section-header"><h1 class="oc-section-header__title">Page</h1></div><div class="oc-section-content"><div id="hx">${compat}</div><h3 id="one">One <span class="oc-badge-version">v0.19.6</span></h3><p>Text.</p></div></section>`;

test("a browser table with links is an overview: it stays in place and no second table follows", () => {
  const { html } = transform(page('<oc-compat features="css.properties.text-fit" links="one"></oc-compat>'), "docs/experimental-css/index.html");
  assert.match(html, /id="hx"><div class="oc-compat">/);
  assert.match(html, /data-support="some"[\s\S]*?href="#one"/);
  assert.equal(html.match(/class="oc-compat"/g).length, 1);
});

test("a normal browser table still moves to the end of the page", () => {
  const { html } = transform(page('<oc-compat features="css.properties.text-fit"></oc-compat>'), "docs/experimental-css/index.html");
  assert.ok(html.indexOf('class="oc-compat"') > html.indexOf('id="one"'));
});

test("the list On this page leaves out the version badge", () => {
  const { toc } = transform(page(""), "docs/experimental-css/index.html");
  assert.equal(toc.find((h) => h.id === "one").text, "One");
});

test("the HTML page has a card with what is new, and its menu has badges", () => {
  const card = whatsNewHtml(freshHtml(), "html");
  assert.match(card, /What is new in v\d+\.\d+\.\d+/);
  assert.doesNotMatch(card, /class="dx-new-chip"[^>]*>[^<]*v\d+\.\d+/);
  assert.match(leftSidebar("html", "html/index.html"), /ocd-nav-updated/);
  assert.match(whatsNewHtml(null, "html"), /Latest release/);
});
