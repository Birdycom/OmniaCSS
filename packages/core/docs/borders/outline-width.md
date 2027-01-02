# Outline-width

Source: https://omniacss.eu/docs/borders/outline-width (version 0.19.12)

An **outline** is a line drawn outside the element’s border; it does not affect layout or box size. Often used for focus rings (accessibility). This section covers outline _width_ (`.outline-none` … `.outline-12`). Combine with an outline style (e.g. `.outline-solid`) and a color so the outline is visible. Values from `$outlinesizes` in `_variables_layout.scss`.

### Outline-width — what it does

`outline-width` sets the thickness of the outline. The classes (`.outline-1` = 0.125rem … `.outline-12` = 2rem) are rem based and the outline never takes up layout space.

**When to use:** 2px for focus rings (WCAG recommends at least 2 CSS pixels), thicker for selection frames.

**Gotchas:** The width alone draws nothing: add a style (`.outline-solid`); an outline can overlap or be clipped by parents with `overflow: hidden`; and because it is not part of the box, it is not affected by `box-sizing`. See [MDN: outline-width](https://developer.mozilla.org/en-US/docs/Web/CSS/outline-width).

### CSS classes

All classes set `outline-width`. Use `.outline-none` or `.outline-1` … `.outline-12`. Always add an outline style (e.g. `.outline-solid`) and a color so the outline is visible.

| Class | CSS |
| --- | --- |
| `.outline-none` | outline-width: 0 |
| `.outline-1` | outline-width: 0.125rem (2px) |
| `.outline-2` | outline-width: 0.25rem (4px) |
| `.outline-3` | outline-width: 0.375rem (6px) |
| `.outline-4` | outline-width: 0.5rem (8px) |
| `.outline-5` | outline-width: 0.625rem (10px) |
| `.outline-6` | outline-width: 0.75rem (12px) |
| `.outline-7` | outline-width: 0.875rem (14px) |
| `.outline-8` | outline-width: 1rem (16px) |
| `.outline-9` | outline-width: 1.25rem (20px) |
| `.outline-10` | outline-width: 1.5rem (24px) |
| `.outline-11` | outline-width: 1.75rem (28px) |
| `.outline-12` | outline-width: 2rem (32px) |

### The width scale

An **outline** is drawn outside the border and takes no space, so it never moves anything around it. Each box below has the same thin grey border and a red outline; only the width class changes. The outline needs a style (`.outline-solid`) and a color to show. `.outline-none` (0) is left out because there is nothing to see.

Every number from `.outline-1` (2px) to `.outline-12` exists; the example shows the main steps. `.outline-none` sets the width to 0: nothing to show.

#### outline-1 … outline-8

HTML:

```html
<div class="outline-1 outline-solid outline-crimson-50"><b>2px</b><small>0.125rem</small></div>
<div class="outline-2 outline-solid outline-crimson-50"><b>4px</b><small>0.25rem</small></div>
<div class="outline-3 outline-solid outline-crimson-50"><b>6px</b><small>0.375rem</small></div>
<div class="outline-4 outline-solid outline-crimson-50"><b>8px</b><small>0.5rem</small></div>
<div class="outline-6 outline-solid outline-crimson-50"><b>12px</b><small>0.75rem</small></div>
<div class="outline-8 outline-solid outline-crimson-50"><b>16px</b><small>1rem</small></div>
```

### Outline vs border: no extra space

Both rows have four equal chips with an 8px gap. In the top row the second chip gets an 8px **border**: with `box-sizing: border-box` the chip keeps its size, but its content area shrinks by 16px. In the bottom row the second chip gets an 8px **outline**: the content keeps its full size and the ring is painted over the gap, right up to the neighbours. Nothing moves either way, but only the outline leaves the box alone.

#### border-4 vs outline-4

HTML:

```html
<div>1</div>
<div class="border-4 border-solid border-crimson-50">2</div>   <!-- eats into the box -->
<div>3</div>
<div>4</div>
<div>1</div>
<div class="outline-4 outline-solid outline-crimson-50">2</div> <!-- drawn outside, takes no space -->
<div>3</div>
<div>4</div>
```

### In practice: the selected photo

A thick outline is a good "selected" mark: switching it on does not shift the grid. Click a photo, or Tab to the group and use the arrow keys. Every thumbnail has a transparent 4px outline; the checked one gets a color with `has-[:checked]:`, and keyboard focus adds a dashed style.

#### outline-2 + has-[:checked]:outline-crimson-50

HTML:

```html
<fieldset>
  <legend>Pick a cover photo</legend>
  <label class="bg-teal-70 outline-2 outline-solid outline-transparent outline-offset-2
                has-[:checked]:outline-crimson-50 has-[:focus-visible]:outline-dashed">
    <input class="sr-only" type="radio" name="bd-cover" value="1">
    Photo 1
  </label>
  <label class="bg-royalblue-70 outline-2 outline-solid outline-transparent outline-offset-2
                has-[:checked]:outline-crimson-50 has-[:focus-visible]:outline-dashed">
    <input class="sr-only" type="radio" name="bd-cover" value="2" checked>
    Photo 2
  </label>
  <label class="bg-chocolate-80 outline-2 outline-solid outline-transparent outline-offset-2
                has-[:checked]:outline-crimson-50 has-[:focus-visible]:outline-dashed">
    <input class="sr-only" type="radio" name="bd-cover" value="3">
    Photo 3
  </label>
  <label class="bg-purple-60 outline-2 outline-solid outline-transparent outline-offset-2
                has-[:checked]:outline-crimson-50 has-[:focus-visible]:outline-dashed">
    <input class="sr-only" type="radio" name="bd-cover" value="4">
    Photo 4
  </label>
</fieldset>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`outline-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

Notes:

- outline-width, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The outline-width utilities come from `_borders_outlines.scss`; the map `$outlinesizes` is defined in `_variables_layout.scss`. Classes: `.outline-none`, `.outline-1` … `.outline-12`. Combine with `.outline-solid` (or another style) and an outline-color class. An outline does not affect the layout.

### SCSS source (outline-width)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | outline-width (`$outlinesizes`) |
| `src/scss/variables/_variables_layout.scss` | `$outlinesizes` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Outline-style](./outline-style.md) · [Outline-color](./outline-color.md) · [Outline-offset](./outline-offset.md)
