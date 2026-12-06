// Blade highlighting of the code tabs: an inline @php($x = ...) stays as written (no @endphp added); a block still works.
import { test } from "node:test";
import assert from "node:assert/strict";
import { highlight } from "../src/lib/highlight.mjs";

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

test("Blade: inline @php keeps its arguments, @php … @endphp block unchanged", () => {
  const inline = "@php($signature = '<b>Company 1</b>')\n<x-oc::badge>{{ $signature }}</x-oc::badge>";
  const out = text(highlight(inline, "blade"));
  assert.ok(out.startsWith("@php($signature"), out.slice(0, 60));
  assert.ok(!out.includes("@endphp"));
  const block = "@php\n  $a = 1;\n@endphp";
  assert.equal(text(highlight(block, "blade")), block);
});
