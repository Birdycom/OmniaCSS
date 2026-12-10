// File: packages/ui/test/v0190-menu-escape.test.mjs (identical copy: omniacss apps/docs/test/menu-escape-0190.test.mjs)
// Map: public/js/oc-docs-v2.js in a small stand-in document -> Escape on an open mobile menu (#ocd-nav-toggle) -> both copies equal
// Regression (0.19.0 rescan): the mobile menu (a checkbox, works without JavaScript) did not close with Escape on any page
// of omniacss.eu or omniaui.eu.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SCRIPT = path.join(ROOT, "public/js/oc-docs-v2.js");

/** Runs the site script against a stand-in document with only the menu toggle; returns the toggle and a key press. */
function page({ checked = true } = {}) {
  const listeners = {};
  const toggle = {
    checked,
    events: [],
    focused: false,
    dispatchEvent(event) { this.events.push(event.type); return true; },
    focus() { this.focused = true; },
  };
  const doc = {
    body: {},
    activeElement: null,
    documentElement: { classList: { add() {}, remove() {} } },
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    getElementById: (id) => (id === "ocd-nav-toggle" ? toggle : null),
    querySelector: () => null,
  };
  vm.runInNewContext(fs.readFileSync(SCRIPT, "utf8"), {
    document: doc,
    Event: class { constructor(type) { this.type = type; } },
    setTimeout, clearTimeout, location: {}, navigator: {},
  });
  const press = (key, target = { closest: () => null }) => {
    const event = { key, target, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
    for (const fn of listeners.keydown ?? []) fn(event);
  };
  return { toggle, doc, press };
}

test("Escape closes the open mobile menu and reports the change", () => {
  const { toggle, press } = page();
  press("Escape");
  assert.equal(toggle.checked, false);
  assert.deepEqual(toggle.events, ["change"]);
});

test("other keys, a closed menu and Escape inside a dialog leave the menu alone", () => {
  const open = page();
  open.press("Enter");
  assert.equal(open.toggle.checked, true);
  open.press("Escape", { closest: (sel) => (sel === "dialog" ? {} : null) });
  assert.equal(open.toggle.checked, true, "the dialog closes first");
  const closed = page({ checked: false });
  closed.press("Escape");
  assert.deepEqual(closed.toggle.events, []);
});

test("focus that sat in the closed menu goes back to the menu toggle", () => {
  const { toggle, doc, press } = page();
  doc.activeElement = { checkVisibility: () => false };
  press("Escape");
  assert.equal(toggle.focused, true);
  const visible = page();
  visible.doc.activeElement = { checkVisibility: () => true };
  visible.press("Escape");
  assert.equal(visible.toggle.focused, false);
});

test("the site script is the same in both repos", { skip: !fs.existsSync(path.join(ROOT, "../omniacss/public/js/oc-docs-v2.js")) || !fs.existsSync(path.join(ROOT, "../omniaUI/public/js/oc-docs-v2.js")) }, () => {
  const a = fs.readFileSync(path.join(ROOT, "../omniacss/public/js/oc-docs-v2.js"));
  const b = fs.readFileSync(path.join(ROOT, "../omniaUI/public/js/oc-docs-v2.js"));
  assert.ok(a.equals(b), "public/js/oc-docs-v2.js differs between omniacss and omniaUI");
});
