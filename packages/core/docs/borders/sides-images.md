# Border Sides & Images

Source: https://omniacss.eu/docs/borders/sides-images (version 0.19.12)

Style each side of a border separately, use logical sides that follow the writing direction, round single corners and paint borders with images or gradients (`border-image`). Widths per side (`.border-t*`) and radius presets (`.round-*`) are on the [Border-width](./border-width.md) and [Border-radius](./border-radius.md) pages. See [MDN: border-image](https://developer.mozilla.org/en-US/docs/Web/CSS/border-image).

### Border Sides & Images — what it does

This page covers the less common border tools: per-side style and color, logical sides (`border-s-*` follow the writing direction, so they flip in right-to-left languages), rounded corners per corner and per logical corner, and `border-image` for gradient or striped borders.

**When to use:** Callouts with an accent side, RTL-ready designs, gradient borders.

**Gotchas:** `border-image` ignores `border-radius` (use a background gradient on a padded wrapper for rounded gradient borders); logical properties need a consistent `dir`; and per-side colors meet at diagonal joins. See [MDN: border-image](https://developer.mozilla.org/en-US/docs/Web/CSS/border-image) and [MDN: border-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/border-inline-start).

### Per-side style & color

Style and color for one side (`t`, `r`, `b`, `l`), widths for a pair of sides (`x`, `y`), and a one-class line helper.

| Class | CSS |
| --- | --- |
| `.border-{t\|r\|b\|l}-{solid\|dashed\|dotted\|double\|none}` | border-{side}-style: {style} |
| `.border-{t\|r\|b\|l}-current` | border-{side}-color: currentcolor |
| `.border-{t\|r\|b\|l}-transparent` | border-{side}-color: transparent |
| `.border-{t\|r\|b\|l}-line` | border-{side}: 1px solid currentcolor |
| `.border-x-{0\|1\|2\|4\|8}` | border-left-width + border-right-width: {n}px |
| `.border-y-{0\|1\|2\|4\|8}` | border-top-width + border-bottom-width: {n}px |

Each box has an 8px solid border in one color (`.border-4 .border-solid`); one extra class changes the style of a single side. Per-side classes only change that side, so you can combine several of them.

Per side you can also set the color: `.border-t-current` and `.border-t-transparent` work like `.border-current` and `.border-transparent` on the [Border Color](./border-color.md) page, for one side. The logical classes (`.border-s-*`, `.border-e-*`, `.border-bs-*`, `.border-be-*`) follow the writing direction; see the RTL example below.

#### per-side styles

HTML:

```html
<div class="border-4 border-solid border-t-dashed border-forestgreen-50 bg-forestgreen-mix-10">
  <b>top dashed</b>
  <small>others solid</small>
</div>
<div class="border-4 border-solid border-r-double border-forestgreen-50 bg-forestgreen-mix-10">
  <b>right double</b>
  <small>others solid</small>
</div>
<div class="border-4 border-solid border-b-dotted border-forestgreen-50 bg-forestgreen-mix-10">
  <b>bottom dotted</b>
  <small>others solid</small>
</div>
<div class="border-4 border-solid border-l-none border-forestgreen-50 bg-forestgreen-mix-10">
  <b>no left side</b>
  <small>others solid</small>
</div>
```

### Two sides at once

`.border-x-*` sets the left and right width, `.border-y-*` the top and bottom width (0, 1, 2, 4 or 8 px). Set the other pair to 0, because a border style without a width falls back to the browser default (3px).

#### border-x-8, border-y-8

HTML:

```html
<div class="border-solid border-x-8 border-y-0 border-forestgreen-50 bg-forestgreen-mix-10">
  <b>left + right</b>
  <small>8px</small>
</div>
<div class="border-solid border-y-8 border-x-0 border-forestgreen-50 bg-forestgreen-mix-10">
  <b>top + bottom</b>
  <small>8px</small>
</div>
```

### In practice: lines in a table

`.border-{side}-line` draws a 1px solid line in the current text color, with a single class. Here the header row gets `.border-b-line` and the total row `.border-t-line`; the line follows the text color in light and dark mode.

#### border-b-line and border-t-line in a table

HTML:

```html
<table>
  <thead>
    <tr>
      <th class="border-b-line">Product</th>
      <th class="border-b-line">Qty</th>
      <th class="border-b-line">Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€ 98.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€ 24.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td>4</td>
      <td>€ 36.00</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td class="border-t-line">Total for Customer 1</td>
      <td class="border-t-line"></td>
      <td class="border-t-line">€ 158.50</td>
    </tr>
  </tfoot>
</table>
```

### Logical borders

`s`/`e` = inline start/end (left/right in left-to-right text, swapped in right-to-left text), `bs`/`be` = block start/end (top/bottom in horizontal text). Both boxes below use exactly the same classes; only the text direction differs.

| Class | CSS |
| --- | --- |
| `.border-{s\|e\|bs\|be}-{0\|1\|2\|4}` | border-{inline\|block}-{start\|end}-width: {n}px |
| `.border-{s\|e\|bs\|be}-line` | border-{logical side}: 1px solid currentcolor |
| `.border-{s\|e\|bs\|be}-{solid\|dashed\|current}` | logical side style / color |
| `.border-inline-{0\|1\|2\|4} / .border-block-{0\|1\|2\|4}` | border-inline-width / border-block-width |
| `.border-inline-line / .border-block-line` | border-inline / border-block: 1px solid currentcolor |

#### border-s-4 in LTR and RTL

HTML:

```html
<div class="dir-ltr border-s-4 border-s-solid border-purple-40 bg-purple-mix-10">
  <b>Left to right</b>
  The bar is on the start side: the left.
</div>
<div class="dir-rtl border-s-4 border-s-solid border-purple-40 bg-purple-mix-10">
  <b>Right to left</b>
  The same classes put the bar on the right
</div>
```

### Per-corner & logical radius

Round a single corner. Unlike the `.round-tl*` classes on the [Border-radius](./border-radius.md) page, these set one corner property each, so you can combine them. Logical corners: `ss` start-start, `se` start-end, `es` end-start, `ee` end-end; the last box is right-to-left, so start-start is the top-right corner.

| Class | CSS |
| --- | --- |
| `.radius-{tl\|tr\|bl\|br}-{none\|sm\|md\|lg\|full}` | border-{corner}-radius: 0 \| .25rem \| .5rem \| 1rem \| 9999px |
| `.round-{ss\|se\|es\|ee}-{none\|sm\|md\|lg\|full}` | border-{start\|end}-{start\|end}-radius |

#### radius-tl-lg, radius-br-full, radius-tr-lg + radius-bl-lg, round-ss-lg + round-ee-lg

HTML:

```html
<div class="radius-tl-lg border-2 border-solid border-forestgreen-50 bg-forestgreen-mix-10">
  <b>top-left 1rem</b>
</div>
<div class="radius-br-full border-2 border-solid border-forestgreen-50 bg-forestgreen-mix-10">
  <b>bottom-right full</b>
</div>
<div class="radius-tr-lg radius-bl-lg border-2 border-solid border-forestgreen-50 bg-forestgreen-mix-10">
  <b>two corners</b>
</div>
<div class="round-ss-lg round-ee-lg dir-rtl border-2 border-solid border-forestgreen-50 bg-forestgreen-mix-10">
  <b>start-start + end-end</b>
  <small>in RTL</small>
</div>
```

### Border image

Paint the border with an image instead of a color. The image here is a CSS gradient, built from the `.from-*`/`.to-*` stops of [Gradients](../gradients/index.md): in this one example the gradient is the subject, not decoration. The element needs a border width and style. Note the third box: `border-image` ignores `border-radius`, so the corners stay square.

| Class | CSS |
| --- | --- |
| `.border-image-none` | border-image: none |
| `.border-image-gradient` | border-image-source: linear-gradient(135deg, from, to); slice: 1 |
| `.border-image-stripes` | border-image-source: repeating-linear-gradient(45deg, …); slice: 1 |
| `.border-image-slice-{1\|fill}` | border-image-slice: 1 \| 1 fill |
| `.border-image-repeat-{stretch\|repeat\|round\|space}` | border-image-repeat |
| `.border-image-width-{1\|auto}` | border-image-width |
| `.border-image-outset-{0\|1\|2}` | border-image-outset: 0 \| .25rem \| .5rem |

#### border-image-gradient, border-image-stripes

HTML:

```html
<div class="border-6 border-solid border-image-gradient from-magenta to-blue">
  <b>gradient</b>
  <small>magenta to blue</small>
</div>
<div class="border-6 border-solid border-image-stripes from-yellow to-black">
  <b>stripes</b>
  <small>yellow and black</small>
</div>
<div class="border-6 border-solid border-image-gradient from-magenta to-blue round-12">
  <b>.round-12 added</b>
  <small>corners stay square</small>
</div>
```

The modifier classes change how the border image is drawn. `.border-image-repeat-*` and `.border-image-width-*` have no example: with the built-in gradients every value looks the same; they only matter for a border image made from a picture with a pattern at its edges.

#### border-image-outset-2, border-image-slice-fill, border-image-none

HTML:

```html
<div class="border-6 border-solid border-image-gradient border-image-outset-2 from-magenta to-blue outline-1 outline-dashed outline-gray-50">
  <b>outset</b>
  <small>0.5rem outside</small>
</div>
<div class="border-6 border-solid border-image-gradient border-image-slice-fill from-indigo to-blue text-white">
  <b>fill</b>
  <span>the gradient fills the box</span>
</div>
<div class="border-6 border-solid border-forestgreen-50 border-image-gradient md:border-image-none from-magenta to-blue">
  <b>none</b>
  <small>from 50rem up: the plain border</small>
</div>
```

## Browser support

Per-side and logical borders and border-image are broadly supported.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-top-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`border-inline-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start) | ✓ 69 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |
| [`border-block`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`border-start-start-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius) | ✓ 89 | ✓ 89 | ✓ 66 | ✓ 15 | ✓ 75 | ✓ 89 | ✓ 66 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`border-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image) | ✓ 16 (earlier ◐ -webkit- 7) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 15 (earlier ◐ -moz- 3.5) | ✓ 6 (earlier ◐ -webkit- 3) | ✓ 11 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 15 (earlier ◐ -moz- 4) | ✓ 6 (earlier ◐ -webkit- 2) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 11 |
| [`border-image-repeat`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat) | ✓ 15 | ✓ 12 | ✓ 15 | ✓ 6 | ✓ 15 | ✓ 18 | ✓ 15 | ✓ 9.3 | ✓ 1.0 | ✓ 14 |

Notes:

- border-top-style, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-top-style was solid. This has been fixed in Firefox 50.
- border-top-style, Firefox Android: Before Firefox for Android 50, border styles of rounded corners (with border-radius) were always rendered as if border-top-style was solid. This has been fixed in Firefox for Android 50.
- border-image, Chrome: Before Chrome 112, a border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).
- border-image, Edge: Before Edge 112, a border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).
- border-image, Firefox: Small SVGs are incorrectly stretched, because percentages in border-image-slice are computed to integers instead of floats (bug 1284797).; Until Firefox 47, SVGs without viewport were not sliced correctly (bug 619500).; From Firefox 48 until Firefox 49, SVGs without viewport are displayed the same as SVGs with viewport, but if the slices are not exactly 50%, they are incorrectly stretched (bug 1264809).; Until Firefox 57, an issue persisted for SVGs without viewport when e10s was disabled (bug 1290782).
- border-image, Opera: Before Opera 98, a border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).
- border-image, Chrome Android: Before Chrome Android 112, a border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).
- border-image, Firefox Android: Small SVGs are incorrectly stretched, because percentages in border-image-slice are computed to integers instead of floats (bug 1284797).; Until Firefox for Android 47, SVGs without viewport were not sliced correctly (bug 619500).; From Firefox for Android 48 until Firefox for Android 49, SVGs without viewport are displayed the same as SVGs with viewport, but if the slices are not exactly 50%, they are incorrectly stretched (bug 1264809).; Until Firefox for Android 57, an issue persisted for SVGs without viewport when e10s was disabled (bug 1290782).
- border-image, Samsung Internet: Before Samsung Browser 23.0, a border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).
- border-image, Opera Android: A border image's absolute or percentage length width may not take precedence over a narrower border-width (bug 40541033).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_borders_extended.scss`; widths, colors and radius presets from `_borders_outlines.scss`. See [MDN: border-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/border-inline-start).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_extended.scss` | per-side style/color/line, axis widths, logical borders, per-corner & logical radius, border-image |
| `src/scss/utilities/_borders_outlines.scss` | .border-*, .round-*, .outline-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Border-width](./border-width.md) · [Border-radius](./border-radius.md) · [Gradients](../gradients/index.md)
