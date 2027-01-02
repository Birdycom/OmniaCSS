// File: public/js/oc-docs-v2.js
// Docs v2 behaviour, shared by the OmniaCSS and OmniaUI sites (identical copy in both repos). Loaded with "defer".
// Map: no hover while scrolling -> menus in demos follow the click -> a code tab slides to its code -> copy buttons on code blocks -> page as Markdown (Copy page, Copy prompt) -> Escape closes the mobile menu -> search dialog (Ctrl K, "/", the top bar button) over /data/search-index.json
// Everything else on the docs pages (demo tabs, widths, theme switch, tabs, accordions) works without JavaScript.
(() => {
  // ---- No hover effects while scrolling ----
  // Cards and demos slide under a resting pointer while the page scrolls; their hover transitions (shadows, zoom)
  // then repaint every frame. html.ocd-scrolling turns pointer events off for the content until 150 ms after the
  // last scroll (the scroller itself keeps them, so the wheel keeps scrolling).
  let scrollTimer = 0;
  document.addEventListener("scroll", () => {
    if (!scrollTimer) document.documentElement.classList.add("ocd-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { scrollTimer = 0; document.documentElement.classList.remove("ocd-scrolling"); }, 150);
  }, { capture: true, passive: true });

  // ---- "Show less" on a long reference table: keep the button in view, so the reader is not left far below the table ----
  document.addEventListener("change", (e) => {
    const box = e.target;
    if (!box.classList || !box.classList.contains("oc-expandable-table__toggle") || box.checked) return;
    (box.closest(".oc-expandable-table") || box).scrollIntoView({ block: "nearest" });
  });

  // ---- Menus in demos follow the click ----
  // A demo menu (nav, sidebar, tabs as links, a glass bar) marks its current item with aria-current. A click on another
  // link of the same menu moves the mark there, so you see the active and hover styles without leaving the page.
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".oc-demo__preview a[href^='#']");
    if (!link || link.hasAttribute("aria-current")) return;
    let group = link.parentElement;
    for (let i = 0; i < 6 && group && !group.classList.contains("oc-demo__preview"); i++, group = group.parentElement) {
      const marked = [...group.querySelectorAll("a[aria-current]")].filter((a) => a !== link);
      if (!marked.length) continue;
      e.preventDefault();
      const value = marked[0].getAttribute("aria-current");
      marked.forEach((a) => a.removeAttribute("aria-current"));
      link.setAttribute("aria-current", value);
      return;
    }
    // An empty "#" link in a demo is a placeholder: it must never jump the page to the top.
    if (link.getAttribute("href") === "#") e.preventDefault();
  });

  // ---- Code tab under a tall example: slide the page until the code starts in view ----
  // Only for a mouse or touch click (detail > 0): with the arrow keys the focus stays on the tabs, so the page stays too.
  document.addEventListener("click", (e) => {
    const tab = e.detail > 0 && e.target.closest(".oc-demo__tab");
    if (!tab) return;
    requestAnimationFrame(() => {
      const code = [...tab.closest(".oc-demo").querySelectorAll(":scope > .oc-demo__code")].find((c) => c.getClientRects().length);
      if (!code || code.getBoundingClientRect().top < innerHeight * 0.7) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      code.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    });
  });

  // ---- Copy buttons on code blocks ----
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-oc-copy]");
    if (!btn) return;
    const code = btn.closest(".oc-code-block")?.querySelector("pre.code-preview")?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(code.replace(/\n$/, ""));
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(btn.closest(".oc-code-block").querySelector("pre.code-preview"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      btn.textContent = "Selected";
    }
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("is-copied"); }, 1600);
  });

  // ---- Page as Markdown (Copy page, Copy prompt) ----
  // The buttons sit under the page title (added by apps/site/src/lib/transform.mjs) on the pages that have a .md twin.
  // data-md-href (set at build time) is the twin's own path: a folder page opened without its trailing slash
  // (/docs/anchor-positioning) has its twin at .../index.md, which the address alone cannot tell.
  const mdUrl = (btn) => {
    if (btn?.dataset.mdHref) return new URL(btn.dataset.mdHref, location.origin).href;
    const p = location.pathname;
    return location.origin + (p.endsWith("/") ? p + "index.md" : p.replace(/\.html$/, "") + ".md");
  };
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-oc-copy-page], [data-oc-copy-prompt]");
    if (!btn) return;
    // The label before the first click (a second click while it says "Copied" keeps the real label).
    const original = (btn.dataset.ocLabel ??= btn.textContent);
    const version = document.querySelector(".oc-badge-version")?.textContent.replace(/^v/, "").trim() || "";
    const product = document.querySelector(".oc-topbar-brand")?.firstChild?.textContent.trim() || "OmniaUI";
    let text;
    if (btn.hasAttribute("data-oc-copy-prompt")) {
      text = `Use the ${product} ${version} documentation in Markdown as the reference: ${mdUrl(btn)}\nFollow the markup, class names and props exactly as written there.`;
    } else {
      try {
        const res = await fetch(mdUrl(btn));
        if (!res.ok) throw new Error(String(res.status));
        text = await res.text();
      } catch {
        btn.textContent = "Copy failed";
        setTimeout(() => { btn.textContent = original; }, 1600);
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
    } catch {
      btn.textContent = "Copy failed";
    }
    setTimeout(() => { btn.textContent = original; }, 1600);
  });

  // ---- Escape closes the mobile menu ----
  // On a narrow screen the menu is a checkbox (#ocd-nav-toggle, works without JavaScript). Escape unchecks it, unless a
  // dialog has the focus (that dialog closes first). Focus that sat in the closed menu goes back to the menu toggle.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    const toggle = document.getElementById("ocd-nav-toggle");
    if (!toggle || !toggle.checked || (e.target.closest && e.target.closest("dialog"))) return;
    toggle.checked = false;
    toggle.dispatchEvent(new Event("change", { bubbles: true }));
    const focused = document.activeElement;
    if (focused && focused !== document.body && focused !== toggle && focused.checkVisibility && !focused.checkVisibility()) toggle.focus({ preventScroll: true });
  });

  // ---- Search ----
  const dialog = document.getElementById("ocd-search");
  if (!dialog) return;
  const input = dialog.querySelector("input");
  const list = dialog.querySelector(".ocd-search-results");
  const empty = dialog.querySelector(".ocd-search-empty");
  let index = null, items = [], active = 0;

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const mark = (text, words) => {
    let html = esc(text);
    for (const w of words) if (w.length > 1) html = html.replace(new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>");
    return html;
  };

  async function load() {
    if (index) return index;
    try { index = await (await fetch("/data/search-index.json")).json(); } catch { index = []; }
    return index;
  }

  // Score: every word must appear in the title, heading or keywords; title and start-of-word hits rank higher.
  function search(query) {
    const words = fold(query).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const hits = [];
    for (const page of index || []) {
      const hay = fold(`${page.t} ${page.g} ${page.k || ""}`);
      const title = fold(page.t);
      if (words.every((w) => hay.includes(w))) {
        let score = 10 + words.reduce((n, w) => n + (title.includes(w) ? 5 : 0) + (title.startsWith(w) ? 5 : 0), 0);
        hits.push({ score, title: page.t, sub: page.g, url: page.u, pro: page.p });
      }
      for (const h of page.h || []) {
        const ht = fold(h[1]);
        if (words.every((w) => ht.includes(w) || title.includes(w))) {
          const score = words.reduce((n, w) => n + (ht.includes(w) ? 3 : 0), 0);
          if (score) hits.push({ score, title: h[1], sub: `${page.g} › ${page.t}`, url: `${page.u}#${h[0]}` });
        }
      }
    }
    return hits.sort((a, b) => b.score - a.score || a.title.length - b.title.length).slice(0, 30);
  }

  function render() {
    const query = input.value.trim();
    const words = fold(query).split(/\s+/).filter(Boolean);
    items = query ? search(query) : (index || []).filter((p) => p.f).map((p) => ({ title: p.t, sub: p.g, url: p.u, pro: p.p }));
    active = 0;
    list.innerHTML = (query ? "" : '<li class="ocd-search-group" role="presentation">Popular</li>') + items.map((it, i) =>
      `<li role="presentation"><a href="${esc(it.url)}" role="option" id="ocd-r${i}" aria-selected="${i === 0}"><b>${mark(it.title, words)}${it.pro ? ` <em class="ocd-search-pro">${esc(it.pro)}</em>` : ""}</b><span>${esc(it.sub)}</span></a></li>`).join("");
    empty.hidden = !query || items.length > 0;
    input.setAttribute("aria-activedescendant", items.length ? "ocd-r0" : "");
  }

  function move(step) {
    if (!items.length) return;
    active = (active + step + items.length) % items.length;
    list.querySelectorAll("[role=option]").forEach((a, i) => a.setAttribute("aria-selected", String(i === active)));
    const el = document.getElementById(`ocd-r${active}`);
    el?.scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", `ocd-r${active}`);
  }

  async function open() {
    if (dialog.open) return;
    dialog.showModal();
    input.select();
    await load();
    render();
  }

  document.addEventListener("click", (e) => { if (e.target.closest("[data-ocd-search]")) open(); });
  document.addEventListener("keydown", (e) => {
    const typing = /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
  });
  input.addEventListener("input", render);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && items[active]) { e.preventDefault(); location.href = items[active].url; dialog.close(); }
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
})();

// Browser tables: a table has hundreds of cells, so a cell only becomes a tooltip when the pointer reaches it.
document.addEventListener("pointerover", (e) => {
  e.target.closest?.(".oc-compat__cell[data-tooltip]:not(.oc-tooltip)")?.classList.add("oc-tooltip", "oc-tooltip--multiline");
});
