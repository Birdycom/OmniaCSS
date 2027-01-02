# Min/Max Width

Source: https://omniacss.eu/docs/sizing/min-max-width (version 0.19.11)

Constrain how narrow or wide an element may become while its width stays flexible.

### Min/Max Width — what it does

`max-width` keeps a box from growing beyond a limit while still allowing it to shrink: it is the right tool for readable text columns (`.max-w-prose` is `65ch`) and responsive cards, where a fixed `width` would overflow small screens. `min-width` prevents shrinking, e.g. buttons or flex items; a flex item that must be allowed to shrink below its content needs `.min-w-0`. `max-width` overrides `width`, `min-width` overrides both. See [MDN: max-width](https://developer.mozilla.org/en-US/docs/Web/CSS/max-width) and [MDN: min-width](https://developer.mozilla.org/en-US/docs/Web/CSS/min-width).

**When to use:** Lines of text that stay short enough to read, or a button that never becomes too small.

**Gotchas:** When both apply, `min-width` wins over `max-width`.

### Max-Width Scale

| Class | Value |
| --- | --- |
| `.max-w-xs` | 20rem (320px) |
| `.max-w-sm` | 24rem (384px) |
| `.max-w-md` | 28rem (448px) |
| `.max-w-lg` | 32rem (512px) |
| `.max-w-xl` | 36rem (576px) |
| `.max-w-2xl … .max-w-7xl` | 42rem, 48rem, 56rem, 64rem, 72rem, 80rem |
| `.max-w-full` | 100% |
| `.max-w-prose` | 65ch |
| `.max-w-fluid` | clamp(20rem, 90vw, 65ch) |
| `.max-w-none` | none |

Every bar is `.w-full`: it wants to be as wide as the box. Its max-width stops it at the dashed line. Drag the bottom-right corner of the box to make it narrower: once the box is smaller than a limit, that bar shrinks with it. A max-width only caps, it never forces a width.

#### Max-width steps (drag the box narrower)

HTML:

```html
<!-- Each bar: as wide as the parent, but never wider than its max-w-* -->
<div class="resize-x overflow-auto">
  <p>Drag the bottom-right corner</p>
  <div><code>.max-w-xs</code></div>
  <span class="w-full max-w-xs">20rem (320px)</span>
  <div><code>.max-w-sm</code></div>
  <span class="w-full max-w-sm">24rem (384px)</span>
  <div><code>.max-w-md</code></div>
  <span class="w-full max-w-md">28rem (448px)</span>
  <div><code>.max-w-lg</code></div>
  <span class="w-full max-w-lg">32rem (512px)</span>
  <div><code>.max-w-xl</code></div>
  <span class="w-full max-w-xl">36rem (576px)</span>
  <div><code>.max-w-full</code></div>
  <span class="w-full max-w-full">100% of the box</span>
</div>
```

`.max-w-prose` is measured in characters (`65ch`), so it follows the font size. It keeps lines of text at a comfortable reading length. Drag the box narrower and the text simply wraps sooner.

#### max-w-prose for readable text

HTML:

```html
<div class="resize-x overflow-auto">
  <p>Drag the bottom-right corner</p>
  <p class="max-w-prose m-0 p-inline-1 pv-0.7 font-0.9 bg-muted">
    Company 1 sends Customer 1 an invoice at the end of every month. The invoice lists each product, the price and the total. Lines of about 65 characters are easy to read, so this paragraph stops at
    <code>.max-w-prose</code>
    (the dashed edge) even when there is more room on the right.
  </p>
</div>
```

### Min-Width Utilities

The numbered min-width classes use the padding scale like `.w-{n}` (since 0.19.1, before: quarter steps): `.min-w-6` is 6rem (96px), `.min-w-0.5` is 0.5rem. More than 10rem: `.min-w-24` (on-demand build).

| Class | Value |
| --- | --- |
| `.min-w-0` | 0px |
| `.min-w-full` | 100% |
| `.min-w-min` | min-content |
| `.min-w-max` | max-content |
| `.min-w-fit` | fit-content |
| `.min-w-6` | 6rem (96px) |
| `.min-w-12` | 12rem (192px) |
| `.min-w-1 … .min-w-24` | 1rem … 24rem (n × 0.25rem) |

Every bar below has `.w-4`, so it asks for 4rem (the dashed line). The text does not fit in 4rem and is cut off. A min-width is stronger than the width: each one makes the bar wider than it asked for.

#### Min-width overrides width

HTML:

```html
<!-- All five ask for .w-4 (4rem); the min-w-* class wins -->
<span></span>
<span style="--at:0">0</span>
<span style="--at:4">4rem</span>
<span style="--at:8">8rem</span>
<span style="--at:12">12rem</span>
<span style="--at:16">16rem</span>
<span style="--at:20">20rem</span>
<div><code>.w-4</code></div>
<span class="w-4">Invoice for Customer 1</span>
<span>4rem = 64px, text cut off</span>
<div><code>.w-4 .min-w-6</code></div>
<span class="w-4 min-w-6">Invoice for Customer 1</span>
<span>6rem = 96px</span>
<div><code>.w-4 .min-w-max</code></div>
<span class="w-4 min-w-max">Invoice for Customer 1</span>
<span>As wide as the text</span>
<div><code>.w-4 .min-w-12</code></div>
<span class="w-4 min-w-12">Invoice for Customer 1</span>
<span>12rem = 192px</span>
<div><code>.w-4 .min-w-full</code></div>
<span class="w-4 min-w-full">Invoice for Customer 1</span>
```

The most useful min-width is `.min-w-0`. A flex item will not shrink below its content by default, so a long file name pushes the button out of the box. With `.min-w-0` the name may shrink and `.truncate` adds the dots. The button has `.min-w-6` and never gets narrower than 6rem. The box starts narrow, so the second row already overflows; drag it wider and narrower and compare the two rows.

#### min-w-0 lets a flex item shrink

HTML:

```html
<div class="resize-x overflow-auto">
  <p>Drag the bottom-right corner wider and narrower</p>
  <span>With .min-w-0 .truncate</span>
  <div class="flex">
    <span class="min-w-0 flex-1 truncate">invoice-customer-1-november-2026-product-1-and-product-2.pdf</span>
    <span class="min-w-6">Download</span>
  </div>
  <span>Without: the name pushes the button out</span>
  <div class="flex">
    <span class="flex-1">invoice-customer-1-november-2026-product-1-and-product-2.pdf</span>
    <span class="min-w-6">Download</span>
  </div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`min-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`max-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

Notes:

- min-width, Firefox: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox supports applying min-width to table elements.
- min-width, Opera: CSS 2.1 leaves the behavior of min-width with table undefined. Opera supports applying min-width to table elements.
- min-width, Firefox Android: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox for Android supports applying min-width to table elements.
- max-width, Firefox: CSS 2.1 leaves the behavior of max-width with table undefined. Firefox supports applying max-width to table elements.
- max-width, Opera: CSS 2.1 leaves the behavior of max-width with table undefined. Opera supports applying max-width to table elements.
- max-width, Firefox Android: CSS 2.1 leaves the behavior of max-width with table undefined. Firefox for Android supports applying max-width to table elements.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_sizing.scss`. See [MDN: min-width](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width), [MDN: max-width](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing.scss` | Classes documented on the Min/Max Width page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Size Icon](./size-icon.md) · [Min/Max Height](./min-max-height.md)
