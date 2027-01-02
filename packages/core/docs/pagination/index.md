# Pagination

Source: https://omniacss.eu/docs/pagination/ (version 0.19.10)

### Pagination — what it does

Pagination splits content over pages. For the links, mark the current page with `aria-current="page"` and style it with the `aria-[current=page]:` variant, so the visual state and the accessible state can never disagree. Newer CSS can even **generate** the page buttons (`::scroll-marker`), and `@page` paginates printed documents. See [MDN: aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current).

**When to use:** A long list of orders, twenty on a page.

**Gotchas:** Newer CSS can generate page buttons (`::scroll-marker`), but support is still limited.

### Markup and classes

Use a `<nav aria-label="Pagination">` with a list of links. The current page gets `aria-current="page"`, unavailable links `aria-disabled="true"` (and no `href`).

| Class | Role |
| --- | --- |
| `aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50` | Active page |
| `hover:bg-mistblue-20 transition-colors duration-200` | Hover with a transition |
| `focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80` | Keyboard focus ring |
| `aria-disabled:opacity-40 aria-disabled:pointer-events-none` | Disabled previous/next |
| `round-2`, `round-full`, `border-1 border-solid border-mistblue-30` | Rounded, pill and bordered styles |

### Pagination styles

Hover a number, or press Tab to move the focus ring along the links. Every link carries the same classes; only the current one has `aria-current="page"`, and the `aria-[current=page]:` classes color it. In your own project the server sets that attribute on each page, so the links in this demo do not go anywhere.

#### Rounded, pills, joined border and underline

HTML:

```html
<!-- page CSS for the size of the links (not an OmniaCSS class):
  .pg a { display: inline-grid; place-items: center; min-inline-size: 2.4rem; block-size: 2.4rem; padding-inline: 0.6rem; }
  .pg-joined { gap: 0; } .pg-joined li + li a { margin-inline-start: -1px; }   (+ round outer corners)
  .pg-under a { border-block-end: 3px solid transparent; } -->

<!-- 1. rounded squares: every link has the same classes, the server puts aria-current on the current one -->
<nav aria-label="Pagination rounded">
  <ul>
    <li>
      <a tabindex="0" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">«</a>
    </li>
    <li>
      <a tabindex="0" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">1</a>
    </li>
    <li>
      <a tabindex="0" aria-current="page" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">2</a>
    </li>
    <li>
      <a tabindex="0" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">3</a>
    </li>
    <li>
      <a tabindex="0" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">4</a>
    </li>
    <li>
      <a tabindex="0" class="round-2 hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-vividblue-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">»</a>
    </li>
  </ul>
</nav>

<!-- 2. pills -->
<nav aria-label="Pagination pills">
  <ul>
    <li>
      <a tabindex="0" class="round-full hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-magenta-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">1</a>
    </li>
    <li>
      <a tabindex="0" class="round-full hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-magenta-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">2</a>
    </li>
    <li>
      <a tabindex="0" aria-current="page" class="round-full hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-magenta-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">3</a>
    </li>
    <li><span>…</span></li>
    <li>
      <a tabindex="0" class="round-full hover:bg-mistblue-20 transition-colors duration-200 aria-[current=page]:bg-magenta-90 aria-[current=page]:text-white-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">12</a>
    </li>
  </ul>
</nav>

<!-- 3. joined borders, on page 1: Previous is disabled (no href) -->
<nav aria-label="Pagination bordered">
  <ul>
    <li>
      <a aria-disabled="true" class="border-1 border-solid border-mistblue-30 hover:bg-mistblue-20 aria-[current=page]:bg-vividblue-90 aria-[current=page]:border-vividblue-90 aria-[current=page]:text-white-50 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">Previous</a>
    </li>
    <li>
      <a tabindex="0" aria-current="page" class="border-1 border-solid border-mistblue-30 hover:bg-mistblue-20 aria-[current=page]:bg-vividblue-90 aria-[current=page]:border-vividblue-90 aria-[current=page]:text-white-50 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">1</a>
    </li>
    <li>
      <a tabindex="0" class="border-1 border-solid border-mistblue-30 hover:bg-mistblue-20 aria-[current=page]:bg-vividblue-90 aria-[current=page]:border-vividblue-90 aria-[current=page]:text-white-50 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">2</a>
    </li>
    <li>
      <a tabindex="0" class="border-1 border-solid border-mistblue-30 hover:bg-mistblue-20 aria-[current=page]:bg-vividblue-90 aria-[current=page]:border-vividblue-90 aria-[current=page]:text-white-50 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">3</a>
    </li>
    <li>
      <a tabindex="0" class="border-1 border-solid border-mistblue-30 hover:bg-mistblue-20 aria-[current=page]:bg-vividblue-90 aria-[current=page]:border-vividblue-90 aria-[current=page]:text-white-50 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">Next</a>
    </li>
  </ul>
</nav>

<!-- 4. underline -->
<nav aria-label="Pagination underline">
  <ul>
    <li>
      <a tabindex="0" class="hover:border-mistblue-30 aria-[current=page]:border-vividblue-90 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">1</a>
    </li>
    <li>
      <a tabindex="0" aria-current="page" class="hover:border-mistblue-30 aria-[current=page]:border-vividblue-90 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">2</a>
    </li>
    <li>
      <a tabindex="0" class="hover:border-mistblue-30 aria-[current=page]:border-vividblue-90 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">3</a>
    </li>
    <li>
      <a tabindex="0" class="hover:border-mistblue-30 aria-[current=page]:border-vividblue-90 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">4</a>
    </li>
  </ul>
</nav>
```

### Breadcrumbs

The separators are generated with `::after`, so screen readers only read the links; the last item is the current page.

#### Breadcrumb with ::after separators

HTML:

```html
<style>
  .crumbs { display: flex; flex-wrap: wrap; list-style: none; margin: 0; padding: 0; }
  .crumbs li:not(:last-child)::after { content: "/"; margin-inline: 0.6rem; color: var(--oc-muted-foreground); }
  .crumbs a { text-decoration: none; }
  .crumbs a:hover { text-decoration: underline; }
  .crumbs [aria-current="page"] { color: var(--oc-muted-foreground); }
</style>

<nav aria-label="Breadcrumb">
  <ol class="crumbs">
    <li><a href="/">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/products/product-1">Product 1</a></li>
    <li><span aria-current="page">Reviews</span></li>
  </ol>
</nav>
```

### Page buttons generated by CSS: ::scroll-marker

Put the pages in a horizontal snap container and let CSS create one marker per page. `content: attr(data-page)` turns the markers into numbered buttons, `:target-current` highlights the visible page. The browser handles clicks, keyboard arrows and the accessible tab roles — no JavaScript.

#### scroll-marker-group: after + ::scroll-marker { content: attr(data-page) }

HTML:

```html
<style>
  .pg-gen { display: flex; scroll-marker-group: after; }
  .pg-gen::scroll-marker-group { display: flex; justify-content: center; gap: 0.3rem; }
  .pg-gen > article { flex: none; inline-size: 100%; }
  .pg-gen > article::scroll-marker {
    content: attr(data-page);
    inline-size: 2.2rem; block-size: 2.2rem; border-radius: 8px;
    border: 1px solid var(--oc-border);
  }
  .pg-gen > article::scroll-marker:target-current {
    background: var(--color-vividblue-90); color: var(--color-white-50);
  }
</style>

<div>
  <b>Not in this browser yet.</b>
  Your browser does not draw scroll markers: the numbers are missing, but you can still scroll or swipe from page to page.
</div>
<div class="pg-gen overflow-x-auto snap-x scroll-smooth scrollbar-none">
  <article class="snap-start" data-page="1">
    <h4>Page 1</h4>
    <p>Click the numbers below: they are ::scroll-marker pseudo-elements.</p>
  </article>
  <article class="snap-start" data-page="2">
    <h4>Page 2</h4>
    <p>The active number follows scrolling and swiping, too.</p>
  </article>
  <article class="snap-start" data-page="3">
    <h4>Page 3</h4>
    <p>Use the arrow keys when a number has focus.</p>
  </article>
  <article class="snap-start" data-page="4">
    <h4>Page 4</h4>
    <p>Browsers without support show a swipeable row.</p>
  </article>
</div>
```

### Print pagination: @page and page breaks

For printed pages, `@page` margin boxes add page numbers and `.break-*` utilities decide where a new page starts. Use the `print:` variant to hide navigation when printing. These rules only show in a print preview (Ctrl+P), not on screen, so this part has a code sample and no live demo.

```css
@page {
  size: A4;
  margin: 2cm;
  @bottom-right { content: "Page " counter(page) " / " counter(pages); }
}
/* <h2 class="break-before-page">Chapter 2</h2>
   <figure class="break-inside-avoid">…</figure>
   <nav class="print:d-none">…</nav> */
```

## Browser support

Link-based pagination works everywhere. `::scroll-marker` pagination is Chromium-only for now; `@page` margin boxes need Chrome 131 or Firefox 146.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`::scroll-marker`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-marker) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`scroll-marker-group`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`:target-current`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:target-current) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`@page`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@page) | ✓ 2 | ✓ 12 | ✓ 19 | ✓ 18.2 | ✓ 6 | ✓ 18 | ✓ 19 | ✓ 18.2 | ✓ 1.0 | ✓ 14 |
| [`break-before`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before) | ✓ 50 | ✓ 12 | ✓ 65 | ✓ 10 | ✓ 37 | ✓ 50 | ✓ 65 | ✓ 10 | ✓ 5.0 | ✓ 37 |
| [`Attribute selector ([attr=value])`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The `aria-*`, `hover:` and `print:` variants come from `variants.mjs`; snapping from `_interactivity.scss`. See [MDN: ::scroll-marker](https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-marker) and [MDN: @page](https://developer.mozilla.org/en-US/docs/Web/CSS/@page).

### Source

| File | Contains |
| --- | --- |
| `packages/core/src/variants.mjs` | aria-[…], hover:, focus-visible:, print: variants |
| `src/scss/utilities/_interactivity.scss` | .snap-*, .scroll-markers-* |

### Compiled output

Variants are generated on demand by `omniacss build`; the other classes are in `public/css/omnia_main.css`.

### Related pages

[Scroll snap](../scroll-snap/index.md) · [Selectors](../selectors/index.md) · [Fragmentation](../fragmentation/index.md)
