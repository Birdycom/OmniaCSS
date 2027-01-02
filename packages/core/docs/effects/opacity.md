# Opacity

Source: https://omniacss.eu/docs/effects/opacity (version 0.19.12)

Control the transparency of an element with `.opacity-{value}`.

### Opacity — what it does

`opacity` makes an element and _everything inside it_ partially transparent (0 invisible, 1 solid).

**When to use:** Disabled states, hover fades, dimmed secondary content, fade-in/out transitions.

**Gotchas:** Children cannot be more opaque than their parent, an opacity below 1 creates a stacking context, and an element at `opacity-0` is still clickable and focusable: add `visibility: hidden` or `inert` if it should disappear for good. To make only the background see-through, use a translucent color (`oklch(from var(--oc-primary) l c h / 0.5)` or `color-mix()`) instead. See [MDN: opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity).

| Class | CSS Output |
| --- | --- |
| `.opacity-0` | opacity: 0 |
| `.opacity-5` | opacity: 0.05 |
| `.opacity-10` | opacity: 0.1 |
| `.opacity-20` | opacity: 0.2 |
| `.opacity-25` | opacity: 0.25 |
| `.opacity-30` | opacity: 0.3 |
| `.opacity-40` | opacity: 0.4 |
| `.opacity-50` | opacity: 0.5 |
| `.opacity-60` | opacity: 0.6 |
| `.opacity-70` | opacity: 0.7 |
| `.opacity-75` | opacity: 0.75 |
| `.opacity-80` | opacity: 0.8 |
| `.opacity-90` | opacity: 0.9 |
| `.opacity-100` | opacity: 1 |
| `.hover:opacity-{n}` · `.focus-visible:opacity-{n}` | the same values on :hover / :focus-visible |
| `.group-hover:opacity-{50,75,100}` | applied when a parent with `.group` is hovered |
| `.group-focus-within:opacity-{50,75,100}` | applied when a parent with `.group` holds keyboard focus (v0.18.0) |
| `.sm:opacity-{n}` … `.lg:opacity-{n}` | responsive variants (0, 25, 50, 75, 100) |

### Opacity over a checkerboard

The same solid blue box at six opacities. The checkerboard behind it shows how much of the background shines through: at `.opacity-25` you see the squares clearly, at `.opacity-100` not at all.

#### opacity-10 … opacity-100

HTML:

```html
<!-- .op-field, .op-check, .op-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="op-field op-check"><div class="op-box opacity-10"></div></div>
<div class="op-field op-check"><div class="op-box opacity-25"></div></div>
<div class="op-field op-check"><div class="op-box opacity-50"></div></div>
<div class="op-field op-check"><div class="op-box opacity-75"></div></div>
<div class="op-field op-check"><div class="op-box opacity-90"></div></div>
<div class="op-field op-check"><div class="op-box opacity-100"></div></div>
```

### All values side by side

All fourteen steps as one ramp, from `.opacity-0` (invisible, but still taking up its space) to `.opacity-100`.

#### opacity-0 … opacity-100

HTML:

```html
<!-- .op-cell: a checkered cell (page CSS); the blue bar inside gets the opacity class -->
<figure><div class="op-cell"><div class="opacity-0"></div></div>0</figure>
<figure><div class="op-cell"><div class="opacity-5"></div></div>5</figure>
<figure><div class="op-cell"><div class="opacity-10"></div></div>10</figure>
<figure><div class="op-cell"><div class="opacity-20"></div></div>20</figure>
<figure><div class="op-cell"><div class="opacity-25"></div></div>25</figure>
<figure><div class="op-cell"><div class="opacity-30"></div></div>30</figure>
<figure><div class="op-cell"><div class="opacity-40"></div></div>40</figure>
<figure><div class="op-cell"><div class="opacity-50"></div></div>50</figure>
<figure><div class="op-cell"><div class="opacity-60"></div></div>60</figure>
<figure><div class="op-cell"><div class="opacity-70"></div></div>70</figure>
<figure><div class="op-cell"><div class="opacity-75"></div></div>75</figure>
<figure><div class="op-cell"><div class="opacity-80"></div></div>80</figure>
<figure><div class="op-cell"><div class="opacity-90"></div></div>90</figure>
<figure><div class="op-cell"><div class="opacity-100"></div></div>100</figure>

<!-- .opacity-0 is invisible but still takes its place in the layout -->
```

### Opacity vs a translucent color

Left: `.opacity-50` fades the whole box, including its text (faint on purpose). Right: only the background color is made translucent with `.bg-shallowblue-mix-50` (the color at 50% alpha), so the stripes shine through while the text stays fully readable. Both boxes sit on the same striped backdrop.

#### opacity-50 vs bg-{color}-mix-50

HTML:

```html
<!-- .opacity-50 fades the whole element; .bg-{color}-mix-50 only gives the background color 50% alpha -->
<div class="bg-shallowblue-90 opacity-50">Invoice 1 is paid<small>opacity-50: the text fades too</small></div>
<div class="bg-shallowblue-mix-50">Invoice 1 is paid<small>background alpha 0.5: the text stays crisp</small></div>
```

### In practice: hover, focus and disabled

Left: the Edit and Delete buttons of a row stay at `.opacity-0` until you hover the row (`.group` + `.group-hover:opacity-100`). Because `group-hover` only reacts to the mouse, `.group-focus-within:opacity-100` (v0.18.0) shows them as soon as a button in the row gets keyboard focus: press Tab to try it. Right: thumbnails rest at `.opacity-60` and turn solid on hover or focus, and a disabled button uses `.opacity-50`.

#### group-hover:opacity-100, group-focus-within:opacity-100, hover:opacity-100

HTML:

```html
<!-- Row actions that appear when you point at the row -->
<ul class="op-list">
  <li class="group">
    <span>Invoice 1<small>Customer 1 · € 1,280</small></span>
    <div>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Edit</button>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Delete</button>
    </div>
  </li>
  <li class="group">
    <span>Invoice 2<small>Customer 2 · € 420</small></span>
    <div>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Edit</button>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Delete</button>
    </div>
  </li>
  <li class="group">
    <span>Invoice 3<small>Customer 3 · € 96</small></span>
    <div>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Edit</button>
      <button type="button" class="oc-btn oc-btn--secondary oc-btn--sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">Delete</button>
    </div>
  </li>
</ul>

<!-- Thumbnails that light up on hover and keyboard focus -->
<div class="opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300" tabindex="0" role="img" aria-label="Photo 1"></div>
<div class="opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300" tabindex="0" role="img" aria-label="Photo 2"></div>
<div class="opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300" tabindex="0" role="img" aria-label="Photo 3"></div>

<!-- A disabled button -->
<button type="button" class="oc-btn">Save</button>
<button type="button" class="oc-btn opacity-50" disabled="">Save (disabled)</button>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`opacity`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 2 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_effects.scss`. See [MDN: opacity](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_effects.scss` | Classes documented on the Opacity page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Shadows](./shadows.md)
