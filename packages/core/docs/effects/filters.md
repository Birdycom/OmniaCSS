# Blur Filters

Source: https://omniacss.eu/docs/effects/filters (version 0.19.12)

Apply Gaussian blur effects to elements using `.blur-{size}`.

### Blur Filters — what it does

`filter` applies graphical effects (blur, color shifts, shadows) to an element and everything inside it, after it is rendered.

**When to use:** Image treatments, disabled/hover states, quick duotone-ish looks, icon recoloring.

**Gotchas:** Each utility sets the whole `filter` property, so classes on one element do _not_ stack (the last one wins); a filter creates a stacking context and a containing block for fixed descendants; heavy blurs on large areas cost GPU time. To take a filter away on hover or keyboard focus use `hover:filter-none`, `focus-visible:filter-none`, or `group-hover:filter-none` / `group-focus-visible:filter-none` inside a `.group`, faded with `.transition-filter`, as the practical examples below show. See [MDN: filter](https://developer.mozilla.org/en-US/docs/Web/CSS/filter).

Every example uses the same test picture: a flat landscape above a strip of six colors and a grey ramp from white to black. The strip shows what a filter does to color, the ramp shows what it does to light and dark.

### Blur

`blur()` applies a Gaussian blur; the value is the standard deviation in pixels. Use it for placeholders, depth of field and to soften decorative backgrounds. [MDN: blur()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur)

| Class | Filter value |
| --- | --- |
| `.blur-none` | blur(0) |
| `.blur-sm` | blur(4px) |
| `.blur` | blur(8px) |
| `.blur-md` | blur(12px) |
| `.blur-lg` | blur(16px) |
| `.blur-xl` | blur(24px) |
| `.hover:filter-none` · `.focus-visible:filter-none` | filter: none on :hover / :focus-visible (any filter class, v0.18.0) |
| `.group-hover:filter-none` · `.group-focus-visible:filter-none` | filter: none when a parent with `.group` is hovered / has keyboard focus (v0.18.0) |

Compare the edges of the barn and the sun: at `.blur-sm` they are soft, from `.blur-lg` the shapes melt into each other. Each picture sits in a wrapper with `overflow: hidden`, so the blur does not bleed past the rounded corners.

#### Blur

HTML:

```html
<!-- .flt-clip, .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-clip"><div class="flt-pic blur-none"></div></div>
<div class="flt-clip"><div class="flt-pic blur-sm"></div></div>
<div class="flt-clip"><div class="flt-pic blur"></div></div>
<div class="flt-clip"><div class="flt-pic blur-md"></div></div>
<div class="flt-clip"><div class="flt-pic blur-lg"></div></div>
<div class="flt-clip"><div class="flt-pic blur-xl"></div></div>

<!-- The same classes in your own markup -->
<div class="overflow-hidden round-3">
  <img class="blur-md" src="photo.jpg" alt="Photo">
</div>
```

In practice: hide an amount until the reader asks for it. Hover the card or focus it with Tab and the blur fades away. The card is a `.group`; the amount has `.blur-sm`, and `group-hover:filter-none` with `group-focus-visible:filter-none` take the blur away again, faded by `.transition-filter`.

#### Practical: blurred amount that shows on hover or focus

HTML:

```html
<!-- .flt-grid, .flt-grid--cards, .flt-secret: the grid and the card look from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-grid flt-grid--cards">
  <div class="flt-secret group" tabindex="0"><small>Customer 1 · open invoices</small><strong class="blur-sm transition-filter duration-300 group-hover:filter-none group-focus-visible:filter-none">€ 1,280.00</strong><small>Hover or focus to show</small></div>
  <div class="flt-secret group" tabindex="0"><small>Company 1 · balance</small><strong class="blur-sm transition-filter duration-300 group-hover:filter-none group-focus-visible:filter-none">€ 24,915.40</strong><small>Hover or focus to show</small></div>
  <div class="flt-secret group" tabindex="0"><small>Product 1 · margin</small><strong class="blur-sm transition-filter duration-300 group-hover:filter-none group-focus-visible:filter-none">38 %</strong><small>Hover or focus to show</small></div>
</div>
```

## Color & Light Filters

Adjust brightness, contrast, grayscale, hue, saturation and more.

### Brightness

`brightness()` multiplies the light of every pixel: below 100 darkens, above lightens. Useful for dimming images behind text or hover states. [MDN: brightness()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/brightness)

| Class | Filter value |
| --- | --- |
| `.brightness-50` | brightness(0.5) |
| `.brightness-75` | brightness(0.75) |
| `.brightness-90` | brightness(0.9) |
| `.brightness-100` | brightness(1) |
| `.brightness-110` | brightness(1.1) |
| `.brightness-125` | brightness(1.25) |

Watch the grey ramp at the bottom: at 50 the light greys turn mid-grey, at 125 the two lightest steps both become white.

#### Brightness

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic brightness-50"></div>
<div class="flt-pic brightness-75"></div>
<div class="flt-pic brightness-90"></div>
<div class="flt-pic brightness-100"></div>
<div class="flt-pic brightness-110"></div>
<div class="flt-pic brightness-125"></div>

<!-- The same classes in your own markup -->
<img class="brightness-75" src="photo.jpg" alt="Photo">
```

### Contrast

`contrast()` pushes tones away from (above 100) or towards (below 100) mid-grey. Look at the grey ramp: at 50 all six steps crowd towards grey, at 150 the dark steps merge into black. [MDN: contrast()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/contrast)

| Class | Filter value |
| --- | --- |
| `.contrast-50` | contrast(0.5) |
| `.contrast-75` | contrast(0.75) |
| `.contrast-100` | contrast(1) |
| `.contrast-125` | contrast(1.25) |
| `.contrast-150` | contrast(1.5) |

#### Contrast

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic contrast-50"></div>
<div class="flt-pic contrast-75"></div>
<div class="flt-pic contrast-100"></div>
<div class="flt-pic contrast-125"></div>
<div class="flt-pic contrast-150"></div>

<!-- The same classes in your own markup -->
<img class="contrast-125" src="photo.jpg" alt="Photo">
```

### Grayscale & sepia

Remove color completely (`grayscale`) or tint to a warm brown (`sepia`). The `-0` classes reset the effect. [MDN: grayscale()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/grayscale), [MDN: sepia()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/sepia)

| Class | Filter value |
| --- | --- |
| `.grayscale-0` | grayscale(0) |
| `.grayscale` | grayscale(1) |
| `.sepia-0` | sepia(0) |
| `.sepia` | sepia(1) |

The color strip tells the story: with `.grayscale` the six hues become six greys, with `.sepia` they become six browns.

#### Grayscale & sepia

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic grayscale-0"></div>
<div class="flt-pic grayscale"></div>
<div class="flt-pic sepia"></div>

<!-- The same classes in your own markup -->
<img class="grayscale" src="photo.jpg" alt="Photo">
<img class="sepia" src="photo.jpg" alt="Photo">
```

In practice: product pictures stay grey until you point at one. Hover a card or Tab to it; the color fades in. The picture carries `.grayscale`; the card is a `.group`, so `group-hover:filter-none` and `group-focus-visible:filter-none` on the picture give the colors back, faded by `.transition-filter`.

#### Practical: grayscale until hover or focus

HTML:

```html
<!-- .flt-grid, .flt-swap, .flt-pic: the grid, the card and the picture from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-grid">
  <figure class="flt-swap group" tabindex="0"><div class="flt-pic grayscale transition-filter duration-500 group-hover:filter-none group-focus-visible:filter-none"></div><figcaption><strong>Product 1</strong><span>€ 49</span></figcaption></figure>
  <figure class="flt-swap group" tabindex="0"><div class="flt-pic grayscale transition-filter duration-500 group-hover:filter-none group-focus-visible:filter-none"></div><figcaption><strong>Product 2</strong><span>€ 59</span></figcaption></figure>
  <figure class="flt-swap group" tabindex="0"><div class="flt-pic grayscale transition-filter duration-500 group-hover:filter-none group-focus-visible:filter-none"></div><figcaption><strong>Product 3</strong><span>€ 69</span></figcaption></figure>
</div>

<!-- The same classes in your own markup -->
<figure class="group" tabindex="0">
  <img class="grayscale transition-filter duration-500 group-hover:filter-none group-focus-visible:filter-none" src="product-1.jpg" alt="Product 1">
  <figcaption>Product 1</figcaption>
</figure>
```

### Hue rotate

`hue-rotate()` spins every color around the color wheel by an angle, a cheap way to re-skin an illustration. Follow the sky, the sun and the color strip: every hue moves along the color wheel, at 180 the blue sky turns peach. The greys do not change at all. [MDN: hue-rotate()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/hue-rotate)

| Class | Filter value |
| --- | --- |
| `.hue-rotate-0` | hue-rotate(0deg) |
| `.hue-rotate-15` | hue-rotate(15deg) |
| `.hue-rotate-30` | hue-rotate(30deg) |
| `.hue-rotate-60` | hue-rotate(60deg) |
| `.hue-rotate-90` | hue-rotate(90deg) |
| `.hue-rotate-180` | hue-rotate(180deg) |

#### Hue rotate

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic hue-rotate-0"></div>
<div class="flt-pic hue-rotate-15"></div>
<div class="flt-pic hue-rotate-30"></div>
<div class="flt-pic hue-rotate-60"></div>
<div class="flt-pic hue-rotate-90"></div>
<div class="flt-pic hue-rotate-180"></div>

<!-- The same classes in your own markup -->
<img class="hue-rotate-90" src="illustration.svg" alt="Photo">
```

### Invert

`invert` flips every channel: white becomes black, red becomes cyan. Look at the grey ramp: it now runs from black to white. [MDN: invert()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/invert)

| Class | Filter value |
| --- | --- |
| `.invert-0` | invert(0) |
| `.invert` | invert(1) |

#### Invert

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic invert-0"></div>
<div class="flt-pic invert"></div>

<!-- The same classes in your own markup -->
<img class="invert" src="photo.jpg" alt="Photo">
```

In practice: a black logo (a ring with a square) disappears on a dark background. `.invert` turns it white without a second image file. OmniaCSS has no `dark:` variant for filters, so add the class from your theme switch or write the rule inside your dark theme.

#### Practical: a black logo on a dark background

HTML:

```html
<!-- .flt-panel, .flt-logo: the two backgrounds and a black logo drawn in page CSS (decoration only); .invert carries the effect -->
<div class="flt-panel flt-panel--light"><div class="flt-logo"></div><div>Light background, no filter</div></div>
<div class="flt-panel flt-panel--dark"><div class="flt-logo"></div><div>Dark background, no filter: the logo is gone</div></div>
<div class="flt-panel flt-panel--dark"><div class="flt-logo invert"></div><div>Dark background with <code>.invert</code></div></div>

<!-- The same class in your own markup: a black logo file on a dark background -->
<img class="invert" src="logo-black.svg" alt="Company 1">
```

### Saturate

`saturate()` boosts (above 100) or mutes (below 100) color intensity; `saturate-0` equals grayscale. Look at the hills and the color strip: at 50 they look washed out, at 200 they glow. [MDN: saturate()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/saturate)

| Class | Filter value |
| --- | --- |
| `.saturate-0` | saturate(0) |
| `.saturate-50` | saturate(0.5) |
| `.saturate-100` | saturate(1) |
| `.saturate-150` | saturate(1.5) |
| `.saturate-200` | saturate(2) |

#### Saturate

HTML:

```html
<!-- .flt-pic: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic saturate-0"></div>
<div class="flt-pic saturate-50"></div>
<div class="flt-pic saturate-100"></div>
<div class="flt-pic saturate-150"></div>
<div class="flt-pic saturate-200"></div>

<!-- The same classes in your own markup -->
<img class="saturate-150" src="photo.jpg" alt="Photo">
```

### Drop shadow

`drop-shadow()` casts a shadow that follows the _alpha shape_ of the element (transparent PNGs, SVG, clipped shapes, pseudo-elements), unlike `box-shadow` which always follows the box. Combine it with a color class such as `.drop-shadow-blue` to tint it. [MDN: drop-shadow()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/drop-shadow)

| Class | Filter value |
| --- | --- |
| `.drop-shadow-none` | drop-shadow(0 0 transparent) |
| `.drop-shadow-sm` | drop-shadow(0 1px 1px shadow color / 0.2) |
| `.drop-shadow` | drop-shadow(0 2px 2px shadow color / 0.25) |
| `.drop-shadow-md` | drop-shadow(0 4px 4px shadow color / 0.28) |
| `.drop-shadow-lg` | drop-shadow(0 8px 8px shadow color / 0.32) |
| `.drop-shadow-{color}` | --oc-shadow-color: var(--color-{color}-50) (default black) |

Each speech bubble is a rounded box with a small triangle tail. The shadow grows from `-sm` to `-lg` and always wraps the tail too. The field stays light in both themes because the default shadow color is black.

#### Drop shadow

HTML:

```html
<!-- .flt-bubble: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-bubble drop-shadow-none">Hi Customer 1</div>
<div class="flt-bubble drop-shadow-sm">Hi Customer 1</div>
<div class="flt-bubble drop-shadow">Hi Customer 1</div>
<div class="flt-bubble drop-shadow-md">Hi Customer 1</div>
<div class="flt-bubble drop-shadow-lg">Hi Customer 1</div>
```

Why it matters: the same bubble with a `box-shadow` of the same size (left) and with `.drop-shadow-lg` (right). Only the drop shadow includes the tail.

#### box-shadow vs drop-shadow on a speech bubble

HTML:

```html
<!-- .bubble: a rounded box with a small tail drawn by ::after (page CSS) -->
<!-- flt-box-shadow (page CSS): box-shadow: 0 8px 8px oklch(from var(--color-black-50) l c h / 0.32), the size of drop-shadow-lg -->
<div class="bubble flt-box-shadow">Your order has shipped.</div>
<div class="bubble drop-shadow-lg">Your order has shipped.</div>
```

## Backdrop Filters

Glassmorphism effects using `.backdrop-blur-{size}` and friends.

**What it does:** backdrop filters apply the same effects to whatever is painted _behind_ the element, visible through its (semi-)transparent background: the classic frosted glass. **When to use:** sticky headers, modals, popovers, cards over imagery. **Gotchas:** the element needs a translucent background or you see nothing; parents with `overflow: hidden` and a radius clip the blur edge; and performance drops with large blurred areas. See [MDN: backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter).

| Class | backdrop-filter |
| --- | --- |
| `.backdrop-filter-none` | none |
| `.backdrop-blur-sm` · `.backdrop-blur` · `.backdrop-blur-md` | blur(4px) / blur(8px) / blur(12px) |
| `.backdrop-brightness-{50,100,125}` | brightness(0.5 / 1 / 1.25) |
| `.backdrop-contrast-{50,100,150}` | contrast(0.5 / 1 / 1.5) |
| `.backdrop-saturate-{0,100,150}` | saturate(0 / 1 / 1.5) |
| `.glass` | the shared glass filter `--oc-liquid-filter` when it is set (OmniaUI: the same as the liquid glass and the glass button), else blur(14px) saturate(1.4); change it with --oc-glass-backdrop; plus a white tint at 12% (--oc-glass-tint, --oc-glass-alpha) and a 1px edge in that tint |
| `.backdrop-grayscale` · `.backdrop-sepia` · `.backdrop-invert` (and `-0`) | grayscale(1) / sepia(1) / invert(1) |
| `.backdrop-hue-rotate-{0,30,90,180}` | hue-rotate(…deg) |
| `.backdrop-opacity-{0,50,100}` | opacity(0 / 0.5 / 1) |

### Backdrop blur

In every picture a glass panel covers the right half. Compare the left half (no filter) with what you see through the glass: the sun, the barn and the swatch edges get blurrier from left to right.

#### Backdrop blur

HTML:

```html
<!-- .flt-pic, .flt-glass: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic"><div class="flt-glass backdrop-blur-sm"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-blur"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-blur-md"></div></div>

<!-- The same classes in your own markup -->
<div class="relative">
  <img src="photo.jpg" alt="Photo">
  <div class="absolute inset-0 backdrop-blur-md bg-white-mix-10"></div>
</div>
```

In practice: a caption bar across the top of a photo. The bar has a 72% card background plus `.backdrop-blur-md`, so the name and price stay readable while the picture still shows through.

#### Practical: frosted caption bar on a picture

HTML:

```html
<figure class="relative overflow-hidden round-3">
  <img src="product-1.jpg" alt="Product 1">
  <!-- flt-caption = page CSS of this demo: a bar across the top (inset: 0 0 auto) with a 72% card color,
       background: oklch(from var(--oc-card) l c h / 0.72) -->
  <figcaption class="flt-caption backdrop-blur-md">
    <strong>Product 1</strong>
    <span>€ 49</span>
    <div class="backdrop-blur-md"><strong>Product 1</strong><span>€ 49</span></div>
  </figcaption>
</figure>
```

### Glass

`.glass` is frosted glass in one class: a translucent white tint, a faint edge in the same tint and a blurred, more colourful backdrop: `blur(14px) saturate(1.4)` on its own, or with OmniaUI the shared token `--oc-liquid-filter`, the same glass as the [liquid glass](https://omniaui.eu/ui/components/glass#liquid) and the [glass button](https://omniaui.eu/ui/components/button#showcase-buttons). Change the tint, its strength and the filter with three variables. Compare the left half of each picture (no glass) with the right half.

#### Glass

HTML:

```html
<!-- .flt-pic, .flt-pane: the picture and the place of the pane (page CSS); .glass carries the effect -->
<div class="flt-pic"><div class="flt-pane glass"></div></div>
<div class="flt-pic"><div class="flt-pane glass flt-pane--tint"></div></div>
<div class="flt-pic"><div class="flt-pane glass flt-pane--blur-4"></div></div>

<style>
  /* tune .glass: set its tokens in a class of your own */
  .flt-pane--tint { --oc-glass-tint: var(--color-black-50); --oc-glass-alpha: 0.3; }
  .flt-pane--blur-4 { --oc-glass-backdrop: blur(4px); }
</style>
```

### Backdrop brightness, contrast, saturate

Same functions as the element filters, applied only to what is behind the panel. The left half of each picture is the original for comparison.

#### Backdrop brightness, contrast, saturate

HTML:

```html
<!-- .flt-pic, .flt-glass: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic"><div class="flt-glass backdrop-brightness-50"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-brightness-125"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-contrast-50"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-contrast-150"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-saturate-0"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-saturate-150"></div></div>

<!-- The same classes in your own markup -->
<div class="absolute inset-0 backdrop-brightness-50 bg-white-mix-5"></div>
```

### Backdrop grayscale, sepia, invert, hue-rotate

Color-shifting what shows through the glass. Follow the color strip and the grey ramp across the edge of the panel.

#### Backdrop grayscale, sepia, invert, hue-rotate

HTML:

```html
<!-- .flt-pic, .flt-glass: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="flt-pic"><div class="flt-glass backdrop-grayscale"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-sepia"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-invert"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-hue-rotate-30"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-hue-rotate-90"></div></div>
<div class="flt-pic"><div class="flt-glass backdrop-hue-rotate-180"></div></div>

<!-- The same classes in your own markup -->
<div class="absolute inset-0 backdrop-hue-rotate-180 bg-white-mix-5"></div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter) | ✓ 53 (earlier ◐ -webkit- 18) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 35 (earlier ◐ -webkit- 49) | ✓ 9.1 (earlier ◐ -webkit- 6) | ✓ 40 (earlier ◐ -webkit- 15) | ✓ 53 (earlier ◐ -webkit- 18) | ✓ 35 (earlier ◐ -webkit- 49) | ✓ 9.3 (earlier ◐ -webkit- 6) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 41 (earlier ◐ -webkit- 14) |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |

Notes:

- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_filters.scss`. See [MDN: filter](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter), [MDN: backdrop-filter](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_filters.scss` | Classes documented on the Blur Filters page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Shadows](./shadows.md) · [Blend Modes](./blend.md)
