# Column Span

Source: https://omniacss.eu/docs/flex-grid/grid-col-span (version 0.19.10)

Let a grid item cover more than one column track with `.col-span-{n}`.

### Column Span — what it does

`grid-column: span n` makes the item as wide as _n_ tracks and lets the auto-placement algorithm place it where it fits. `.col-span-full` (`1 / -1`) always covers the complete explicit grid, however many columns it has. If the span is larger than the number of columns, the browser adds implicit columns, so keep it in range. See [MDN: grid-column](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-column).

**When to use:** A wide card or a full-width field in a grid of columns.

**Gotchas:** A span larger than the number of columns adds extra columns and makes the grid too wide.

| Class | Span Amount |
| --- | --- |
| `.col-span-1 … .col-span-12` | grid-column: span n / span n (1 to 12) |
| `.col-span-full` | grid-column: 1 / -1 (all columns) |
| `.col-span-auto` | grid-column: auto (back to one auto-placed column) |
| `.col-span-all` / `.col-span-none` | column-span: all / none (for multi-column text, not for grid) |

### Spans in a four column grid

One grid with four columns. Each colored item spans a number of columns; the grey items fill the rest of its row.

#### col-span values

HTML:

```html
<div class="grid grid-cols-4 gap-0.5">
  <div class="col-span-1">.col-span-1</div> <div>1 column</div> <div>1 column</div> <div>1 column</div>
  <div class="col-span-2">.col-span-2</div> <div>1 column</div> <div>1 column</div>
  <div class="col-span-3">.col-span-3</div> <div>1 column</div>
  <div class="col-span-4">.col-span-4</div>
</div>
```

### col-span-full

`.col-span-full` does not need to know the number of columns, which makes it the safe choice for headings or a row of buttons inside a grid.

#### col-span-full

HTML:

```html
<div class="grid grid-cols-3 gap-0.5">
  <div>1 column</div> <div>1 column</div> <div>1 column</div>
  <div class="col-span-full">.col-span-full</div>
</div>

<div class="grid grid-cols-5 gap-0.5">
  <div>1 col</div> <div>1 col</div> <div>1 col</div> <div>1 col</div> <div>1 col</div>
  <div class="col-span-full">.col-span-full</div>
</div>
```

### Real use: a dashboard

Important numbers get a wide tile, the others one column. Every tile shows its own class at the bottom.

#### dashboard with wide tiles

HTML:

```html
<!-- .card, .number and .bars are your own styles -->
<div class="grid grid-cols-2 md:grid-cols-4 grid-rows-fr gap-1">
  <div class="card col-span-2"><span>Revenue this month</span><span class="number">€ 48,200</span><code>.col-span-2</code></div>
  <div class="card"><span>Orders</span><span class="number">312</span><code>no span class</code></div>
  <div class="card"><span>Customers</span><span class="number">1,204</span><code>no span class</code></div>
  <div class="card col-span-2">
    <span>Sales per day</span>
    <span class="h-perc-2/5"></span>
    <span class="h-perc-1/2"></span>
    <span class="h-perc-4/5"></span>
    <span class="h-perc-3/5"></span>
    <code>.col-span-2</code>
  </div>
  <div class="card"><span>Open invoices</span><span class="number">18</span><code>no span class</code></div>
  <div class="card"><span>Returns</span><span class="number">4</span><code>no span class</code></div>
</div>
```

## Line Placement

Explicitly position items by start and end lines.

Grid lines are numbered from 1 (a four-column grid has lines 1 to 5; negative numbers count from the end). `.col-start-n` and `.col-end-n` pin an item to those lines; the end line is exclusive, so `start-0.5 end-1` covers columns 2 and 3. Mix with spans: `.col-start-2 .col-span-2`. Items placed explicitly are positioned first, the remaining ones fill the gaps.

| Class | CSS Output |
| --- | --- |
| `.col-start-{n}` | grid-column-start: n (1 to 13) |
| `.col-end-{n}` | grid-column-end: n (1 to 13) |
| `.col-start-auto` | auto |
| `.col-end-auto` | auto |

The numbers on top are the grid lines. The end line is not included: `.col-start-2 .col-end-4` covers columns 2 and 3.

#### col-start and col-end

HTML:

```html
<div class="grid-cols-4 grid">
  <span><b>1</b></span>
  <span><b>2</b></span>
  <span><b>3</b></span>
  <span><b>4</b><b>5</b></span>
</div>
<div class="grid gap-0.5">
  <div class="grid grid-cols-4 gap-0.5">
    <div class="col-start-2 col-end-4">
      <span>.col-start-2 .col-end-4<small>line 2 to line 4</small></span>
      <span>A</span>
    </div>
  </div>
  <div class="grid grid-cols-4 gap-0.5">
    <div class="col-start-3"><span>.col-start-3<small>starts at line 3</small></span><span>B</span></div>
  </div>
  <div class="grid grid-cols-4 gap-0.5">
    <div class="col-span-2"><span>.col-span-2<small>lines 1 to 3</small></span><span>C</span></div>
    <div class="col-start-4"><span>.col-start-4<small>line 4 to 5</small></span><span>D</span></div>
  </div>
</div>
<ul>
  <li><b>A</b><code>.col-start-2 .col-end-4</code><span>line 2 to line 4</span></li>
  <li><b>B</b><code>.col-start-3</code><span>starts at line 3</span></li>
  <li><b>C</b><code>.col-span-2</code><span>lines 1 to 3</span></li>
  <li><b>D</b><code>.col-start-4</code><span>line 4 to 5</span></li>
</ul>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`grid-column`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`column-span`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span) | ✓ 50 (earlier ◐ -webkit- 6) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 71 | ✓ 9 (earlier ◐ -webkit- 5.1) | ✓ 37 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 79 | ✓ 9 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 37 (earlier ◐ -webkit- 14) |
| [`grid-column-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-start) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-column-end`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-end) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_grid.scss`. See [MDN: grid-column](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column), [MDN: column-span](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span), [MDN: grid-column-start](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-start), [MDN: grid-column-end](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-end).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_grid.scss` | Classes documented on the Column Span page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Grid Columns](./grid-cols.md) · [Grid Rows](./grid-rows.md)
