// File: apps/docs/src/lib/docs-parts.mjs
// Build time: the fixed top of the docs pages about CSS. Under the title and its badges: "… — what it does" with one
// sentence, then the interactive drawing (left) with "When to use" and "Gotchas" (right). A page without a drawing shows
// those facts in a row. Same look as the component pages of OmniaUI (.ocp-* in oc-page-parts.css).
// Map: classes of the CSS build -> tool -> facts from the page text -> docsHead
import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import { REPO } from "./site.mjs";
import { TOOLS } from "../data/docs-tools.mjs";
import { FACTS } from "../data/docs-facts.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Class name -> its declarations [[property, value]], read from the real CSS build, so the shown CSS is always right.
const CLASSES = new Map();
postcss.parse(fs.readFileSync(path.join(REPO, "packages/core/dist/omnia.css"), "utf8")).walkRules((rule) => {
  const name = rule.selector.match(/^\.((?:\\.|[\w-])+)$/)?.[1].replace(/\\(.)/g, "$1");
  if (!name || (rule.parent.name && rule.parent.name !== "layer")) return;
  const list = CLASSES.get(name) ?? [];
  // Prefixed copies and the internal variables of the build say nothing about what the class does.
  rule.walkDecls((d) => { if (!/^-/.test(d.prop) && !/^-(moz|webkit)-/.test(d.value)) list.push([d.prop, d.value.replace(/\s+/g, " ")]); });
  CLASSES.set(name, list);
});

function declarations(name, slug) {
  const found = CLASSES.get(name);
  if (!found?.length) throw new Error(`docs-tools.mjs: "${slug}" uses .${name}, which is not in the CSS build`);
  return [...new Map(found)];
}

function tool(cfg, slug, title) {
  const css = {};
  const [first, second] = cfg.groups.map(([, chips]) => chips.map(([, value]) => value));
  const names = cfg.join ? first.flatMap((a) => second.map((b) => `${a}-${b}`)) : cfg.groups.flatMap(([, chips]) => chips.map(([, value]) => value)).filter(Boolean);
  for (const name of names) css[name] = declarations(name, slug);
  const rows = cfg.groups.map(([label, chips], i) => {
    const start = cfg.start?.[i] ?? chips[0][1];
    if (!chips.some(([, value]) => value === start)) throw new Error(`docs-tools.mjs: "${slug}" starts with "${start}", which has no button`);
    const buttons = chips.map(([text, value]) => `<button type="button" data-dt-group="${i}" data-value="${esc(value)}" aria-pressed="${value === start}">${esc(text)}</button>`).join("");
    return `<div class="ocp-row"><span class="ocp-name" id="dt-g${i}">${esc(label)}</span><div class="ocp-chips" role="group" aria-labelledby="dt-g${i}">${buttons}</div></div>`;
  }).join("");
  const legend = cfg.legend ? `<p class="dt-legend">${cfg.legend.map(([kind, text]) => `<span><i class="dt-chip dt-chip--${kind}" aria-hidden="true"></i>${esc(text)}</span>`).join("")}</p>` : "";
  const marks = cfg.mark ? ["top", "right", "bottom", "left"].map((side) => `<span class="dt-mark dt-mark--${side}" data-dt-mark="${side}" aria-hidden="true"><span></span></span>`).join("") : "";
  const stage = cfg.mark === "pad" ? cfg.stage.replace(/<\/div>$/, `${marks}</div>`) : cfg.stage.replace(/<\/div><\/div>$/, `</div>${marks}</div>`);
  const data = JSON.stringify({ join: Boolean(cfg.join), mark: cfg.mark ?? "", css }).replace(/</g, "\\u003c");
  return `<div class="ocp-box dt" data-oc-docs-tool role="group" aria-label="Try it: ${esc(title)}">`
    + `<div class="ocp-bar"><span>Try it</span><span aria-hidden="true">1rem = 16px</span></div>${rows}${legend}`
    + `<div class="dt-stage">${cfg.mark ? stage : cfg.stage}</div>`
    + `<p class="dt-value" data-dt-value></p>${cfg.measure || cfg.mark ? `<p class="dt-size" data-dt-size aria-hidden="true"></p>` : ""}`
    + `<div class="ocp-out"><pre class="ocp-code" data-dt-code tabindex="0" aria-live="polite" aria-label="Class and CSS"></pre><button type="button" class="oc-btn oc-btn--sm" data-dt-copy>Copy class</button></div>`
    + `<script type="application/json" data-dt-data>${data}</script></div>`;
}

const LABELS = /<strong>\s*(What it does|What it covers|When to use|Gotchas|Reduced motion):\s*<\/strong>/;
// A part of the running text becomes a sentence of its own.
const sentence = (html) => { const s = html.trim(); return /^[a-z]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s; };

// "What it does: … When to use: … Gotchas: …" in one paragraph -> { "When to use": "…" }; the paragraph itself goes.
function factsFromText(section) {
  const p = [...section.querySelectorAll(".oc-section-content__desc")].find((el) => !el.closest("oc-demo, .oc-demo") && LABELS.test(el.innerHTML) && /When to use:/.test(el.textContent));
  if (!p) return {};
  const parts = p.innerHTML.split(LABELS);
  if (parts[0].trim()) return {};
  p.remove();
  return Object.fromEntries(Array.from({ length: (parts.length - 1) / 2 }, (_, i) => [parts[i * 2 + 1], sentence(parts[i * 2 + 2])]));
}

/** Builds the top of a docs page in place; runs before the demos are drawn. Returns true when the page has the tool. */
export function docsHead(body, route) {
  const slug = route.replace(/^\//, "").match(/^docs\/(.+)\.html$/)?.[1];
  const section = slug && body.querySelector("section.oc-docs-section");
  const content = section?.querySelector(".oc-section-content");
  const title = section?.querySelector(".oc-section-header__title")?.textContent.trim();
  if (!content || !title) return false;
  const cfg = TOOLS[slug];
  const text = factsFromText(section);
  const own = FACTS[slug] ?? {};
  const rows = [["When to use", text["When to use"] ?? own.when], ["Gotchas", text.Gotchas ?? own.gotcha], ["Reduced motion", text["Reduced motion"]]].filter(([, v]) => v);
  if (!cfg && !rows.length) return false;

  // The heading and sentence the page already has, else its "What it does" text, else its opening paragraph.
  const own3 = [...content.querySelectorAll("h3")].find((h) => /— what it does$/.test(h.textContent.trim()) && !h.closest("oc-demo"));
  let intro = own3?.nextElementSibling?.localName === "p" ? own3.nextElementSibling : null;
  if (!intro) {
    const does = text["What it does"] ?? text["What it covers"] ?? cfg?.what;
    if (does) {
      intro = body.ownerDocument.createElement("p");
      intro.className = "oc-section-content__desc";
      intro.innerHTML = does;
    } else if (content.firstElementChild?.matches("p.oc-section-content__desc")) intro = content.firstElementChild;
    // Nothing left to say it with: the sentence under the page title moves down to this heading.
    else intro = section.querySelector(".oc-section-header__desc");
  }
  const heading = own3 ?? body.ownerDocument.createElement("h3");
  if (!own3) {
    heading.className = "oc-section-content__title";
    heading.id = "what-it-does";
    heading.textContent = `${title} — what it does`;
  }
  if (intro?.matches(".oc-section-header__desc")) intro.className = "oc-section-content__desc";
  const list = rows.length ? `<dl class="ocp-facts${cfg ? "" : " dt-facts--row"}">${rows.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("")}</dl>` : "";
  const template = body.ownerDocument.createElement("div");
  template.className = "ocp ocp-page dt-lead";
  template.innerHTML = cfg ? `<div class="ocp-tool"><div data-md-skip>${tool(cfg, slug, title)}</div>${list}</div>` : list;
  content.prepend(heading, ...(intro ? [intro] : []), template);
  return Boolean(cfg);
}
