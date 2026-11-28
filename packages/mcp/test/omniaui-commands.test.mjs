// File: packages/mcp/test/omniaui-commands.test.mjs
// What get_component tells an assistant must work: every "npx omniaui add …" line it returns resolves in the omniaui CLI
// (OmniaUI next to this repo; skipped in CI without it), with the right main names per flavour, guides and Pro lines.
// Map: load() -> every free component/block -> add commands -> CLI catalog + resolveNames (in-process, no copy)

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { load } from "../src/knowledge.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const omniaUI = process.env.OMNIAUI_DIR ?? path.resolve(here, "../../../../omniaUI");
const cliLib = path.join(omniaUI, "packages/ui/bin/lib");

test("main names per flavour: the component named like the page, Blade and Livewire too", async () => {
  const kb = await load();
  const accordion = kb.getComponent("accordion");
  assert.match(accordion.add.vue, /# <OcAccordion>$/, "not a sub-part like OcAccordionItem");
  assert.match(accordion.add.react, /# <Accordion>$/);
  assert.match(accordion.add.blade, /# <x-oc::accordion>$/);
  const header = kb.getComponent("site-header", { kind: "component" });
  assert.match(header.add.css, /--kind component/, "a name that is also a block needs --kind");
  assert.match(header.add.react, /<Topbar>/);
  const input = kb.getComponent("input");
  if (input.add.livewire) assert.match(input.add.livewire, /x-oc::wire\.input/);
  const chart = kb.getComponent("chart");
  assert.match(chart.add.react, /HTML \(no React component\)/);
  // an old wrapper name finds its component
  assert.equal(kb.getComponent("topbar").name, "site-header");
});

test("guides are listed with their page and never get an add command", async (t) => {
  const kb = await load();
  const guides = kb.listComponents("", { limit: 1000 }).results.filter((r) => r.kind === "guide");
  if (!guides.length) return t.skip("the bundled OmniaUI data has no guides yet (before 0.18.0)");
  const forms = kb.getComponent("forms");
  assert.equal(forms.kind, "guide");
  assert.equal(forms.add, undefined);
  assert.match(forms.docs, /omniaui\.eu\/ui\/components\/forms$/);
  assert.equal(kb.getComponent("showcase", { kind: "block" }).kind, "block", "the block wins over the guide of the same name");
});

test("Pro blocks and components: the licensed import per flavour, not a copy command", async (t) => {
  const kb = await load();
  const cal = kb.getComponent("calendar-01");
  if (!cal.use) return t.skip("the bundled Pro list has no flavour names yet (before 0.18.0)");
  assert.match(cal.use.react, /import \{ BlockCalendar01 \} from "@birdycom\/omniaui-pro-react"/);
  assert.match(cal.use.vue, /OcBlockCalendar01/);
  assert.match(cal.use.blade, /<x-oc::block\.calendar-01 \/>.*birdycom\/omniaui-pro-laravel/);
  assert.match(kb.getComponent("mega-menu").use.react, /MegaMenu/);
});

test("every add command get_component returns works in the omniaui CLI", async (t) => {
  if (!fs.existsSync(path.join(cliLib, "add.mjs"))) return t.skip(`no OmniaUI checkout at ${omniaUI}`);
  const { catalog } = await import(pathToFileURL(path.join(cliLib, "catalog.mjs")).href);
  const { resolveNames } = await import(pathToFileURL(path.join(cliLib, "add.mjs")).href);
  const kb = await load();
  const cats = {};
  const failures = [];
  let checked = 0;
  for (const item of kb.ui.items.filter((i) => !i.pro && !i.guide)) {
    const c = kb.getComponent(item.name, { kind: item.kind });
    for (const line of Object.values(c.add || {})) {
      const m = line.match(/^npx omniaui add (\S+)((?: --kind \w+)?)(?: -f (\w+))?/);
      if (!m) continue;
      const fw = m[3] || "css";
      const kind = m[2] ? m[2].trim().split(" ")[1] : undefined;
      cats[fw] ??= await catalog(fw);
      try {
        const [entry] = await resolveNames(cats[fw], fw, [m[1]], kind);
        if (entry.kind !== item.kind) failures.push(`${line}: gives a ${entry.kind}`);
        checked++;
      } catch (e) { failures.push(`${line}: ${e.message}`); }
    }
  }
  assert.deepEqual(failures, []);
  assert.ok(checked > 900, `checked ${checked} commands`);
});
