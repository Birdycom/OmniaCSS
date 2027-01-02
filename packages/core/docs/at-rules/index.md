# At-rules

Source: https://omniacss.eu/docs/at-rules/ (version 0.19.10)

### At-rules — what it does

Every CSS statement that starts with `@`: conditional rules (`@media`, `@container`, `@supports`), cascade control (`@layer`, `@scope`), definitions (`@property`, `@keyframes`, `@font-face`, `@counter-style`, `@function`) and page/print rules (`@page`). OmniaCSS turns the conditional ones into **variants** (`md:`, `cq-md:`, `supports-[…]:`, `starting:`), so you rarely write them by hand. See [MDN: At-rules](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule).

**When to use:** A rule that only counts on a wide screen, inside a container, or when the browser knows a feature.

**Gotchas:** OmniaCSS turns the conditional ones into variants such as `md:`, `cq-md:` and `supports-[…]:`, so you rarely write them yourself.

### All at-rules and how OmniaCSS uses them

The left column is the at-rule; the right column is the OmniaCSS way to use it, or the page that covers it.

| At-rule | OmniaCSS |
| --- | --- |
| `@media` | Variants `sm: md: lg: xl: 2xl:`, `max-md:`, `min-[40rem]:`, `print:`, `motion-safe:`, `dark:`, `contrast-more:`, `pointer-coarse:` — see [Responsive](../responsive.md) |
| `@container` | Variants `cq-sm:` … `cq-7xl:`, `@md:`, `cq-[30rem]:`, `cq-md/name:`; scroll-state variants `stuck:`, `snapped:` — see [Container queries](../container-queries/index.md) |
| `@supports` | Variants `supports-[prop:value]:`, `supports-[selector(:has(a))]:`, `not-supports-[…]:` (this page) |
| `@starting-style` | Variant `starting:` and `.starting-*` utilities — see [Entry animations](../starting-style/index.md) |
| `@layer` | `omniacss build` wraps the utilities in `@layer omnia` (this page) |
| `@property` | Registered tokens for animatable gradients and counters (this page, [Variables](../variables/index.md)) |
| `@scope` | Write scoped component CSS next to the utilities (this page) |
| `@keyframes` | `.animate-*` presets and `.animate-name-*` — see [Animations](../effects/animations.md) |
| `@font-face`, `@font-palette-values`, `@font-feature-values` | `.font-*` families — see [Fonts](../typography/fonts.md) |
| `@counter-style` | `.list-*` custom counters — see [Lists & counters](../lists/index.md) |
| `@page` | Print layout with `.break-*` — see [Fragmentation](../fragmentation/index.md) and [Pagination](../pagination/index.md) |
| `@view-transition` | Cross-document transitions — see [View transitions](../view-transitions/index.md) |
| `@position-try` | Fallback positions — see [Anchor positioning](../anchor-positioning/index.md) |
| `@function` | Custom CSS functions (this page; Chromium) |
| `@import`, `@namespace`, `@charset`, `@custom-media` | Plain CSS (this page) |

### @supports: feature queries

Apply styles only when the browser understands a declaration, a selector (`selector()`), a font technology (`font-tech()`, `font-format()`) or an at-rule (`at-rule()`). Combine them with `and`, `or` and `not`. In OmniaCSS you write the condition in the class: `supports-[field-sizing:content]:inline`; spaces become `_`.

| Variant | CSS |
| --- | --- |
| `supports-[display:grid]:…` | @supports (display:grid) |
| `supports-grid:…` | @supports (grid: inherit) — property name only |
| `supports-[selector(:has(a))]:…` | @supports selector(:has(a)) |
| `supports-[font-tech(color-COLRv1)]:…` | @supports font-tech(color-COLRv1) |
| `supports-[at-rule(@scope)]:…` | @supports at-rule(@scope) |
| `not-supports-[…]:…` | @supports not (…) |
| `supports-[(a:b)_and_(c:d)]:…` | @supports (a:b) and (c:d) |

#### Live feature check in your browser (only supports-[…] variants, no JavaScript)

HTML:

```html
<div class="ar-check">
  <div class="ar-row"><code>anchor-name</code><span class="ar-yes d-none supports-[anchor-name:--a]:inline">✓ supported</span><span class="ar-no supports-[anchor-name:--a]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>field-sizing</code><span class="ar-yes d-none supports-[field-sizing:content]:inline">✓ supported</span><span class="ar-no supports-[field-sizing:content]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>selector(:user-invalid)</code><span class="ar-yes d-none supports-[selector(:user-invalid)]:inline">✓ supported</span><span class="ar-no supports-[selector(:user-invalid)]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>progress()</code><span class="ar-yes d-none supports-[opacity:progress(1px,0px,2px)]:inline">✓ supported</span><span class="ar-no supports-[opacity:progress(1px,0px,2px)]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>sibling-index()</code><span class="ar-yes d-none supports-[order:sibling-index()]:inline">✓ supported</span><span class="ar-no supports-[order:sibling-index()]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>alpha()</code><span class="ar-yes d-none supports-[color:alpha(from_currentColor_/_50%)]:inline">✓ supported</span><span class="ar-no supports-[color:alpha(from_currentColor_/_50%)]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>if()</code><span class="ar-yes d-none supports-[width:if(else:1px)]:inline">✓ supported</span><span class="ar-no supports-[width:if(else:1px)]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>random()</code><span class="ar-yes d-none supports-[width:random(0px,10px)]:inline">✓ supported</span><span class="ar-no supports-[width:random(0px,10px)]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>scroll-marker-group</code><span class="ar-yes d-none supports-[scroll-marker-group:after]:inline">✓ supported</span><span class="ar-no supports-[scroll-marker-group:after]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>interpolate-size</code><span class="ar-yes d-none supports-[interpolate-size:allow-keywords]:inline">✓ supported</span><span class="ar-no supports-[interpolate-size:allow-keywords]:d-none">✕ not yet</span></div>
  <div class="ar-row"><code>at-rule(@function)</code><span class="ar-yes d-none supports-[at-rule(@function)]:inline">✓ supported</span><span class="ar-no supports-[at-rule(@function)]:d-none">✕ not yet</span></div>
</div>
<!-- spaces become _ : supports-[color:alpha(from_currentColor_/_50%)]:inline -->
```

```css
/* What the variants compile to */
@supports (field-sizing:content) {
  .supports-\[field-sizing\:content\]\:inline { display: inline; }
}
@supports selector(:user-invalid) { … }
@supports font-tech(color-COLRv1) { … }
@supports (display: grid) and (not (display: inline-grid)) { … }
```

### @layer: cascade layers

Layers decide which rules win **before** specificity is compared: a later layer beats an earlier one, even when the earlier rule uses an id. `omniacss build` puts all utilities in `@layer omnia`, after `@layer omnia-base` (reset and tokens) and `@layer omniaui` (components), so a utility always beats a component; you can place your own reset before it and your overrides after it. Unlayered CSS always beats layered CSS.

#### The later layer wins over an id selector in an earlier layer

HTML:

```html
<div class="ar-layer-ask"><i class="bg-red-70"></i></div>     <!-- what ar-base asks for -->
<div class="ar-layer-ask"><i class="bg-green-70"></i></div>   <!-- what ar-theme asks for -->
<div id="ar-layer-target" class="ar-layer-box ar-box">Result: green</div>
```

CSS:

```css
@layer ar-base, ar-theme;                /* order is decided here */

@layer ar-theme {
  .ar-layer-box { background: var(--color-green-70); }
}
@layer ar-base {
  #ar-layer-target.ar-layer-box { background: var(--color-red-70); }  /* higher specificity, earlier layer */
}

/* With OmniaCSS */
@layer reset, omnia, components, overrides;
@import url("omnia.css") layer(omnia);
@import url("theme.css") layer(components) supports(display: grid);
```

### @property: typed, animatable variables

A registered custom property has a type (`<angle>`, `<color>`, `<length>`, `<integer>` …), an initial value and an inheritance flag. Because the browser knows the type it can **interpolate** it: gradients, angles and counters become animatable. More on the [Variables](../variables/index.md) page.

#### Rotating conic gradient border with a registered --ar-angle

HTML:

```html
<div class="ar-spin-border">@property --ar-angle</div>
```

CSS:

```css
@property --ar-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.ar-spin-border {
  border: 3px solid transparent;
  border-radius: 16px;
  background:
    linear-gradient(var(--oc-card), var(--oc-card)) padding-box,
    conic-gradient(from var(--ar-angle), var(--color-blue-50), var(--color-magenta-50),
                   var(--color-orange-50), var(--color-blue-50)) border-box;
  animation: ar-angle 4s linear infinite;
}
@keyframes ar-angle { to { --ar-angle: 360deg; } }
```

### @scope: styles with an upper and a lower limit

`@scope (root) to (limit)` styles only the elements between the scope root and the limit (a "donut"). Slots, nested widgets and user content inside the limit stay untouched, without long selectors or naming schemes.

#### @scope (.ar-scope-card) to (.ar-scope-slot)

HTML:

```html
<div class="ar-scope-card">
  <b>Product 1</b>
  <p>Inside the scope: this text is blue and bold.</p>
  <p>So is this one: every p in the card, up to the limit.</p>
  <div class="ar-scope-slot">
    <small>.ar-scope-slot (the limit)</small>
    <p>A review by Customer 1. This p is inside the limit, so the scope does not style it.</p>
  </div>
</div>
```

CSS:

```css
@scope (.ar-scope-card) to (.ar-scope-slot) {
  p { color: var(--color-vividblue-90); font-weight: 600; }
}
/* :scope refers to the root itself */
@scope (.card) { :scope { container-type: inline-size; } }
```

### @container style(): query a variable

Size queries are covered on [Container queries](../container-queries/index.md). Style queries test a custom property of the parent: set `--status` once and every child adapts. Every element is a style container, so no `container-type` is needed.

#### One variable, three looks

CSS:

```css
@container style(--status: ok)     { .ar-badge { background: var(--color-forestgreen-60); } }
@container style(--status: warn)   { .ar-badge { background: var(--color-orange-95); } }
@container style(--status: danger) { .ar-badge { background: var(--color-red-70); } }

/* the top edge follows the same way: .ar-status { border-top-color: … } inside each query */
```

HTML:

```html
<div style="--status: ok">
  <div class="ar-status"><strong>Order 1</strong><span class="ar-badge">Paid</span></div>
</div>
<div style="--status: warn">
  <div class="ar-status"><strong>Order 2</strong><span class="ar-badge">Unpaid</span></div>
</div>
<div style="--status: danger">
  <div class="ar-status"><strong>Order 3</strong><span class="ar-badge">Overdue</span></div>
</div>
```

### @function: your own CSS functions

A custom function takes arguments and returns a `result`. Write the plain declaration first: browsers without `@function` drop the second line and keep the fallback. Drag the striped corner of the box to resize it.

#### --ar-fluid(min, max) — fluid type from the container width

HTML:

```html
<div class="ar-fn-wrap2">      <!-- container-type: inline-size; resize: horizontal; overflow: hidden -->
  <div class="ar-fn-text">Product 1 for Customer 1</div>
</div>
```

CSS:

```css
@function --ar-fluid(--min, --max) {
  result: clamp(var(--min), 0.5rem + 4cqi, var(--max));
}
.ar-fn-text {
  font-size: 1.25rem;                     /* fallback */
  font-size: --ar-fluid(1rem, 2.75rem);   /* Chromium 139+ */
}
```

### @media: range syntax and custom media

Media queries accept comparison operators. `@custom-media` gives a query a name; until browsers support it widely, the OmniaCSS breakpoint variants do the same job. A media query follows the whole browser window, so a preview box cannot show it; the live examples are on [Responsive & Dark Mode](../responsive.md).

```css
@media (40rem <= width < 64rem) { … }            /* = md: up to lg */
@media (prefers-reduced-motion: no-preference) and (hover: hover) { … }
@media (dynamic-range: high) and (color-gamut: p3) { … }
@media (scripting: none) { … }                   /* noscript: variant */

@custom-media --tablet (40rem <= width < 64rem);  /* Firefox only, behind a flag */
@media (--tablet) { … }
```

### @page: print pages and margin boxes

Set paper size, margins and running headers or page numbers for printing. Combine with `.break-before-page` and `.break-inside-avoid` from [Fragmentation](../fragmentation/index.md). These rules only act when you print, so there is no live example here: open the print preview of your own page to see them.

```css
@page {
  size: A4;
  margin: 2cm 1.5cm;
  @bottom-center { content: "Page " counter(page) " of " counter(pages); }
}
@page :first { margin-top: 4cm; @bottom-center { content: none; } }
@page chapter { @top-left { content: "OmniaCSS"; } }
.chapter { page: chapter; }
```

### @import, @namespace, @font-palette-values, @font-feature-values

These rules load files or tune a font; they have no visible effect of their own in a preview box.

```css
@charset "UTF-8";
@import url("omnia.css") layer(omnia) supports(color: oklch(0% 0 0));
@import url("print.css") print;

@namespace svg url(http://www.w3.org/2000/svg);
svg|a { fill: currentColor; }

@font-palette-values --brand {
  font-family: "Bungee Spice";
  override-colors: 0 var(--color-vividblue-80), 1 var(--color-magenta-50);
}
.logo { font-palette: --brand; }

@font-feature-values "Fira Sans" { @styleset { alt-g: 1; } }
.alt { font-variant-alternates: styleset(alt-g); }
```

## Browser support

`@media`, `@supports`, `@layer`, `@property` and `@container` work everywhere. `@scope` and style queries are new in Firefox and Safari; `@function` and `at-rule()` are Chromium-first, so always write a fallback first.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@supports`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports) | ✓ 28 | ✓ 12 | ✓ 22 | ✓ 9 | ✓ 12.1 | ✓ 28 | ✓ 22 | ✓ 9 | ✓ 1.5 | ✓ 12.1 |
| `@supports selector` | ✓ 83 | ✓ 83 | ✓ 69 | ✓ 14.1 | ✓ 69 | ✓ 83 | ✓ 79 | ✓ 14.5 | ✓ 13.0 | ✕ |
| `@supports font-tech` | ✓ 108 | ✓ 108 | ✓ 106 | ✓ 17 | ✓ 94 | ✓ 108 | ✓ 106 | ✓ 17 | ✓ 21.0 | ✓ 73 |
| `@supports at-rule` | ✓ 148 | ✓ 148 | ✓ 157 | ✓ 27.3 | ✓ 132 | ✓ 148 | ✓ 157 | ✓ 27.3 | ✓ 31.0 | ✓ 99 |
| [`@layer`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer) | ✓ 99 | ✓ 99 | ✓ 97 | ✓ 15.4 | ✓ 85 | ✓ 99 | ✓ 97 | ✓ 15.4 | ✓ 18.0 | ✓ 68 |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| [`@scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@scope) | ✓ 118 | ✓ 118 | ✓ 146 | ✓ 26.4 | ✓ 104 | ✓ 118 | ✓ 146 | ✓ 26.4 | ✓ 25.0 | ✓ 79 |
| `@container container-query_optional` | ✓ 148 | ✓ 148 | ✓ 149 | ✓ 26.4 | ✓ 132 | ✓ 148 | ✓ 149 | ✓ 26.4 | ✓ 31.0 | ✓ 99 |
| `@container style_queries_for_custom_properties` | ✓ 111 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 97 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 22.0 | ✓ 75 |
| [`@function`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@function) | ✓ 139 | ✓ 139 | ✕ | ✓ 27.3 | ✓ 123 | ✓ 139 | ✕ | ✓ 27.3 | ✓ 30.0 | ✓ 91 |
| [`@custom-media`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@custom-media) | ✕ | ✕ | ⚑ 148 | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| [`@page`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@page) | ✓ 2 | ✓ 12 | ✓ 19 | ✓ 18.2 | ✓ 6 | ✓ 18 | ✓ 19 | ✓ 18.2 | ✓ 1.0 | ✓ 14 |
| [`@font-palette-values`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-palette-values) | ✓ 101 | ✓ 101 | ✓ 107 | ✓ 15.4 | ✓ 87 | ✓ 101 | ✓ 107 | ✓ 15.4 | ✓ 19.0 | ✓ 70 |

Notes:

- @scope, Safari: Before Safari 27, CSS rules within @scope are not applied to elements slotted into a shadow tree when the scoping root is outside the shadow host. See bug 307238.
- @scope, Safari iOS: Before Safari on iOS 27, CSS rules within @scope are not applied to elements slotted into a shadow tree when the scoping root is outside the shadow host. See bug 307238.
- @container style_queries_for_custom_properties, Safari: The document element cannot be a container. See bug 271040.
- @container style_queries_for_custom_properties, Safari iOS: The document element cannot be a container. See bug 271040.
- @custom-media, Firefox: behind flag layout.css.custom-media.enabled

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The conditional variants come from `packages/core/src/variants.mjs`; the layer comes from the `omniacss build` engine. See [MDN: @supports](https://developer.mozilla.org/en-US/docs/Web/CSS/@supports), [MDN: @layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) and [MDN: @scope](https://developer.mozilla.org/en-US/docs/Web/CSS/@scope).

### Source

| File | Contains |
| --- | --- |
| `packages/core/src/variants.mjs` | media, container, supports, starting and scroll-state variants |
| `packages/core/src/engine.mjs` | on-demand build, `@layer omnia` wrapper |

### Compiled output

Variants are generated on demand by `omniacss build`; they are not part of the full `omnia.css`.

### Related pages

[CSS Functions](../functions/index.md) · [Variables](../variables/index.md) · [Container queries](../container-queries/index.md)
