# Inset

Source: https://omniacss.eu/docs/position/inset (version 0.19.10)

Utilities for controlling the distance of positioned elements from their parent container.

**What:** `top`, `right`, `bottom`, `left` (and the `inset` shorthand) set how far a positioned element sits from the edges of its reference box. **When:** pin badges to a corner (`.absolute .top-0.5 .right-0.5`), stretch an overlay over its parent (`.absolute .inset-0`), put a dropdown right under its trigger (`.absolute .top-full`). **Gotchas:** insets do nothing on `position: static`; opposite insets on a box without explicit size stretch it (`left-0 right-0` makes it as wide as the parent); for direction-aware layouts prefer the logical variants on the [Writing Modes](../writing-modes/index.md#logical-inset) page. More: [MDN: inset](https://developer.mozilla.org/en-US/docs/Web/CSS/inset).

### Inset — what it does

`inset` is the distance between a positioned element and the edges of its container. Pick one side, or all four at once.

**When to use:** A badge in the corner of a card, or a layer over a whole image.

**Gotchas:** It does nothing on a `static` element, and the container needs `.relative`.

| Class Group | Values |
| --- | --- |
| `.top-{n}` | the padding scale 0, 0.2 (0.25rem), 0.5 (0.5rem), 1 (1rem), 2 (2rem) … 10 (10rem), full (100%), auto; negative: `.-top-{n}`; more than 10rem: `.top-[12]` (on-demand build) |
| `.right-{n}` | same scale |
| `.bottom-{n}` | same scale |
| `.left-{n}` | same scale |
| `.inset-{n}`, `.inset-x-{n}`, `.inset-y-{n}` | all four sides, left and right, top and bottom |

### Placement Demos

Every grey area is a `.relative` parent; every colored box is `.absolute` and shows its own classes. Compare how one offset pins a side, two opposite offsets stretch the box, and `.inset-0` covers the whole parent.

#### Sides, corners, stretching and an overlay

HTML:

```html
<style>
  .ps-tag { position: absolute; inset: 0px; display: grid; place-items: center; padding: 1rem; font-size: 0.72rem; font-weight: 600; color: var(--oc-muted-foreground); text-align: center; pointer-events: none; }
  .ps-box { box-sizing: border-box; padding: 0.45rem 0.65rem; border-radius: 6px; background: var(--ps-c, var(--color-teal-70)); color: var(--color-white-50); font-size: 0.75rem; font-weight: 600; line-height: 1.3; white-space: nowrap; }
  .ps-box small { display: block; font-size: 0.7rem; font-weight: 500; }
  .ps-box { padding: 0.35rem 0.45rem; font-size: 0.68rem; }
</style>
<!-- Corners: two offsets each, 1rem from the edges -->
<div class="relative h-11">
  <span class="ps-tag">.relative parent</span>
  <div class="ps-box absolute top-1 left-1">top-1<br>left-1</div>
  <div class="ps-box absolute top-1 right-1">top-1<br>right-1</div>
  <div class="ps-box absolute bottom-1 left-1">bottom-1<br>left-1</div>
  <div class="ps-box absolute bottom-1 right-1">bottom-1<br>right-1</div>
</div>

<!-- Full-width bars: left and right both 0 -->
<div class="relative h-11">
  <span class="ps-tag">.relative parent</span>
  <div class="ps-box absolute inset-x-0 top-0">inset-x-0 top-0</div>
  <div class="ps-box absolute inset-x-0 bottom-0">inset-x-0 bottom-0</div>
</div>

<!-- Full-height side bar: top and bottom both 0 -->
<div class="relative h-11">
  <span class="ps-tag">.relative parent</span>
  <div class="ps-box absolute inset-y-0 left-0 w-8">inset-y-0<br>left-0<br>w-8</div>
</div>

<!-- 1rem from every edge -->
<div class="relative h-11">
  <div class="ps-box absolute inset-1">inset-1<small>1rem from every edge</small></div>
</div>

<!-- An overlay over a card -->
<div class="relative">
  <div>
    <strong>Product 1</strong>
    <p>This card lies under the overlay.</p>
  </div>
  <div class="ps-box absolute inset-0">Sold out<small>absolute inset-0</small></div>
</div>

<!-- A menu right under its trigger -->
<div class="relative inline-block">
  <span class="ps-box inline-block">Account menu</span>
  <ul class="absolute top-full left-0">
    <li>Profile of Customer 1</li>
    <li>Invoices</li>
    <li>Sign out</li>
  </ul>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_position.scss`. See [MDN: inset](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_position.scss` | Classes documented on the Inset page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Position Types](./types.md) · [Z-Index](./z-index.md)
