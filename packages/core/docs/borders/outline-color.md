# Outline-color

Source: https://omniacss.eu/docs/borders/outline-color (version 0.19.12)

**Outline color** sets the colour of the outline. Use `.outline-transparent` or `.outline-current` for neutrals; the full palette is available as `.outline-{name}-{step}` (Omnia/HTML) and `.outline-{name}` (RAL). Combine with outline width and style. See [Colors](../colors/index.md) for the full palette. Values from `$outlinecolors` and palette generation in `_borders_outlines.scss`.

### Outline-color — what it does

`outline-color` sets the color of the outline, the line that is drawn around an element outside its border without affecting layout.

**When to use:** Focus rings, selection and validation highlights, debug frames.

**Gotchas:** Like `border` an outline needs a style and width to appear (`.outline-solid .outline-2`); the default color is `currentcolor` (browsers also draw a default focus ring in the accent color); and the ring must have 3:1 contrast with its surroundings in both color schemes. See [MDN: outline-color](https://developer.mozilla.org/en-US/docs/Web/CSS/outline-color).

### CSS classes

All classes set `outline-color`. Neutrals: `.outline-transparent`, `.outline-current`. Palette: `.outline-{name}-{step}` (Omnia/HTML), `.outline-{name}` (RAL). Same naming as on the [Colors](../colors/index.md) page.

| Class | CSS |
| --- | --- |
| `.outline-transparent` | outline-color: transparent |
| `.outline-current` | outline-color: currentColor |
| `.outline-{name}-{step}` | outline-color: var(--color-{name}-{step}), e.g. `.outline-red-60`, `.outline-teal-50` |
| `.outline-{name}-mix-{n}` | outline-color: the palette color mixed with transparent ({n}% color) |
| `.outline-ral{number}` | outline-color: var(--color-ral{number}), e.g. `.outline-ral9023` |

### Palette colors

Any palette color works as `.outline-{name}-{step}`. Eight boxes with the same 6px outline (`.outline-3`) and a 4px gap; the text stays in the normal text color. Steps around 50 (80 for light hues) keep the ring visible on light and dark backgrounds.

#### outline-red-60 … outline-magenta-80

HTML:

```html
<div class="outline-3 outline-solid outline-offset-2 outline-red-60"><b>red</b><small>60</small></div>
<div class="outline-3 outline-solid outline-offset-2 outline-darkorange-80">
  <b>darkorange</b>
  <small>80</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 outline-goldenrod-80">
  <b>goldenrod</b>
  <small>80</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 outline-seagreen-50">
  <b>seagreen</b>
  <small>50</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 outline-teal-50"><b>teal</b><small>50</small></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-50">
  <b>steelblue</b>
  <small>50</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 outline-indigo-40"><b>indigo</b><small>40</small></div>
<div class="outline-3 outline-solid outline-offset-2 outline-magenta-80"><b>magenta</b><small>80</small></div>
```

### transparent first, color on focus

`.outline-transparent` lets you set up the width, style and offset of a ring in advance and only switch the color on with a variant. Press Tab to move through the buttons: each one shows its own color with `focus-visible:`. Clicking with the mouse does not show the ring.

#### outline-transparent + focus-visible:outline-{color}

HTML:

```html
<button type="button" class="outline-2 outline-solid outline-offset-2 outline-transparent focus-visible:outline-teal-50">Save</button>
<button type="button" class="outline-2 outline-solid outline-offset-2 outline-transparent focus-visible:outline-indigo-40">Preview</button>
<button type="button" class="outline-2 outline-solid outline-offset-2 outline-transparent focus-visible:outline-red-60">Delete</button>
```

### currentcolor: one class for text and ring

`.outline-current` uses the text color, so a validation state needs one color class for both. Here the ring is always on, the way a form shows an error after submit. A `dark:` text color switches the ring too.

#### outline-current on input states

HTML:

```html
<!-- No outline -->
<label>
  Company
  <input type="text" value="Company 1">
  <small class="text-gray-80 dark:text-gray-40">Required</small>
</label>

<!-- Red text: the outline follows -->
<label class="text-crimson-70 dark:text-crimson-30">
  Email
  <input class="outline-2 outline-solid outline-offset-1 outline-current" type="email" value="info@company1">
  <small>Enter a full email address</small>
</label>

<!-- Green text: the same input classes, a green outline -->
<label class="text-forestgreen-70 dark:text-forestgreen-30">
  Email
  <input class="outline-2 outline-solid outline-offset-1 outline-current" type="email" value="info@company1.example">
  <small>Looks good</small>
</label>
```

### See-through outlines: -mix-

`.outline-{name}-mix-{n}` mixes the color with transparency, from 10% to the full color. A soft ring works well for hover; keep the full color for focus.

#### outline-steelblue-mix-10 … outline-steelblue-mix-100

HTML:

```html
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-10"><b>10%</b></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-20"><b>20%</b></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-40"><b>40%</b></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-60"><b>60%</b></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-80"><b>80%</b></div>
<div class="outline-3 outline-solid outline-offset-2 outline-steelblue-mix-100"><b>100%</b></div>
```

### Theme aware: light-dark() and color-mix()

Outline colors take any CSS color. `light-dark()` picks a darker ring on light pages and a lighter one on dark pages: switch the site theme to see the first box change. `color-mix()` softens a palette color without a separate class.

#### light-dark() and color-mix() outlines

HTML:

```html
<style>
  .bd-sample--outline-indigo.bd-sample--outline-indigo { outline-color: light-dark(var(--color-indigo-60), var(--color-indigo-20)); }
  .bd-sample--outline-magenta-mix.bd-sample--outline-magenta-mix { outline-color: color-mix(in oklch, var(--color-magenta-80) 50%, var(--oc-background)); }
</style>
<div class="outline-3 outline-solid outline-offset-2 bd-sample--outline-indigo">
  <b>light-dark()</b>
  <small>dark ring on light, light ring on dark</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 bd-sample--outline-magenta-mix">
  <b>color-mix()</b>
  <small>50% magenta, 50% background</small>
</div>
<div class="outline-3 outline-solid outline-offset-2 outline-current text-teal-70 dark:text-teal-30">
  <b>currentcolor</b>
  <small>follows the text color</small>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`outline-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The outline-color utilities come from `_borders_outlines.scss`; the `$outlinecolors` map and the palette (Omnia, HTML, RAL) are generated there. Classes: `.outline-transparent`, `.outline-current`, and `.outline-{name}-{step}` / `.outline-{name}-mix-{step}`. See [Colors](../colors/index.md) for the palette.

### SCSS source (outline-color)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | outline-color (`$outlinecolors` + generated Omnia, HTML and RAL palette) |
| `src/scss/variables/_variables_layout.scss` | `$outlinecolors` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Colors](../colors/index.md) · [Outline-width](./outline-width.md) · [Focus ring](./outline-focus-ring.md)
