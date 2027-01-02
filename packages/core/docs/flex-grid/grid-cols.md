# Grid Columns

Source: https://omniacss.eu/docs/flex-grid/grid-cols (version 0.19.12)

Define the column tracks of a grid with `.grid-cols-{n}`.

### Grid Columns — what it does

`.grid-cols-3` creates three equal columns with `repeat(3, minmax(0, 1fr))`. The `minmax(0, 1fr)` matters: plain `1fr` can never shrink below the content width, so a long word or image would blow the track open. Items fill the columns row by row and add implicit rows as needed. Use a breakpoint prefix to change the column count responsively. See [MDN: grid-template-columns](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns).

**When to use:** Cards or fields in equal columns.

**Gotchas:** The number of columns is fixed: use fewer on small screens, such as `.grid-cols-1` with `.md:grid-cols-3`.

| Class | Grid Template Columns |
| --- | --- |
| `.grid-cols-1` | repeat(1, minmax(0, 1fr)) |
| `.grid-cols-2` | repeat(2, minmax(0, 1fr)) |
| `.grid-cols-3` | repeat(3, minmax(0, 1fr)) |
| `.grid-cols-4` | repeat(4, minmax(0, 1fr)) |
| `.grid-cols-12` | repeat(12, minmax(0, 1fr)) |
| `.grid-cols-none` | grid-template-columns: none |
| `.grid-cols-subgrid` | grid-template-columns: subgrid |

### Column counts

Each row is one grid with exactly as many items as columns. The numbers are the column numbers. On narrow screens the 6 and 12 column examples show 3 columns.

#### grid-cols values

HTML:

```html
<code>.grid-cols-2</code>
<span>2 equal columns</span>
<div class="grid grid-cols-2 gap-0.3">
  <div>1</div>
  <div>2</div>
</div>
<code>.grid-cols-3</code>
<span>3 equal columns</span>
<div class="grid grid-cols-3 gap-0.3">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>
<code>.grid-cols-4</code>
<span>4 equal columns</span>
<div class="grid grid-cols-4 gap-0.3">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
</div>
<code>.grid-cols-6</code>
<span>6 equal columns</span>
<div class="grid grid-cols-6 gap-0.3">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
<code>.grid-cols-12</code>
<span>12 equal columns</span>
<div class="grid grid-cols-12 gap-0.3">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
  <div>7</div>
  <div>8</div>
  <div>9</div>
  <div>10</div>
  <div>11</div>
  <div>12</div>
</div>
```

### Real use: a product grid

Click a class to switch the grid. The cards keep the same markup; only the column class changes. In a real page you combine them with breakpoints, for example `.grid-cols-2 md:grid-cols-4`. On narrow screens the 4 column example shows 3 columns.

#### product grid at 2, 3 or 4 columns

HTML:

```html
<!-- Swap grid-cols-3 for grid-cols-2 or grid-cols-4: nothing else changes. -->
<!-- .card and .image are your own styles (border, padding, a colored block). -->
<div class="grid gap-0.7">
  <label><input type="radio" name="fx-cols" value="2">.grid-cols-2</label>
  <label><input type="radio" name="fx-cols" value="3" checked="">.grid-cols-3</label>
  <label><input type="radio" name="fx-cols" value="4">.grid-cols-4</label>
  <div class="grid grid-cols-2 gap-1">
    <strong>Product 1</strong>
    <span>€ 24.00</span>
    <strong>Product 2</strong>
    <span>€ 39.50</span>
    <strong>Product 3</strong>
    <span>€ 12.90</span>
    <strong>Product 4</strong>
    <span>€ 89.00</span>
    <strong>Product 5</strong>
    <span>€ 7.50</span>
    <strong>Product 6</strong>
    <span>€ 54.00</span>
  </div>
  <div class="grid grid-cols-3 gap-1">
    <strong>Product 1</strong>
    <span>€ 24.00</span>
    <strong>Product 2</strong>
    <span>€ 39.50</span>
    <strong>Product 3</strong>
    <span>€ 12.90</span>
    <strong>Product 4</strong>
    <span>€ 89.00</span>
    <strong>Product 5</strong>
    <span>€ 7.50</span>
    <strong>Product 6</strong>
    <span>€ 54.00</span>
  </div>
  <div class="grid grid-cols-4 gap-1">
    <strong>Product 1</strong>
    <span>€ 24.00</span>
    <strong>Product 2</strong>
    <span>€ 39.50</span>
    <strong>Product 3</strong>
    <span>€ 12.90</span>
    <strong>Product 4</strong>
    <span>€ 89.00</span>
    <strong>Product 5</strong>
    <span>€ 7.50</span>
    <strong>Product 6</strong>
    <span>€ 54.00</span>
  </div>
</div>

<!-- Responsive: 2 columns on small screens, 4 from md up -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-1">
  <!-- the same six cards -->
</div>
```

### Subgrid

`.grid-cols-subgrid` lets a nested grid reuse the column tracks of its parent instead of defining its own, so the children line up with the outer grid (baseline in all current browsers since late 2023). The nested element must itself span the tracks it wants to inherit, e.g. with `.col-span-3`. Gaps are inherited too. See [MDN: subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns).

#### subgrid versus independent rows

HTML:

```html
<!-- Each row its own flex: the columns do not line up -->
<div class="grid gap-0.5">
  <div class="flex gap-1"><span>Customer 1</span><span>Ghent</span><span>€ 1,240.00</span></div>
  <div class="flex gap-1"><span>Company 12 Trading</span><span>Leuven</span><span>€ 85.50</span></div>
  <div class="flex gap-1"><span>Customer 3</span><span>Brussels</span><span>€ 2,900.00</span></div>
</div>

<!-- Subgrid: the rows share the three columns of the parent -->
<div class="grid gap-y-0.5 gap-col-1 grid-cols-auto-1fr-auto">
  <div class="col-span-3 grid grid-cols-subgrid"><span>Customer 1</span><span>Ghent</span><span>€ 1,240.00</span></div>
  <div class="col-span-3 grid grid-cols-subgrid"><span>Company 12 Trading</span><span>Leuven</span><span>€ 85.50</span></div>
  <div class="col-span-3 grid grid-cols-subgrid"><span>Customer 3</span><span>Brussels</span><span>€ 2,900.00</span></div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_grid.scss`. See [MDN: grid-template-columns](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_grid.scss` | Classes documented on the Grid Columns page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Gap](./gap.md) · [Column Span](./grid-col-span.md)
