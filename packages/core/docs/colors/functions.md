# Color Functions

Source: https://omniacss.eu/docs/colors/functions (version 0.19.10)

### Color Functions — what it does

Change the transparency of any Omnia token with `alpha()` or the relative color syntax (`oklch(… / 50%)`), blend tokens with `color-mix()`, switch between light and dark values with `light-dark()` and let the browser pick a readable text color with `contrast-color()`. OmniaCSS adds `.bg-current-*` and `.border-current-*` (alpha steps of the text color) and the `--color-*-mix-*` tokens. Lighter and darker variants come from the tone steps (`-2` … `-95`), so the result stays inside the Omnia palette. See [MDN: Relative colors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors).

**When to use:** A half-transparent brand color, a blend of two tokens, or text that stays readable on any color.

**Gotchas:** `contrast-color()` only answers black or white. It does not pick one of your own colors.

### Alpha: alpha() and the relative color syntax

The relative syntax takes a color apart into its channels (`l c h` for OKLCH) and lets you rebuild it, here with a new alpha. `alpha(from color / 40%)` is the short form that only touches the alpha channel. Both work on `var()` tokens and on `currentColor`.

#### oklch(from var(--color-vividblue-80) l c h / a) and alpha()

HTML:

```html
<style>
  /* the same color with less and less alpha; relative color syntax keeps l, c and h */
  .a100 { background: var(--color-vividblue-80); }
  .a75  { background: oklch(from var(--color-vividblue-80) l c h / 0.75); }
  .a50  { background: oklch(from var(--color-vividblue-80) l c h / 0.5); }
  .a25  { background: oklch(from var(--color-vividblue-80) l c h / 0.25); }

  /* alpha(): only the alpha channel, any color space (with a fallback first) */
  .alpha {
    background: oklch(from var(--color-magenta-50) l c h / 0.4);
    background: alpha(from var(--color-magenta-50) / 40%);
  }
</style>
<div class="a100"></div>
<div class="a75"></div>
<div class="a50"></div>
<div class="a25"></div>
<div class="alpha"></div>
<!-- each box sits on a checkerboard so you see what shows through -->
```

### Alpha of the text color: .bg-current-* and .border-current-*

Set a text color once and derive a soft background and border from it. One class change recolors the whole badge.

| Class | CSS |
| --- | --- |
| `.bg-current-{5\|10\|15\|20\|30\|40\|50\|60\|70\|80}` | background-color: color-mix(in oklch, currentColor {n}%, transparent) |
| `.border-current-{5…80}` | border-color: color-mix(in oklch, currentColor {n}%, transparent) |
| `.bg-{color}-mix-{0…100}` | background-color: var(--color-{color}-mix-{n}) — see [Palettes](./palettes.md) |

#### text-* + bg-current-15 + border-current-40

HTML:

```html
<!-- one text color; background and border are derived from it -->
<div class="text-vividblue-95 dark:text-vividblue-40 bg-current-15 border-1 border-solid border-current-40">
  <b>Info</b>
  <span>A new version is ready to install.</span>
</div>
<div class="text-green-80 dark:text-green-30 bg-current-15 border-1 border-solid border-current-40">
  <b>Paid</b>
  <span>Order 1 was paid on Monday.</span>
</div>
<div class="text-chocolate-95 dark:text-orange-40 bg-current-15 border-1 border-solid border-current-40">
  <b>Waiting</b>
  <span>Order 2 waits for the bank transfer.</span>
</div>
<div class="text-red-95 dark:text-red-30 bg-current-15 border-1 border-solid border-current-40">
  <b>Overdue</b>
  <span>Invoice 3 is seven days late.</span>
</div>
<div class="text-mediumorchid-95 dark:text-magenta-40 bg-current-15 border-1 border-solid border-current-40">
  <b>New</b>
  <span>Customer 1 signed up today.</span>
</div>
<div class="text-teal-90 dark:text-teal-30 bg-current-15 border-1 border-solid border-current-40">
  <b>Shipped</b>
  <span>Order 4 left the warehouse.</span>
</div>
```

### color-mix() and interpolation spaces

`color-mix(in <space>, a p%, b)` blends two colors. The color space decides the path: sRGB goes through gray, OKLab stays bright, OKLCH keeps chroma and can take the long way around the hue wheel. The same `in <space>` works inside gradients.

#### blue-50 → yellow-50 in four spaces

HTML:

```html
<style>
  .srgb   { background: linear-gradient(90deg in srgb, var(--color-blue-50), var(--color-yellow-50)); }
  .oklab  { background: linear-gradient(90deg in oklab, var(--color-blue-50), var(--color-yellow-50)); }
  .oklch  { background: linear-gradient(90deg in oklch, var(--color-blue-50), var(--color-yellow-50)); }
  .longer { background: linear-gradient(90deg in oklch longer hue, var(--color-blue-50), var(--color-yellow-50)); }
</style>
<span class="srgb"></span>
<span class="oklab"></span>
<span class="oklch"></span>
<span class="longer"></span>

<style>
  /* the same idea works in color-mix() */
  .hover-tint { background: color-mix(in oklch, var(--color-blue-50) 85%, var(--color-black-50)); }
</style>
```

### light-dark(): one declaration for both themes

`light-dark(a, b)` picks _a_ or _b_ from the element's `color-scheme`. All `--oc-*` theme tokens are built this way, so components follow the site theme automatically. Below, the same CSS is shown under a forced light and dark scheme.

#### Same rule, color-scheme: light vs dark

HTML:

```html
<b>color-scheme: light</b>
<span>Background, border, text and button color all come from light-dark().</span>
<button type="button">Save</button>
<b>color-scheme: dark</b>
<span>Background, border, text and button color all come from light-dark().</span>
<button type="button">Save</button>
```

CSS:

```css
.cf-scheme {
  background: light-dark(var(--color-white-2), var(--color-black-40));
  color:      light-dark(var(--color-black-40), var(--color-white-60));
  border: 1px solid light-dark(var(--color-mistblue-20), var(--color-black-20));
}
.cf-scheme button {
  background: light-dark(var(--color-vividblue-90), var(--color-vividblue-40));
  color:      light-dark(var(--color-white-50), var(--color-black-50));
}
:root { color-scheme: light dark; }   /* follow the system */
.cf-dark { color-scheme: dark; }      /* force one area */
```

#### light-dark() with images

`light-dark()` now also takes images, not only colors: a different background picture or gradient per theme in one declaration. New in Chromium in 2026 and not in MDN's data yet. Put a plain declaration first, and the image form inside `@supports` when it holds a `var()`: a browser cannot check such a declaration until it computes it, so it would keep it and lose the fallback. Here the fallback is the same gradient built from `light-dark()` colour stops.

#### light-dark() with gradients

HTML:

```html
<div class="oc-alert oc-alert--info mb-1" role="status" id="ld-image-note">
  <p class="oc-alert-description"><b>Not in this browser yet.</b> Your browser does not take images in <code>light-dark()</code>: both panels show the fallback, the same gradient from <code>light-dark()</code> colour stops.</p>
</div>
<div class="ld-panel scheme-light p-1 round-2">Customer 1</div>
<div class="ld-panel scheme-dark p-1 round-2">Customer 1</div>

<style>
  .ld-panel {
    color: light-dark(var(--color-black-40), var(--color-white-2));
    /* fallback: the same gradient from light-dark() colour stops */
    background-image: linear-gradient(
      light-dark(var(--color-white-2), var(--color-black-40)),
      light-dark(var(--color-mistblue-20), var(--color-black-20))
    );
  }
  /* behind @supports: with a var() inside, an older browser would keep the declaration and drop the fallback */
  @supports (background-image: light-dark(linear-gradient(white, white), linear-gradient(black, black))) {
    .ld-panel {
      background-image: light-dark(
        linear-gradient(var(--color-white-2), var(--color-mistblue-20)),
        linear-gradient(var(--color-black-40), var(--color-black-20))
      );
    }
  }
</style>

<script>
  if (CSS.supports("background-image: light-dark(linear-gradient(white, white), linear-gradient(black, black))")) document.getElementById("ld-image-note").hidden = true;
</script>
```

With photos:

```css
.hero {
  background-image: url("hero-light.jpg");                                   /* fallback */
  background-image: light-dark(url("hero-light.jpg"), url("hero-dark.jpg"));
}
.panel {
  background-image: light-dark(
    linear-gradient(var(--color-white-2), var(--color-mistblue-20)),
    linear-gradient(var(--color-black-40), var(--color-black-20))
  );
}
```

The same gradient as a button: [`.oc-btn--soft`](https://omniaui.eu/ui/components/button#soft-gradient) in OmniaUI, with hover, focus, disabled and loading states, every size, and a tone, a module colour or `--oc-btn-tone` for other colours.

### contrast-color(): readable text on any background

`contrast-color(bg)` returns white or black, whichever contrasts most. Keep a fixed color before it for browsers without support. The named classes `.text-contrast-{color}-{step}` do not ask the browser (0.18.0): their black or white is computed per Omnia color at build time, because on mid tones (red-60, magenta-80) Firefox and WebKit picked the weaker one (4.40:1). `.text-contrast` on a background of your own still uses `contrast-color()`.

#### color: contrast-color(var(--bg))

HTML:

```html
<div style="--bg: var(--color-yellow-50)">Order 1<small>yellow-50</small></div>
<div style="--bg: var(--color-vividblue-95)">Order 1<small>vividblue-95</small></div>
<div style="--bg: var(--color-mistblue-10)">Order 1<small>mistblue-10</small></div>
<div style="--bg: var(--color-red-80)">Order 1<small>red-80</small></div>
<div style="--bg: var(--color-teal-70)">Order 1<small>teal-70</small></div>
<div style="--bg: var(--color-orange-50)">Order 1<small>orange-50</small></div>
<div style="--bg: var(--color-lime-30)">Order 1<small>lime-30</small></div>
<div style="--bg: var(--color-indigo-60)">Order 1<small>indigo-60</small></div>
```

CSS:

```css
<style>
  .contrast {
    background: var(--bg);
    color: var(--color-white-50);        /* fallback */
    color: contrast-color(var(--bg));    /* black or white, whichever reads best */
  }
</style>
<div class="contrast" style="--bg: var(--color-yellow-50)">Order 1</div>
<div class="contrast" style="--bg: var(--color-vividblue-95)">Order 1</div>
<div class="contrast" style="--bg: var(--color-mistblue-10)">Order 1</div>
<div class="contrast" style="--bg: var(--color-red-80)">Order 1</div>
<div class="contrast" style="--bg: var(--color-teal-70)">Order 1</div>
<div class="contrast" style="--bg: var(--color-orange-50)">Order 1</div>
<div class="contrast" style="--bg: var(--color-lime-30)">Order 1</div>
<div class="contrast" style="--bg: var(--color-indigo-60)">Order 1</div>
```

### text-contrast-*: the same as a class

Put `text-contrast-yellow-50` next to `bg-yellow-50` and the text is black or white, whichever reads best on that color. There is one for every Omnia color and step (`text-contrast-red`, `text-contrast-red-2` … `text-contrast-red-95`); RAL and HTML colors are left out to keep the stylesheet small. The class carries its own fallback: black or white, computed at build time with the WCAG formula, so older browsers show the same result. For any other background, set `--oc-contrast-bg` and use `text-contrast`; without that variable it reads the page background (`--oc-background`), and older browsers use `--oc-contrast-fallback` or the normal text color.

#### bg-yellow-50 text-contrast-yellow-50

HTML:

```html
<div class="bg-yellow-50 text-contrast-yellow-50">Order 1<small>text-contrast-yellow-50</small></div>
<div class="bg-vividblue-95 text-contrast-vividblue-95">Order 1<small>text-contrast-vividblue-95</small></div>
<div class="bg-mistblue-10 text-contrast-mistblue-10">Order 1<small>text-contrast-mistblue-10</small></div>
<div class="bg-red-80 text-contrast-red-80">Order 1<small>text-contrast-red-80</small></div>
<div class="bg-teal-70 text-contrast-teal-70">Order 1<small>text-contrast-teal-70</small></div>
<div class="bg-orange-50 text-contrast-orange-50">Order 1<small>text-contrast-orange-50</small></div>
<div class="bg-lime-30 text-contrast-lime-30">Order 1<small>text-contrast-lime-30</small></div>
<div class="bg-indigo-60 text-contrast-indigo-60">Order 1<small>text-contrast-indigo-60</small></div>

<!-- any background: tell text-contrast which one, in a class of your own -->
<div class="text-contrast brand-tile">Order 1</div>

/* your own background */
.brand-tile { background: var(--brand); --oc-contrast-bg: var(--brand); }

/* what text-contrast-yellow-50 is */
.text-contrast-yellow-50 { --oc-contrast-bg: var(--color-yellow-50); color: #000; }
@supports (color: contrast-color(red)) {
  .text-contrast-yellow-50 { color: contrast-color(var(--oc-contrast-bg)); }
}
```

### Color spaces

OmniaCSS writes its tokens in OKLCH by default (`$DEFAULT-COLOR-TYPE-VALUE` on [Color system](./system.md)); all of these spaces are valid input and output.

| Function | Channels |
| --- | --- |
| `rgb()`, `#hex` | red green blue (sRGB) |
| `hsl()`, `hwb()` | hue saturation lightness / hue whiteness blackness (sRGB) |
| `lab()`, `lch()` | CIE lightness + a/b or chroma/hue |
| `oklab()`, `oklch()` | Perceptual lightness + a/b or chroma/hue (OmniaCSS default) |
| `color(display-p3 r g b)`, `color(rec2020 …)`, `color(xyz …)` | Wide-gamut and reference spaces |
| `currentColor`, `transparent`, system colors (`Canvas`, `AccentColor` …) | Keywords |

## Browser support

Relative colors, `color-mix()`, `light-dark()` and OKLCH work in all current browsers. `alpha()` and `contrast-color()` are new: write a fallback first.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`oklch() (OKLCH color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| `Relative Oklch colors` | ✓ 122 | ✓ 122 | ✓ 128 | ✓ 18 | ✓ 108 | ✓ 122 | ✓ 128 | ✓ 18 | ✓ 26.0 | ✓ 81 |
| [`alpha()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/alpha) | ✓ 152 | ✓ 152 | ✓ 155 | ✓ 27 | ✓ 136 | ✓ 152 | ✓ 155 | ✓ 27 | ✕ | ✓ 102 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`contrast-color()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/contrast-color) | ✓ 147 | ✓ 147 | ✓ 146 | ✓ 26 | ✓ 131 | ✓ 147 | ✓ 146 | ✓ 26 | ✓ 31.0 | ✓ 98 |
| [`hwb() (HWB color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hwb) | ✓ 101 | ✓ 101 | ✓ 96 | ✓ 15 | ✓ 87 | ✓ 101 | ✓ 96 | ✓ 15 | ✓ 19.0 | ✓ 70 |
| [`lab() (Lab color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/lab) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

`.bg-current-*` and `.border-current-*` come from `_css_functions.scss`; the mix tokens from `_colors_mix.scss`. See [MDN: color-mix()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix) and [MDN: light-dark()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_css_functions.scss` | .bg-current-*, .border-current-* |
| `src/scss/utilities/_colors_mix.scss` | --color-*-mix-* tokens and classes |
| `src/scss/utilities/_colors_contrast.scss` | .text-contrast (contrast-color() with a fallback), .text-contrast-* (black or white computed per color) |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Palettes](./palettes.md) · [Color system](./system.md) · [CSS Functions](../functions/index.md)
