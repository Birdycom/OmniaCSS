# Container Queries

Source: https://omniacss.eu/docs/container-queries/ (version 0.19.12)

**Container queries** style elements based on the size of their container instead of the viewport. Turn an element into a query container with `.container-inline-size` (or the short alias `.cq-inline`), then use the `.cq-{xs|sm|md|lg|xl}:` variants on its children. **Containment** and **content-visibility** isolate rendering work for better performance. See [MDN: Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries).

### Container Queries — what it does

A container query applies styles based on the width of a parent (the _query container_) rather than the viewport, so a component adapts to wherever you place it: a wide main column, a narrow sidebar or a modal.

**When to use:** Reusable cards, widgets and form rows. Use the viewport prefixes (`md:`) for page-level layout and `cq-*:` for component-level layout.

**Gotchas:** An element cannot query itself, only an ancestor; `inline-size` containment means the container no longer sizes itself from its children (give it a width); and a child never reacts to a container that is not `container-type`. See [MDN: container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries).

### Container type

Makes an element a query container. `inline-size` is the one you need in most cases; `scroll-state` enables `@container scroll-state(...)` queries (stuck, snapped, scrollable, scrolled).

| Class | CSS |
| --- | --- |
| `.container-normal` | container-type: normal |
| `.container-size` | container-type: size |
| `.container-inline-size` | container-type: inline-size |
| `.container-scroll-state` | container-type: scroll-state |
| `.cq-inline` | container-type: inline-size (alias) |
| `.cq-size` | container-type: size (alias) |
| `.cq-normal` | container-type: normal (alias) |
| `.cq-scroll-state` | container-type: scroll-state (alias) |

`.container-inline-size` and its short alias `.cq-inline` are the ones you need most: the examples below use `.cq-inline`. `.container-size` / `.cq-size` also let you query the height, but then the box needs a height of its own. `.container-normal` / `.cq-normal` switch size queries off again (style queries keep working). `.container-scroll-state` / `.cq-scroll-state` have their own example at the end.

### Container name

Name a container so a `@container name (...)` rule targets that specific ancestor instead of the nearest one.

| Class | CSS |
| --- | --- |
| `.cq-name-none` | container-name: none |
| `.cq-name-main` | container-name: main |
| `.cq-name-sidebar` | container-name: sidebar |
| `.cq-name-card` | container-name: card |

`.cq-name-sidebar` has an example below; `.cq-name-main` and `.cq-name-card` work the same way with their own name, and `.cq-name-none` removes a name.

### Container query variants

Same idea as the responsive `sm:`/`md:`/`lg:` prefixes, but measured against the nearest query container. Available for `block`, `hidden`, `flex`, `grid`, `inline-flex`, `flex-row`, `flex-col` and `grid-cols-1` … `grid-cols-6`.

| Class | CSS |
| --- | --- |
| `.cq-xs:{utility}` | @container (min-width: 20rem) |
| `.cq-sm:{utility}` | @container (min-width: 24rem) |
| `.cq-md:{utility}` | @container (min-width: 28rem) |
| `.cq-lg:{utility}` | @container (min-width: 32rem) |
| `.cq-xl:{utility}` | @container (min-width: 36rem) |
| `.style-[--tone:warn]:{utility}` | @container style(--tone: warn), any utility, on demand |
| `.style-[--tone:warn]/card:{utility}` | @container card style(--tone: warn), only the container named card |

Drag the bottom-right resize handle of the box below to resize the container: the grid switches between 1, 2 and 3 columns.

#### cq-inline + cq-sm:grid-cols-2 + cq-lg:grid-cols-3

HTML:

```html
<!-- The dashed box is the container; drag its corner (resize-x) -->
<div class="cq-inline resize-x overflow-auto">      <!-- .cq-inline = .container-inline-size -->
  <div class="grid grid-cols-1 cq-sm:grid-cols-2 cq-lg:grid-cols-3 gap-1">
    <div class="p-1 round-2 font-semibold text-white bg-vividblue-90">Card 1</div>
    <div class="p-1 round-2 font-semibold text-white bg-forestgreen-60">Card 2</div>
    <div class="p-1 round-2 font-semibold text-white bg-orange-95">Card 3</div>
  </div>
</div>
```

#### Breakpoints: xs, sm, md, lg, xl

The five container breakpoints measured against the container (20, 24, 28, 32 and 36rem). Drag the handle and watch the active step light up; each step also reveals one more bar using `.cq-*:block`.

#### Resize handle: container breakpoints

HTML:

```html
<div class="cq-inline resize-x overflow-auto">
  <div>base</div>
  <div class="none cq-xs:block">cq-xs</div>    <!-- from 20rem -->
  <div class="none cq-sm:block">cq-sm</div>    <!-- from 24rem -->
  <div class="none cq-md:block">cq-md</div>    <!-- from 28rem -->
  <div class="none cq-lg:block">cq-lg</div>    <!-- from 32rem -->
  <div class="none cq-xl:block">cq-xl</div>    <!-- from 36rem -->
</div>
```

#### Component layout: stacked to side-by-side

The same card placed in a narrow and a wide container. The viewport width never matters, only the width of the nearest container.

#### Same component, two containers

HTML:

```html
<!-- The same card in two containers -->
<div class="cq-inline max-inline-full">
  <div class="grid gap-1 cq-md:flex cq-md:flex-row">
    <div class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</div>
    <div>
      <strong>Narrow</strong>
      <p class="m-0">15rem: stacked.</p>
    </div>
  </div>
</div>

<div class="cq-inline max-inline-full">
  <div class="grid gap-1 cq-md:flex cq-md:flex-row">
    <div class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</div>
    <div>
      <strong>Wide</strong>
      <p class="m-0">
        Up to 32rem: side by side from 28rem (
        <code>.cq-md:flex</code>
        ). On a phone this box is narrower, so it stacks too.
      </p>
    </div>
  </div>
</div>
```

#### Container query units: cqi, cqb, cqw

`1cqi` is 1% of the container's inline size (`cqb` block size, `cqmin`/`cqmax` the smaller/larger). They let type and spacing scale with the component, not the viewport. Without a container they fall back to the small viewport units. Drag the handle: the heading and padding scale smoothly.

#### font-size and padding in cqi

HTML:

```html
<style>
  .fluid-card { padding: 4cqi; }
  .fluid-card strong { font-size: clamp(1rem, 7cqi, 2.4rem); }
</style>
<div class="cq-inline resize-x overflow-auto">
  <div class="fluid-card">
    <strong>Fluid headline</strong>
    <span>font-size: clamp(1rem, 7cqi, 2.4rem); padding: 4cqi</span>
  </div>
</div>
<!-- 1cqi = 1% of the inline size of the nearest container -->
```

#### Named containers

With `.cq-name-*` a rule can target one specific ancestor. Below, the inner card sits in a small box inside a resizable `sidebar` container, but `@container sidebar (min-width: 26rem)` skips the nearest container and reacts to the sidebar. The card turns green when the sidebar is wide, no matter how small the card itself is.

#### @container sidebar (min-width: 26rem)

HTML:

```html
<div class="cq-inline cq-name-sidebar resize-x overflow-auto">   <!-- the "sidebar" container -->
  <div class="cq-inline cq-name-card">      <!-- a nearer container, 16rem wide -->
    <div class="note">I follow the sidebar, not my parent</div>
  </div>
</div>

<style>
  /* the named query skips the nearer "card" container and asks "sidebar" */
  @container sidebar (min-width: 26rem) {
    .note { background: var(--color-forestgreen-90); color: var(--color-white-50); }
  }
</style>
```

#### Style queries

`@container style(--tone: warn)` queries the computed value of a custom property on a parent, so a component can change look from a single data attribute or token set by its parent, without extra classes. The custom property does not need any `container-type`. **Gotcha:** only custom properties are supported cross-browser (Chrome, Edge, Safari 18+ and current Firefox); older browsers ignore the query, so the base style must still look acceptable. See [MDN: style queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries#container_style_queries).

#### @container style(--tone: ...)

HTML:

```html
<div style="--tone: info"><div class="tone">Info message</div></div>
<div style="--tone: warn"><div class="tone">Warning</div></div>
<div style="--tone: ok"><div class="tone">All good</div></div>

<style>
  @container style(--tone: info) { .tone { background: var(--color-dodgerblue-90); color: var(--color-white-50); } }
  @container style(--tone: warn) { .tone { background: var(--color-darkorange-90); color: var(--color-white-50); } }
  @container style(--tone: ok)   { .tone { background: var(--color-forestgreen-90); color: var(--color-white-50); } }
</style>
```

#### The style-[…]: variant

The same query as a variant, so you need no CSS of your own: `style-[--tone:warn]:bg-orange-50` writes `@container style(--tone: warn)` around the utility. Write the colon without spaces; an underscore becomes a space (`style-[--size:very_large]:`). Add `/name` to ask one named container (`style-[--tone:warn]/card:`). Without a value (`style-[--featured]:`) the query asks whether the property is set at all. Here the text color comes from `text-contrast-*`, so it stays readable on every tone.

#### style-[--tone:info]:bg-vividblue-80 style-[--tone:warn]:bg-orange-50 style-[--tone:ok]:bg-green-60

HTML:

```html
<div style="--tone: info">
  <div class="style-[--tone:info]:bg-vividblue-80 style-[--tone:info]:text-contrast-vividblue-80
              style-[--tone:warn]:bg-orange-50 style-[--tone:warn]:text-contrast-orange-50
              style-[--tone:ok]:bg-green-60 style-[--tone:ok]:text-contrast-green-60">Invoice 1 sent</div>
</div>
<div style="--tone: warn">
  <div class="style-[--tone:info]:bg-vividblue-80 style-[--tone:info]:text-contrast-vividblue-80
              style-[--tone:warn]:bg-orange-50 style-[--tone:warn]:text-contrast-orange-50
              style-[--tone:ok]:bg-green-60 style-[--tone:ok]:text-contrast-green-60">Invoice 1 due soon</div>
</div>
<div style="--tone: ok">
  <div class="style-[--tone:info]:bg-vividblue-80 style-[--tone:info]:text-contrast-vividblue-80
              style-[--tone:warn]:bg-orange-50 style-[--tone:warn]:text-contrast-orange-50
              style-[--tone:ok]:bg-green-60 style-[--tone:ok]:text-contrast-green-60">Invoice 1 paid</div>
</div>

<!-- generated by omniacss build -->
@container style(--tone: warn) {
  .style-\[--tone\:warn\]\:bg-orange-50 { background-color: var(--color-orange-50); }
}
```

#### Scroll-state container: stuck

With `.cq-scroll-state` on a sticky element, `@container scroll-state(stuck: top)` styles its children only while it is stuck. Scroll the box: the bar changes once it sticks to the top. (Chrome/Edge 133+; other browsers keep the base style.)

#### @container scroll-state(stuck: top)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support scroll-state queries: the bar sticks to the top, but it does not turn blue.
</div>
<div class="overflow-auto h-12">
  <div class="cq-scroll-state sticky top-0">
    <div class="bar">Sticky bar: scroll down</div>
  </div>
  <p>Scroll this box. The sticky bar above is a scroll-state container; its child switches colour only while the bar is stuck to the top edge.</p>
  <p>Order 1 for Customer 1 was paid on Monday and packed on Tuesday.</p>
  <p>Order 2 waits for the bank transfer. We send a reminder after seven days.</p>
  <p>Order 3 is on its way. The parcel should arrive within two working days.</p>
  <p>Keep scrolling: the bar stays at the top and keeps its stuck color.</p>
</div>

<style>
  @container scroll-state(stuck: top) {
    .bar { background: var(--oc-primary); color: var(--oc-primary-foreground); }
  }
</style>
```

#### Scroll direction: scrolled-up: and scrolled-down:

Put `.cq-scroll-state` on the scroller itself: `scrolled-down:` and `scrolled-up:` then style its children by the direction of the last scroll (`@container scroll-state(scrolled: bottom)` / `top`). `scrolled-left:`, `scrolled-right:` and `scrolled:` (any direction) work the same way. Typical use: hide a header while the reader scrolls down and bring it back on the way up. Chrome and Edge 144+; other browsers keep the base style.

#### scrolled-up: and scrolled-down: (scroll direction)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support scroll-state queries: the label keeps saying "Not scrolled yet".
</div>
<div class="cqd-scroller cq-scroll-state">
  <div class="cqd-sticky"><div class="cqd-stuck">
    <span class="scrolled:d-none">Not scrolled yet</span>
    <span class="d-none scrolled-down:d-inline">Scrolling down</span>
    <span class="d-none scrolled-up:d-inline">Scrolling up</span>
  </div></div>
  <p>Order 1 for Customer 1 was paid on Monday and packed on Tuesday.</p>
  <p>Order 2 waits for the bank transfer. We send a reminder after seven days.</p>
  <p>Order 3 is on its way. The parcel should arrive within two working days.</p>
  <p>Order 4 was returned. The refund follows within five working days.</p>
  <p>Now scroll back up: the label changes again.</p>
</div>
```

### Containment

Tells the browser that a subtree is independent from the rest of the page, so layout, style and paint work can be skipped or limited.

| Class | CSS |
| --- | --- |
| `.contain-none` | contain: none |
| `.contain-strict` | contain: strict |
| `.contain-content` | contain: content |
| `.contain-size` | contain: size |
| `.contain-inline-size` | contain: inline-size |
| `.contain-layout` | contain: layout |
| `.contain-style` | contain: style |
| `.contain-paint` | contain: paint |

Two of these have a visible effect: `.contain-paint` clips what sticks out, and `.contain-size` makes the box ignore its content for its size. `.contain-layout`, `.contain-style`, `.contain-content` and `.contain-strict` only let the browser skip work, so they look the same as `.contain-none`; `.contain-inline-size` is `.contain-size` for the width only.

#### contain-paint, contain-size

HTML:

```html
<!-- cqd-badge = page CSS of this demo: an absolute badge at top: -0.9rem; right: -0.9rem (half outside the box) -->
<div>
  <span>New</span>
  Product 1
  <br>
  The badge sticks out at the top right.
</div>
<div class="contain-paint">
  <span>New</span>
  Product 1
  <br>
  The badge sticks out at the top right.
</div>
<div class="contain-size">
  <span>New</span>
  Product 1
  <br>
  The badge sticks out at the top right.
</div>
```

### Content visibility

`.content-auto` skips rendering of off-screen content until it is needed. Combine with `.contain-intrinsic-auto-*` so the placeholder keeps a realistic height and the scrollbar does not jump.

| Class | CSS |
| --- | --- |
| `.content-visible` | content-visibility: visible |
| `.content-auto` | content-visibility: auto |
| `.content-hidden` | content-visibility: hidden |
| `.contain-intrinsic-none` | contain-intrinsic-size: none |
| `.contain-intrinsic-auto-sm` | contain-intrinsic-size: auto 200px |
| `.contain-intrinsic-auto-md` | contain-intrinsic-size: auto 500px |
| `.contain-intrinsic-auto-lg` | contain-intrinsic-size: auto 1000px |

`.content-auto` looks like `.content-visible`: the browser only skips the content while it is off screen, which you notice as speed on a long page, not on screen. The `.contain-intrinsic-*` classes give such a skipped box a stand-in height (200, 500 or 1000px) so the scroll bar does not jump.

#### content-visible, content-hidden

HTML:

```html
<div class="content-visible">
  <b>Product 1</b>
  A long product description that the browser has to lay out and paint.
</div>
<div class="content-hidden">
  <b>Product 1</b>
  A long product description that the browser has to lay out and paint.
</div>
```

### Usage example

For queries the variants do not cover, write your own `@container` rule against a named container.

```html
<aside class="cq-inline cq-name-sidebar">
  <div class="card">…</div>
</aside>

/* In your CSS */
@container sidebar (min-width: 400px) {
  .card { flex-direction: row; }
}

/* Scroll-state query: style a sticky header once it is stuck */
.header { position: sticky; top: 0; }
@container scroll-state(stuck: top) {
  .header > nav { box-shadow: 0 2px 8px rgb(0 0 0 / 0.15); }
}
```

## Browser support

Size container queries degrade gracefully: without support the base (mobile-first) classes stay active. Scroll-state queries are newer and are simply ignored by browsers that lack them.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`container-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| `container-type: scroll-state` | ✓ 133 | ✓ 133 | ✕ | ✕ | ✓ 118 | ✓ 133 | ✕ | ✕ | ✓ 29.0 | ✓ 88 |
| [`container-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-name) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| `@container scroll-state_queries` | ✓ 133 | ✓ 133 | ✕ | ✕ | ✓ 118 | ✓ 133 | ✕ | ✕ | ✓ 29.0 | ✓ 88 |
| `@container scroll-state_queries scrolled` | ✓ 144 | ✓ 144 | ✕ | ✕ | ✓ 128 | ✓ 144 | ✕ | ✕ | ✓ 31.0 | ✓ 95 |
| `@container style_queries_for_custom_properties` | ✓ 111 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 97 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 22.0 | ✓ 75 |
| [`contain`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain) | ✓ 52 | ✓ 79 | ✓ 69 | ✓ 15.4 | ✓ 39 | ✓ 52 | ✓ 79 | ✓ 15.4 | ✓ 6.0 | ✓ 41 |
| [`content-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility) | ✓ 85 | ✓ 85 | ✓ 125 | ✓ 18 | ✓ 71 | ✓ 85 | ✓ 125 | ✓ 18 | ✓ 14.0 | ✓ 60 |
| [`contain-intrinsic-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size) | ✓ 83 | ✓ 83 | ✓ 107 | ✓ 17 | ✓ 69 | ✓ 83 | ✓ 107 | ✓ 17 | ✓ 13.0 | ✓ 59 |

Notes:

- @container style_queries_for_custom_properties, Safari: The document element cannot be a container. See bug 271040.
- @container style_queries_for_custom_properties, Safari iOS: The document element cannot be a container. See bug 271040.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Container query, containment and content-visibility utilities come from `_containment.scss` in `src/scss/utilities/`. The aliases `.cq-inline` and `.cq-normal` stay in `_container.scss`. See [MDN: contain](https://developer.mozilla.org/en-US/docs/Web/CSS/contain) and [MDN: content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_containment.scss` | container-type, container-name, contain, content-visibility, contain-intrinsic-size, `.cq-*:` variants |
| `src/scss/utilities/_container.scss` | .container, .cq-inline, .cq-normal |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Container](../sizing/container.md) · [Responsive & Dark Mode](../responsive.md) · [Grid columns](../flex-grid/grid-cols.md)
