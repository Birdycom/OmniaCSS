# Outline-style

Source: https://omniacss.eu/docs/borders/outline-style (version 0.19.11)

**Outline style** sets how the outline is drawn: `solid`, `dashed`, `dotted`, `double`, or 3D-like options. Use `.outline-none` for no outline, or `.outline-hidden` for an invisible outline that keeps focus behaviour (2px solid transparent). Combine with outline width and color. Values from `$outlinestyles` in `_variables_layout.scss`.

### Outline-style — what it does

`outline-style` chooses the line pattern of an outline (same keywords as `border-style`, but `hidden` is not valid).

**When to use:** `solid` for focus rings, `dashed` for drop targets.

**Gotchas:** The default style is `none`; `.outline-hidden` in OmniaCSS is a transparent 2px outline so that it stays visible in Windows forced-colors (high contrast) mode, unlike `outline: none`; outline styles other than `solid` may render slightly differently across browsers. See [MDN: outline-style](https://developer.mozilla.org/en-US/docs/Web/CSS/outline-style).

### CSS classes

All classes set `outline-style`. Use `.outline-solid`, `.outline-dashed`, `.outline-dotted`, etc. Pair with an outline width (e.g. `.outline-2`) and a color. `.outline-hidden` uses a transparent outline for accessibility.

| Class | CSS |
| --- | --- |
| `.outline-none` | outline-style: none (and outline-width: 0) |
| `.outline-hidden` | outline: 2px solid transparent; outline-offset: 2px (visible in forced-colors mode) |
| `.outline-dotted` | outline-style: dotted |
| `.outline-dashed` | outline-style: dashed |
| `.outline-solid` | outline-style: solid |
| `.outline-double` | outline-style: double |
| `.outline-groove` | outline-style: groove |
| `.outline-ridge` | outline-style: ridge |
| `.outline-inset` | outline-style: inset |
| `.outline-outset` | outline-style: outset |

### Every style on the same outline

An outline is drawn outside the border and takes no space. Each box has the same 8px outline (`.outline-4`), a 4px gap (`.outline-offset-2`) and the same color; only the style class changes. Outlines use the same styles as borders, except `hidden`.

`.outline-none` removes the outline, so there is nothing to show; `.outline-hidden` does the same for outlines. Never remove the focus outline without a replacement: see [Focus Ring](./outline-focus-ring.md).

#### outline-solid … outline-outset

HTML:

```html
<div class="outline-solid outline-4 outline-offset-2 outline-seagreen-50">
  <b>solid</b>
  <small>one line</small>
</div>
<div class="outline-dashed outline-4 outline-offset-2 outline-seagreen-50">
  <b>dashed</b>
  <small>short dashes</small>
</div>
<div class="outline-dotted outline-4 outline-offset-2 outline-seagreen-50">
  <b>dotted</b>
  <small>round dots</small>
</div>
<div class="outline-double outline-4 outline-offset-2 outline-seagreen-50">
  <b>double</b>
  <small>two lines</small>
</div>
<div class="outline-groove outline-4 outline-offset-2 outline-seagreen-50">
  <b>groove</b>
  <small>carved in</small>
</div>
<div class="outline-ridge outline-4 outline-offset-2 outline-seagreen-50">
  <b>ridge</b>
  <small>raised edge</small>
</div>
<div class="outline-inset outline-4 outline-offset-2 outline-seagreen-50">
  <b>inset</b>
  <small>box sinks in</small>
</div>
<div class="outline-outset outline-4 outline-offset-2 outline-seagreen-50">
  <b>outset</b>
  <small>box pops out</small>
</div>
```

### Outline vs border: no layout shift

Hover the first tile in each box, or Tab to it. Left: `.hover:border-8` adds a 16px **border**; the tile has no fixed width, so it grows by 32px and its neighbours jump to the right. Right: `.hover:outline-8` draws a 16px **outline** around the tile and nothing moves. That is why focus rings and hover frames use outlines.

#### border shifts the layout, outline does not

HTML:

```html
<style>
  .bd-tilex { flex: 0 0 auto; display: grid; place-items: center; min-block-size: 4.5rem; padding: 0.5rem 0.8rem; border-radius: 10px; font-weight: 700; color: var(--oc-foreground); background: var(--oc-muted); border-color: var(--color-seagreen-50); outline-color: var(--color-seagreen-50); transition: border-width 0.2s, outline-width 0.2s; cursor: pointer; }
  .bd-ring { background: color-mix(in oklch, var(--color-seagreen-50) 14%, var(--oc-card)); }
  .bd-ring { outline-style: solid; outline-width: 0px; }
</style>
<div class="bd-tilex border-solid border-seagreen-50 hover:border-8 focus-visible:border-8" tabindex="0">Hover me</div>
<div class="bd-tilex">Next</div>
<div class="bd-tilex">Next</div>
<div class="bd-tilex bd-ring outline-solid outline-seagreen-50 hover:outline-8 focus-visible:outline-8" tabindex="0">Hover me</div>
<div class="bd-tilex">Next</div>
<div class="bd-tilex">Next</div>
```

CSS:

```css
<!-- Border: the box grows on hover and pushes the next boxes away -->
<div class="flex gap-1">
  <div class="border-solid border-seagreen-50 hover:border-8 focus-visible:border-8" tabindex="0">Hover me</div>
  <div>Next</div>
  <div>Next</div>
</div>

<!-- Outline: drawn outside the box, nothing moves -->
<div class="flex gap-1">
  <div class="outline-solid outline-seagreen-50 hover:outline-8 focus-visible:outline-8" tabindex="0">Hover me</div>
  <div>Next</div>
  <div>Next</div>
</div>
<!-- The width is 0 until hover: border-width: 0 / outline-width: 0 on the first box -->
```

### outline-none vs outline-hidden

Both hide the outline, but not in the same way. `.outline-none` removes it completely. `.outline-hidden` draws a 2px transparent outline: invisible on a normal screen, but Windows high-contrast mode (forced colors) paints it in a system color, so a custom focus style still has a visible fallback there. Use `.outline-hidden` when you replace the focus ring with something else, such as a shadow. Both look the same here, so there is no preview; see the [focus ring](./outline-focus-ring.md) page for what a good ring looks like.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`outline-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-style) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`outline-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`outline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline) | ✓ 94 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 80 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 1.0 | ✓ 10.1 |
| [`outline-offset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset) | ✓ 1 | ✓ 15 | ✓ 1.5 | ✓ 1.2 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

Notes:

- outline-style, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-style, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.
- outline-offset, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-offset, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The outline-style utilities come from `_borders_outlines.scss`; the map `$outlinestyles` is defined in `_variables_layout.scss`. Classes: `.outline-none`, `.outline-hidden`, `.outline-dotted`, `.outline-dashed`, `.outline-solid`, `.outline-double`, and the 3D variants. Combine with outline-width and outline-color.

### SCSS source (outline-style)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | outline-style (`$outlinestyles`) |
| `src/scss/variables/_variables_layout.scss` | `$outlinestyles` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Outline-width](./outline-width.md) · [Outline-color](./outline-color.md) · [Border-style](./border-style.md)
