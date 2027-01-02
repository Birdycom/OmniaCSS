# Writing Modes & Logical Properties

Source: https://omniacss.eu/docs/writing-modes/ (version 0.19.10)

Control the direction in which text flows (`writing-mode`, `direction`) and use **logical** inset and sizing utilities that follow that flow. In a right-to-left page `.start-0` sticks to the right edge automatically. See [MDN: Logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values).

### Writing Modes & Logical Properties — what it does

The writing mode sets the direction of the lines: from left to right, or from top to bottom as in Japanese or on a narrow label.

**When to use:** Japanese and Chinese text, or a label along the side of a table.

**Gotchas:** Width and height keep their meaning, but start and end turn along with the text.

### Writing mode

Horizontal or vertical text flow. The older `.writingmode-*` classes from `_text.scss` stay available. **What:** `writing-mode` sets the direction in which lines are laid out and in which blocks stack; everything that is "logical" (inline-size, margin-inline, inset-inline-start) follows it. **When:** vertical labels in tables and charts, East Asian typography, sideways rotated headings without `transform`. **Gotcha:** `sideways-*` is newer than `vertical-*`, and a vertical box needs an explicit block size to avoid collapsing. More: [MDN: writing-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/writing-mode).

| Class | CSS |
| --- | --- |
| `.write-horizontal` | writing-mode: horizontal-tb |
| `.write-vertical-rl` | writing-mode: vertical-rl |
| `.write-vertical-lr` | writing-mode: vertical-lr |
| `.write-sideways-rl` | writing-mode: sideways-rl |
| `.write-sideways-lr` | writing-mode: sideways-lr |

The same two lines of text in each card; only the writing mode changes. Follow the direction in which the lines run and where the second line goes.

#### write-horizontal, write-vertical-rl, write-sideways-lr

HTML:

```html
<!-- The colored card look (padding, color, small line) is page CSS; the classes do the writing mode -->
<div class="write-horizontal">Order 1 shipped<small>Customer 1, Company 1</small></div>
<div class="write-vertical-rl">Order 1 shipped<small>Customer 1, Company 1</small></div>
<div class="write-sideways-lr">Order 1 shipped<small>Customer 1, Company 1</small></div>
```

### Direction

Base direction for text and inline layout. Prefer the HTML `dir` attribute for real content; use these classes for isolated components. **Gotcha:** the `direction` property alone does not change the document language; the `dir` attribute does both and is also read by assistive technology and bidi algorithms. More: [MDN: direction](https://developer.mozilla.org/en-US/docs/Web/CSS/direction).

| Class | CSS |
| --- | --- |
| `.dir-ltr` | direction: ltr |
| `.dir-rtl` | direction: rtl |

### Text orientation

Orientation of characters in a vertical writing mode. **When:** `mixed` keeps Latin text sideways while CJK stays upright; `upright` stacks Latin letters upright, useful for short codes and abbreviations. More: [MDN: text-orientation](https://developer.mozilla.org/en-US/docs/Web/CSS/text-orientation).

| Class | CSS |
| --- | --- |
| `.text-orient-mixed` | text-orientation: mixed |
| `.text-orient-upright` | text-orientation: upright |
| `.text-orient-sideways` | text-orientation: sideways |

All three boxes use `.write-vertical-rl`; only the `text-orient` class changes. Compare the Latin letters with the Japanese characters.

#### write-vertical-rl + text-orient-*

HTML:

```html
<div class="write-vertical-rl text-orient-mixed">日本語 Omnia 2026</div>
<div class="write-vertical-rl text-orient-upright">日本語 Omnia 2026</div>
<div class="write-vertical-rl text-orient-sideways">日本語 Omnia 2026</div>
```

### Unicode bidi

Fine-grained control over bidirectional text, e.g. user-generated names inside a sentence in another direction. **Gotcha:** `isolate` is the safe default for user-generated content: it prevents a right-to-left name from reordering the punctuation around it. More: [MDN: unicode-bidi](https://developer.mozilla.org/en-US/docs/Web/CSS/unicode-bidi).

| Class | CSS |
| --- | --- |
| `.bidi-normal` | unicode-bidi: normal |
| `.bidi-embed` | unicode-bidi: embed |
| `.bidi-isolate` | unicode-bidi: isolate |
| `.bidi-override` | unicode-bidi: bidi-override |
| `.bidi-isolate-override` | unicode-bidi: isolate-override |
| `.bidi-plaintext` | unicode-bidi: plaintext |

Top row: a customer name in Hebrew (חברה 1, "Company 1") inside an English sentence, as it could come from a form. Watch where ": 3 orders" ends up. Middle row: right-to-left text with and without override. Bottom row: the same Hebrew-first sentence, once with the page direction and once with `.bidi-plaintext`, which lets the text itself decide its direction. `.bidi-embed` and `.bidi-isolate-override` are the older and the combined forms of these and look the same here.

#### bidi-normal, bidi-isolate, bidi-override, bidi-plaintext

HTML:

```html
<div>Customer <span class="bidi-normal">חברה 1</span>: 3 orders</div>
<div>Customer <span class="bidi-isolate">חברה 1</span>: 3 orders</div>

<div class="dir-rtl">Order 1042</div>
<div class="dir-rtl bidi-override">Order 1042</div>

<div class="bidi-normal">חברה 1 ships today!</div>
<div class="bidi-plaintext">חברה 1 ships today!</div>
```

### Logical inset

Position utilities that follow the writing direction. Values: `auto`, `0`, `0.2` (0.25rem), `0.5` (0.5rem), `1` (1rem), `2` (2rem) and every other step of the padding scale up to `10`, `full` (100%). **When:** any component that must work in left-to-right and right-to-left layouts (badges, close buttons, drawers): `inset-inline-start` flips automatically where `left` would not. More: [MDN: inset-inline-start](https://developer.mozilla.org/en-US/docs/Web/CSS/inset-inline-start).

| Class | CSS |
| --- | --- |
| `.start-{n}` | inset-inline-start: {value} |
| `.end-{n}` | inset-inline-end: {value} |
| `.inset-inline-{n}` | inset-inline: {value} |
| `.inset-block-{n}` | inset-block: {value} |

Both panels hold a badge with the same classes. Watch on which side the badge ends up when the direction changes.

#### start-0.2 in LTR and RTL

HTML:

```html
<div class="dir-ltr relative">
  <span class="absolute start-0.2 top-0.2">New</span>
  <strong>Product 1</strong> <span>Left to right: start is the left side</span>
</div>
<div class="dir-rtl relative">
  <span class="absolute start-0.2 top-0.2">New</span>
  <strong>Product 1</strong> <span>Right to left: start is the right side</span>
</div>
```

### Logical sizing

`inline-size` is the width in horizontal text and the height in vertical text; `block-size` is the other axis. **Gotcha:** mixing physical (`width`) and logical (`block-size`) sizes in one component works, but switch the whole component to logical values if you plan to support vertical text. More: [MDN: inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

| Class | CSS |
| --- | --- |
| `.inline-size-auto` | inline-size: auto |
| `.inline-size-full` | inline-size: 100% |
| `.inline-size-fit` | inline-size: fit-content |
| `.inline-size-min` | inline-size: min-content |
| `.inline-size-max` | inline-size: max-content |
| `.block-size-auto` | block-size: auto |
| `.block-size-full` | block-size: 100% |
| `.block-size-fit` | block-size: fit-content |
| `.block-size-min` | block-size: min-content |
| `.block-size-max` | block-size: max-content |
| `.max-inline-size-prose` | max-inline-size: 65ch |
| `.max-inline-size-full` | max-inline-size: 100% |

The colored box is the element; the hatched area is the room it leaves free. The top four tiles are normal horizontal text, where inline size is the width. In the bottom two the box is vertical text: now `.inline-size-full` fills the height and `.block-size-full` fills the width.

#### inline-size-fit, min, max, full and block-size-full in vertical text

HTML:

```html
<div class="inline-size-fit">Free delivery on every order from Company 1 this week</div>
<div class="inline-size-min">Free delivery on every order from Company 1 this week</div>
<div class="inline-size-max">Free delivery on every order from Company 1 this week</div>
<div class="inline-size-full">Free delivery on every order from Company 1 this week</div>

<!-- In vertical text the axes swap (the parent is 9rem high) -->
<div class="write-vertical-rl inline-size-full">Free delivery</div>
<div class="write-vertical-rl block-size-full">Free delivery</div>
```

### Logical properties — reference

Physical properties and their logical equivalent, with the OmniaCSS class family that sets them.

| Physical | Logical property | OmniaCSS class |
| --- | --- | --- |
| margin-top | margin-block-start | `.m-block-start-*` |
| margin-bottom | margin-block-end | `.m-block-end-*` |
| margin-left | margin-inline-start | `.m-inline-start-*` |
| margin-right | margin-inline-end | `.m-inline-end-*` |
| padding-top | padding-block-start | `.p-block-start-*` |
| padding-bottom | padding-block-end | `.p-block-end-*` |
| padding-left | padding-inline-start | `.p-inline-start-*` |
| padding-right | padding-inline-end | `.p-inline-end-*` |
| left | inset-inline-start | `.start-*` |
| right | inset-inline-end | `.end-*` |
| top + bottom | inset-block | `.inset-block-*` |
| width | inline-size | `.inline-size-*` |
| height | block-size | `.block-size-*` |
| float: left | float: inline-start | `.float-start` |

## Browser support

Writing modes and logical properties are broadly supported; the newer `sideways-*` values fall back to the default horizontal flow.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`writing-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode) | ✓ 48 (earlier ◐ -webkit- 8) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 41 | ✓ 10.1 (earlier ◐ -webkit- 5.1) | ✓ 35 (earlier ◐ -webkit- 15) | ✓ 48 (earlier ◐ -webkit- 18) | ✓ 41 | ✓ 10.3 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 35 (earlier ◐ -webkit- 14) |
| `writing-mode: sideways-rl` | ✓ 132 | ✓ 132 | ✓ 43 | ✓ 18.4 | ✓ 117 | ✓ 132 | ✓ 43 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`direction`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`text-orientation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation) | ✓ 48 (earlier ◐ -webkit- 12) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 41 | ✓ 14 (earlier ◐ -webkit- 5.1) | ✓ 35 (earlier ◐ -webkit- 15) | ✓ 48 (earlier ◐ -webkit- 18) | ✓ 41 | ✓ 14 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 35 (earlier ◐ -webkit- 14) |
| [`unicode-bidi`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 1.3 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`inset-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline) | ✓ 87 | ✓ 87 | ✓ 63 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 63 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`inset-block`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block) | ✓ 87 | ✓ 87 | ✓ 63 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 63 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`block-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |

Notes:

- writing-mode, Firefox: Firefox 42 added support for bidirectional and RTL scripts in vertical modes.
- writing-mode, Firefox Android: Firefox for Android 42 added support for bidirectional and RTL scripts in vertical modes.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Writing-mode, direction, bidi and logical inset/sizing utilities come from `_writing_modes.scss`. Logical margin and padding are generated in `_spacing_margin.scss` and `_spacing_padding.scss`. See [MDN: writing-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/writing-mode).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_writing_modes.scss` | writing-mode, direction, text-orientation, unicode-bidi, logical inset, logical sizing |
| `src/scss/utilities/_spacing_margin.scss` | .m-inline-*, .m-block-*, .m-inline-start-* … |
| `src/scss/utilities/_spacing_padding.scss` | .p-inline-*, .p-block-*, .p-inline-start-* … |
| `src/scss/utilities/_text.scss` | .writingmode-* (legacy) |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Spacing](../spacing/index.md) · [Inset](../position/inset.md) · [Typography](../typography/index.md)
