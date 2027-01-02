# Fragmentation

Source: https://omniacss.eu/docs/fragmentation/ (version 0.19.10)

### Fragmentation — what it does

Control how content breaks across pages (print) and columns: force or avoid breaks, keep a minimum number of lines together with `orphans`/`widows`, and decide how backgrounds and borders behave on a broken box with `box-decoration-break`. See [MDN: CSS fragmentation](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fragmentation).

**When to use:** A table row or card that must not be cut in two when somebody prints the page.

**Gotchas:** Break properties only work in multi-column layouts and paged media, not in normal flow.

### Break before

Break behaviour before the element. **What:** `break-before` asks the browser to start a new page, column or region before this element (`page`, `column`) or to avoid a break (`avoid`). **When:** print stylesheets (each chapter on a new page) and multi-column layouts (a heading that starts a column). **Gotcha:** breaks are requests; the page-related values only matter when printing or in paged media. More: [MDN: break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/break-before).

| Class | CSS |
| --- | --- |
| `.break-before-auto` | break-before: auto |
| `.break-before-avoid` | break-before: avoid |
| `.break-before-all` | break-before: all |
| `.break-before-page` | break-before: page |
| `.break-before-column` | break-before: column |
| `.break-before-avoid-page` | break-before: avoid-page |
| `.break-before-avoid-column` | break-before: avoid-column |
| `.break-before-left` | break-before: left |
| `.break-before-right` | break-before: right |

### Break after

Break behaviour after the element. **When:** force a page break after a cover or keep a caption with the figure before it. More: [MDN: break-after](https://developer.mozilla.org/en-US/docs/Web/CSS/break-after).

| Class | CSS |
| --- | --- |
| `.break-after-auto` | break-after: auto |
| `.break-after-avoid` | break-after: avoid |
| `.break-after-all` | break-after: all |
| `.break-after-page` | break-after: page |
| `.break-after-column` | break-after: column |
| `.break-after-avoid-page` | break-after: avoid-page |
| `.break-after-avoid-column` | break-after: avoid-column |
| `.break-after-left` | break-after: left |
| `.break-after-right` | break-after: right |

### Break inside

Prevent a card or figure from being split across columns or pages. **Gotcha:** `avoid` only works when the box fits in one fragment; a box taller than a page is split anyway. In multi-column layouts add `.break-inside-avoid` to every card, or they get cut in the middle. More: [MDN: break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside).

| Class | CSS |
| --- | --- |
| `.break-inside-auto` | break-inside: auto |
| `.break-inside-avoid` | break-inside: avoid |
| `.break-inside-avoid-page` | break-inside: avoid-page |
| `.break-inside-avoid-column` | break-inside: avoid-column |

#### break-inside-auto, break-inside-avoid

HTML:

```html
<div class="break-inside-auto mb-1 p-1 round-2 bg-vividblue-90 text-white">Card 1: a short card.</div>
<div class="break-inside-auto mb-1 p-1 round-2 bg-forestgreen-60 text-white">Card 2: a longer card. Customer 1 ordered Product 1 on Monday. Company 1 packed it on Tuesday and the parcel arrived on Thursday.</div>
<div class="break-inside-auto mb-1 p-1 round-2 bg-orange-95 text-white">Card 3: a short card.</div>
<div class="break-inside-avoid mb-1 p-1 round-2 bg-vividblue-90 text-white">Card 1: a short card.</div>
<div class="break-inside-avoid mb-1 p-1 round-2 bg-forestgreen-60 text-white">Card 2: a longer card. Customer 1 ordered Product 1 on Monday. Company 1 packed it on Tuesday and the parcel arrived on Thursday.</div>
<div class="break-inside-avoid mb-1 p-1 round-2 bg-orange-95 text-white">Card 3: a short card.</div>
```

In columns, `.break-before-column` starts an element at the top of a new column; `.break-after-column` does the same for what follows it, and the `avoid` values keep two elements together. The `page`, `left`, `right` and `avoid-page` values only work when printing, and `all` only with nested fragments, so they have no example.

#### break-before-column

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support column breaks (
  <code>break-before: column</code>
  ): Chapter 2 stays where it falls.
</div>
<div class="font-bold">Chapter 1</div>
<div class="mb-1">Customer 1 ordered Product 1 on Monday.</div>
<div class="font-bold text-teal-70 dark:text-teal-30">Chapter 2</div>
<div class="mb-1">The parcel left on Tuesday.</div>
<div>It arrived on Thursday.</div>
<div class="font-bold">Chapter 1</div>
<div class="mb-1">Customer 1 ordered Product 1 on Monday.</div>
<div class="font-bold break-before-column text-teal-70 dark:text-teal-30">Chapter 2</div>
<div class="mb-1">The parcel left on Tuesday.</div>
<div>It arrived on Thursday.</div>
```

### Orphans & widows

Minimum number of lines left at the bottom (`orphans`) or carried to the top (`widows`) of a page or column. **When:** body text in print or columns, to avoid a single stranded line (a "widow" or "orphan"). Values of 2 or 3 are typical. More: [MDN: orphans](https://developer.mozilla.org/en-US/docs/Web/CSS/orphans).

| Class | CSS |
| --- | --- |
| `.orphans-1 … .orphans-4` | orphans: 1 … 4 |
| `.widows-1 … .widows-4` | widows: 1 … 4 |

`.widows-*` sets the least number of lines at the top of the next column or page, `.orphans-*` at the bottom of the previous one. No example here: Chrome already balances the lines of a short text over the columns, so in a small box every value looks the same. The difference shows in long text over several columns and when printing.

### Box decoration break

`slice` renders a broken box as one continuous box; `clone` gives every fragment its own padding, border and radius. `.box-decoration-*` are the long names, `.decoration-*` the short aliases. **When:** inline highlights that wrap over several lines (a `<mark>` or a tag with padding and a radius) look much better with `clone`. More: [MDN: box-decoration-break](https://developer.mozilla.org/en-US/docs/Web/CSS/box-decoration-break).

| Class | CSS |
| --- | --- |
| `.decoration-slice` | box-decoration-break: slice |
| `.decoration-clone` | box-decoration-break: clone |
| `.box-decoration-slice` | box-decoration-break: slice |
| `.box-decoration-clone` | box-decoration-break: clone |

The same highlighted text wraps over several lines in both cards. Look at the ends of each line: cut off (slice) or rounded with padding (clone).

#### decoration-slice vs decoration-clone

HTML:

```html
<span class="decoration-slice round-2 text-white bg-vividblue-90">Slice: one box broken over several lines of text, so the rounded corners only show at the very start and the very end</span>
<span class="decoration-clone round-2 text-white bg-teal-70">Clone: each line gets its own padding and radius, as if every line were a separate box</span>
<!-- .box-decoration-slice and .box-decoration-clone are the same classes with the long name -->
```

## Browser support

Break, orphans and widows are hints: browsers that do not support a value use their default breaking. Autoprefixer adds the `-webkit-` prefix for box-decoration-break.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`break-before`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before) | ✓ 50 | ✓ 12 | ✓ 65 | ✓ 10 | ✓ 37 | ✓ 50 | ✓ 65 | ✓ 10 | ✓ 5.0 | ✓ 37 |
| [`break-after`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after) | ✓ 50 | ✓ 12 | ✓ 65 | ✓ 10 | ✓ 37 | ✓ 50 | ✓ 65 | ✓ 10 | ✓ 5.0 | ✓ 37 |
| [`break-inside`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside) | ✓ 50 | ✓ 12 | ✓ 65 | ✓ 10 | ✓ 37 | ✓ 50 | ✓ 65 | ✓ 10 | ✓ 5.0 | ✓ 37 |
| [`orphans`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/orphans) | ✓ 25 | ✓ 12 | ✕ | ✓ 1.3 | ✓ 9.2 | ✓ 25 | ✕ | ✓ 1 | ✓ 1.5 | ✓ 14 |
| [`widows`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/widows) | ✓ 25 | ✓ 12 | ✕ | ✓ 1.3 | ✓ 9.2 | ✓ 25 | ✕ | ✓ 1 | ✓ 1.5 | ✓ 14 |
| [`box-decoration-break`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break) | ✓ 130 (earlier ◐ -webkit- 22) | ✓ 130 (earlier ◐ -webkit- 79) | ✓ 32 | ◐ 7 | ✓ 115 (earlier ◐ -webkit- 15) | ✓ 130 (earlier ◐ -webkit- 25) | ✓ 32 | ◐ 7 | ✓ 28.0 (earlier ◐ -webkit- 1.5) | ✓ 86 (earlier ◐ -webkit- 14) |

Notes:

- box-decoration-break, Safari: with -webkit- prefix; This property is only supported for inline elements.
- box-decoration-break, Safari iOS: with -webkit- prefix; This property is only supported for inline elements.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Fragmentation utilities come from `_layout_flow.scss` in `src/scss/utilities/`. See [MDN: break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside) and [MDN: box-decoration-break](https://developer.mozilla.org/en-US/docs/Web/CSS/box-decoration-break).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layout_flow.scss` | .break-before-*, .break-after-*, .break-inside-*, .orphans-*, .widows-*, .box-decoration-*, .decoration-slice/clone |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Columns](../columns/index.md) · [Layout flow](../layout/flow.md) · [Generated content](../generated-content/index.md)
