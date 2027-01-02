# Flexbox & Grid

Source: https://omniacss.eu/docs/flex-grid/ (version 0.19.12)

Complete utility-class reference for CSS Flexbox and Grid layout.

Build responsive, one-dimensional (flex) or two-dimensional (grid) layouts without writing custom CSS. Every class is generated from SCSS variables and compiled into `omnia.css` (`@birdycom/omniacss`).

| Source File | Utilities Provided |
| --- | --- |
| `_flexbox.scss` | display flex, direction, wrap, basis, grow, shrink |
| `_grid.scss` | display grid, template cols/rows, col/row span |
| `_gap.scss` | gap, row-gap, column-gap, gap-x/gap-y aliases |

### Flex or grid?

The same eight items in a wrapping flex container and in a grid. Use flex for a row of things that may have their own size (buttons, tags, a toolbar). Use grid when items must line up in columns (cards, forms, dashboards).

#### flex or grid

HTML:

```html
<!-- Flex: one direction, items size themselves -->
<div class="flex flex-wrap gap-0.5">
  <div>Home</div><div>Customers</div><div>Orders</div><div>Invoices</div>
  <div>Products and stock</div><div>Reports</div><div>Settings</div><div>Help</div>
</div>

<!-- Grid: rows and columns, the container sizes the items -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-0.5">
  <div>Home</div><div>Customers</div><div>Orders</div><div>Invoices</div>
  <div>Products and stock</div><div>Reports</div><div>Settings</div><div>Help</div>
</div>
```

## All pages in this section

Every page of the Flex & Grid module, each with a small live example. Click a title to open the page.

Hatched = empty space in the container

[Display](./display.md)

`.flex`, `.grid` and `inline-*` make a container.

1

2

3

[Flex Direction](./direction.md)

`.flex-row-reverse`: the same items 1, 2, 3 now run from right to left.

1

2

3

[Flex Wrap](./wrap.md)

`.flex-wrap`: items that do not fit move to a new line.

Home

Customers

Orders

Invoices

Help

[Grow & Shrink](./grow-shrink.md)

`.flex-grow` on the middle item: it takes all the room that is left.

A

.flex-grow

C

[Flex Basis](./basis.md)

`.basis-perc-1/3` and `.basis-perc-2/3` set the start size of each item.

1/3

2/3

[Gap](./gap.md)

`.gap-1`: 1rem between rows and columns (the hatch).

1

2

3

4

5

6

[Grid Columns](./grid-cols.md)

`.grid-cols-4`: four equal columns, filled row by row.

1

2

3

4

5

6

7

8

[Column Span](./grid-col-span.md)

`.col-span-2` makes an item cover two of the three columns.

.col-span-2

2

3

.col-span-2

[Grid Rows](./grid-rows.md)

`.grid-rows-2` sets two rows; `.row-span-2` lets item 1 cover both.

1

2

3

4

5

[Grid Auto Flow](./grid-flow.md)

`.grid-flow-col`: items fill each column first.

1

2

3

4

5

6

## Further Reading

Connect with other layout systems.

[Alignment](../alignment/index.md) (justify-content, align-items, place-items) · [Spacing](../spacing/index.md) (margin & padding) · [Sizing](../sizing/index.md) (width, height, min/max)

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |
| [`flex-basis`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis) | ✓ 29 (earlier ◐ -webkit- 22) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`flex-direction`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`column-gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 3 | ✓ 11.1 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 11.1 |
| [`grid-column`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`column-span`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span) | ✓ 50 (earlier ◐ -webkit- 6) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 71 | ✓ 9 (earlier ◐ -webkit- 5.1) | ✓ 37 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 79 | ✓ 9 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 37 (earlier ◐ -webkit- 14) |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-auto-flow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-auto-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns) | ✓ 57 | ✓ 16 | ✓ 70 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 79 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-rows`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-row`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.
- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.
- flex-basis, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-basis, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.
- flex-direction, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-direction, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_flexbox.scss`, `_grid.scss`, `_gap.scss`. See [MDN: gap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap), [MDN: flex-basis](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis), [MDN: flex-direction](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction), [MDN: display](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Flexbox & Grid page |
| `src/scss/utilities/_grid.scss` | Classes documented on the Flexbox & Grid page |
| `src/scss/utilities/_gap.scss` | Classes documented on the Flexbox & Grid page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Display](./display.md) · [Flex Direction](./direction.md) · [Flex Wrap](./wrap.md)
