# Flex Basis

Source: https://omniacss.eu/docs/flex-grid/basis (version 0.19.10)

Set the initial main-size of a flex item before free space is distributed.

### Flex Basis — what it does

`flex-basis` is the starting size of an item along the main axis. It beats `width` in a row (and `height` in a column) and can be a length, a percentage of the container or `auto` (use the width/content). Fractions such as `.basis-perc-1/3` make column grids with flexbox; remember that gaps are not subtracted, so three `1/3` items plus a gap wrap or shrink. The final size may still change through grow and shrink. See [MDN: flex-basis](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis).

**When to use:** Columns of a fixed starting size that may still grow or shrink.

**Gotchas:** Items shrink when the row is full. Add `.flex-shrink-0` to keep the size.

| Class | Basis Value |
| --- | --- |
| `.basis-auto` | flex-basis: auto |
| `.basis-full` | flex-basis: 100% |
| `.basis-perc-1/2` | flex-basis: 50% |
| `.basis-perc-1/3` | flex-basis: 33.33% |
| `.basis-1` | flex-basis: 1rem |
| `.basis-4` | flex-basis: 4rem |
| `.basis-8` | flex-basis: 8rem |
| `.basis-0 … .basis-25` | 0 to 25rem. After the dot: .1 = 0.125rem, .2 = 0.25rem, .3 = 0.375rem, .5 = 0.5rem, .6 = 0.625rem, .7 = 0.75rem, .8 = 0.875rem (so .basis-1.2 is 1.25rem) |
| `.basis-px` | flex-basis: 1px |
| `.basis-perc-1/4 … .basis-perc-11/12` | Halves, thirds, quarters, fifths, sixths and twelfths (for example .basis-perc-3/4 = 75%) |

### Lengths and fractions

Every row has one item with a basis class and a grey `.flex-1` item that takes whatever is left. Rem values stay the same on every screen, percentages follow the width of the container.

#### flex-basis values

HTML:

```html
<div class="flex gap-0.5">
  <code>.basis-8</code>
  <span>flex-basis: 8rem</span>
  <div class="basis-8">8rem</div>
  <div class="flex-1">.flex-1</div>
</div>
<div class="flex gap-0.5">
  <code>.basis-16</code>
  <span>flex-basis: 16rem</span>
  <div class="basis-16">16rem</div>
  <div class="flex-1">.flex-1</div>
</div>
<div class="flex gap-0.5">
  <code>.basis-perc-1/4</code>
  <span>flex-basis: 25%</span>
  <div class="basis-perc-1/4">25%</div>
  <div class="flex-1">.flex-1</div>
</div>
<div class="flex gap-0.5">
  <code>.basis-perc-1/3</code>
  <span>flex-basis: 33.33%</span>
  <div class="basis-perc-1/3">33.33%</div>
  <div class="flex-1">.flex-1</div>
</div>
<div class="flex gap-0.5">
  <code>.basis-perc-1/2</code>
  <span>flex-basis: 50%</span>
  <div class="basis-perc-1/2">50%</div>
  <div class="flex-1">.flex-1</div>
</div>
<div class="flex gap-0.5">
  <code>.basis-perc-3/4</code>
  <span>flex-basis: 75%</span>
  <div class="basis-perc-3/4">75%</div>
  <div class="flex-1">.flex-1</div>
</div>
```

### Real use: a sidebar with a fixed basis

A fixed basis plus `.flex-shrink-0` gives a sidebar that never gets narrower. The content next to it uses `.flex-1 .min-w-0` so it takes the rest and may shrink.

#### sidebar with a fixed basis

HTML:

```html
<div class="resize-x overflow-auto">
  <span>Drag the bottom-right corner: the sidebar keeps 10rem, the content takes what is left.</span>
  <div class="basis-10 flex-shrink-0 flex flex-col gap-0.5">
    <div>Overview</div>
    <div>Orders</div>
    <div>Invoices</div>
    <div>Settings</div>
    <code>
      <span class="whitespace-nowrap">.basis-10</span>
      <span class="whitespace-nowrap">.flex-shrink-0</span>
    </code>
  </div>
  <div class="flex-1 min-w-0 break-words">
    <strong>Customer 1</strong>
    <span>Company 1</span>
    <span>12 orders</span>
    <code>.flex-1 .min-w-0</code>
  </div>
</div>
```

### Fractions and gaps

A percentage basis does not subtract the gap. That is why three `.basis-perc-1/3` items with a gap do not fit on one line.

#### fractions and gap

HTML:

```html
<!-- No wrap: the three items shrink a little to fit -->
<div class="flex gap-1">
  <div class="basis-perc-1/3">Item 1<small>33.33%</small></div>
  <div class="basis-perc-1/3">Item 2<small>33.33%</small></div>
  <div class="basis-perc-1/3">Item 3<small>33.33%</small></div>
</div>

<!-- Item 3 wraps: 3 × 33.33% + 2 gaps > 100% -->
<div class="flex flex-wrap gap-1">
  <div class="basis-perc-1/3">Item 1<small>33.33%</small></div>
  <div class="basis-perc-1/3">Item 2<small>33.33%</small></div>
  <div class="basis-perc-1/3">Item 3<small>33.33%</small></div>
</div>

<!-- Equal thirds with a gap: use grid instead -->
<div class="grid grid-cols-3 gap-1">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-basis`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis) | ✓ 29 (earlier ◐ -webkit- 22) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

Notes:

- flex-basis, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-basis, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_flexbox.scss`. See [MDN: flex-basis](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Flex Basis page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Grow & Shrink](./grow-shrink.md) · [Gap](./gap.md)
