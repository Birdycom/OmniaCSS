# Border-style

Source: https://omniacss.eu/docs/borders/border-style (version 0.19.10)

**Border style** sets how the border line is drawn: `solid`, `dashed`, `dotted`, `double`, or 3D-like `groove`, `ridge`, `inset`, `outset`. Use `.border-none` or `.border-hidden` when you need no visible border. Always combine with a width class (e.g. `.border-2`) and optionally a color so the border shows. Values from `$borderstyles` in `_variables_layout.scss`.

### Border-style — what it does

`border-style` sets the line pattern of the border: `solid`, `dashed`, `dotted`, `double`, the 3D `groove`/`ridge`/`inset`/`outset`, or `none`/`hidden`. It is required: the default style is `none`, so no border appears without it.

**When to use:** `solid` for almost everything, `dashed` for drop zones and placeholders, `dotted` for subtle separators.

**Gotchas:** `hidden` wins over a neighbour in collapsed table borders while `none` loses; dashed and dotted patterns differ slightly between browsers; and the 3D styles depend on the color brightness. See [MDN: border-style](https://developer.mozilla.org/en-US/docs/Web/CSS/border-style).

### CSS classes

All classes set `border-style`. Use `.border-solid`, `.border-dashed`, `.border-dotted`, etc. for visible lines; `.border-none` or `.border-hidden` to hide the border. Pair with a width (e.g. `.border-1`) and a color for full control.

| Class | CSS |
| --- | --- |
| `.border-none` | border-style: none |
| `.border-hidden` | border-style: hidden |
| `.border-dotted` | border-style: dotted |
| `.border-dashed` | border-style: dashed |
| `.border-solid` | border-style: solid |
| `.border-double` | border-style: double |
| `.border-groove` | border-style: groove |
| `.border-ridge` | border-style: ridge |
| `.border-inset` | border-style: inset |
| `.border-outset` | border-style: outset |

### Every style on the same border

All eight boxes use the same 8px border (`.border-4`) and color; only the style class changes, so the patterns are easy to tell apart. `.border-none` and `.border-hidden` draw nothing and are left out. The four 3D styles (groove, ridge, inset, outset) shade one half of the border lighter and the other half darker.

`.border-none` removes the border, so there is nothing to show. `.border-hidden` looks the same, with one difference: in a table with `.border-collapse` a hidden border wins over the borders of the cells next to it, so it also removes their shared line.

#### border-solid, border-dashed, border-dotted, border-double, border-groove, border-ridge, border-inset, border-outset

HTML:

```html
<div class="border-4 border-solid border-royalblue-50 bg-royalblue-mix-10">
  <b>solid</b>
  <small>one line</small>
</div>
<div class="border-4 border-dashed border-royalblue-50 bg-royalblue-mix-10">
  <b>dashed</b>
  <small>short dashes</small>
</div>
<div class="border-4 border-dotted border-royalblue-50 bg-royalblue-mix-10">
  <b>dotted</b>
  <small>round dots</small>
</div>
<div class="border-4 border-double border-royalblue-50 bg-royalblue-mix-10">
  <b>double</b>
  <small>two lines</small>
</div>
<div class="border-4 border-groove border-royalblue-50 bg-royalblue-mix-10">
  <b>groove</b>
  <small>carved in</small>
</div>
<div class="border-4 border-ridge border-royalblue-50 bg-royalblue-mix-10">
  <b>ridge</b>
  <small>raised edge</small>
</div>
<div class="border-4 border-inset border-royalblue-50 bg-royalblue-mix-10">
  <b>inset</b>
  <small>box sinks in</small>
</div>
<div class="border-4 border-outset border-royalblue-50 bg-royalblue-mix-10">
  <b>outset</b>
  <small>box pops out</small>
</div>
```

### Style and width together

Some styles need room. `double` needs at least 3px to draw two lines (at 1px and 2px it looks solid), dots and dashes grow with the width, and the 3D styles are hard to see on thin borders. Each row uses one style at 1px, 2px and 6px.

#### border-style × border, border-1, border-3

HTML:

```html
<div class="border border-dashed border-royalblue-50 bg-royalblue-mix-10"><b>1px</b></div>
<div class="border-1 border-dashed border-royalblue-50 bg-royalblue-mix-10"><b>2px</b></div>
<div class="border-3 border-dashed border-royalblue-50 bg-royalblue-mix-10"><b>6px</b></div>

<div class="border border-dotted border-royalblue-50 bg-royalblue-mix-10"><b>1px</b></div>
<div class="border-1 border-dotted border-royalblue-50 bg-royalblue-mix-10"><b>2px</b></div>
<div class="border-3 border-dotted border-royalblue-50 bg-royalblue-mix-10"><b>6px</b></div>

<div class="border border-double border-royalblue-50 bg-royalblue-mix-10"><b>1px</b></div>
<div class="border-1 border-double border-royalblue-50 bg-royalblue-mix-10"><b>2px</b></div>
<div class="border-3 border-double border-royalblue-50 bg-royalblue-mix-10"><b>6px</b></div>

<div class="border border-groove border-royalblue-50 bg-royalblue-mix-10"><b>1px</b></div>
<div class="border-1 border-groove border-royalblue-50 bg-royalblue-mix-10"><b>2px</b></div>
<div class="border-3 border-groove border-royalblue-50 bg-royalblue-mix-10"><b>6px</b></div>
```

### In practice: placeholders and drop zones

A dashed border says "this is a place for something": an empty slot or an area to drop files on. Solid borders are for things that exist. The cards are equally high; the dashed one is a real button.

#### border-dashed for an empty slot and a drop zone

HTML:

```html
<style>
  .bd-card { display: flex; flex-direction: column; gap: 0.4rem; padding: 1.25rem; border-radius: 12px; color: var(--oc-foreground); min-block-size: 9rem; }
  .bd-card b { font-size: 1.05rem; }
  .bd-card span { color: var(--oc-muted-foreground); font-size: 0.88rem; }
  .bd-drop { display: grid; place-content: center; gap: 0.3rem; min-block-size: 9rem; padding: 1.25rem; border-radius: 12px; text-align: center; color: var(--oc-foreground); }
  .bd-drop span { color: var(--oc-muted-foreground); font-size: 0.88rem; }
</style>
<div class="bd-card border border-solid border-gray-30 dark:border-gray-70">
  <b>Product 1</b>
  <span>Desk lamp, black</span>
  <span>€ 49.00</span>
</div>
<div class="bd-card border border-solid border-gray-30 dark:border-gray-70">
  <b>Product 2</b>
  <span>Desk lamp, white</span>
  <span>€ 49.00</span>
</div>
<button type="button" class="bd-card border-1 border-dashed border-royalblue-50 bg-royalblue-mix-10">
  <span>+</span>
  <b>Add product</b>
</button>
<div class="bd-drop border-1 border-dashed border-gray-50">
  <b>Drop files here</b>
  <span>PDF or image, up to 10 MB</span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

Notes:

- border-style, Firefox: Before Firefox 50, border styles of rounded corners were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-style, Firefox Android: Before Firefox for Android 50, border styles of rounded corners were always rendered as if border-style was solid. This has been fixed in Firefox for Android 50.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The border-style utilities come from `_borders_outlines.scss`; the map `$borderstyles` is defined in `_variables_layout.scss`. Classes: `.border-none`, `.border-hidden`, `.border-dotted`, `.border-dashed`, `.border-solid`, `.border-double`, `.border-groove`, `.border-ridge`, `.border-inset`, `.border-outset`. Combine with a width class and, optionally, a color class.

### SCSS source (border-style)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | border-style (`$borderstyles`) |
| `src/scss/variables/_variables_layout.scss` | `$borderstyles` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Border-width](./border-width.md) · [Border-color](./border-color.md) · [Outline-style](./outline-style.md)
