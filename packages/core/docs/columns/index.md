# Multi-column Layout

Source: https://omniacss.eu/docs/columns/ (version 0.19.11)

Flow content into newspaper-style columns. Use `.cols-*` for a fixed number of columns or `.col-w-*` for an ideal column width; the gap utilities (`.gap-*`) set the space between them. The older `.columns-*` shorthand classes stay available. See [MDN: Multi-column layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_multicol_layout).

### Multi-column Layout — what it does

Multi-column layout flows one block of content into several columns, like a newspaper: the browser decides where each column breaks.

**When to use:** Long lists, tag clouds, short articles, link directories.

**Gotchas:** Columns balance their height by default (`.col-fill-balance`), so a fixed-height container fills the first column first only with `.col-fill-auto`; a heading can span all columns with `.col-span-all`; and content is read top to bottom per column, which is poor for long text on small screens. Prefer `.col-w-*` (a minimum width) over a fixed count so the number of columns adapts. See [MDN: columns](https://developer.mozilla.org/en-US/docs/Web/CSS/columns) and [MDN: column-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/column-rule).

### Column count

Fixed number of columns.

| Class | CSS |
| --- | --- |
| `.cols-1` | column-count: 1 |
| `.cols-2` | column-count: 2 |
| `.cols-3` | column-count: 3 |
| `.cols-4` | column-count: 4 |
| `.cols-5` | column-count: 5 |
| `.cols-6` | column-count: 6 |
| `.cols-auto` | column-count: auto |
| `.columns-1 … .columns-6` | columns: 1 … 6 (shorthand) |
| `.columns-3xs … .columns-lg` | columns: 16rem … 32rem (shorthand) |

### Column width

Ideal column width; the browser fits as many columns as there is room for.

| Class | CSS |
| --- | --- |
| `.col-w-auto` | column-width: auto |
| `.col-w-16` | column-width: 16rem |
| `.col-w-20` | column-width: 20rem |
| `.col-w-24` | column-width: 24rem |

### Column rule

A line between columns. Set a style and a width; the color defaults to the text color.

| Class | CSS |
| --- | --- |
| `.col-rule-none` | column-rule-style: none |
| `.col-rule-solid` | column-rule-style: solid |
| `.col-rule-dashed` | column-rule-style: dashed |
| `.col-rule-dotted` | column-rule-style: dotted |
| `.col-rule-1` | column-rule-width: 1px |
| `.col-rule-2` | column-rule-width: 2px |
| `.col-rule-4` | column-rule-width: 4px |
| `.col-rule-current` | column-rule-color: currentcolor |

One short article in three columns with a thin rule between them. The text runs down the first column, then continues at the top of the next. On a phone three columns get too narrow; the next example shows the better choice there.

#### Newspaper columns with a rule

HTML:

```html
<div class="cols-3 col-rule-solid col-rule-1">
  <div>Company 1 opens a second office this spring. The new building is close to the station, so most visitors can come by train. There is room for twelve desks, two meeting rooms and a small kitchen.</div>
  <div>Customers can visit from Monday to Friday, between nine and five. Please book a meeting room at least one day ahead. The old office stays open as well.</div>
  <div>Both offices share one phone number and one email address. If you are not sure which office to visit, ask us first and we will tell you which team works where.</div>
  <div>Parking is limited, so we suggest the train or a bike. There are bike racks next to the main door. Coffee and tea are free for every visitor.</div>
</div>
```

With `.col-w-16` you ask for columns of about 16rem and the browser decides how many fit. Drag the handle in the bottom-right corner of the box to make it narrower: at about 34rem the two columns become one. On a wide screen there would be three or more. No media queries needed.

#### Column width instead of count (drag the corner)

HTML:

```html
<div class="col-w-16">
  <div>Every column here is about 16rem wide. When the box gets narrower, a column drops off and the text reflows into the ones that are left.</div>
  <div>This keeps the lines at a comfortable length on every screen. Wide screens get more columns, a phone gets one.</div>
  <div>That is why a width is usually a better choice than a fixed count. The count only works well when you know how wide the box will be.</div>
</div>
```

### Column span & fill

Let a heading span all columns, and choose whether content is balanced across columns.

| Class | CSS |
| --- | --- |
| `.col-span-all` | column-span: all |
| `.col-span-none` | column-span: none |
| `.col-fill-auto` | column-fill: auto |
| `.col-fill-balance` | column-fill: balance |

The heading and the line under it carry `.col-span-all`, so they run across all three columns. The text after them starts a new set of columns below.

#### cols-3 + col-rule-solid + col-span-all

HTML:

```html
<div class="cols-3 col-rule-solid col-rule-1">
  <h4 class="col-span-all">New opening hours from 1 March</h4>
  <div class="col-span-all">The heading and this line span all three columns.</div>
  <div>From 1 March the shop opens one hour earlier, at eight. Many customers asked for this, so they can drop by on their way to work.</div>
  <div>On Saturday we now close at four instead of five. The help desk keeps its usual hours and still answers the phone until six.</div>
  <div>Orders placed before noon still leave the same day. Questions? Send us an email and we reply within one working day.</div>
</div>
```

### Column count: 2 to 6

Lists are where columns shine. The same shopping list of twelve items, in alphabetical order, with a different `.cols-*` class on each row. Read it top to bottom: A to C in the first column, and so on. `.cols-1` is a normal single list. On narrow screens the `.cols-5` and `.cols-6` examples show 3 columns.

#### cols-2, cols-3, cols-4, cols-5 and cols-6 on one list

HTML:

```html
<!-- the same twelve items in each list, Apples to Milk -->
<ul class="cols-2">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
  <li>Kiwis</li>
  <li>Lemons</li>
  <li>Milk</li>
</ul>
<ul class="cols-3">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
  <li>Kiwis</li>
  <li>Lemons</li>
  <li>Milk</li>
</ul>
<ul class="cols-4">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
  <li>Kiwis</li>
  <li>Lemons</li>
  <li>Milk</li>
</ul>
<ul class="cols-5">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
  <li>Kiwis</li>
  <li>Lemons</li>
  <li>Milk</li>
</ul>
<ul class="cols-6">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
  <li>Kiwis</li>
  <li>Lemons</li>
  <li>Milk</li>
</ul>
```

### Rule styles and widths

`.col-rule-*` classes combine a style and a width. The color follows the text color unless you set `column-rule-color` (here a muted theme color).

#### Solid, dashed and dotted column rules

HTML:

```html
<ul class="cols-3 col-rule-solid col-rule-1">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
</ul>
<ul class="cols-3 col-rule-dashed col-rule-2">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
</ul>
<ul class="cols-3 col-rule-dotted col-rule-4">
  <li>Apples</li>
  <li>Bread</li>
  <li>Cheese</li>
  <li>Dates</li>
  <li>Eggs</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Jam</li>
</ul>
```

### Fill: balance vs auto in a fixed-height box

Both dashed boxes are 9.5rem tall and hold the same seven steps in three columns. `.col-fill-balance` spreads the steps evenly; `.col-fill-auto` fills the first column to the bottom before it starts the next, so the third column stays empty.

#### col-fill-balance vs col-fill-auto

HTML:

```html
<ul class="cols-3 col-fill-balance">
  <li>Step 1</li>
  <li>Step 2</li>
  <li>Step 3</li>
  <li>Step 4</li>
  <li>Step 5</li>
  <li>Step 6</li>
  <li>Step 7</li>
</ul>
<ul class="cols-3 col-fill-auto">
  <li>Step 1</li>
  <li>Step 2</li>
  <li>Step 3</li>
  <li>Step 4</li>
  <li>Step 5</li>
  <li>Step 6</li>
  <li>Step 7</li>
</ul>
```

## Browser support

Multi-column layout is broadly supported; without support content simply flows in a single column.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`column-count`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-count) | ✓ 50 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 52 | ✓ 9 (earlier ◐ -webkit- 3) | ✓ 37 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 52 | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 37 (earlier ◐ -webkit- 14) |
| [`column-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width) | ✓ 50 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 50 | ✓ 9 (earlier ◐ -webkit- 3) | ✓ 11.1 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 50 (earlier ◐ -moz- 4) | ✓ 9 (earlier ◐ -webkit- 1) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 11.1 (earlier ◐ -webkit- 15) |
| [`column-rule`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule) | ✓ 50 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 52 | ✓ 9 (earlier ◐ -webkit- 3) | ✓ 11.1 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 52 (earlier ◐ -moz- 4) | ✓ 9 (earlier ◐ -webkit- 1) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 11.1 (earlier ◐ -webkit- 14) |
| [`column-span`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span) | ✓ 50 (earlier ◐ -webkit- 6) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 71 | ✓ 9 (earlier ◐ -webkit- 5.1) | ✓ 37 (earlier ◐ -webkit- 15) | ✓ 50 (earlier ◐ -webkit- 18) | ✓ 79 | ✓ 9 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 37 (earlier ◐ -webkit- 14) |
| [`column-fill`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-fill) | ✓ 50 | ✓ 12 | ✓ 52 | ✓ 9 (earlier ◐ -webkit- 8) | ✓ 37 | ✓ 50 | ✓ 52 | ✓ 9 (earlier ◐ -webkit- 8) | ✓ 5.0 | ✓ 37 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Column utilities come from `_layout_flow.scss` in `src/scss/utilities/`. Break control inside columns is on the [Fragmentation](../fragmentation/index.md) page. See [MDN: column-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/column-rule).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layout_flow.scss` | .columns-*, .cols-*, .col-w-*, .col-rule-*, .col-span-*, .col-fill-* |
| `src/scss/utilities/_gap.scss` | .gap-* (column gap) |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Fragmentation](../fragmentation/index.md) · [Gap](../flex-grid/gap.md) · [Layout flow](../layout/flow.md)
