# Scroll Snap

Source: https://omniacss.eu/docs/scroll-snap/ (version 0.19.11)

### Scroll Snap — what it does

Scroll snapping makes a scroll container stop on its items: carousels, full-screen sections and pickers, without JavaScript. Put `.snap-x` or `.snap-y` on the container and `.snap-start`/`.snap-center` on the items. Modern CSS adds generated controls (`.scroll-markers-after` for dots, `.scroll-buttons` for arrows) and lets you style the snapped item with the `snapped:` variant. Basics are also on [Scrolling & touch](../interactivity/scrolling.md). See [MDN: CSS scroll snap](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap).

**When to use:** A row of photos, sections as high as the screen, or a wheel to pick a time.

**Gotchas:** Put `.snap-x` or `.snap-y` on the container and `.snap-start`/`.snap-center` on the items.

### Classes

| Class | CSS |
| --- | --- |
| `.snap-x` / `.snap-y` / `.snap-both` | scroll-snap-type: x \| y \| both mandatory |
| `.snap-proximity` / `.snap-none` | scroll-snap-type: both proximity \| none |
| `.snap-start` / `.snap-center` / `.snap-end` / `.snap-align-none` | scroll-snap-align |
| `.snap-always` / `.snap-normal` | scroll-snap-stop: always \| normal (never skip an item) |
| `.scroll-p-{n}`, `.scroll-m-{n}` (+ block/inline sides) | scroll-padding / scroll-margin (sticky headers, peeking) |
| `.scroll-markers-before` / `.scroll-markers-after` | scroll-marker-group + styled ::scroll-marker dots |
| `.scroll-buttons-outside` | With `.scroll-buttons`: the arrows sit next to the scroll container instead of on it (give the parent about 3rem of room on each side) |
| `.scroll-buttons` | ::scroll-button(inline-start / inline-end) arrows, positioned with anchor positioning |
| `.container-scroll-state` + `snapped:`, `snapped-x:`, `snapped-y:` | @container scroll-state(snapped: x) |
| `.scroll-smooth`, `.overscroll-contain` | scroll-behavior, overscroll-behavior |

### A complete carousel in HTML + classes

Snapping, arrows and dots, keyboard and screen-reader friendly, zero JavaScript. Each slide is as wide as the visible field, so every slide, also the last one, can come to rest. `.scroll-buttons-outside` puts the arrows next to the slides instead of on them. Browsers without `::scroll-button()` and `::scroll-marker` still get a snapping, swipeable row.

#### .snap-x .scroll-buttons .scroll-markers-after

HTML:

```html
<!-- The parent leaves 3rem on each side for the arrows -->
<div class="ph-3">
  <div>
    <b>Not in this browser yet.</b>
    Your browser does not draw scroll buttons or scroll markers: there are no arrows or dots, but the slides still scroll and snap.
  </div>
  <div class="overflow-x-auto snap-x scroll-smooth scrollbar-none scroll-buttons scroll-buttons-outside scroll-markers-after">
    <!-- Every slide is as wide as the visible field (w-full, flex-none), so the last one can snap too -->
    <article class="snap-center"><b>Omnia</b><span>Slide 1 of 5</span></article>
    <article class="snap-center"><b>Magenta</b><span>Slide 2 of 5</span></article>
    <article class="snap-center"><b>Orange</b><span>Slide 3 of 5</span></article>
    <article class="snap-center"><b>Teal</b><span>Slide 4 of 5</span></article>
    <article class="snap-center"><b>Sky</b><span>Slide 5 of 5</span></article>
  </div>
</div>
```

### Style the snapped item: snapped-x:

Make each item a scroll-state container (`.container-scroll-state`); its child can then react to "I am snapped" with `snapped-x:`. The centered card grows, the others fade. The field shows three cards; scroll sideways and each card, also the first and the last, comes to rest in the middle.

#### .container-scroll-state + snapped-x:scale-110 snapped-x:opacity-100

HTML:

```html
<!-- each card is about a third of the field wide, so three cards are in view -->
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support scroll-state queries: the cards still snap to the middle, but the snapped card does not grow or light up.
</div>
<div class="snap-x scrollbar-thin">
  <div class="snap-center container-scroll-state">
    <div class="opacity-50 scale-90 snapped-x:opacity-100 snapped-x:scale-110">1</div>
  </div>
  <div class="snap-center container-scroll-state">
    <div class="opacity-50 scale-90 snapped-x:opacity-100 snapped-x:scale-110">2</div>
  </div>
  <div class="snap-center container-scroll-state">
    <div class="opacity-50 scale-90 snapped-x:opacity-100 snapped-x:scale-110">3</div>
  </div>
  <div class="snap-center container-scroll-state">
    <div class="opacity-50 scale-90 snapped-x:opacity-100 snapped-x:scale-110">4</div>
  </div>
  <div class="snap-center container-scroll-state">
    <div class="opacity-50 scale-90 snapped-x:opacity-100 snapped-x:scale-110">5</div>
  </div>
</div>
```

### Full-height sections: .snap-y + .snap-always

A vertical pager: every wheel tick or swipe moves exactly one section, because `.snap-always` forbids skipping.

#### .snap-y on the container, .snap-start .snap-always on each section

HTML:

```html
<!-- on a real page: h-svh (one screen high); in the demo the box and its sections are 16rem high -->
<div class="block-size-16 overflow-y-auto snap-y scrollbar-thin">
  <section class="snap-start snap-always">Section 1 ↓</section>
  <section class="snap-start snap-always">Section 2 ↓</section>
  <section class="snap-start snap-always">Section 3</section>
</div>
```

### Sticky header: scroll-padding

Without padding, snapped items slide under a sticky header. `.scroll-p-3` tells the snap area where the visible part starts.

#### .snap-y .scroll-p-3 with a sticky header

HTML:

```html
<style>
  .ss-header { position: sticky; top: 0px; z-index: 1; padding: 0.6rem 1rem; background: oklch(from var(--color-black-40) l c h / 0.85); color: var(--color-white-50); font-weight: 600; font-size: 0.85rem; }
</style>
<div class="overflow-y-auto snap-y scroll-p-3 scrollbar-thin">
  <div class="ss-header">Sticky header</div>
  <p class="snap-start">Item 1 — starts below the header</p>
  <p class="snap-start">Item 2</p>
  <p class="snap-start">Item 3</p>
  <p class="snap-start">Item 4</p>
  <p class="snap-start">Item 5</p>
  <p class="snap-start">Item 6</p>
  <p class="snap-start">Item 7</p>
</div>
```

### The CSS behind .scroll-buttons and the markers

```css
.scroll-buttons { anchor-name: --oc-scroller; anchor-scope: --oc-scroller; }
.scroll-buttons::scroll-button(*) {
  position: absolute; position-anchor: --oc-scroller;
  top: anchor(center); translate: 0 -50%;
  background: oklch(from var(--color-mistblue-95) l c h / 0.75);
}
.scroll-buttons::scroll-button(inline-start) { content: "‹" / "Previous"; left: calc(anchor(left) + 0.5rem); }
.scroll-buttons::scroll-button(inline-end)   { content: "›" / "Next";     right: calc(anchor(right) + 0.5rem); }
.scroll-buttons::scroll-button(*):disabled { opacity: 0.3; }

.scroll-markers-after { scroll-marker-group: after; }
.scroll-markers-after > *::scroll-marker { content: ""; inline-size: 0.7rem; aspect-ratio: 1; border-radius: 50%; }
.scroll-markers-after > *::scroll-marker:target-current { background: var(--color-vividblue-80); }
```

## Browser support

Scroll snapping works everywhere. Scroll buttons, markers and `scroll-state()` queries are Chromium-only for now; other browsers simply show a snapping row without controls.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 11 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-stop`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop) | ✓ 75 | ✓ 79 | ✓ 103 | ✓ 15 | ✓ 62 | ✓ 75 | ✓ 103 | ✓ 15 | ✓ 11.0 | ✓ 54 |
| [`scroll-padding`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 14.1 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 14.5 | ✓ 10.0 | ✓ 48 |
| [`::scroll-button()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-button) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`::scroll-marker`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-marker) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`scroll-marker-group`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| `@container scroll-state_queries` | ✓ 133 | ✓ 133 | ✕ | ✕ | ✓ 118 | ✓ 133 | ✕ | ✕ | ✓ 29.0 | ✓ 88 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_interactivity.scss` and `_scroll_spacing.scss`; the `snapped:` variants from `variants.mjs`. See [MDN: ::scroll-button()](https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-button) and [MDN: ::scroll-marker](https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-marker).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | .snap-*, .scroll-markers-*, .scroll-buttons |
| `src/scss/utilities/_scroll_spacing.scss` | .scroll-p-*, .scroll-m-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Scrolling & touch](../interactivity/scrolling.md) · [Pagination](../pagination/index.md) · [Scroll animations](../scroll-animations/index.md)
