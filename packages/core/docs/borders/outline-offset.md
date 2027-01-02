# Outline-offset

Source: https://omniacss.eu/docs/borders/outline-offset (version 0.19.10)

**Outline offset** is the gap between the element’s border and the outline. Use `.outline-offset-none` (0) or `.outline-offset-1` … `.outline-offset-12` to add space. Handy for focus rings so the outline doesn’t sit on the border. Values from `$outlineoffsets` in `_variables_layout.scss`.

### Outline-offset — what it does

`outline-offset` sets the gap between the border edge and the outline; a negative value draws the outline inside the box. An outline (unlike a border) takes no space, so changing the offset never moves anything.

**When to use:** Focus rings that breathe (2px to 4px is a good default), selection frames and highlight effects.

**Gotchas:** The offset is not part of the `outline` shorthand: `outline: 2px solid` leaves the offset as it was, so set it separately; a large offset can overlap neighbours or get clipped by a parent with `overflow: hidden`. See [MDN: outline-offset](https://developer.mozilla.org/en-US/docs/Web/CSS/outline-offset).

### CSS classes

All classes set `outline-offset`. Use `.outline-offset-none` or `.outline-offset-1` … `.outline-offset-12`. The number follows the same scale as border and outline width (e.g. 2 = 4px).

| Class | CSS |
| --- | --- |
| `.outline-offset-none` | outline-offset: 0 |
| `.outline-offset-1` | outline-offset: 0.125rem (2px) |
| `.outline-offset-2` | outline-offset: 0.25rem (4px) |
| `.outline-offset-3` | outline-offset: 0.375rem (6px) |
| `.outline-offset-4` | outline-offset: 0.5rem (8px) |
| `.outline-offset-5` | outline-offset: 0.625rem (10px) |
| `.outline-offset-6` | outline-offset: 0.75rem (12px) |
| `.outline-offset-7` | outline-offset: 0.875rem (14px) |
| `.outline-offset-8` | outline-offset: 1rem (16px) |
| `.outline-offset-9` | outline-offset: 1.25rem (20px) |
| `.outline-offset-10` | outline-offset: 1.5rem (24px) |
| `.outline-offset-11` | outline-offset: 1.75rem (28px) |
| `.outline-offset-12` | outline-offset: 2rem (32px) |

### The offset scale

The offset is the gap between the edge of the box and the outline. Each box has the same 4px orange outline; only the offset class changes. Look at the strip of page background between the light orange box and the ring: it grows with every step.

Every number from `.outline-offset-1` (2px) to `.outline-offset-12` exists; the example shows the main steps.

#### outline-offset-none … outline-offset-8

HTML:

```html
<div class="outline-offset-none outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>0</b>
  <small>0</small>
</div>
<div class="outline-offset-1 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>2px</b>
  <small>0.125rem</small>
</div>
<div class="outline-offset-2 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>4px</b>
  <small>0.25rem</small>
</div>
<div class="outline-offset-4 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>8px</b>
  <small>0.5rem</small>
</div>
<div class="outline-offset-6 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>12px</b>
  <small>0.75rem</small>
</div>
<div class="outline-offset-8 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20">
  <b>16px</b>
  <small>1rem</small>
</div>
```

### Negative offsets: the ring inside the box

A negative offset pulls the outline inside the box. That helps when an element touches an edge that would clip the ring, like a photo in a scroll strip or a cell in a table. There is no negative utility class, so set `outline-offset` inline or in your own CSS. The ring is white on the dark tiles, so it stays visible inside.

#### outline-offset: -12px … 6px

HTML:

```html
<!-- Negative offsets are not in the scale: use an inline style -->
<div class="outline-2 outline-solid outline-white-50 bg-teal-70 -outline-offset-6">
  <b>-12px</b>
  <small>inside</small>
</div>
<div class="outline-2 outline-solid outline-white-50 bg-teal-70 -outline-offset-3">
  <b>-6px</b>
  <small>inside</small>
</div>
<div class="outline-2 outline-solid outline-darkorange-80 bg-teal-70 outline-offset-none">
  <b>0</b>
  <small>on the edge</small>
</div>
<div class="outline-2 outline-solid outline-darkorange-80 bg-teal-70 outline-offset-3">
  <b>6px</b>
  <small>outside</small>
</div>
```

### Animate the offset on hover

`outline-offset` can be animated. Move the mouse over a card, or Tab to it: the ring moves out to 16px with a short transition. It is a cheap hover effect that never shifts the layout.

#### hover:outline-offset-8 focus-visible:outline-offset-8

HTML:

```html
<div class="outline-offset-none outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20 transition-all duration-300 hover:outline-offset-8 focus-visible:outline-offset-8" tabindex="0">
  <b>Hover me</b>
  <small>from 0 to 16px</small>
</div>
<div class="outline-offset-2 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20 transition-all duration-300 hover:outline-offset-8 focus-visible:outline-offset-8" tabindex="0">
  <b>Hover me</b>
  <small>from 4px to 16px</small>
</div>
<div class="outline-offset-4 outline-2 outline-solid outline-darkorange-80 bg-darkorange-mix-20 transition-all duration-300 hover:outline-offset-8 focus-visible:outline-offset-8" tabindex="0">
  <b>Hover me</b>
  <small>from 8px to 16px</small>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`outline-offset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset) | ✓ 1 | ✓ 15 | ✓ 1.5 | ✓ 1.2 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

Notes:

- outline-offset, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-offset, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The outline-offset utilities come from `_borders_outlines.scss`; the map `$outlineoffsets` is defined in `_variables_layout.scss`. Classes: `.outline-offset-none`, `.outline-offset-1` … `.outline-offset-12`. Sets the gap between the border and the outline; useful for focus rings.

### SCSS source (outline-offset)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | outline-offset (`$outlineoffsets`) |
| `src/scss/variables/_variables_layout.scss` | `$outlineoffsets` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Outline-width](./outline-width.md) · [Outline-style](./outline-style.md) · [Focus ring](./outline-focus-ring.md)
