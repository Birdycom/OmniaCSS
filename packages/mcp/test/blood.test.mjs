// File: packages/mcp/test/blood.test.mjs
// get_component with format "blood", and the copy of the converter is the one of OmniaUI. Needs dist/ (npm run build).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { load } from "../src/knowledge.mjs";
import { createServer } from "../src/server.mjs";

test("get_component gives a Blood function on request, marked as experimental; Pro stays locked", async () => {
  const [a, b] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: "test", version: "1.0.0" });
  await Promise.all([createServer(await load()).connect(a), client.connect(b)]);
  const get = async (args) => (await client.callTool({ name: "get_component", arguments: args })).content[0].text;
  const blood = await get({ name: "button", format: "blood" });
  assert.match(blood, /Experimental: checked with Blood \d+\.\d+\.\d+/);
  assert.match(blood, /```blood\n[\s\S]*pub fn example\(\) -> html\.Html \{\n {4}html"""\n[\s\S]*class="oc-btn"/);
  assert.doesNotMatch(blood, /```html/);
  assert.match(await get({ name: "button" }), /```html\n/);
  assert.doesNotMatch(await get({ name: "mega-menu", format: "blood" }), /```blood/);
  await client.close();
});

test("src/blood.mjs equals the converter of OmniaUI", (t) => {
  const source = new URL("../../../../omniaUI/packages/ui/bin/lib/blood.mjs", import.meta.url);
  if (!fs.existsSync(source)) return t.skip("the OmniaUI repo is not next to this one");
  const body = (url) => fs.readFileSync(url, "utf8").replace(/\r\n/g, "\n").replace(/^[\s\S]*?(?=\/\*\* The Blood version)/, "");
  assert.equal(body(new URL("../src/blood.mjs", import.meta.url)), body(source));
});
