# Grid Auto Flow

Source: https://omniacss.eu/docs/flex-grid/grid-flow (version 0.19.11)

Control the auto-placement algorithm for items in a grid using `.grid-flow-{type}`.

### Grid Auto Flow — what it does

Auto-placement puts every item in the next free cell. `row` (default) fills rows left to right, `col` fills columns top to bottom (you then set the number of rows with `.grid-rows-n`). By default the cursor never moves back, so a wide item that does not fit leaves a hole. `dense` lets later, smaller items backfill those holes. Gotcha: dense packing changes the visual order but not the DOM order, which hurts keyboard and screen reader users, so avoid it for content that has a meaning in sequence (use it for galleries and tiles). See [MDN: grid-auto-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-flow).

**When to use:** Fill a grid column by column, or fill the holes that wide items leave.

**Gotchas:** `dense` can show items in another order than the HTML, which confuses people who use Tab.

| Class | Placement Algorithm |
| --- | --- |
| `.grid-flow-row` | Fill each row in turn (default) |
| `.grid-flow-col` | Fill each column in turn |
| `.grid-flow-dense` | grid-auto-flow: dense (same as row dense) |
| `.grid-flow-row-dense` | Row-based dense packing |
| `.grid-flow-col-dense` | Col-based dense packing |

### Row flow: holes versus dense

Items 1, 2 and 5 span two of the three columns. The hatched cell is a hole that the default flow leaves behind.

#### grid-flow-row and row-dense

HTML:

```html
<!-- Default: holes stay -->
<div class="grid grid-cols-3 grid-flow-row gap-0.5">
  <div class="col-span-2">Item 1<small>.col-span-2</small></div>
  <div class="col-span-2">Item 2<small>.col-span-2</small></div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div class="col-span-2">Item 5<small>.col-span-2</small></div>
  <div>Item 6</div>
</div>

<!-- Dense: later items fill the holes -->
<div class="grid grid-cols-3 grid-flow-row-dense gap-0.5">
  <div class="col-span-2">Item 1<small>.col-span-2</small></div>
  <div class="col-span-2">Item 2<small>.col-span-2</small></div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div class="col-span-2">Item 5<small>.col-span-2</small></div>
  <div>Item 6</div>
</div>
```

### Column flow

With `.grid-flow-col` the items go down first. There are three rows; Items 1 and 2 span two of them. `.grid-cols-fr` makes the columns that are created equally wide.

#### grid-flow-col and col-dense

HTML:

```html
<div class="grid grid-rows-3 grid-flow-col grid-cols-fr gap-0.5 h-13">
  <div class="row-span-2">Item 1<small>.row-span-2</small></div>
  <div class="row-span-2">Item 2<small>.row-span-2</small></div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
</div>

<div class="grid grid-rows-3 grid-flow-col-dense grid-cols-fr gap-0.5 h-13">
  <div class="row-span-2">Item 1<small>.row-span-2</small></div>
  <div class="row-span-2">Item 2<small>.row-span-2</small></div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
</div>
```

### Real use: a photo wall

Dense packing is made for galleries and tile walls, where the order does not matter. Compare the holes in the first wall with the second one.

#### photo wall with dense packing

HTML:

```html
<!-- Without dense: holes at the end of a row -->
<div class="grid grid-cols-4 grid-flow-row gap-0.5">
  <div>Photo 1</div>
  <div class="col-span-2 row-span-2">Photo 2<small>.col-span-2 .row-span-2</small></div>
  <div>Photo 3</div>
  <div class="col-span-2">Photo 4<small>.col-span-2</small></div>
  <div>Photo 5</div>
  <div class="col-span-2">Photo 6<small>.col-span-2</small></div>
  <div>Photo 7</div>
  <div>Photo 8</div>
  <div>Photo 9</div>
  <div class="col-span-2">Photo 10<small>.col-span-2</small></div>
</div>

<!-- With dense: smaller photos fill the holes -->
<div class="grid grid-cols-4 grid-flow-dense gap-0.5">
  <div>Photo 1</div>
  <div class="col-span-2 row-span-2">Photo 2<small>.col-span-2 .row-span-2</small></div>
  <div>Photo 3</div>
  <div class="col-span-2">Photo 4<small>.col-span-2</small></div>
  <div>Photo 5</div>
  <div class="col-span-2">Photo 6<small>.col-span-2</small></div>
  <div>Photo 7</div>
  <div>Photo 8</div>
  <div>Photo 9</div>
  <div class="col-span-2">Photo 10<small>.col-span-2</small></div>
</div>
```

## Auto Sizing

Control the size of implicitly created grid tracks.

Tracks that you did not define (for example the columns created by `.grid-flow-col`) are _implicit_. These classes set `grid-auto-columns` / `grid-auto-rows` for them: `auto` sizes by content and stretches into free space, `fr` makes equal shares (`minmax(0, 1fr)`), `min` / `max` hug the smallest or largest content. See [MDN: grid-auto-columns](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-columns).

| Class | CSS Output |
| --- | --- |
| `.grid-cols-auto` | grid-auto-columns: auto |
| `.grid-rows-auto` | grid-auto-rows: auto |
| `.grid-cols-fr` | grid-auto-columns: minmax(0, 1fr) |
| `.grid-rows-fr` | grid-auto-rows: minmax(0, 1fr) |
| `.grid-cols-min` | grid-auto-columns: min-content |
| `.grid-cols-max` | grid-auto-columns: max-content |
| `.grid-rows-min` | grid-auto-rows: min-content |
| `.grid-rows-max` | grid-auto-rows: max-content |

Three items in a row of implicit columns. Only the class for the column size changes.

#### implicit column sizing

HTML:

```html
<div class="grid grid-flow-col grid-cols-auto gap-0.5"><div>Short</div><div>A longer label</div><div>Mid</div></div>
<div class="grid grid-flow-col grid-cols-fr gap-0.5"><div>Short</div><div>A longer label</div><div>Mid</div></div>
<div class="grid grid-flow-col grid-cols-min gap-0.5"><div>Short</div><div>A longer label</div><div>Mid</div></div>
<div class="grid grid-flow-col grid-cols-max gap-0.5"><div>Short</div><div>A longer label</div><div>Mid</div></div>
```

### Masonry / grid-lanes (experimental)

A native masonry layout (items packed in lanes without row alignment) is being standardised as `display: grid-lanes` (earlier drafts: `grid-template-rows: masonry`). It is available behind a flag or in preview builds only, so there is no OmniaCSS class yet. Use it as progressive enhancement over a normal grid, and check [MDN: Masonry layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Masonry) for the current status.

```css
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); gap: 1rem; }

/* Experimental: only where supported */
@supports (display: grid-lanes) {
  .gallery { display: grid-lanes; }
}
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`grid-auto-flow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-auto-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns) | ✓ 57 | ✓ 16 | ✓ 70 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 79 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-auto-rows`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows) | ✓ 57 | ✓ 16 | ✓ 70 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 79 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_grid.scss`. See [MDN: grid-auto-flow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow), [MDN: grid-auto-columns](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns), [MDN: grid-auto-rows](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_grid.scss` | Classes documented on the Grid Auto Flow page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Grid Rows](./grid-rows.md)
