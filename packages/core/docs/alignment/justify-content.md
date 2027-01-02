# Justify Content

Source: https://omniacss.eu/docs/alignment/justify-content (version 0.19.12)

Distribute free space along the **main axis** of a flex or grid container using `.justify-{value}`.

### Justify Content — what it does

**In one sentence:** `justify-content` moves the items along the **main axis**: left to right in a flex row, top to bottom in `.flex-col`, and the column tracks in a grid.

**When to use:** A toolbar with buttons at both ends, or a centered group of buttons.

**Gotchas:** It only divides space that is left over. An item with `flex-grow` takes that space first.

It decides where the items (flex) or tracks (grid) sit when they do not fill the whole container. Use it for headers and toolbars (`.justify-between`), centred button groups and pagination. It only has an effect when there is leftover space: with `.flex-1` children or a grid of `1fr` columns there is nothing to hand out. To move items on the other axis use [`.align-items-*`](./align-items.md). See [MDN: justify-content](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content).

| Class | CSS |
| --- | --- |
| `.justify-start` | justify-content: start |
| `.justify-center` | justify-content: center |
| `.justify-end` | justify-content: end |
| `.justify-between` | justify-content: space-between |
| `.justify-around` | justify-content: space-around |
| `.justify-evenly` | justify-content: space-evenly |
| `.justify-stretch` | justify-content: stretch |
| `.justify-normal` | justify-content: normal |
| `.justify-left` | justify-content: left |
| `.justify-right` | justify-content: right |
| `.justify-flex-start` | justify-content: flex-start |
| `.justify-flex-end` | justify-content: flex-end |
| `.justify-center-safe` | justify-content: safe center |
| `.justify-center-unsafe` | justify-content: unsafe center |

### Every value side by side

Three items of different width in a flex row. The hatched area is the free space: watch where each value puts it.

#### justify-content values

HTML:

```html
<div class="flex justify-start"><div>Short</div><div>A longer item</div><div>Mid</div></div>
<div class="flex justify-center"><div>Short</div><div>A longer item</div><div>Mid</div></div>
<div class="flex justify-end"><div>Short</div><div>A longer item</div><div>Mid</div></div>
<div class="flex justify-between"><div>Short</div><div>A longer item</div><div>Mid</div></div>
<div class="flex justify-around"><div>Short</div><div>A longer item</div><div>Mid</div></div>
<div class="flex justify-evenly"><div>Short</div><div>A longer item</div><div>Mid</div></div>
```

### Stretch needs auto-sized grid tracks

`justify-content: stretch` does nothing in flexbox (flex items are sized by `flex-grow`). In a grid it grows _auto_ tracks, so use it with `.grid-flow-col` and `.grid-cols-auto`.

#### justify-stretch on a grid

HTML:

```html
<!-- .justify-start: the auto columns stay as narrow as their content -->
<div class="grid grid-flow-col grid-cols-auto gap-0.5 justify-start">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- .justify-stretch: the auto columns grow to fill the row -->
<div class="grid grid-flow-col grid-cols-auto gap-0.5 justify-stretch">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Safe alignment when the content is too wide

Plain `center` pushes overflowing items out at the start edge, where no scrollbar can reach them. The `safe` keyword falls back to `start` in that case. Try to scroll both rows to their first item.

#### center vs center-safe

HTML:

```html
<!-- justify-center: the row sticks out on both sides, Product 1 cannot be reached -->
<div class="flex gap-0.5 justify-center overflow-x-auto">
  <div class="flex-shrink-0">Product 1</div>
  <div class="flex-shrink-0">Product 2</div>
  <div class="flex-shrink-0">Product 3</div>
  <div class="flex-shrink-0">Product 4</div>
</div>

<!-- justify-center-safe: starts at the left edge when it does not fit, so you can scroll to every item -->
<div class="flex gap-0.5 justify-center-safe overflow-x-auto">
  <div class="flex-shrink-0">Product 1</div>
  <div class="flex-shrink-0">Product 2</div>
  <div class="flex-shrink-0">Product 3</div>
  <div class="flex-shrink-0">Product 4</div>
</div>
```

### Real use: header, price list and pagination

`.justify-between` pushes the logo and the buttons apart, and the product name and price in each row. `.justify-center` keeps the pagination in the middle, whatever the width.

#### Header, price list and pagination

HTML:

```html
<header class="flex justify-between align-items-center gap-1">
  <div>Company 1</div>
  <div class="flex align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm">Sign in</button>
    <button type="button" class="oc-btn oc-btn--sm">Get started</button>
  </div>
</header>

<div class="flex justify-between gap-1">
  <span>Product 1</span>
  <span>&euro; 24.00</span>
</div>

<div class="flex justify-between gap-1">
  <span>Product 2</span>
  <span>&euro; 129.00</span>
</div>

<div class="flex justify-between gap-1">
  <span>Product 3</span>
  <span>&euro; 8.50</span>
</div>

<nav class="flex justify-center gap-0.5" aria-label="Pages">
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm">Previous</button>
  <button type="button" class="oc-btn oc-btn--sm" aria-current="page">1</button>
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm">2</button>
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm">3</button>
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm">Next</button>
</nav>
```

Gotcha: the axis follows `flex-direction`. With `.flex-col`, `.justify-*` works top to bottom and the container needs a height to show anything.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`justify-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: justify-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Justify Content page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Justify Items](./justify-items.md)
