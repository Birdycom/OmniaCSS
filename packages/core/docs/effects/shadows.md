# Box Shadows

Source: https://omniacss.eu/docs/effects/shadows (version 0.19.12)

Elevation effects using `.shadow-{size}`, tinted with `.shadow-{color}` or any `--oc-shadow-color`.

### Box Shadows — what it does

A shadow lifts an element from the page. The larger the class, the higher the element seems to float.

**When to use:** Cards, menus and dialogs that lie above the page.

**Gotchas:** A parent with `overflow: hidden` cuts the shadow off. A shadow takes no space of its own.

| Class | box-shadow (light scheme; the dark scheme uses a much stronger alpha) |
| --- | --- |
| `.shadow-none` | none |
| `.shadow-sm` | 0 1px 2px 0 / 0.08 |
| `.shadow` | 0 1px 3px 0 / 0.12, 0 1px 2px -1px |
| `.shadow-md` | 0 4px 6px -1px / 0.15, 0 2px 4px -2px |
| `.shadow-lg` | 0 10px 15px -3px / 0.18, 0 4px 6px -4px |
| `.shadow-xl` | 0 20px 25px -5px / 0.22, 0 8px 10px -6px |
| `.shadow-2xl` | 0 25px 50px -12px / 0.35 |
| `.shadow-inner` | inset 0 2px 4px 0 / 0.12 |

### The scale side by side

The shadow utilities are `light-dark()` aware: in a dark color scheme the shadow alpha is much stronger and a faint light ring (plus a top highlight on `.shadow-lg` and up) lifts the edge of the surface, so elevation stays visible on dark backgrounds. This field follows the page theme: switch the theme in the header to compare.

#### shadow-sm … shadow-2xl and shadow-inner

HTML:

```html
<!-- .sh-card: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="sh-card shadow-none"><span>flat</span></div>
<div class="sh-card shadow-sm"><span>a hairline</span></div>
<div class="sh-card shadow"><span>resting card</span></div>
<div class="sh-card shadow-md"><span>raised card</span></div>
<div class="sh-card shadow-lg"><span>menu, popover</span></div>
<div class="sh-card shadow-xl"><span>toast, drawer</span></div>
<div class="sh-card shadow-2xl"><span>dialog</span></div>
<div class="sh-card shadow-inner"><span>pressed, well</span></div>
```

The same four classes on a light surface and on a dark surface, side by side, whatever theme you use.

#### Elevation on a light and a dark surface

HTML:

```html
<!-- On a light surface -->
<div class="scheme-light bg-silver-2">
  <div class="card shadow-md">.shadow-md</div>
  <div class="card shadow-lg">.shadow-lg</div>
  <div class="card shadow-xl">.shadow-xl</div>
  <div class="card shadow-2xl">.shadow-2xl</div>
</div>

<!-- On a dark surface: with color-scheme: dark the shadows get stronger and a light ring -->
<div class="scheme-dark bg-shallowblue-80">
  <div class="card shadow-md">.shadow-md</div>
  <div class="card shadow-lg">.shadow-lg</div>
  <div class="card shadow-xl">.shadow-xl</div>
  <div class="card shadow-2xl">.shadow-2xl</div>
</div>
```

### In practice

Product cards rest at `.shadow-sm` and rise to `.shadow-xl` while they move up a little. Hover a card, or press Tab to focus one: `focus-visible:` gives keyboard users the same lift.

#### Card resting, raised on hover and focus

HTML:

```html
<a class="shadow-sm hover:shadow-xl focus-visible:shadow-xl hover:-translate-y-0.2 focus-visible:-translate-y-0.2 transition-all duration-300" tabindex="0">
  <div></div>
  <strong>Product 1</strong>
  <span>€ 49 · in stock</span>
</a>
<a class="shadow-sm hover:shadow-xl focus-visible:shadow-xl hover:-translate-y-0.2 focus-visible:-translate-y-0.2 transition-all duration-300" tabindex="0">
  <div></div>
  <strong>Product 2</strong>
  <span>€ 59 · in stock</span>
</a>
<a class="shadow-sm hover:shadow-xl focus-visible:shadow-xl hover:-translate-y-0.2 focus-visible:-translate-y-0.2 transition-all duration-300" tabindex="0">
  <div></div>
  <strong>Product 3</strong>
  <span>€ 69 · 2 left</span>
</a>
```

Which size where: the higher an element floats above the page, the larger its shadow. A panel, an open menu, a toast and a dialog.

#### A size for every layer of an interface

HTML:

```html
<!-- .sh-panel, .sh-menu, .sh-toast, .sh-dialog: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="sh-panel shadow">Company 1 · 12 open invoices</div>
<div class="sh-menu shadow-lg"><span>Edit</span><span>Duplicate</span><span>Archive</span></div>
<div class="sh-toast shadow-xl">Invoice 1 was sent</div>
<div class="sh-dialog shadow-2xl"><strong>Delete Customer 1?</strong><span>This cannot be undone.</span><div><button type="button" class="oc-btn oc-btn--secondary oc-btn--sm">Cancel</button><button type="button" class="oc-btn oc-btn--sm">Delete</button></div></div>
```

### Colored shadows & glow

| Class | CSS |
| --- | --- |
| `.shadow-blue` · `.shadow-cyan` · `.shadow-purple` · `.shadow-green` · `.shadow-red` · `.shadow-black` | --oc-shadow-color: vividblue-80 / skycyan-80 / purple-20 / green-40 / red-40 / black-50. Tints every .shadow-* / .drop-shadow-* / .text-shadow-* |
| `.shadow-color-{color}` · `.shadow-color-current` · `.shadow-color-transparent` | --oc-shadow-color: var(--color-{color}-50) for every Omnia palette color (red, orange, teal, vividblue …), currentcolor or transparent. Tints every shadow, like the classes above |
| `.shadow-glow` | box-shadow: 0 0 0 1px (shadow color / 0.35), 0 0 32px -4px (shadow color / 0.6); default color vividblue-80 |
| `.shadow-neon` | box-shadow: 0 0 0.6rem c, 0 0 2.5rem c, 0 0 5rem (c / 0.5), c = shadow color, default skycyan-50 |
| `.border-conic-spin` | a conic gradient turning round a transparent border (registered `--oc-conic-angle`, 4s per turn) and a blurred copy behind it as the glow. Variables: --oc-conic-colors, --oc-conic-width (3px), --oc-conic-blur (1.5rem), --oc-conic-opacity (0.75), --oc-conic-speed (4s), --oc-conic-fill (card color). Stops with prefers-reduced-motion |
| `.hover:shadow-{none,sm,md,lg,xl,glow}` | the shadow on :hover (combine with .transition-shadow) |
| `.focus-visible:shadow-{none,sm,md,lg,xl}` | the shadow on keyboard focus |

Every `.shadow-{size}` takes the color of a `.shadow-{color}` class, or of any palette color with `.shadow-color-{color}` (the last card; it sets `--oc-shadow-color` to shade 50 of that color, for box, text and drop shadows alike). Each card uses `.shadow-xl` so the color has room to show.

#### Shadow color: .shadow-xl with a color class

HTML:

```html
<!-- .sh-card: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="sh-card shadow-xl shadow-blue"><span>Card</span></div>
<div class="sh-card shadow-xl shadow-cyan"><span>Card</span></div>
<div class="sh-card shadow-xl shadow-purple"><span>Card</span></div>
<div class="sh-card shadow-xl shadow-green"><span>Card</span></div>
<div class="sh-card shadow-xl shadow-red"><span>Card</span></div>
<div class="sh-card shadow-xl shadow-black"><span>Card</span></div>
<div class="sh-card shadow-xl"><span>default (black)</span></div>
<div class="sh-card shadow-xl shadow-color-orange"><span>orange</span></div>
```

A glow reads best on a dark surface. The first button glows all the time; the other two glow when you hover them or focus them with Tab. `hover:shadow-glow` shows it on hover, `focus-visible:shadow-glow` on keyboard focus.

#### shadow-glow and hover:shadow-glow

HTML:

```html
<button type="button" class="oc-btn shadow-glow">Always glowing</button>
<button type="button" class="oc-btn transition-shadow duration-300 hover:shadow-glow focus-visible:shadow-glow">Hover or focus me</button>
<button type="button" class="oc-btn transition-shadow duration-300 hover:shadow-glow focus-visible:shadow-glow shadow-green">Green glow</button>
```

`.shadow-neon` is a stronger glow: three layers of light in the shadow color (default sky cyan; `.drop-shadow-{color}` or `--oc-shadow-color` changes it). `.border-conic-spin` runs a conic gradient round the border and glows behind it; tune it with `--oc-conic-colors`, `--oc-conic-speed` and `--oc-conic-fill`, or set the face with a color class: `.conic-fill-{color}` (v0.18.0). `hover:shadow-neon` and `focus-visible:shadow-neon` fade the neon in (v0.18.0).

#### shadow-neon and border-conic-spin

HTML:

```html
<button type="button" class="oc-btn shadow-neon">Always neon</button>
<button type="button" class="oc-btn transition-shadow duration-300 hover:shadow-neon focus-visible:shadow-neon drop-shadow-magenta">Hover or focus me</button>
<div class="border-conic-spin round-8 grid place-items-center w-10 h-5 font-bold text-white-50 conic-fill-black">Company 1</div>
```

### Inner shadow

`.shadow-inner` draws the shadow inside the box, so the surface looks pressed in: an input well, or the selected option of a segmented control.

#### Inner shadow on a well and a segmented control

HTML:

```html
<!-- .sh-well, .sh-seg: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<label>Company name<span class="sh-well shadow-inner">Company 1</span></label>
<label>View<span class="sh-seg"><span>Day</span><span class="shadow-inner">Week</span><span>Month</span></span></label>
```

### Text shadow

| Class | text-shadow |
| --- | --- |
| `.text-shadow-none` | none |
| `.text-shadow-sm` | 0 1px 1px (shadow color / 0.25) |
| `.text-shadow` | 0 1px 2px (shadow color / 0.35) |
| `.text-shadow-md` | 0 2px 4px (shadow color / 0.4) |
| `.text-shadow-lg` | 0 4px 8px (shadow color / 0.45) |
| `.text-shadow-neon` | 0 0 0.3em c, 0 0 1em c, 0 0 2em (c / 0.5), c = shadow color, default skycyan-50 |
| `.text-shadow-3d` | seven solid layers n × --oc-3d-step (1px) apart, colors --oc-3d-c1 … --oc-3d-c5 (orange-50 … purple-60), plus a soft drop in the shadow color |
| `.text-shadow-3d-2` | --oc-3d-step: 2px (twice as deep; works as hover:) |

The same heading with four text shadows, and one tinted blue with `.shadow-blue`. For shadows that follow the shape of an image or a clipped element, see [drop-shadow](./filters.md#drop-demo) on the Filters page.

#### text-shadow-sm … text-shadow-lg

HTML:

```html
<strong class="text-shadow-sm">Company 1</strong>
<strong class="text-shadow">Company 1</strong>
<strong class="text-shadow-md">Company 1</strong>
<strong class="text-shadow-lg">Company 1</strong>
<strong class="text-shadow-lg shadow-blue">Company 1</strong>
```

Two effects for display type on a dark surface. `.text-shadow-neon` puts light round the letters. `.text-shadow-3d` stacks seven solid layers, one `--oc-3d-step` apart (1px), from orange to purple, plus a soft drop; `.text-shadow-3d-2` makes it twice as deep, also as `hover:`, and `--oc-3d-c1` … `--oc-3d-c5` set your own colors; `.text-3d-{color}` sets all five from one color, light to dark (v0.18.0).

#### text-shadow-neon and text-shadow-3d

HTML:

```html
<!-- .sh-big: the size of the words (page CSS) -->
<strong class="text-shadow-neon">Neon</strong>
<strong class="text-shadow-3d text-yellow-50">Retro</strong>
<strong class="text-shadow-3d text-white-50 text-3d-teal">Retro</strong>
<strong class="text-shadow-3d hover:text-shadow-3d-2 transition-all duration-300 text-yellow-50">Retro</strong>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`box-shadow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow) | ✓ 10 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5.1 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 14 (earlier ◐ -webkit- 14) |
| [`text-shadow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-shadow) | ✓ 2 | ✓ 12 | ✓ 3.5 | ✓ 1.1 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- box-shadow, Chrome: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Firefox: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Safari: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Opera: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Chrome Android: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Firefox Android: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Safari iOS: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Samsung Internet: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- box-shadow, Opera Android: Shadows affect layout in this browser. For example, if you cast an outer shadow to a box with a width of 100%, then you'll see a scrollbar.
- text-shadow, Firefox: Firefox versions before 57 have a bug whereby transitions will not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (bug 726550).; From Firefox 4, the blur radius is capped at 300 for performance reasons.; Firefox theoretically supports infinite text-shadows (don't try it).; If the <color> value is unspecified, then Firefox uses the value of the element's color property.
- text-shadow, Safari: In Safari, any shadows that do not explicitly specify a color are transparent.; Safari 1.1 to 3.2 only supports one text-shadow (displays the first shadow of a comma-separated list and ignores the rest). Safari 4.0 (WebKit 528) and later support multiple text-shadows.
- text-shadow, Opera: Opera supports a maximum of 6-9 text-shadows for performance reasons. The blur radius is limited to 100px.; Opera 9.5 to 10.1 adheres to the old, reverse painting order (in CSS2, the first specified shadow is on the bottom).
- text-shadow, Firefox Android: Firefox for Android versions before 57 have a bug whereby transitions will not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (bug 726550).; From Firefox for Android 4, the blur radius is capped at 300 for performance reasons.; Firefox for Android theoretically supports infinite text-shadows (don't try it).; If the <color> value is unspecified, then Firefox for Android uses the value of the element's color property.
- text-shadow, Safari iOS: In Safari, any shadows that do not explicitly specify a color are transparent.; Safari iOS 1 and 2 only support one text-shadow (displays the first shadow of a comma-separated list and ignores the rest). Safari iOS 3 (WebKit 528) and later support multiple text-shadows.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_effects.scss`. See [MDN: box-shadow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow), [MDN: text-shadow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-shadow), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_effects.scss` | Classes documented on the Box Shadows page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Opacity](./opacity.md) · [Filters & Backdrop](./filters.md)
