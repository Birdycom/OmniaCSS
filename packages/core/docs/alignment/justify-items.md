# Justify Items

Source: https://omniacss.eu/docs/alignment/justify-items (version 0.19.10)

Align grid items along the **inline axis** inside their grid area using `.justify-items-{value}`.

### Justify Items — what it does

**In one sentence:** `justify-items` moves every grid item along the **inline axis** (left to right) inside **its own cell**; it works in grid, and flexbox ignores it.

**When to use:** Every item in a grid has to be at the start, center or end of its cell.

**Gotchas:** It does nothing in a flex container. Use `justify-content` there.

It sets the default `justify-self` of all items in a grid. Each item moves inside its own cell, so you only see an effect when the item is narrower than the cell. The default is `stretch`, which fills the cell. `left` and `right` ignore the writing direction, `start` and `end` follow it. In flexbox use [`.justify-content`](./justify-content.md) or auto margins instead. See [MDN: justify-items](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items).

| Class | CSS |
| --- | --- |
| `.justify-items-start` | justify-items: start |
| `.justify-items-center` | justify-items: center |
| `.justify-items-end` | justify-items: end |
| `.justify-items-stretch` | justify-items: stretch |
| `.justify-items-baseline` | justify-items: baseline |
| `.justify-items-baseline-first` | justify-items: first baseline |
| `.justify-items-baseline-last` | justify-items: last baseline |
| `.justify-items-left` | justify-items: left |
| `.justify-items-right` | justify-items: right |
| `.justify-items-normal` | justify-items: normal |
| `.justify-items-self-start` | justify-items: self-start |
| `.justify-items-self-end` | justify-items: self-end |
| `.justify-items-legacy-left` | justify-items: legacy left |
| `.justify-items-legacy-center` | justify-items: legacy center |
| `.justify-items-legacy-right` | justify-items: legacy right |
| `.justify-items-center-safe` | justify-items: safe center |
| `.justify-items-center-unsafe` | justify-items: unsafe center |

### Every value in a three-column grid

Three cells, one item in each. The hatched blocks are the cells; the gaps between them are plain. Each value moves the item left or right inside its own cell, never into another cell.

#### justify-items values

HTML:

```html
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-center"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-end"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-stretch"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
```

### Safe alignment when an item is too wide

A centred item that is wider than its cell sticks out on both sides. In the first column that means past the left edge of the grid, where it cannot be scrolled to. `safe` keeps the start visible.

#### center vs center-safe

HTML:

```html
<!-- justify-items-center: the wide item sticks out of both sides of its cell -->
<div class="grid grid-cols-2 gap-0.5 justify-items-center">
  <div>Product 1 with a long name</div>
  <div>Item 2</div>
</div>

<!-- justify-items-center-safe: falls back to start when the item does not fit -->
<div class="grid grid-cols-2 gap-0.5 justify-items-center-safe">
  <div>Product 1 with a long name</div>
  <div>Item 2</div>
</div>
```

### Real use: a step indicator

A three-column grid with a circle and a label per step. `.justify-items-center` centres all six in their columns with one class on the grid.

#### Step indicator

HTML:

```html
<div class="grid grid-cols-3">
  <span class="is-done">1</span>
  <span class="is-done">2</span>
  <span>3</span>
  <span>Cart</span>
  <span>Details</span>
  <span>Payment</span>
</div>
<div class="grid grid-cols-3 justify-items-center">
  <span class="is-done">1</span>
  <span class="is-done">2</span>
  <span>3</span>
  <span>Cart</span>
  <span>Details</span>
  <span>Payment</span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`justify-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items) | ✓ 52 | ✓ 12 | ✓ 20 | ✓ 9 | ✓ 12.1 | ✓ 52 | ✓ 20 | ✓ 9 | ✓ 6.0 | ✓ 12.1 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: justify-items](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Justify Items page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Justify Content](./justify-content.md) · [Justify Self](./justify-self.md)
