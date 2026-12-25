// File: scripts/lib/page-md.mjs
// Markdown twin of a built docs page (0.19.0): the main content of a page as clean Markdown, for "Open as Markdown",
// "Copy page" and agents. Kept identical in OmniaCSS and OmniaUI (scripts/lib/page-md.mjs); no dependencies.
// Map: tokenize HTML -> small element tree -> <main> -> skip chrome (nav, buttons, svg, previews, badges) -> Markdown
// Links to our own sites get clean URLs (no .html, /index.html -> /); other links stay as they are.
// Author: Serge Cools | Framework: OmniaCSS

// Named entities we know; unknown ones are left as they are.
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  hellip: "…", mdash: "—", ndash: "–", rarr: "→", larr: "←",
  copy: "©", reg: "®", trade: "™", laquo: "«", raquo: "»",
  times: "×", middot: "·", bull: "•"
};

/** Decode named, decimal (&#39;) and hex (&#x2192;) entities; unknown entities stay as they are. */
export function decodeEntities(text) {
  return String(text).replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]*);/g, (m, body) => {
    if (body[0] === "#") {
      const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    const named = NAMED[body.toLowerCase()];
    return named === undefined ? m : named;
  });
}

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const RAWTEXT = new Set(["script", "style", "textarea", "title"]);

/** Tiny HTML tokenizer -> tree of { tag, attrs, children } elements and { text } text nodes. */
export function parseHtml(html) {
  const root = { tag: "#root", attrs: {}, children: [], __parent: null };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const addText = (t) => { if (t) top().children.push({ text: decodeEntities(t) }); };
  const re = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)>/g;
  let last = 0;
  let m;
  while ((m = re.exec(html)) !== null) {
    addText(html.slice(last, m.index));
    last = re.lastIndex;
    if (m[0].startsWith("<!--") || /^<!doctype/i.test(m[0])) continue; // comments and doctype dropped
    if (m[1] !== undefined) { // closing tag: close up to the matching open element, ignore stray ones
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) { stack.length = i; break; }
      }
      continue;
    }
    const tag = m[2].toLowerCase();
    const el = { tag, attrs: parseAttrs(m[3]), children: [], __parent: top() };
    top().children.push(el);
    if (VOID.has(tag) || m[4] === "/" || RAWTEXT.has(tag)) continue;
    if (RAWTEXT.has(tag)) { // raw text until the matching closing tag
      const close = new RegExp(`</${tag}\\s*>`, "i");
      const rest = html.slice(last);
      const end = close.exec(rest);
      addText(end ? rest.slice(0, end.index) : rest);
      last += end ? end.index + end[0].length : rest.length;
      re.lastIndex = last;
      continue;
    }
    stack.push(el);
  }
  addText(html.slice(last));
  return root;
}

/** Attribute string -> { name: value }; boolean attributes get "". */
function parseAttrs(src) {
  const attrs = {};
  const re = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+)))?/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

// --- tree helpers ---------------------------------------------------------

const cls = (el) => (el.attrs && el.attrs.class) || "";
const hasClass = (el, name) => cls(el).split(/\s+/).includes(name);

function find(el, pred) {
  if (el.tag && pred(el)) return el;
  for (const c of el.children || []) {
    const hit = find(c, pred);
    if (hit) return hit;
  }
  return null;
}

function findAll(el, pred, out = []) {
  if (el.tag && pred(el)) out.push(el);
  for (const c of el.children) if (c.tag) findAll(c, pred, out);
  return out;
}

function textOf(el) {
  if (!el) return "";
  if (el.text !== undefined) return el.text;
  return el.children.map(textOf).join("");
}

// --- skip rules -----------------------------------------------------------

const SKIP_TAGS = new Set(["script", "style", "svg", "noscript", "template", "nav", "aside", "button",
  "select", "option", "textarea", "input", "label", "form", "iframe", "canvas", "video", "audio", "dialog"]);
const SKIP_CLASSES = ["oc-demo__preview", "oc-demo__tablist", "oc-demo__widths", "oc-code-copy",
  "oc-code-block__gutter", "sr-only", "oc-toc"];

function isSkipped(el) {
  if (!el.tag) return false;
  const a = el.attrs;
  if (SKIP_TAGS.has(el.tag)) return true;
  if ("hidden" in a || a["aria-hidden"] === "true" || "data-md-skip" in a) return true;
  const words = cls(el).split(/\s+/);
  return words.some((w) => SKIP_CLASSES.includes(w) || w.includes("__badge") || w.startsWith("oc-badge"));
}

// --- inline rendering -----------------------------------------------------

// Links to our own sites count as internal, also when written with the full address.
const OWN = /^https?:\/\/(omniacss|omniaui)\.(test|eu)(\/|$)/i;

/** Clean URL for our own sites: "/a/index.html" -> "/a/", "/a.html" -> "/a"; query and hash stay; google<hex>.html stays. */
function cleanOwnUrl(abs) {
  if (!OWN.test(abs)) return abs;
  const cut = abs.search(/[?#]/);
  const [file, rest] = cut < 0 ? [abs, ""] : [abs.slice(0, cut), abs.slice(cut)];
  if (!file.endsWith(".html")) return abs;
  if (/(^|\/)google[0-9a-f]+\.html$/.test(file)) return abs;
  if (file.endsWith("/index.html")) return file.slice(0, -"index.html".length) + rest;
  return file.slice(0, -".html".length) + rest;
}

function absUrl(href, url) {
  try {
    return cleanOwnUrl(new URL(href, url || undefined).href);
  } catch {
    return href;
  }
}

/** One child node as inline Markdown: text nodes collapse whitespace, elements render like inline(). */
function inlineNode(node, url) {
  if (!node) return "";
  if (node.text !== undefined) return node.text.replace(/\s+/g, " ");
  if (isSkipped(node)) return "";
  const t = node.tag;
  if (t === "br") return "  \n";
  if (t === "img") return image(node, url);
  if (t === "code") {
    const txt = textOf(node).replace(/\s+/g, " ");
    return txt.includes("`") ? "`` " + txt + " ``" : "`" + txt + "`";
  }
  if (t === "strong" || t === "b") return `**${inline(node, url)}**`;
  if (t === "em" || t === "i") return `_${inline(node, url)}_`;
  if (t === "a") {
    const txt = inline(node, url);
    const href = node.attrs.href;
    return href && txt ? `[${txt}](${absUrl(href, url)})` : txt;
  }
  return inline(node, url);
}

/** Inline content of an element -> Markdown string (whitespace collapsed to single spaces). */
function inline(el, url) {
  if (!el) return "";
  if (el.text !== undefined) return el.text.replace(/\s+/g, " ");
  let out = "";
  for (const c of el.children) out += inlineNode(c, url);
  return out;
}

/** Inline text of an element, whitespace collapsed and trimmed. */
function inlineText(el, url) {
  return inline(el, url).replace(/\s+/g, " ").trim();
}

function image(el, url) {
  const alt = el.attrs.alt || "";
  const src = el.attrs.src;
  if (!src || !alt) return ""; // decorative images (no alt text) are dropped
  return `![${alt}](${absUrl(src, url)})`;
}

// --- block rendering ------------------------------------------------------

const HEADINGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);
const BLOCKS = new Set(["p", "div", "section", "article", "figure", "details", "summary", "header", "footer", "main", "address"]);

/** Render a <pre> (or its code child) as a fenced block; language from data-lang on the nearest
 *  .oc-code-block ancestor, else a language-xxx class on code/pre, else empty. */
function fenced(pre, url) {
  const code = findAll(pre, (e) => e.tag === "code")[0];
  let txt = code ? textOf(code) : textOf(pre);
  txt = txt.replace(/^\n+/, "").replace(/\n+$/, "");
  let lang = "";
  const langClass = (((code && code.attrs.class) || "") + " " + (pre.attrs.class || "")).match(/language-([\w-]+)/);
  if (langClass) lang = langClass[1];
  if (!lang) {
    let cur = pre;
    while (cur && cur.tag) {
      if (hasClass(cur, "oc-code-block") && cur.attrs["data-lang"]) { lang = cur.attrs["data-lang"]; break; }
      cur = cur.__parent;
    }
  }
  // fence longer than the longest backtick run in the content, at least 3
  let fence = 3;
  for (const m of txt.matchAll(/`+/g)) fence = Math.max(fence, m[0].length + 1);
  const f = "`".repeat(fence);
  return `${f}${lang}\n${txt}\n${f}`;
}

/** Render one .oc-demo: heading, Pro note, or one fenced block per code tab. */
function renderDemo(demo, url) {
  const out = [];
  const title = findAll(demo, (e) => hasClass(e, "oc-demo__title"))[0];
  out.push(`#### ${inlineText(title, url)}`);
  const isPro = hasClass(demo, "oc-demo--pro") || findAll(demo, (e) => hasClass(e, "oc-demo__pro-lock")).length > 0;
  if (isPro) {
    out.push("_Part of OmniaUI Pro (license required): the code is not shown here._");
    return out;
  }
  // tab labels: span text of the label whose radio has value="code-N"
  const labels = {};
  for (const label of findAll(demo, (e) => hasClass(e, "oc-demo__tab"))) {
    const radio = findAll(label, (e) => e.tag === "input")[0];
    const value = radio && radio.attrs.value;
    if (value && /^code-\d+$/.test(value)) labels[value] = inlineText(findAll(label, (e) => e.tag === "span")[0], url);
  }
  for (const code of findAll(demo, (e) => hasClass(e, "oc-demo__code"))) {
    const n = code.attrs["data-code"];
    const pre = findAll(code, (e) => e.tag === "pre" && !hasClass(e, "oc-code-block__gutter"))[0];
    if (!pre) continue;
    const label = labels[`code-${n}`];
    out.push(label ? `${label}:\n\n${fenced(pre, url)}` : fenced(pre, url));
  }
  return out;
}

/** True for elements that are block-level: headings, lists, tables, quotes, pre, hr, summary, .oc-demo, BLOCKS. */
function isBlock(el) {
  if (!el.tag) return false;
  return HEADINGS.has(el.tag) || el.tag === "ul" || el.tag === "ol" || el.tag === "table" ||
    el.tag === "blockquote" || el.tag === "pre" || el.tag === "hr" || el.tag === "summary" || el.tag === "dl" ||
    hasClass(el, "oc-demo") || BLOCKS.has(el.tag);
}

/** Render a <dl> with <div><dt>…</dt><dd>…</dd></div> rows as one "**Term:** text" paragraph per row. */
function renderFacts(el, url) {
  const rows = [];
  const walk = (node) => {
    for (const c of node.children) {
      if (c.tag === "dt") rows.push(`**${inlineText(c, url)}:**`);
      else if (c.tag === "dd") rows[rows.length - 1] += ` ${inlineText(c, url)}`;
      else if (c.tag === "div") walk(c);
    }
  };
  walk(el);
  return rows.join("\n\n");
}

/** Render a list element; items joined with single newlines, nested lists indented 2 spaces per level. */
function renderList(el, url, depth) {
  const ordered = el.tag === "ol";
  // Browser-support legend: on the page its symbols (✓ ◐ ◷ ⚑ ✕) are aria-hidden, but in Markdown they are the key to
  // the table, so each item keeps its symbol and its words.
  const legend = hasClass(el, "oc-compat__legend");
  let n = 0;
  const lines = [];
  for (const li of el.children) {
    if (!li.tag || li.tag !== "li") continue;
    n++;
    const marker = ordered ? `${n}. ` : "- ";
    const pad = "  ".repeat(depth);
    if (legend) {
      lines.push(`${pad}${marker}${textOf(li).replace(/\s+/g, " ").trim()}`);
      continue;
    }
    const inlineParts = [];
    const nested = [];
    for (const c of li.children) {
      if (c.text !== undefined) { inlineParts.push(c.text.replace(/\s+/g, " ")); continue; }
      if (isSkipped(c)) continue;
      if (c.tag === "ul" || c.tag === "ol") nested.push(renderList(c, url, depth + 1));
      else if (isBlock(c)) inlineParts.push(inlineText(c, url));
      else inlineParts.push(inlineNode(c, url));
    }
    // collapse whitespace only in the inline pieces; nested list indentation stays intact
    const text = inlineParts.map((s) => s.replace(/[^\S\n]+/g, " ").trim()).join("").trim();
    lines.push(`${pad}${marker}${text}${nested.length ? "\n" + nested.join("\n") : ""}`);
  }
  return lines.join("\n");
}

/**
 * Render a table as GFM with one header row. The rows of <thead> (or else the first row) are the header; rowspan and
 * colspan are laid out on a grid, so a two-row header ("Feature" over two rows, "Desktop"/"Mobile" over the browser
 * names) becomes one row with the deepest label per column, and every row has as many cells as the header.
 */
function renderTable(table, url) {
  const rows = findAll(table, (e) => e.tag === "tr");
  if (!rows.length) return "";
  const span = (c, name) => Math.max(1, Math.min(1000, parseInt(c.attrs[name], 10) || 1));
  const grid = rows.map(() => []);
  const notes = [];
  rows.forEach((tr, r) => {
    let col = 0;
    for (const c of tr.children.filter((x) => (x.tag === "td" || x.tag === "th") && !("data-md-skip" in x.attrs))) {
      while (grid[r][col] !== undefined) col++;
      const text = (hasClass(c, "oc-compat__cell") ? compatCell(c, tr, notes) : inlineText(c, url)).replace(/\|/g, "\\|");
      const rs = Math.min(span(c, "rowspan"), rows.length - r);
      const cs = span(c, "colspan");
      for (let dr = 0; dr < rs; dr++) {
        for (let dc = 0; dc < cs; dc++) grid[r + dr][col + dc] = { text: dc === 0 ? text : "", carried: dr > 0 };
      }
      col += cs;
    }
  });
  const inHead = (tr) => {
    for (let p = tr.__parent; p && p !== table; p = p.__parent) if (p.tag === "thead") return true;
    return false;
  };
  let headCount = rows.filter(inHead).length;
  if (!headCount || headCount >= rows.length) headCount = 1;
  const width = Math.max(...grid.map((row) => row.length));
  const cell = (r, i) => grid[r][i] ?? { text: "", carried: false };
  const header = [];
  for (let i = 0; i < width; i++) {
    let text = "";
    for (let r = 0; r < headCount; r++) if (cell(r, i).text) text = cell(r, i).text;
    header.push(text);
  }
  const line = (vals) => `| ${vals.join(" | ")} |`;
  const lines = [line(header), line(header.map(() => "---"))];
  for (let r = headCount; r < rows.length; r++) {
    lines.push(line(Array.from({ length: width }, (_, i) => (cell(r, i).carried ? "" : cell(r, i).text))));
  }
  if (notes.length) lines.push("", "Notes:", "", ...notes.map((n) => `- ${n}`));
  return lines.join("\n");
}

/**
 * One browser-support cell: its symbol (✓ ◐ ◷ ⚑ ✕) is aria-hidden on the page, but in Markdown it is the only sign
 * of partial support, a flag or a preview, so it goes before the version ("◐ 28.0", "✓ 120", "✕"). The notes of the
 * cell's tooltip go into `notes`, a short list under the table ("anchor-name, Samsung Internet: …").
 */
function compatCell(c, tr, notes) {
  const part = (name) => textOf(find(c, (e) => hasClass(e, name))).replace(/\s+/g, " ").trim();
  const icon = part("oc-compat__icon");
  const version = part("oc-compat__version");
  const earlier = part("oc-compat__earlier");
  let out = [icon, version === "No" ? "" : version].filter(Boolean).join(" ");
  if (earlier) out += ` (earlier ${earlier})`;
  const tip = decodeEntities(c.attrs["data-tooltip"] || "");
  const at = tip.indexOf(" — ");
  const said = at < 0 ? [] : tip.slice(at + 3).split("; ").filter((n) => n && !n.startsWith("earlier: "));
  if (said.length) {
    const head = tr.children.find((x) => x.tag === "th");
    const feature = textOf(find(head || c, (e) => e.tag === "code") || head || c).replace(/\s+/g, " ").trim();
    const browser = tip.slice(0, tip.indexOf(":")).trim();
    notes.push(`${feature}, ${browser}: ${said.join("; ")}`.replace(/\|/g, "\\|"));
  }
  return out;
}

/** Render a blockquote: every line prefixed with "> ". */
function renderQuote(el, url) {
  const md = blocksToString(el.children, url);
  return md.split("\n").map((l) => (l ? `> ${l}` : ">")).join("\n");
}

// --- block dispatcher ------------------------------------------------------

function renderBlock(el, url) {
  if (!el.tag) return inline(el, url);
  if (isSkipped(el)) return null;
  if (HEADINGS.has(el.tag)) {
    const level = Number(el.tag[1]);
    return `${"#".repeat(level)} ${inlineText(el, url)}`;
  }
  if (el.tag === "ul" || el.tag === "ol") return renderList(el, url, 0);
  if (el.tag === "dl") return renderFacts(el, url);
  if (el.tag === "table") return renderTable(el, url);
  // There is no hover in Markdown: the notes of the cells stand under the table, so the hover hint goes; the swipe hint is
  // only for the narrow screen (a Markdown table has no sideways scroll), so it goes too.
  if (hasClass(el, "oc-compat__source")) return inlineText(el, url).replace(/ ?Hover a cell for notes\./, "").replace(/ ?Swipe the table sideways to see every browser\./, "").trim();
  if (el.tag === "blockquote") return renderQuote(el, url);
  if (el.tag === "pre") return fenced(el, url);
  if (el.tag === "hr") return "---";
  if (el.tag === "img") return image(el, url);
  if (el.tag === "summary") return `**${inlineText(el, url)}**`;
  if (hasClass(el, "oc-demo")) return renderDemo(el, url).join("\n\n");
  if (BLOCKS.has(el.tag)) return blocksToString(el.children, url);
  return inline(el, url);
}

/** Render children as block-level Markdown: blocks separated by blank lines; consecutive inline
 *  children are grouped into one paragraph instead of separate blocks. */
function blocksToString(children, url) {
  const parts = [];
  let buf = [];
  const flush = () => {
    if (!buf.length) return;
    // collapse horizontal whitespace per piece, but keep a <br>'s hard break ("  \n") intact;
    // per-line trim drops leading spaces and runs of 3+ trailing spaces, yet keeps exactly two (hard break)
    const md = buf.map((node) => {
      const s = inlineNode(node, url);
      return node.tag === "br" ? s : s.replace(/[^\S\n]+/g, " ");
    }).join("").replace(/^ +| {3,}$/gm, "").trim();
    buf = [];
    if (md) parts.push(md);
  };
  for (const c of children) {
    if (isBlock(c)) {
      flush();
      const md = renderBlock(c, url);
      if (md === null) continue;
      const trimmed = md.replace(/[^\S\n]+$/, ""); // trailing spaces only; hard-break newlines kept
      if (trimmed) parts.push(trimmed);
      continue;
    }
    if (isSkipped(c)) continue;
    buf.push(c);
  }
  flush();
  return parts.join("\n\n");
}

// --- tidy output -----------------------------------------------------------

/** Remove trailing spaces (keep exactly two for hard breaks), collapse blank-line runs, end with one \n.
 *  Fenced code blocks are kept untouched. */
function tidy(md) {
  const lines = md.replace(/\r\n?/g, "\n").split("\n"); // LF only, also from CRLF sources
  const out = [];
  let inFence = false;
  for (const line of lines) {
    if (/^```/.test(line)) { inFence = !inFence; out.push(line); continue; }
    if (inFence) { out.push(line); continue; }
    const cleaned = line.replace(/ +$/, (t) => (t === "  " ? "  " : ""));
    out.push(cleaned);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim().length
    ? out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n"
    : "";
}

// --- public API ----------------------------------------------------------------

/** Markdown of the first <main> (whole body without one). */
export function htmlToMarkdown(html, { url } = {}) {
  const root = parseHtml(html);
  const main = find(root, (el) => el.tag === "main");
  const source = main || root;
  const md = tidy(blocksToString(source.children, url));
  if (process.env.PAGE_MD_DEBUG) console.error("DEBUG:", JSON.stringify(md));
  return md;
}

/** { title, markdown } with a Source line after the first heading; null when there is no <main>. */
export function pageToMarkdown(html, { url, version } = {}) {
  const root = parseHtml(html);
  const main = find(root, (el) => el.tag === "main");
  if (!main) return null;
  const h1 = findAll(main, (el) => el.tag === "h1")[0];
  let title = h1 ? decodeEntities(textOf(h1)).replace(/\s+/g, " ").trim() : "";
  if (!title) {
    const titleEl = find(root, (el) => el.tag === "title");
    title = titleEl ? textOf(titleEl).replace(/\s*·.*$/, "").trim() : "";
  }
  let markdown = htmlToMarkdown(html, { url });
  const sourceLine = version ? `Source: ${url} (version ${version})` : `Source: ${url}`;
  // insert the source line right after the first "# …" heading line; a kicker above the title ("00 Release notes") is dropped
  const lines = markdown.split("\n");
  let idx = lines.findIndex((l) => /^# /.test(l));
  if (idx > 0 && !lines.slice(0, idx).some((l) => /^```/.test(l))) { lines.splice(0, idx); idx = 0; }
  if (idx >= 0) lines.splice(idx + 1, 0, "", sourceLine);
  else lines.unshift(sourceLine, "");
  markdown = lines.join("\n");
  return { title, markdown: tidy(markdown) };
}

/** True for pages that get a Markdown twin: docs/**, ui/**, html/** and release-notes.html, never redirects/noindex. */
export function isMarkdownPage(rel, html) {
  const ok = /^(docs|ui|html)\//.test(rel) || rel === "release-notes.html";
  if (!ok) return false;
  if (/http-equiv\s*=\s*["']?refresh/i.test(html)) return false;
  if (/<meta[^>]+name\s*=\s*["']robots["'][^>]+content\s*=\s*["'][^"']*noindex/i.test(html)) return false;
  return true;
}
