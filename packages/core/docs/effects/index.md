# Effects & Motion

Source: https://omniacss.eu/docs/effects/ (version 0.19.12)

Reference for **opacity**, **box-shadow**, **blur**, **filters**, **backdrop filters**, **blend modes**, **transitions**, **transforms**, and **animations**.

One small, real example of every page in this section. The animations run on their own; hover the Transitions tile. The links to the pages are in the table below the example.

#### Every effects page at a glance

HTML:

```html
<!-- Opacity -->
<figure>
  <div class="opacity-100"></div>
  <code>.opacity-100</code>
</figure>
<figure>
  <div class="opacity-60"></div>
  <code>.opacity-60</code>
</figure>
<figure>
  <div class="opacity-30"></div>
  <code>.opacity-30</code>
</figure>

<!-- Box shadows -->
<figure>
  <div class="shadow-sm">Card</div>
  <code>.shadow-sm</code>
</figure>
<figure>
  <div class="shadow-xl">Card</div>
  <code>.shadow-xl</code>
</figure>

<!-- Filters (on an image or any element) -->
<figure><code>original</code></figure>
<figure>
  <div class="grayscale"></div>
  <code>.grayscale</code>
</figure>
<figure>
  <div class="blur-sm"></div>
  <code>.blur-sm</code>
</figure>

<!-- Blend modes: the circles sit on a yellow and blue background -->
<figure>
  <div class="mix-blend-multiply"></div>
  <code>normal · .mix-blend-multiply</code>
</figure>

<!-- Transitions -->
<figure>
  <div class="transition-transform duration-500 ease-spring hover:scale-110">Hover me</div>
  <code>.hover:scale-110</code>
</figure>

<!-- Transforms -->
<figure>
  <div class="rotate-45"></div>
  <code>.rotate-45</code>
</figure>
<figure>
  <div class="skew-x-12"></div>
  <code>.skew-x-12</code>
</figure>
<figure>
  <div class="translate-x-1"></div>
  <code>.translate-x-1</code>
</figure>

<!-- Animations -->
<figure>
  <div class="animate-spin"></div>
  <code>.animate-spin</code>
</figure>
<figure>
  <div class="animate-pulse"></div>
  <code>.animate-pulse</code>
</figure>
<figure>
  <div class="animate-bounce"></div>
  <code>.animate-bounce</code>
</figure>

<!-- Animation properties: an arrow that follows a circle -->
<figure>
  <span class="offset-path-circle offset-rotate-auto offset-anchor-center animate-follow-path"></span>
  <code>.offset-path-circle .animate-follow-path</code>
</figure>
```

All effects classes are generated from SCSS maps and available in `omnia_main.css`.

| Source File | Utilities Provided |
| --- | --- |
| `_effects.scss` | Opacity, box-shadow, mix-blend-mode |
| `_effects_advanced.scss` | Backdrop filter |
| `_filters.scss` | Blur, brightness, contrast, grayscale, etc. |
| `_motion_transforms.scss` | Transition, transform, animation |

## All pages in this section

Every page of the Effects & Motion module.

| Page | Covers |
| --- | --- |
| [Opacity](./opacity.md) | Transparency with `.opacity-{value}`. |
| [Box Shadows](./shadows.md) | Elevation effects with `.shadow-{size}` (and text shadows). |
| [Filters](./filters.md) | Blur, brightness, contrast, grayscale and backdrop filters. |
| [Blend Modes](./blend.md) | `mix-blend-mode` and `background-blend-mode` utilities. |
| [Transitions](./transitions.md) | Animate state changes with `.transition-*`, `.duration-*`, `.ease-*`, `.delay-*`. |
| [Transforms](./transforms.md) | Scale, rotate and translate with the individual transform properties. |
| [Animations](./animations.md) | Ready-made keyframe animations such as `.animate-spin` and `.animate-pulse`. |
| [Animation Properties & Motion Path](./animation-properties.md) | Animation longhands, `linear()` easing, motion path and timeline longhands. |
| [Entry Animations](../starting-style/index.md) | Animate popovers, dialogs and new rows when they appear, with `.starting-*`. |
| [View Transitions](../view-transitions/index.md) | Morph elements between two states or two pages with `.vt-name-*`. |
| [Scroll Animations](../scroll-animations/index.md) | Drive an animation by scrolling instead of time with `.timeline-*`. |

## Generation Pattern

Example of how opacity utilities are generated.

```css
// _effects.scss — opacity example
@each $opacity-key, $opacity-val in $opacity-values {
  .opacity-#{$opacity-key} {
    opacity: $opacity-val;
  }
}
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`box-shadow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow) | ✓ 10 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5.1 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 14 (earlier ◐ -webkit- 14) |
| [`filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter) | ✓ 53 (earlier ◐ -webkit- 18) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 35 (earlier ◐ -webkit- 49) | ✓ 9.1 (earlier ◐ -webkit- 6) | ✓ 40 (earlier ◐ -webkit- 15) | ✓ 53 (earlier ◐ -webkit- 18) | ✓ 35 (earlier ◐ -webkit- 49) | ✓ 9.3 (earlier ◐ -webkit- 6) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 41 (earlier ◐ -webkit- 14) |
| [`transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`mix-blend-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode) | ✓ 41 | ✓ 79 | ✓ 32 | ✓ 8 | ✓ 28 | ✓ 41 | ✓ 32 | ✓ 8 | ✓ 4.0 | ✓ 28 |
| [`animation-duration`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-duration) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`animation-composition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-composition) | ✓ 112 | ✓ 112 | ✓ 115 | ✓ 16 | ✓ 98 | ✓ 112 | ✓ 115 | ✓ 16 | ✓ 23.0 | ✓ 75 |
| [`animation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`@keyframes`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes) | ✓ 43 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`background-blend-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode) | ✓ 35 | ✓ 79 | ✓ 30 | ✓ 8 | ✓ 22 | ✓ 35 | ✓ 30 | ✓ 8 | ✓ 3.0 | ✓ 22 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
| [`opacity`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 2 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`text-shadow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-shadow) | ✓ 2 | ✓ 12 | ✓ 3.5 | ✓ 1.1 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`transform`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform) | ✓ 36 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |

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
- transition, Firefox: Before Firefox 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- transition, Firefox Android: Before Firefox for Android 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox for Android 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox for Android 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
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

These utilities come from `_effects.scss`, `_effects_advanced.scss`, `_filters.scss`, `_motion_transforms.scss`. See [MDN: box-shadow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow), [MDN: filter](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter), [MDN: transition](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition), [MDN: mix-blend-mode](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_effects.scss` | Classes documented on the Effects & Motion page |
| `src/scss/utilities/_effects_advanced.scss` | Classes documented on the Effects & Motion page |
| `src/scss/utilities/_filters.scss` | Classes documented on the Effects & Motion page |
| `src/scss/utilities/_motion_transforms.scss` | Classes documented on the Effects & Motion page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Opacity](./opacity.md) · [Shadows](./shadows.md) · [Filters & Backdrop](./filters.md)
