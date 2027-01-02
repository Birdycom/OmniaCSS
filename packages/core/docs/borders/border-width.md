# Border-width

Source: https://omniacss.eu/docs/borders/border-width (version 0.19.12)

**Border width** controls how thick the border is. Use `.border-none` to remove it, or `.border` (1px) up to `.border-12` (32px) for all sides. The same scale applies to one side (`.border-t`, `.border-b`, etc.), to horizontal or vertical pairs (`.border-h`, `.border-v`), or to combined sides (`.border-tl`, `.border-trl`, `.border-brl`, …). This section also includes **divider** classes: put `.divider-h` or `.divider-v` on a flex/grid parent to add lines between direct children. Always combine width with a style (e.g. `.border-solid`) and optionally a color. Values from `$bordersizes` and `$dividersizes` in `_variables_layout.scss`.

### Border-width — what it does

`border-width` sets how thick the border is. The size classes (`.border`, `.border-1` … `.border-12`) use rem so they scale with the font size; the side variants (`.border-t1`, `.border-h1`, …) set individual sides.

**When to use:** 1px lines for cards and inputs, thicker borders for emphasis, one-sided borders for dividers and accents.

**Gotchas:** Borders add to the element size unless `box-sizing: border-box` applies (it does by default in OmniaCSS); a border only shows with a style (`.border-solid`); to avoid layout shift on hover keep the same width and just change the color (or use an outline). See [MDN: border-width](https://developer.mozilla.org/en-US/docs/Web/CSS/border-width).

### CSS classes

All classes set `border-width`. Use `.border-none` or `.border` … `.border-12` for all sides; `.border-t*`, `.border-r*`, `.border-b*`, `.border-l*` for one side; `.border-h*`, `.border-v*` for horizontal or vertical; or combinations like `.border-tl*` (top and left), `.border-trl*` (top, right and left). Divider classes `.divider-h*` and `.divider-v*` apply a border between direct children (use on the parent only).

| Class | CSS |
| --- | --- |
| `.border-none` | border-width: 0 |
| `.border` | border-width: 0.0625rem (1px) |
| `.border-1` | border-width: 0.125rem (2px) |
| `.border-2` | border-width: 0.25rem (4px) |
| `.border-3` | border-width: 0.375rem (6px) |
| `.border-4` | border-width: 0.5rem (8px) |
| `.border-5` | border-width: 0.625rem (10px) |
| `.border-6` | border-width: 0.75rem (12px) |
| `.border-7` | border-width: 0.875rem (14px) |
| `.border-8` | border-width: 1rem (16px) |
| `.border-9` | border-width: 1.25rem (20px) |
| `.border-10` | border-width: 1.5rem (24px) |
| `.border-11` | border-width: 1.75rem (28px) |
| `.border-12` | border-width: 2rem (32px) |
| `.border-t` … `.border-t12` | top border only (1px … 32px) |
| `.border-r` … `.border-r12` | right border only (1px … 32px) |
| `.border-b` … `.border-b12` | bottom border only (1px … 32px) |
| `.border-l` … `.border-l12` | left border only (1px … 32px) |
| `.border-tl` … `.border-tl12` | top and left borders (1px … 32px) |
| `.border-tr` … `.border-tr12` | top and right borders (1px … 32px) |
| `.border-bl` … `.border-bl12` | bottom and left borders (1px … 32px) |
| `.border-br` … `.border-br12` | bottom and right borders (1px … 32px) |
| `.border-h` … `.border-h12` | top and bottom borders (1px … 32px) |
| `.border-v` … `.border-v12` | left and right borders (1px … 32px) |
| `.border-trl` … `.border-trl12` | top, right and left borders (1px … 32px) |
| `.border-brl` … `.border-brl12` | bottom, right and left borders (1px … 32px) |
| `.border-tbl` … `.border-tbl12` | top, bottom and left borders (1px … 32px) |
| `.border-trb` … `.border-trb12` | top, right and bottom borders (1px … 32px) |
| `.divider-h`, `.divider-h-none`, `.divider-h-1` … `.divider-h-12` | line between direct children: `border-bottom-width` on `> :not(:last-child)` (1px, 2px … 32px) |
| `.divider-v`, `.divider-v-none`, `.divider-v-1` … `.divider-v-12` | line between direct children: `border-inline-end-width` on `> :not(:last-child)` (1px, 2px … 32px) |

### The width scale

Every box has the same size and color; only the width class changes, so you can compare the steps. A border only shows with a style, so each box also has `.border-solid` and a color (`.border-teal-50`). `.border-none` (0) is left out because there is nothing to see.

Every number from `.border-1` to `.border-12` exists; the example shows the main steps. The side classes (`.border-t`, `.border-r12`, `.border-trl` …) and the dividers (`.divider-h-1`, `.divider-v-12`, `.divider-h-none` …) take the same numbers; without a number they are 1px.

#### border … border-12 (all four sides)

HTML:

```html
<div class="border border-solid border-teal-50 bg-teal-mix-10"><b>1px</b><small>0.0625rem</small></div>
<div class="border-1 border-solid border-teal-50 bg-teal-mix-10"><b>2px</b><small>0.125rem</small></div>
<div class="border-2 border-solid border-teal-50 bg-teal-mix-10"><b>4px</b><small>0.25rem</small></div>
<div class="border-4 border-solid border-teal-50 bg-teal-mix-10"><b>8px</b><small>0.5rem</small></div>
<div class="border-6 border-solid border-teal-50 bg-teal-mix-10"><b>12px</b><small>0.75rem</small></div>
<div class="border-8 border-solid border-teal-50 bg-teal-mix-10"><b>16px</b><small>1rem</small></div>
<div class="border-10 border-solid border-teal-50 bg-teal-mix-10"><b>24px</b><small>1.5rem</small></div>
<div class="border-12 border-solid border-teal-50 bg-teal-mix-10"><b>32px</b><small>2rem</small></div>
```

### One side

Add a side letter for one side only: `t` top, `r` right, `b` bottom, `l` left. The number is the same scale as above: `.border-t4` is an 8px top border. The light fill shows the rest of the box, so you can see which side has the border.

#### border-t4, border-r4, border-b4, border-l4

HTML:

```html
<div class="border-t4 border-solid border-teal-50 bg-teal-mix-10"><b>top</b><small>8px</small></div>
<div class="border-r4 border-solid border-teal-50 bg-teal-mix-10"><b>right</b><small>8px</small></div>
<div class="border-b4 border-solid border-teal-50 bg-teal-mix-10"><b>bottom</b><small>8px</small></div>
<div class="border-l4 border-solid border-teal-50 bg-teal-mix-10"><b>left</b><small>8px</small></div>
```

### Two or three sides

`h` means the two horizontal lines (top and bottom), `v` the two vertical lines (left and right). Letter pairs and triples name the sides that get a border. Each class sets all four widths at once, so `.border-t4 .border-l4` together do not add up: the last one in the stylesheet wins. Use `.border-tl4` instead.

#### border-h4, border-v4, border-tl4, border-br4, border-trl4, border-brl4, border-tbl4, border-trb4

HTML:

```html
<div class="border-h4 border-solid border-teal-50 bg-teal-mix-10"><b>top + bottom</b><small>8px</small></div>
<div class="border-v4 border-solid border-teal-50 bg-teal-mix-10"><b>left + right</b><small>8px</small></div>
<div class="border-tl4 border-solid border-teal-50 bg-teal-mix-10"><b>top + left</b><small>8px</small></div>
<div class="border-br4 border-solid border-teal-50 bg-teal-mix-10">
  <b>bottom + right</b>
  <small>8px</small>
</div>
<div class="border-trl4 border-solid border-teal-50 bg-teal-mix-10">
  <b>all but bottom</b>
  <small>8px</small>
</div>
<div class="border-brl4 border-solid border-teal-50 bg-teal-mix-10"><b>all but top</b><small>8px</small></div>
<div class="border-tbl4 border-solid border-teal-50 bg-teal-mix-10">
  <b>all but right</b>
  <small>8px</small>
</div>
<div class="border-trb4 border-solid border-teal-50 bg-teal-mix-10">
  <b>all but left</b>
  <small>8px</small>
</div>
```

### In practice: dividers and an accent line

Put `.divider-h` (between rows) or `.divider-v` (between columns) on the parent: every child except the last gets a line on its bottom or end side. The children still need a style on that side and no width elsewhere, so give them `.border-none .border-b-solid` (rows) or `.border-none .border-r-solid` (columns) plus a color. The callout on the right is a plain `.border-l4`.

#### divider-h, divider-v-1, border-l4

HTML:

```html
<style>
  .bd-panel { display: flex; flex-direction: column; border-radius: 12px; background: var(--oc-background); border: 1px solid var(--oc-border); overflow: hidden; }
  .bd-panel h4 { margin: 0px; padding: 0.85rem 1rem 0.4rem; font-size: 0.8rem; font-weight: 600; color: var(--oc-muted-foreground); }
  .bd-callout { padding: 1rem 1.25rem; border-radius: 0px 10px 10px 0px; color: var(--oc-foreground); font-size: 0.92rem; }
  .bd-callout strong { display: block; margin-block-end: 0.2rem; }
</style>
<div class="bd-panel">
  <h4>Account of Company 1</h4>
  <div class="divider-h">
    <div class="border-none border-b-solid border-gray-30 dark:border-gray-80">
      <span>Profile</span>
      <span>Customer 1</span>
    </div>
    <div class="border-none border-b-solid border-gray-30 dark:border-gray-80">
      <span>Email</span>
      <span>info@company1.example</span>
    </div>
    <div class="border-none border-b-solid border-gray-30 dark:border-gray-80">
      <span>Plan</span>
      <span>Business</span>
    </div>
    <div class="border-none border-b-solid border-gray-30 dark:border-gray-80">
      <span>Invoices</span>
      <span>12</span>
    </div>
  </div>
</div>
<div class="bd-panel">
  <h4>This month</h4>
  <div class="divider-v-1">
    <div class="border-none border-r-solid border-teal-50"><b>128</b><span>Orders</span></div>
    <div class="border-none border-r-solid border-teal-50"><b>42</b><span>Customers</span></div>
    <div class="border-none border-r-solid border-teal-50"><b>96%</b><span>On time</span></div>
  </div>
</div>
<div class="bd-callout border-l4 border-solid border-teal-50 bg-teal-mix-10">
  <strong>Tip</strong>
  A thick left border marks a note without boxing it in.
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 10.1 |
| [`border-bottom-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`border-inline-end-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width) | ✓ 69 | ✓ 79 | ✓ 41 (earlier ◐ 3) | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 (earlier ◐ 4) | ✓ 12.2 | ✓ 10.0 | ✓ 48 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The border-width and divider utilities come from `_borders_outlines.scss`; the maps `$bordersizes` and `$dividersizes` are defined in `_variables_layout.scss`. Classes: `.border-none`, `.border` … `.border-12`, per side (`.border-t*`, `.border-r*`, …), `.border-h*`, `.border-v*`, and `.divider-h*`, `.divider-v*` for lines between children.

### SCSS source (border-width)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | border-width (`$bordersizes`), divider (`$dividersizes`) |
| `src/scss/variables/_variables_layout.scss` | `$bordersizes`, `$dividersizes` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Colors](../colors/index.md) · [Border-style](./border-style.md) · [Border sides & images](./sides-images.md)
