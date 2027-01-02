# Images & Object Fit

Source: https://omniacss.eu/docs/images/ (version 0.19.10)

Control how replaced elements (`<img>`, `<video>`) fill their box with `object-fit` and `object-position`, how they are scaled with `image-rendering`, and how bright HDR content may get with `dynamic-range-limit`. See [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit).

### Images & Object Fit — what it does

`object-fit` decides how an image fills a box with another shape: keep all of it, cut it off, or stretch it.

**When to use:** Photos of any shape in cards, avatars and banners of one size.

**Gotchas:** The image needs a width and a height; without them there is nothing to fit.

### Object fit

`object-fit` is to `<img>` and `<video>` what `background-size` is to backgrounds: it decides how the picture is resized inside a box whose size is fixed by CSS. `cover` fills the box and crops the overflow (hero images, avatars, cards), `contain` shows the whole picture with empty bars, `fill` stretches it (distorts), `none` keeps the natural size and `scale-down` picks the smaller of `none` and `contain`. Gotcha: the box needs both dimensions (or `.aspect-*`), otherwise there is nothing to fit. See [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit).

| Class | CSS |
| --- | --- |
| `.object-contain` | object-fit: contain |
| `.object-cover` | object-fit: cover |
| `.object-fill` | object-fit: fill |
| `.object-none` | object-fit: none |
| `.object-scale-down` | object-fit: scale-down |

All examples on this page use the same test picture. Each square box below holds it with a different class: watch the corners. The striped background is the empty part of the box.

#### Every object-fit value in a square box

HTML:

```html
<img class="object-contain w-full aspect-1" src="photo.jpg" alt="">
<img class="object-cover w-full aspect-1" src="photo.jpg" alt="">
<img class="object-fill w-full aspect-1" src="photo.jpg" alt="">
<img class="object-none w-full aspect-1" src="photo.jpg" alt="">
<img class="object-scale-down w-full aspect-1" src="photo.jpg" alt="">
<!-- avatar: a square crop of any photo -->
<img class="object-cover size-6 round-full" src="photo.jpg" alt="Customer 1">
```

### Object position

`object-position` chooses which part of the picture stays visible when it is cropped (`cover`, `none`) or where it sits when there is spare room (`contain`, `scale-down`). Use `.object-top` to keep faces in portrait crops. The default is `center`. See [MDN: object-position](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position).

| Class | CSS |
| --- | --- |
| `.object-center` | object-position: center |
| `.object-top` | object-position: top |
| `.object-bottom` | object-position: bottom |
| `.object-left` | object-position: left |
| `.object-right` | object-position: right |
| `.object-top-left` | object-position: top left |
| `.object-top-right` | object-position: top right |
| `.object-bottom-left` | object-position: bottom left |
| `.object-bottom-right` | object-position: bottom right |
| `.object-left-top` | object-position: left top |
| `.object-right-bottom` | object-position: right bottom |

With `.object-none` the picture keeps its natural size (480 × 320), which is bigger than each box. The position class picks the part you see: top-left shows the sun, bottom-right shows the bar, and so on.

#### Nine positions, all with object-none

HTML:

```html
<img class="object-none object-top-left w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-top w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-top-right w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-left w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-center w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-right w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-bottom-left w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-bottom w-full h-10" src="photo.jpg" alt="">
<img class="object-none object-bottom-right w-full h-10" src="photo.jpg" alt="">
```

The common case: `.object-cover` in a tall box crops the sides of a wide picture. The position class decides which side you keep.

#### object-cover in a tall box: keep the left, the centre or the right

HTML:

```html
<img class="object-cover object-left w-full h-18" src="photo.jpg" alt="">
<img class="object-cover object-center w-full h-18" src="photo.jpg" alt="">
<img class="object-cover object-right w-full h-18" src="photo.jpg" alt="">
```

### Image rendering

`image-rendering` sets the scaling algorithm used when a raster image is drawn larger or smaller than its natural size. The default `auto` smooths (blurs) the result, `pixelated` and `crisp-edges` keep hard pixel edges. Use `.image-pixelated` for pixel art, sprites and QR codes that are scaled up. It does not affect SVG. See [MDN: image-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering).

| Class | CSS |
| --- | --- |
| `.image-auto` | image-rendering: auto |
| `.image-smooth` | image-rendering: smooth |
| `.image-crisp` | image-rendering: crisp-edges |
| `.image-pixelated` | image-rendering: pixelated |

The same 8 × 8 pixel heart, blown up about 20 times. Compare the edges: blurry with `auto`, sharp squares with `pixelated`.

#### image-rendering on an 8 x 8 pixel sprite, shown 20 times larger

HTML:

```html
<!-- an 8 x 8 pixel picture, shown at 12rem: the browser has to enlarge it -->
<img class="image-auto w-12 h-12" src="sprite-8x8.png" alt="">
<img class="image-smooth w-12 h-12" src="sprite-8x8.png" alt="">
<img class="image-crisp w-12 h-12" src="sprite-8x8.png" alt="">
<img class="image-pixelated w-12 h-12" src="sprite-8x8.png" alt="">
```

### Dynamic range limit

`dynamic-range-limit` caps how bright HDR images and video may render. HDR media can be far brighter than the SDR page around it; `.dynamic-range-standard` keeps thumbnails and ads from glowing next to the UI, `constrained` allows some extra headroom and `no-limit` (the default) shows the full range. It has no visible effect on SDR content or on displays without HDR, so it cannot be demonstrated on every screen. See [MDN: dynamic-range-limit](https://developer.mozilla.org/en-US/docs/Web/CSS/dynamic-range-limit).

| Class | CSS |
| --- | --- |
| `.dynamic-range-standard` | dynamic-range-limit: standard |
| `.dynamic-range-constrained` | dynamic-range-limit: constrained |
| `.dynamic-range-no-limit` | dynamic-range-limit: no-limit |

### Object view box

`object-view-box` crops a replaced element _before_ object-fit is applied, so you can zoom into part of an image or video without a wrapper and `overflow: hidden`. `.object-view-box-center` uses `inset(25%)` (the central half), `.object-view-box-none` resets it. It is currently Chromium-only; elsewhere the full picture is shown, so treat the crop as an enhancement. See [MDN: object-view-box](https://developer.mozilla.org/en-US/docs/Web/CSS/object-view-box).

Three boxes of the same size. The middle one zooms in on the central half of the picture, so only the label is left. In a browser without `object-view-box` all three look the same.

#### object-view-box: zoom into the centre without a wrapper

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>object-view-box</code>
  : all three pictures show the whole image.
</div>
<img class="object-cover w-full" src="photo.jpg" alt="">                         <!-- no view box: the whole picture -->
<img class="object-cover object-view-box-center w-full" src="photo.jpg" alt="">
<!-- undo an inherited crop -->
<img class="object-cover object-view-box-none w-full" src="photo.jpg" alt="">
```

### Resolution-aware images with image-set()

`image-set()` lets CSS pick the right candidate for a background, mask or `list-style-image` by pixel density (`1x`, `2x`) or format (`type()`), the CSS counterpart of `srcset`. Put the most modern format first; the browser takes the first candidate it supports. See [MDN: image-set()](https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set).

```css
.hero {
  background-image: image-set(
    url("hero.avif") type("image/avif") 1x,
    url("hero@2x.avif") type("image/avif") 2x,
    url("hero.jpg") 1x
  );
  background-size: cover;
}
```

## Browser support

Unsupported values are ignored: the image keeps its default fit, scaling or brightness.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`object-position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`image-rendering`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering) | ✓ 13 | ✓ 79 | ✓ 3.6 | ✓ 6 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 6 | ✓ 1.0 | ✓ 14 |
| `image-rendering: pixelated` | ✓ 41 | ✓ 79 | ✓ 93 | ✓ 10 | ✓ 26 | ✓ 41 | ✓ 93 | ✓ 10 | ✓ 4.0 | ✓ 26 |
| [`dynamic-range-limit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit) | ✓ 136 | ✓ 136 | ✕ | ✓ 26 | ✓ 121 | ✓ 136 | ✕ | ✓ 26 | ✓ 29.0 | ✓ 90 |
| [`object-view-box`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-view-box) | ✓ 104 | ✓ 104 | ✕ | ✓ 27.3 | ✓ 90 | ✓ 104 | ✕ | ✓ 27.3 | ✓ 20.0 | ✓ 71 |
| [`image-set()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/image/image-set) | ✓ 113 (earlier ◐ -webkit- 113) | ✓ 113 (earlier ◐ -webkit- 113) | ✓ 89 (earlier ◐ -webkit- 90) | ✓ 17 (earlier ◐ -webkit- 17) | ✓ 99 (earlier ◐ -webkit- 99) | ✓ 113 (earlier ◐ -webkit- 113) | ✓ 89 (earlier ◐ -webkit- 90) | ✓ 17 (earlier ◐ -webkit- 17) | ✓ 23.0 (earlier ◐ -webkit- 23.0) | ✓ 76 (earlier ◐ -webkit- 76) |

Notes:

- dynamic-range-limit, Safari: Requires macOS 26 or later.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Image utilities come from `_layout_flow.scss` in `src/scss/utilities/`. Aspect ratios are in `_aspect.scss`. See [MDN: image-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layout_flow.scss` | object-fit, object-position, image-rendering, dynamic-range-limit |
| `src/scss/utilities/_aspect.scss` | aspect-ratio utilities |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Aspect ratio](../sizing/aspect.md) · [Shapes & Clipping](../shapes/index.md) · [Layout flow](../layout/flow.md)
