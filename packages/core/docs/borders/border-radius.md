# Border-radius

Source: https://omniacss.eu/docs/borders/border-radius (version 0.19.11)

**Border-radius** rounds the corners of an element. Use it for cards, buttons, inputs, or any box that should have rounded corners. The scale runs from `.round-none` (0) via `.round-1` … `.round-12` (1px–32px) to `.round-full` (pill or circle). You can style all corners, one side (t, r, b, l), or single corners (tl, tr, bl, br). Values come from `$roundsizes` in `_variables_layout.scss`.

### Border-radius — what it does

`border-radius` rounds the corners of an element's box; the radius also clips the background and any content that overflows if `overflow` is not visible.

**When to use:** Cards, buttons, inputs, avatars (`.round-full`). Pick one or two corner sizes for your design system and use them consistently.

**Gotchas:** A huge radius such as `.round-full` on a non-square box gives a pill, not an ellipse; nested rounded elements look best when the inner radius equals the outer radius minus the padding; and child images do not get rounded unless the parent has `overflow: hidden` or the image has its own radius. Combine with `corner-shape` for bevels and squircles. See [MDN: border-radius](https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius).

### CSS classes

All classes set `border-radius`. Use `.round-none` … `.round-12` or `.round-full` for all corners; use `.round-t*`, `.round-r*`, `.round-b*`, `.round-l*` for one side, or `.round-tl*`, `.round-tr*`, `.round-bl*`, `.round-br*` for a single corner, and `.round-tlbr*`, `.round-trbl*` for two opposite corners. The number (1–12) is the size step.

| Class | CSS |
| --- | --- |
| `.round-none` | border-radius: 0 |
| `.round` | border-radius: 0.0625rem (1px) |
| `.round-1` | border-radius: 0.125rem (2px) |
| `.round-2` | border-radius: 0.25rem (4px) |
| `.round-3` | border-radius: 0.375rem (6px) |
| `.round-4` | border-radius: 0.5rem (8px) |
| `.round-5` | border-radius: 0.625rem (10px) |
| `.round-6` | border-radius: 0.75rem (12px) |
| `.round-7` | border-radius: 0.875rem (14px) |
| `.round-8` | border-radius: 1rem (16px) |
| `.round-9` | border-radius: 1.25rem (20px) |
| `.round-10` | border-radius: 1.5rem (24px) |
| `.round-11` | border-radius: 1.75rem (28px) |
| `.round-12` | border-radius: 2rem (32px) |
| `.round-full` | border-radius: 9999rem (pill or circle) |
| `.round-t` … `.round-t12` | both top corners (1px … 32px) |
| `.round-r` … `.round-r12` | both right corners (1px … 32px) |
| `.round-b` … `.round-b12` | both bottom corners (1px … 32px) |
| `.round-l` … `.round-l12` | both left corners (1px … 32px) |
| `.round-tl` … `.round-tl12` | top-left corner only (1px … 32px) |
| `.round-tr` … `.round-tr12` | top-right corner only (1px … 32px) |
| `.round-bl` … `.round-bl12` | bottom-left corner only (1px … 32px) |
| `.round-br` … `.round-br12` | bottom-right corner only (1px … 32px) |
| `.round-tlbr` … `.round-tlbr12` | top-left and bottom-right corners (1px … 32px) |
| `.round-trbl` … `.round-trbl12` | top-right and bottom-left corners (1px … 32px) |

### The radius scale

Eight equal squares with the same 2px border; only the radius class changes. The steps are in rem, so they grow with the font size. `.round-full` turns a square into a circle.

The scale has a step for every number from `.round-1` (2px) to `.round-12` (32px), and `.round` is the default radius; the example shows every other step. The side and corner classes (`.round-t`, `.round-tl12`, `.round-tlbr` …) take the same numbers.

#### round-none … round-full

HTML:

```html
<div class="round-none border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>0</b></div>
<div class="round-2 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>4px</b></div>
<div class="round-4 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>8px</b></div>
<div class="round-6 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>12px</b></div>
<div class="round-8 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>16px</b></div>
<div class="round-10 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>24px</b></div>
<div class="round-12 border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>32px</b></div>
<div class="round-full border-2 border-solid border-magenta-80 bg-magenta-mix-10"><b>9999rem</b></div>
```

### One side or one corner

A side letter rounds the two corners of that side (`.round-t10`: both top corners); a corner pair rounds one corner (`.round-tl10`: top-left). All eight boxes use step 10 (24px). Each class sets all four corners, so two of them on one element do not add up: for two opposite corners use `.round-tlbr10` or `.round-trbl10`.

#### round-t10 … round-bl10

HTML:

```html
<div class="round-t10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>top</b>
  <small>24px</small>
</div>
<div class="round-r10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>right</b>
  <small>24px</small>
</div>
<div class="round-b10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>bottom</b>
  <small>24px</small>
</div>
<div class="round-l10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>left</b>
  <small>24px</small>
</div>
<div class="round-tl10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>top-left</b>
  <small>24px</small>
</div>
<div class="round-tr10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>top-right</b>
  <small>24px</small>
</div>
<div class="round-br10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>bottom-right</b>
  <small>24px</small>
</div>
<div class="round-bl10 border-2 border-solid border-magenta-80 bg-magenta-mix-10">
  <b>bottom-left</b>
  <small>24px</small>
</div>
```

### Pill and circle

The same `.round-full` gives a pill on a wide element and a circle on a square one. Use it for buttons, tags and avatars.

#### round-full on a button, an avatar and a tag

HTML:

```html
<button type="button" class="round-full border-none">Subscribe</button>
<div class="round-full">C1</div>
<span class="round-full border-2 border-solid border-magenta-80 bg-magenta-mix-10">New</span>
```

### In practice: one card, three corner sizes

A real card mixes three corner sizes (the radius of the rounding): larger corners for the card (`.round-8`), smaller ones for the input and buttons (`.round-4`) and `.round-full` for the avatar. The card has `overflow: hidden`, so the image strip at the top gets the card corners too. The second card uses `.round-none` for comparison.

#### round-8 card, round-4 controls, round-full avatar

HTML:

```html
<!-- Rounded: card round-8, field and buttons round-4, avatar round-full -->
<div class="round-8 overflow-hidden border border-solid border-gray-30 dark:border-gray-70">
  <div>Rounded</div>                          <!-- the coloured top band -->
  <div>
    <div>
      <div class="round-full">C1</div>
      <div><b>Customer 1</b><span>info@company1.example</span></div>
    </div>
    <input class="round-4 border border-solid border-gray-40 dark:border-gray-60" type="text" value="Company 1">
    <button type="button" class="round-4 border-none">Save</button>
    <button type="button" class="round-4 border border-solid border-gray-40 dark:border-gray-60">Cancel</button>
  </div>
</div>

<!-- Square: the same card with round-none everywhere -->
<div class="round-none overflow-hidden border border-solid border-gray-30 dark:border-gray-70">
  <div>Square</div>
  <div>
    <div>
      <div class="round-none">C1</div>
      <div><b>Customer 1</b><span>info@company1.example</span></div>
    </div>
    <input class="round-none border border-solid border-gray-40 dark:border-gray-60" type="text" value="Company 1">
    <button type="button" class="round-none border-none">Save</button>
    <button type="button" class="round-none border border-solid border-gray-40 dark:border-gray-60">Cancel</button>
  </div>
</div>
```

### Nested radius: inner = outer minus padding

When a rounded box sits inside another one, give the inner box the outer radius minus the padding. Left: both use 1.5rem, so the gap between the curves is uneven at the corners. Right: the 1rem padding gives 1.5rem − 1rem = 0.5rem (`.round-4`), so the gap is even all around.

#### nested rounded corners

HTML:

```html
<!-- padding 1rem: inner radius = 1.5rem - 1rem = 0.5rem -->
<div class="p-1 round-10 border-2 border-solid border-magenta-80">
  <div class="round-10 bg-magenta-mix-10">Same radius<small>outer 1.5rem, inner 1.5rem</small></div>
</div>
<div class="p-1 round-10 border-2 border-solid border-magenta-80">
  <div class="round-4 bg-magenta-mix-10">Minus padding<small>outer 1.5rem, inner 0.5rem</small></div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |

Notes:

- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Border-radius utilities come from `_borders_outlines.scss`; the map `$roundsizes` is in `_variables_layout.scss`. Classes: `.round-none` … `.round-12`, `.round-full`, plus directional variants (`.round-t*`, `.round-r*`, `.round-tl*`, `.round-tlbr*`, etc.).

### SCSS source (radius)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | border-radius (`$roundsizes`): .round-none, .round, .round-1 … .round-12, .round-full, plus .round-t*, .round-r*, .round-b*, .round-l*, .round-tl*, .round-tr*, .round-bl*, .round-br*, .round-tlbr*, .round-trbl* |
| `src/scss/variables/_variables_layout.scss` | `$roundsizes` (0, 1px … 32px, 9999px) |

### Compiled output

Run `npm run build` to compile SCSS; all radius classes end up in `public/css/omnia_main.css`.

### Related pages

[Colors](../colors/index.md) · [Border-width](./border-width.md) · [Corner shape](./corner-shape.md)
