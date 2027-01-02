# Grid Rows

Source: https://omniacss.eu/docs/flex-grid/grid-rows (version 0.19.11)

Define row tracks with `.grid-rows-{n}` and let items span rows with `.row-span-{n}`.

### Grid Rows — what it does

`.grid-rows-{n}` divides the grid into that many rows of equal height. Together with `.grid-flow-col` the items fill the grid column by column.

**When to use:** Lists that run from top to bottom and then continue in the next column.

**Gotchas:** The rows are equally tall, so one long item makes all rows higher.

### Template Rows

Rows are normally created automatically, so `.grid-rows-n` is only needed when you want a fixed number of equal-height rows, most often together with `.grid-flow-col` (fill columns first) or a container with a fixed height. Each row is `minmax(0, 1fr)`, so they divide the available height, which means the container needs a height of its own. See [MDN: grid-template-rows](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-rows).

| Class | Grid Template Rows |
| --- | --- |
| `.grid-rows-1 … .grid-rows-6` | repeat(n, minmax(0, 1fr)) |
| `.grid-rows-none` | grid-template-rows: none |
| `.grid-rows-subgrid` | grid-template-rows: subgrid |

Six items, a fixed height, and `.grid-flow-col` so the items fill each column from top to bottom before they start the next one.

#### grid-rows values

HTML:

```html
<div class="grid grid-rows-2 grid-flow-col gap-0.5 h-14"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div><div>Item 5</div><div>Item 6</div></div>
<div class="grid grid-rows-3 grid-flow-col gap-0.5 h-14"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div><div>Item 5</div><div>Item 6</div></div>
<div class="grid grid-rows-4 grid-flow-col gap-0.5 h-14"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div><div>Item 5</div><div>Item 6</div></div>
```

### Real use: a page shell

A layout with a side menu, header, content and footer in one grid. `.row-span-full` only works when the rows are defined, which `.grid-rows-6` does here.

#### page shell with grid-rows-6

HTML:

```html
<div class="grid grid-cols-4 grid-rows-6 gap-0.5 h-22">
  <div class="row-span-full">Menu<small>.row-span-full</small></div>
  <div class="col-span-3">Header<small>.col-span-3</small></div>
  <div class="col-span-3 row-span-4">Content<small>.col-span-3 .row-span-4</small></div>
  <div class="col-span-3">Footer<small>.col-span-3</small></div>
</div>
```

### Row Spanning

`row-span-n` stretches an item over n rows. Combined with a column flow this creates sidebar-and-content shapes without nesting.

| Class | Span Amount |
| --- | --- |
| `.row-span-1 … .row-span-6` | grid-row: span n / span n (1 to 6) |
| `.row-span-full` | grid-row: 1 / -1 (all rows defined with `.grid-rows-*`; without them it covers only one row) |

#### row-span values

HTML:

```html
<div class="grid grid-cols-3 gap-0.5">
  <div class="row-span-3">Tall<small>.row-span-3</small></div>
  <div class="row-span-2">Medium<small>.row-span-2</small></div>
  <div>1 row</div> <div>1 row</div> <div>1 row</div> <div>1 row</div>
</div>
```

### Subgrid rows

Cards of different content length normally have misaligned headers and footers. Let each card span three parent rows and use `.grid-rows-subgrid`: the title, body and footer rows are then shared, so all footers line up. The cards keep the parent's row gap. Subgrid is supported in all current browsers; older ones show the cards without alignment. See [MDN: subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-rows).

#### card alignment with subgrid

HTML:

```html
<!-- Without subgrid: each card stacks its own content -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-1">
  <article class="card flex flex-col gap-0.5">
    <strong>Product 1</strong>
    <span>Short text.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 24.00</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
  <article class="card flex flex-col gap-0.5">
    <strong>Product 2 with a much longer name</strong>
    <span>This one has a longer description that takes three or four lines in a narrow card.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 39.50</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
  <article class="card flex flex-col gap-0.5">
    <strong>Product 3</strong>
    <span>A description of medium length.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 12.90</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
</div>

<!-- With subgrid: the three cards share three rows -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-1">
  <article class="card grid grid-rows-subgrid row-span-3">
    <strong>Product 1</strong>
    <span>Short text.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 24.00</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
  <article class="card grid grid-rows-subgrid row-span-3">
    <strong>Product 2 with a much longer name</strong>
    <span>This one has a longer description that takes three or four lines in a narrow card.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 39.50</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
  <article class="card grid grid-rows-subgrid row-span-3">
    <strong>Product 3</strong>
    <span>A description of medium length.</span>
    <span class="flex gap-0.5 align-items-center justify-between">
      <span>€ 12.90</span>
      <button type="button" class="oc-btn oc-btn--secondary">Add</button>
    </span>
  </article>
</div>
<!-- .card is your own style (border, padding, radius) -->
```

## Line Placement

Explicitly position items by start and end row lines.

Like columns, rows are addressed by grid line number. `.row-start-2 .row-end-4` covers rows 2 and 3. Explicit placement can overlap other items: later items paint on top. Use it for hero layouts, overlays and captions on images.

| Class | CSS Output |
| --- | --- |
| `.row-start-{n}` | grid-row-start: n (1 to 7, or auto) |
| `.row-end-{n}` | grid-row-end: n (1 to 7, or auto) |

#### row-start and row-end

HTML:

```html
<div class="grid grid-cols-3 grid-rows-3 gap-0.5">
  <div class="row-start-2 row-end-4">Rows 2, 3<small>.row-start-2</small><small>.row-end-4</small></div>
  <div>Cell</div>
  <div>Cell</div>
  <div>Cell</div>
  <div class="col-span-full row-span-full"></div>
  <div class="col-span-full row-start-3">Spring collection<small>.row-start-3</small></div>
</div>

<figure class="grid grid-rows-3">
  <img class="col-span-full row-span-full" src="spring.jpg" alt="Spring collection">
  <figcaption class="col-span-full row-start-3">Spring collection</figcaption>
</figure>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`grid-template-rows`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-row`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-row-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-start) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-row-end`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-end) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_grid.scss`. See [MDN: grid-template-rows](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows), [MDN: grid-row](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row), [MDN: grid-row-start](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-start), [MDN: grid-row-end](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-end).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_grid.scss` | Classes documented on the Grid Rows page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Column Span](./grid-col-span.md) · [Auto Flow](./grid-flow.md)
