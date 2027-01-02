# Backgrounds

Source: https://omniacss.eu/docs/layout/backgrounds (version 0.19.10)

Utilities for controlling background images, gradients, and positioning.

### Backgrounds — what it does

These classes control the layers of a `background`: the image or gradient, its size, position, repeat, attachment and the box it is clipped or positioned to.

**When to use:** Hero images, patterns, textured panels, gradient text.

**Gotchas:** `bg-cover` and `bg-contain` only make sense for images with an intrinsic size (a plain gradient always fills the box); `bg-fixed` is ignored or janky on many mobile browsers; and a background is not read by assistive technology, so keep meaningful images in `<img>`. See [MDN: background](https://developer.mozilla.org/en-US/docs/Web/CSS/background), [MDN: background-position](https://developer.mozilla.org/en-US/docs/Web/CSS/background-position) and [MDN: background-clip](https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip).

| Class Group | Available Utilities |
| --- | --- |
| Image | `.bg-image-none`, `.bg-image-gradient-*`, `.bg-image-radial` |
| Size | `.bg-cover`, `.bg-contain`, `.bg-size-auto`, `.bg-size-full` (100% 100%), `.bg-size-x-0` (0% 100%), `.bg-size-y-0` (100% 0%) |
| Position | `.bg-pos-center`, `.bg-pos-top`, `.bg-pos-bottom`, etc. |
| Repeat | `.bg-no-repeat`, `.bg-repeat`, `.bg-repeat-x/y` |
| Attachment | `.bg-fixed`, `.bg-local`, `.bg-scroll` |

`.bg-image-none` removes a background image. There is nothing to see, so it has no example of its own: use it to switch an image off, for example at a breakpoint with `md:bg-image-none`.

### Built-in gradient images

The two built-in gradient images. Put content on a solid chip (as here), not straight on the gradient, so it stays readable at every point of the gradient.

#### bg-image-gradient-to-r, bg-image-radial

HTML:

```html
<style>
  .bg-swatch { display: flex; align-items: end; min-block-size: 9rem; padding: 12px; border-radius: 12px; }
  .bg-swatch span { padding: 4px 10px; border-radius: 999px; background: var(--oc-card); color: var(--oc-foreground); font-size: 0.8rem; font-weight: 600; }
</style>
<div class="bg-image-gradient-to-r bg-swatch"><span>Linear, to the right</span></div>
<div class="bg-image-radial bg-swatch"><span>Radial, from the center</span></div>

<!-- Demo boxes: min-height 9rem; the label is a chip with a solid background -->
```

### Background repeat: all values

A 2.5rem dot tile on a 7rem box. `round` stretches the tiles so a whole number fits, `space` keeps the size and distributes the gaps.

#### bg-repeat, bg-no-repeat, bg-repeat-x/y, round, space

HTML:

```html
<style>
  .lay-bgbox { block-size: 7rem; border: 1px solid var(--oc-border); border-radius: 8px; background-color: var(--oc-card); }
  .lay-bgbox--dots.lay-bgbox--dots { background-image: radial-gradient(circle, var(--color-dodgerblue-90) 0 32%, transparent 34%); background-size: 2.5rem 2.5rem; }
</style>
<div class="lay-bgbox bg-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-repeat-x lay-bgbox--dots"></div>
<div class="lay-bgbox bg-repeat-y lay-bgbox--dots"></div>
<div class="lay-bgbox bg-repeat-round lay-bgbox--dots"></div>
<div class="lay-bgbox bg-repeat-space lay-bgbox--dots"></div>
```

### Background position: all values

With `.bg-no-repeat` a single tile is placed in the box with each `.bg-pos-*` class.

#### bg-pos-*

HTML:

```html
<style>
  .lay-bgbox { block-size: 7rem; border: 1px solid var(--oc-border); border-radius: 8px; background-color: var(--oc-card); }
  .lay-bgbox--dots.lay-bgbox--dots { background-image: radial-gradient(circle, var(--color-dodgerblue-90) 0 32%, transparent 34%); background-size: 2.5rem 2.5rem; }
</style>
<div class="lay-bgbox bg-pos-center bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-top bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-bottom bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-left bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-right bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-left-top bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-left-bottom bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-right-top bg-no-repeat lay-bgbox--dots"></div>
<div class="lay-bgbox bg-pos-right-bottom bg-no-repeat lay-bgbox--dots"></div>
```

### Background size: auto, cover, contain

The same 160 × 100 picture in three boxes of the same size. Compare how much of the picture you see and how much of the box it fills.

#### bg-size-auto, bg-cover, bg-contain

HTML:

```html
<style>
  /* photo.svg is a 160 × 100 picture */
  .photo { height: 10rem; background-image: url(photo.svg); }
</style>
<div class="photo bg-no-repeat bg-pos-center bg-size-auto"></div>
<div class="photo bg-no-repeat bg-pos-center bg-cover"></div>
<div class="photo bg-no-repeat bg-pos-center bg-contain"></div>
```

### Background attachment: scroll, local, fixed

Scroll the order list inside each box and watch the dots. With `.bg-scroll` the dots stay put, with `.bg-local` they scroll with the text, and with `.bg-fixed` they are pinned to the browser window, so they also stay put when you scroll the page itself.

#### bg-scroll, bg-local, bg-fixed

HTML:

```html
<style>
  /* a dot pattern behind a scrolling list */
  .dots { height: 10rem; background-image: radial-gradient(circle, light-dark(var(--color-teal-70), var(--color-teal-10)) 0 18%, transparent 20%); background-size: 1.75rem 1.75rem; }
</style>
<div class="dots overflow-y-auto bg-scroll" tabindex="0">
  <span class="block">Order 1001</span>
  <span class="block">Order 1002</span>
  <span class="block">Order 1003</span>
  <span class="block">Order 1004</span>
  <span class="block">Order 1005</span>
  <span class="block">Order 1006</span>
  <span class="block">Order 1007</span>
  <span class="block">Order 1008</span>
  <span class="block">Order 1009</span>
  <span class="block">Order 1010</span>
</div>
<div class="dots overflow-y-auto bg-local" tabindex="0">
  <span class="block">Order 1001</span>
  <span class="block">Order 1002</span>
  <span class="block">Order 1003</span>
  <span class="block">Order 1004</span>
  <span class="block">Order 1005</span>
  <span class="block">Order 1006</span>
  <span class="block">Order 1007</span>
  <span class="block">Order 1008</span>
  <span class="block">Order 1009</span>
  <span class="block">Order 1010</span>
</div>
<div class="dots overflow-y-auto bg-fixed" tabindex="0">
  <span class="block">Order 1001</span>
  <span class="block">Order 1002</span>
  <span class="block">Order 1003</span>
  <span class="block">Order 1004</span>
  <span class="block">Order 1005</span>
  <span class="block">Order 1006</span>
  <span class="block">Order 1007</span>
  <span class="block">Order 1008</span>
  <span class="block">Order 1009</span>
  <span class="block">Order 1010</span>
</div>
```

### Background clip and origin

`.bg-clip-*` decides how far the background paints (border, padding or content box, or the glyphs of the text); `.bg-origin-*` decides where the 0,0 of the image sits. Here a 12px dashed border and 16px padding make the difference visible.

#### bg-clip-border / padding / content

HTML:

```html
<style>
  .lay-clipbox { display: grid; place-items: center; min-block-size: 6rem; padding: 18px; border: 12px dashed var(--color-darkorange-90); border-radius: 10px; background-color: var(--color-vividblue-90); color: var(--color-white-50); font-weight: 700; }
</style>
<div class="lay-clipbox bg-clip-border">content</div>
<div class="lay-clipbox bg-clip-padding">content</div>
<div class="lay-clipbox bg-clip-content">content</div>
```

The origin moves the starting point of a background image. Here one dot is placed with `.bg-no-repeat .bg-pos-left-top`; only the origin class changes.

#### bg-origin-border, bg-origin-padding, bg-origin-content

HTML:

```html
<style>
  .lay-originbox { min-block-size: 7rem; padding: 18px; border: 12px dashed var(--color-darkorange-90); border-radius: 10px; background-color: var(--oc-card); background-image: radial-gradient(circle, var(--color-vividblue-90) 0 45%, transparent 47%); background-size: 2.5rem 2.5rem; }
</style>
<div class="lay-originbox bg-no-repeat bg-pos-left-top bg-origin-border"></div>
<div class="lay-originbox bg-no-repeat bg-pos-left-top bg-origin-padding"></div>
<div class="lay-originbox bg-no-repeat bg-pos-left-top bg-origin-content"></div>
```

### Gradient border with bg-clip-border-area

`.bg-clip-border-area` paints the background only under the border. Give the element a transparent border and a gradient background, and the border gets the gradient, also with round corners. Works in Chrome 150, Firefox 162 and Safari 18.2; older browsers fill the whole box, so check with `supports-[background-clip:border-area]:` when the text must stay readable there.

#### bg-clip-border-area

HTML:

```html
<style>
  .lay-gradborder { display: grid; place-items: center; min-block-size: 6rem; border: 6px solid transparent; border-radius: 16px; background-image: linear-gradient(90deg, var(--color-dodgerblue-90), var(--color-magenta-90), var(--color-darkorange-90)); font-weight: 700; }
</style>
<div class="lay-gradborder bg-clip-border-area">Order 1</div>
<div class="lay-gradborder bg-clip-border text-white">Order 1</div>
```

### Gradient text with bg-clip-text

Paint a gradient as the background, clip it to the glyphs and make the text color transparent. Always keep a solid `color` fallback for browsers or modes where clipping fails (forced colors).

#### bg-clip-text

HTML:

```html
<style>
  .lay-cliptext { font-size: clamp(2rem, 7vw, 3.4rem); font-weight: 900; letter-spacing: -0.02em; line-height: 1.1; color: transparent; background-image: linear-gradient(90deg, var(--color-dodgerblue-90), var(--color-magenta-90), var(--color-darkorange-90)); }
</style>
<div class="lay-cliptext bg-clip-text">Gradient text</div>
```

### A fill that grows: bg-size-x-0 and bg-size-full

`background-size` can be animated. Start a one-color gradient at `.bg-size-x-0` (no width) or `.bg-size-y-0` (no height) and grow it to `.bg-size-full` on hover. Clipped to outlined text it fills the letters; on a button or link it becomes a sweep. Hover a word.

#### bg-size-x-0 / bg-size-y-0 to hover:bg-size-full

HTML:

```html
<!-- .lay-fillword: the size of the word (page CSS) -->
<div class="lay-fillword cursor-default text-stroke-2 text-stroke-current text-fill-transparent bg-clip-text bg-linear-to-r from-teal to-teal bg-no-repeat bg-pos-left bg-size-x-0 hover:bg-size-full transition-all duration-700">Company 1</div>
<div class="lay-fillword cursor-default text-stroke-2 text-stroke-current text-fill-transparent bg-clip-text bg-linear-to-r from-magenta to-magenta bg-no-repeat bg-pos-bottom bg-size-y-0 hover:bg-size-full transition-all duration-700">Company 1</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`background-clip`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip) | ✓ 1 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 (earlier ◐ -webkit- 15) | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 11 (earlier ◐ -webkit- 14) |
| `background-clip: border-area` | ✓ 150 | ✓ 150 | ✓ 162 | ✓ 18.2 | ✓ 134 | ✓ 150 | ✓ 162 | ✓ 18.2 | ✕ | ✓ 101 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_backgrounds.scss`. See [MDN: background-clip](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_backgrounds.scss` | Classes documented on the Backgrounds page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Layering](./layering.md) · [Layout Flow](./flow.md)
