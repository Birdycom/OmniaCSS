# Align Items

Source: https://omniacss.eu/docs/alignment/align-items (version 0.19.11)

Align all children of a flex or grid container on the **cross axis** with `.align-items-{value}`.

### Align Items — what it does

**In one sentence:** `align-items` moves every item along the **cross axis**: top to bottom in a flex row, left to right in `.flex-col`, and up or down inside each cell in a grid.

**When to use:** An icon next to a label, or cards of different height in one row.

**Gotchas:** The container needs room to spare: when it is as high as its tallest item, that item cannot move.

It sets the default `align-self` of every child. The default is `stretch`, which is why flex children are equally tall. Use `.align-items-center` for icon + label rows and `.align-items-baseline` when text of different sizes must share one line. Items with a fixed height are not stretched. To move items along the main axis use [`.justify-*`](./justify-content.md). See [MDN: align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items).

| Class | CSS |
| --- | --- |
| `.align-items-start` | align-items: start |
| `.align-items-center` | align-items: center |
| `.align-items-end` | align-items: end |
| `.align-items-stretch` | align-items: stretch |
| `.align-items-baseline` | align-items: baseline |
| `.align-items-baseline-first` | align-items: first baseline |
| `.align-items-baseline-last` | align-items: last baseline |
| `.align-items-normal` | align-items: normal |
| `.align-items-flex-start` | align-items: flex-start |
| `.align-items-flex-end` | align-items: flex-end |
| `.align-items-self-start` | align-items: self-start |
| `.align-items-self-end` | align-items: self-end |
| `.align-items-center-safe` | align-items: safe center |
| `.align-items-center-unsafe` | align-items: unsafe center |

### Every value, items of different height

Three items in a flex row that is 8rem high: a small one, a large one and one with two lines. The hatched area shows the empty space; the items only move up and down.

#### align-items values

HTML:

```html
<div class="flex gap-0.5 align-items-start h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
<div class="flex gap-0.5 align-items-center h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
<div class="flex gap-0.5 align-items-end h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
<div class="flex gap-0.5 align-items-stretch h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
<div class="flex gap-0.5 align-items-baseline h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
<div class="flex gap-0.5 align-items-baseline-last h-8"><div class="oc-demo-text--0.8">Small</div><div class="font-1.5">Large</div><div class="oc-demo-text--0.8">Two<br>lines</div></div>
```

### Safe alignment when an item is too tall

Plain `center` lets a tall item stick out above the container, where no scrollbar can reach it. `safe center` falls back to `start` in that case. Try to scroll both boxes to the top line.

#### center vs center-safe

HTML:

```html
<!-- center: the top of the tall item is cut off and cannot be scrolled to -->
<div class="flex align-items-center overflow-y-auto h-7">
  <div class="h-10">
    <span>Top: Customer 1</span>
    <span>Middle</span>
    <span>Bottom: Company 1</span>
  </div>
</div>

<!-- center-safe: falls back to start when the item does not fit -->
<div class="flex align-items-center-safe overflow-y-auto h-7">
  <div class="h-10">
    <span>Top: Customer 1</span>
    <span>Middle</span>
    <span>Bottom: Company 1</span>
  </div>
</div>
```

### Real use: icon rows and prices

Two everyday rows, each shown wrong and right. Use `center` when the items are boxes (an avatar and a button), and `baseline` when they are words of different sizes.

#### Contact row and price line

HTML:

```html
<!-- Contact row: .align-items-start (top) versus .align-items-center -->
<div class="flex gap-1 align-items-start">
  <span aria-hidden="true">C1</span>
  <span>Customer 1</span>
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm ml-auto">Remove</button>
</div>
<div class="flex gap-1 align-items-center">
  <span aria-hidden="true">C1</span>
  <span>Customer 1</span>
  <button type="button" class="oc-btn oc-btn--outline oc-btn--sm ml-auto">Remove</button>
</div>

<!-- Price line: .align-items-center versus .align-items-baseline -->
<div class="flex gap-0.5 align-items-center"><span>Total</span><span>€ 129</span><span>per month</span></div>
<div class="flex gap-0.5 align-items-baseline">
  <span>Total</span>
  <span>€ 129</span>
  <span>per month</span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`align-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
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

These utilities come from `_alignment.scss`. See [MDN: align-items](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Align Items page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Align Content](./align-content.md) · [Align Self](./align-self.md)
