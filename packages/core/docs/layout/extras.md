# Layout Extras

Source: https://omniacss.eu/docs/layout/extras (version 0.18.1)

Properties that complete the layout families: the `inset` shorthand, logical min/max sizes, `flex-flow`, named grid areas, `margin-trim`, logical overflow/overscroll/scroll spacing, safe-area padding for notched phones, `zoom`, `all`, mask shorthands and print pages. See [MDN: inset](https://developer.mozilla.org/en-US/docs/Web/CSS/inset).

**What it covers:** smaller layout properties that do not fit elsewhere: `inset` (offsets for positioned elements), `flex-flow` and named grid areas, logical overflow/scroll properties, safe areas for notched screens, `zoom`, and `mask` for fading content. **When to use:** reach for the logical (`-inline`/`-block`) variants when you need RTL-ready layouts, and for `mask-fade-*` when a gradient fade is nicer than a hard clip. **Gotchas:** `inset` only has an effect on positioned elements; `zoom` is non-standard in older browsers and changes layout size; masks hide content visually but not from assistive tech. See [MDN: inset](https://developer.mozilla.org/en-US/docs/Web/CSS/inset) and [MDN: mask](https://developer.mozilla.org/en-US/docs/Web/CSS/mask).

### Inset & logical sizes

Values: `0`, `1` (.25rem), `2` (.5rem), `4` (1rem), `8` (2rem), `auto`, `full` (100%).

| Class | CSS |
| --- | --- |
| `.inset-{n}` | inset: {value} |
| `.inset-x-{n} / .inset-y-{n}` | left + right / top + bottom |
| `.inset-bs-{n} / .inset-be-{n}` | inset-block-start / inset-block-end |
| `.min-inline-{0\|full\|fit\|min\|max} / .min-block-*` | min-inline-size / min-block-size |
| `.max-inline-{full\|fit\|min\|max\|none} / .max-block-*` | max-inline-size / max-block-size |

The blue card is `.relative`; the orange layer inside it is `.absolute` and stretched with an `inset-*` class. Compare how far the layer stays from the card edges.

#### relative + absolute inset-2

HTML:

```html
<div class="relative"><div class="absolute inset-0">.inset-0</div></div>
<div class="relative"><div class="absolute inset-2">.inset-2</div></div>
<div class="relative"><div class="absolute inset-4">.inset-4</div></div>
```

The logical classes follow the writing direction. `.inset-bs-*` and `.inset-be-*` place a box at the block start and end (top and bottom in horizontal text); `.max-inline-*` and `.min-inline-*` limit the width the same way, and `.min-block-*` / `.max-block-*` the height.

#### inset-bs-0, inset-be-0, max-inline-fit, max-inline-min

HTML:

```html
<div class="relative">
  <div class="absolute inset-x-0 inset-bs-0">inset-bs-0</div>   <!-- top -->
</div>
<div class="relative">
  <div class="absolute inset-x-0 inset-be-0">inset-be-0</div>   <!-- bottom -->
</div>

<div class="max-inline-fit">Customer 1 ordered two boxes on Monday.</div>
<div class="max-inline-min">Customer 1 ordered two boxes on Monday.</div>
```

### Flex flow & grid areas

`flex-flow` sets direction and wrapping at once. Named grid areas give readable layouts: put `.grid-areas-holy-grail` on the grid and `.area-*` on the children.

| Class | CSS |
| --- | --- |
| `.flex-flow-{row\|row-wrap\|col\|col-wrap\|row-reverse-wrap}` | flex-flow |
| `.grid-areas-holy-grail` | grid-template-areas: "header header" "sidebar main" "footer footer"; grid-template-columns: minmax(10rem, 1fr) 3fr |
| `.grid-areas-stack` | grid-template-areas: "header" "main" "sidebar" "footer" |
| `.grid-areas-none / .grid-template-none / .grid-none` | reset grid templates |
| `.area-{header\|sidebar\|main\|footer\|auto\|full}` | grid-area |
| `.margin-trim-{none\|block\|inline\|block-start\|block-end\|inline-start\|inline-end}` | margin-trim |

`.flex-flow-*` sets the direction and the wrapping in one class. The stages have a fixed height, so you see where a row wraps and a column stops.

#### flex-flow-row-wrap, flex-flow-col, flex-flow-row-reverse-wrap

HTML:

```html
<div class="flex flex-flow-row-wrap gap-0.5">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
<div class="flex flex-flow-col gap-0.5">
  <div>1</div><div>2</div><div>3</div>
</div>
<div class="flex flex-flow-row-reverse-wrap gap-0.5">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
```

Below, the same four areas twice: once with `.grid-areas-holy-grail`, once with `.grid-areas-stack` for a phone. `.area-full` stretches an item over the whole grid, `.area-auto` and `.grid-areas-none` undo the named areas. `.margin-trim-*` has its own example below.

#### grid-areas-holy-grail: a page skeleton from four class names

HTML:

```html
<div class="grid grid-areas-holy-grail">
  <div class="area-header bg-vividblue-90"><b>Header</b><span>.area-header</span></div>
  <div class="area-sidebar bg-teal-70">
    <b>Sidebar</b>
    <span>.area-sidebar</span>
    <ul>
      <li>Orders</li>
      <li>Customers</li>
      <li>Products</li>
    </ul>
  </div>
  <div class="area-main bg-slateblue-70">
    <b>Main</b>
    <span>.area-main</span>
    <span>Customer 1 placed Order 1 on Monday. The main area takes the wide column and grows with its content.</span>
  </div>
  <div class="area-footer bg-chocolate-80"><b>Footer</b><span>.area-footer</span></div>
</div>
<!-- the class sets grid-template-areas and grid-template-columns: minmax(10rem, 1fr) 3fr -->

<!-- Same HTML, one column: header, main, sidebar, footer -->
<div class="grid grid-areas-stack">
  <div class="area-header bg-vividblue-90"><b>Header</b><span>.area-header</span></div>
  <div class="area-sidebar bg-teal-70"><b>Sidebar</b><span>.area-sidebar</span></div>
  <div class="area-main bg-slateblue-70"><b>Main</b><span>.area-main</span></div>
  <div class="area-footer bg-chocolate-80"><b>Footer</b><span>.area-footer</span></div>
</div>
```

#### Margin trim

`margin-trim` removes the margin of the first and last child where it touches the container, so a card no longer needs `:first-child` / `:last-child` tricks. `.margin-trim-block` trims both ends, `.margin-trim-block-start` / `-block-end` / `-inline-start` / `-inline-end` trim one side. Safari 16.4+ and Chrome 155+; other browsers keep the margins, so the layout stays the same, only with more space.

#### margin-trim-block-start vs. none

HTML:

```html
<div class="margin-trim-none p-1 border border-solid border-gray-30 round-2">
  <p class="mt-1">Order 1 for Customer 1 is packed.</p>
  <p class="mt-1">The parcel leaves on Monday.</p>
</div>

<div class="margin-trim-block-start p-1 border border-solid border-gray-30 round-2">
  <p class="mt-1">Order 1 for Customer 1 is packed.</p>
  <p class="mt-1">The parcel leaves on Monday.</p>
</div>
```

### Logical overflow, overscroll & scroll spacing

Inline/block versions of overflow, overscroll-behavior and scroll-margin/padding. Values for spacing: `0`, `2`, `4`, `8`.

| Class | CSS |
| --- | --- |
| `.overflow-{inline\|block}-{auto\|hidden\|clip\|visible\|scroll}` | overflow-inline / overflow-block |
| `.overflow-clip-margin-{0\|2\|4\|content}` | overflow-clip-margin |
| `.overscroll-{inline\|block}-{auto\|contain\|none}` | overscroll-behavior-inline / -block |
| `.scroll-m-inline-{n} / .scroll-m-block-{n}` | scroll-margin-inline / -block |
| `.scroll-{ms\|me\|mbs\|mbe}-{n}` | scroll-margin-{inline\|block}-{start\|end} |
| `.scroll-p-inline-{n} / .scroll-p-block-{n}` | scroll-padding-inline / -block |
| `.scroll-{ps\|pe\|pbs\|pbe}-{n}` | scroll-padding-{inline\|block}-{start\|end} |

`.overflow-clip-margin-*` lets content that is cut off with `.overflow-clip` paint a little past the edge. Compare how far the blue bar reaches outside the dashed frame.

#### overflow-clip, overflow-clip-margin-2, overflow-clip-margin-4

HTML:

```html
<style>
  .frame { width: 9rem; height: 4.5rem; border: 2px dashed; }
  .frame > div { width: 13rem; }
</style>
<div class="frame overflow-clip"><div>This bar is wider and taller than the dashed frame. It is cut off near the edge.</div></div>
<div class="frame overflow-clip overflow-clip-margin-2"><div>This bar is wider and taller than the dashed frame. It is cut off near the edge.</div></div>
<div class="frame overflow-clip overflow-clip-margin-4"><div>This bar is wider and taller than the dashed frame. It is cut off near the edge.</div></div>
```

No example for the other groups in this table, and why: `.overflow-inline-*` and `.overflow-block-*` only work in Firefox. `.overscroll-inline-*` and `.overscroll-block-*` do the same as `.overscroll-contain` on the [Overflow](./overflow.md) page, for one axis only. The scroll margin and padding classes only show when the browser scrolls to an element, with scroll snap or a jump link; see [Scroll Snap](../scroll-snap/index.md).

### Safe areas, zoom, container & reset

Safe-area padding keeps content clear of notches (add `viewport-fit=cover` to the viewport meta). `.all-*` resets every property of an element.

| Class | CSS |
| --- | --- |
| `.p-safe / .pt-safe / .pb-safe / .pl-safe / .pr-safe` | padding: env(safe-area-inset-*) |
| `.mb-safe` | margin-bottom: env(safe-area-inset-bottom) |
| `.h-screen-safe` | height: 100dvh minus top/bottom safe areas |
| `.zoom-{50\|75\|100\|125\|150}` | zoom: {n}% |
| `.cq-{card\|main\|sidebar}` | container: {name} / inline-size |
| `.all-{initial\|inherit\|unset\|revert\|revert-layer\|revert-rule}` | all |
| `.empty-cells-{show\|hide}` | empty-cells |
| `.image-orientation-{from-image\|none}` | image-orientation |
| `.bg-pos-x-{left\|center\|right\|0\|50\|100}` | background-position-x |
| `.bg-pos-y-{top\|center\|bottom\|0\|50\|100}` | background-position-y |

The same small card three times. `zoom` scales everything inside it, text, padding and borders, and unlike `transform: scale()` the card also takes up more or less room in the layout.

#### zoom-75, zoom-125

HTML:

```html
<div class="zoom-75"><b>Product 1</b><span>Company 1</span><i>€24.00</i></div>
<b>Product 1</b>
<span>Company 1</span>
<i>€24.00</i>
<div class="zoom-125"><b>Product 1</b><span>Company 1</span><i>€24.00</i></div>
```

`.zoom-50`, `.zoom-100` and `.zoom-150` work the same way.

`.all-*` resets every property of an element at once. `.all-revert-rule` (new in 2026) gives every property the value it would have without this rule, a step finer than `revert-layer`. Here the same styled button three times.

#### all-unset, all-revert

HTML:

```html
<!-- .btn is your own button style; OmniaCSS must load after it, so the all-* class wins -->
<button type="button" class="btn">Save</button>
<!-- all-unset also removes the focus ring: give it back for keyboard users -->
<button type="button" class="btn all-unset focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Save</button>
<button type="button" class="btn all-revert">Save</button>
```

`.empty-cells-*` decides whether an empty table cell still gets its border and background. It only works with `border-separate`.

#### empty-cells-show, empty-cells-hide

HTML:

```html
<!-- only works with border-separate -->
<table class="border-separate empty-cells-show">
  <tr><td>Product 1</td><td>2</td></tr>
  <tr><td>Product 2</td><td></td></tr>
</table>
<table class="border-separate empty-cells-hide">
  <tr><td>Product 1</td><td>2</td></tr>
  <tr><td>Product 2</td><td></td></tr>
</table>
<!-- cell border in this demo: td { border: 2px solid var(--color-teal-70); } -->
```

`.bg-pos-x-*` and `.bg-pos-y-*` set one axis of the background position and leave the other one alone. Without them the dot sits in the top-left corner.

#### bg-pos-x-right, bg-pos-y-bottom, bg-pos-x-50 bg-pos-y-0

HTML:

```html
<style>
  .dot { height: 8rem; background-image: radial-gradient(circle, var(--color-vividblue-90) 0 45%, transparent 47%); background-size: 2.5rem 2.5rem; }
</style>
<div class="dot bg-no-repeat bg-pos-x-right"></div>
<div class="dot bg-no-repeat bg-pos-y-bottom"></div>
<div class="dot bg-no-repeat bg-pos-x-50 bg-pos-y-0"></div>
```

No example for the other groups in this table, and why: the safe-area classes (`.p-safe`, `.mb-safe`, `.h-screen-safe` …) only add space on a phone with a notch or a home bar; on a desktop the value is 0. `.cq-card`, `.cq-main` and `.cq-sidebar` name a container; see [Container Queries](../container-queries/index.md). `.image-orientation-*` only matters for a photo with rotation data from a camera.

### Mask shorthand, print pages & SVG geometry

Fade content out with a mask, print a section on a landscape page, and size SVG shapes with CSS geometry properties.

| Class | CSS |
| --- | --- |
| `.mask-reset` | mask: none |
| `.mask-fade-{b\|r\|x}` | mask: linear-gradient(…) — fade to transparent |
| `.mask-ring` | mask-image: radial-gradient(farthest-side, transparent calc(100% - w), black …): only an outer band of w = --oc-mask-ring (0.75rem) stays visible |
| `.mask-ring-sm` · `.mask-ring-lg` | --oc-mask-ring: 0.3rem / 1.5rem (a thin outline ring, a thick donut) |
| `.page-{auto\|landscape\|a4}` | page (with @page landscape { size: landscape } and @page a4 { size: A4 portrait; margin: 15mm }) |
| `.print-hidden` | @media print { display: none } |
| `.print-only` | @media screen { display: none } |
| `.print-light` | @media print { color-scheme: light } |
| `.anchor-try-most-height-flip` | position-try: most-height flip-block, flip-inline |
| `.cx-{0\|25\|50\|100} / .cy-* / .x-* / .y-*` | cx / cy / x / y |
| `.r-{25\|50} / .rx-{0\|4} / .ry-{0\|4}` | r / rx / ry |
| `.d-none` | display: none (the other d- classes: see [Display](./display.md#d-aliases)) |

Both boxes cut off the same long text at the same height. Without a mask the last line is chopped in half; `.mask-fade-b` fades the bottom 40% out, which tells the reader there is more.

#### mask-fade-b

HTML:

```html
<!-- the same text twice, cut off at the same height -->
<p class="overflow-hidden h-7.5">Customer 1 ordered two boxes on Monday. Company 1 packed them on Tuesday …</p>
<p class="overflow-hidden mask-fade-b h-7.5">Customer 1 ordered two boxes on Monday. Company 1 packed them on Tuesday …</p>
```

`.mask-fade-r` and `.mask-fade-x` fade a row out at the sides, for example a strip of chips that scrolls sideways. `.mask-reset` removes a mask again.

#### mask-fade-r, mask-fade-x, mask-reset

HTML:

```html
<div class="flex gap-0.5 overflow-hidden mask-fade-r">
  <span>Orders</span><span>Customers</span><span>Products</span><span>Invoices</span><span>Reports</span><span>Settings</span>
</div>
<div class="flex gap-0.5 overflow-hidden mask-fade-x">
  <span>Orders</span><span>Customers</span><span>Products</span><span>Invoices</span><span>Reports</span><span>Settings</span>
</div>
<!-- mask-reset undoes a mask, here from the md breakpoint (50rem) up -->
<div class="flex gap-0.5 overflow-hidden mask-fade-x md:mask-reset">
  <span>Orders</span><span>Customers</span><span>Products</span><span>Invoices</span><span>Reports</span><span>Settings</span>
</div>
```

`.mask-ring` keeps only an outer band of the element visible, so any background becomes a ring: a conic gradient turns into a spinner (with `.animate-spin`), a flat color into a thin outline. `--oc-mask-ring` sets the width of the band (0.75rem); `.mask-ring-sm` (0.3rem) and `.mask-ring-lg` (1.5rem) set it for you.

#### mask-ring

HTML:

```html
<div class="w-6 h-6 round-full bg-conic from-transparent from-pos-10 to-teal mask-ring animate-spin" role="img" aria-label="Loading"></div>
<div class="w-6 h-6 round-full bg-teal-70 mask-ring mask-ring-sm"></div>
<div class="w-6 h-6 round-full bg-conic from-magenta to-indigo mask-ring mask-ring-lg"></div>
```

The SVG geometry classes set the position and size of a shape from CSS, in percent of the SVG, so the shape follows the size of the SVG. `.d-none` hides a shape (`display: none`).

#### cx-25, cx-50 with r-25, and x-25 y-25 rx-4

HTML:

```html
<svg width="100%" height="128">
  <circle class="cx-25 cy-50 r-25"></circle>
</svg>
<svg width="100%" height="128">
  <circle class="cx-50 cy-50 r-25"></circle>
</svg>
<svg width="100%" height="128">
  <rect class="x-25 y-25 rx-4" width="50%" height="50%"></rect>
</svg>
```

### Print: what goes on paper

For a report or a letter from a screen app. `.print-hidden` leaves an element off the paper (the toolbar with the print button here), `.print-only` appears only on paper (the line with the company name), `.print-light` prints in the light colors also when the screen is dark, and `.page-a4` puts the element on an A4 page with a 15mm margin. Add `.print-exact` to keep the background colors, and `.break-inside-avoid` on rows or cards that must not break over two pages. Press the button (or Ctrl+P) and look at this example in the print preview.

#### print-hidden, print-only, print-light, page-a4

HTML:

```html
<article class="page-a4 print-light print-exact p-1 round-theme border border-solid border-border gap-0.7 grid text-foreground bg-card">
  <div class="print-hidden gap-0.5 flex justify-flex-end">
    <button type="button" class="oc-btn oc-btn--outline oc-btn--sm">Print this page</button>
  </div>
  <p class="print-only m-0 font-semibold">Company 1 · Report of Route 1</p>
  <h4 class="m-0">Results, 8 November 2026</h4>
  <table class="oc-table">
    <thead><tr><th>Team</th><th>Points</th></tr></thead>
    <tbody>
      <tr class="break-inside-avoid"><td>Team 1</td><td>420</td></tr>
      <tr class="break-inside-avoid"><td>Team 2</td><td>380</td></tr>
    </tbody>
  </table>
</article>
```

No example for the last two groups: `.page-landscape` only works when printing (the section prints on a landscape sheet), and `.anchor-try-most-height-flip` belongs with anchor positioning, where it picks the fallback position with the most room.

## Browser support

Inset, flex-flow, grid areas, logical properties and safe areas are broadly supported. `margin-trim` and `overflow-inline/block` are newer and ignored where unsupported.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`min-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 7.0 | ✓ 43 |
| [`flex-flow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`grid-template-areas`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`margin-trim`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim) | ✓ 155 | ✓ 155 | ✕ | ✓ 16.4 | ✓ 139 | ✓ 155 | ✕ | ✓ 16.4 | ✕ | ✕ |
| [`overflow-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline) | ✓ 135 | ✓ 135 | ✓ 69 | ✓ 26 | ✓ 120 | ✓ 135 | ✓ 79 | ✓ 26 | ✓ 29.0 | ✓ 89 |
| [`overflow-clip-margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin) | ◐ 90 | ◐ 90 | ✓ 102 | ✕ | ◐ 76 | ◐ 90 | ✓ 102 | ✕ | ◐ 15.0 | ◐ 64 |
| [`overscroll-behavior-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline) | ✓ 144 | ✓ 144 | ✓ 150 | ◐ 16 | ✓ 128 | ✓ 144 | ✓ 150 | ◐ 16 | ◐ 12.0 | ✓ 95 |
| [`scroll-margin-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 15 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 15 | ✓ 10.0 | ✓ 48 |
| [`zoom`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/zoom) | ✓ 1 | ✓ 12 | ✓ 126 | ✓ 3.1 | ✓ 15 | ✓ 18 | ✓ 126 | ✓ 3 | ✓ 1.0 | ✓ 14 |
| [`all`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/all) | ✓ 37 | ✓ 79 | ✓ 27 | ✓ 9.1 | ✓ 24 | ✓ 37 | ✓ 27 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |
| [`mask`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.1) | ✓ 106 (earlier ◐ -webkit- 15) | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`page`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page) | ✓ 85 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 71 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 14.0 | ✓ 60 |

Notes:

- overflow-clip-margin, Chrome: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Edge: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Chrome Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Samsung Internet: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overscroll-behavior-inline, Safari: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.
- overscroll-behavior-inline, Safari iOS: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.
- overscroll-behavior-inline, Samsung Internet: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.
- zoom, Firefox: Before Firefox 131, SVG elements are not zoomed properly. See bug 1905023 and bug 878346.
- zoom, Firefox Android: Before Firefox for Android 131, SVG elements are not zoomed properly. See bug 1905023 and bug 878346.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.7 (2026-10-22).

## Source & Further Reading

These utilities come from `_layout_extras.scss` in `src/scss/utilities/`. See [MDN: grid-template-areas](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas) and [MDN: env()](https://developer.mozilla.org/en-US/docs/Web/CSS/env).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layout_extras.scss` | inset, logical sizes, flex-flow, grid areas, margin-trim, overflow/overscroll/scroll axes, safe areas, zoom, container, all, empty-cells, image-orientation, bg position axes, mask, page, SVG geometry |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Layout flow](./flow.md) · [Writing modes](../writing-modes/index.md) · [Grid columns](../flex-grid/grid-cols.md)
