# Shapes & Clipping

Source: https://omniacss.eu/docs/shapes/ (version 0.19.12)

Clip elements to geometric shapes with `clip-path`, and let text flow around a floated shape with `shape-outside`. The `.clip-shape-*` classes use the newer `shape()` function for responsive curves. See [MDN: clip-path](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path).

### Shapes & Clipping — what it does

`clip-path` hides everything outside a shape; the hidden part no longer paints or receives pointer events.

**When to use:** Non-rectangular images and cards, diagonal section edges, reveal animations.

**Gotchas:** Clipping also cuts off the border, outline and box-shadow (draw the border with the `.clip-border-*` wrapper instead); percentages refer to the element's own box; and a clipped element still occupies its full rectangle in the layout. Use `mask` instead when you need soft, anti-aliased or gradient edges. See [MDN: clip-path](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path).

### Clip path — basic shapes

Basic shapes and reference boxes. Everything outside the shape is hidden — including a normal `border`. For a border that follows the shape, wrap the element in `.clip-border-*` (see below).

| Class | CSS |
| --- | --- |
| `.clip-none` | clip-path: none |
| `.clip-circle` | clip-path: circle(50%) |
| `.clip-circle-0` | clip-path: circle(0% at 50% 50%) (hidden; start of a reveal) |
| `.clip-circle-cover` | clip-path: circle(75% at 50% 50%) (covers the corners; end of a reveal, animate with .transition-clip) |
| `.clip-ellipse` | clip-path: ellipse(50% 40%) |
| `.clip-inset-4` | clip-path: inset(4px) |
| `.clip-inset-8` | clip-path: inset(8px round 8px) |
| `.clip-border-box` | clip-path: border-box |
| `.clip-padding-box` | clip-path: padding-box |
| `.clip-content-box` | clip-path: content-box |

Five boxes of the same size and color. The dashed line shows the full box; the color shows what the clip keeps. Everything outside the shape is hidden.

#### clip-none, clip-circle, clip-ellipse, clip-inset-4 and clip-inset-8 on the same square

HTML:

```html
<div class="clip-none w-12 h-12 bg-vividblue-90"></div>
<div class="clip-circle w-12 h-12 bg-vividblue-90"></div>
<div class="clip-ellipse w-12 h-12 bg-vividblue-90"></div>
<div class="clip-inset-4 w-12 h-12 bg-vividblue-90"></div>
<div class="clip-inset-8 w-12 h-12 bg-vividblue-90"></div>
```

The reference-box classes clip to one of the element's own boxes. Each box below has an orange border, blue padding and a green content area. Look at which colors are left: `.clip-padding-box` removes the border, `.clip-content-box` also removes the padding.

#### clip-border-box, clip-padding-box and clip-content-box

HTML:

```html
<!-- page CSS for the colors: border 1.25rem solid orange, padding 1.5rem blue, green content -->
<div class="clip-border-box p-1.5 bg-vividblue-90 border-solid border-9 border-orange-95">
  <div class="h-5.5 bg-forestgreen-60"></div>
</div>
<div class="clip-padding-box p-1.5 bg-vividblue-90 border-solid border-9 border-orange-95">
  <div class="h-5.5 bg-forestgreen-60"></div>
</div>
<div class="clip-content-box p-1.5 bg-vividblue-90 border-solid border-9 border-orange-95">
  <div class="h-5.5 bg-forestgreen-60"></div>
</div>
```

### Clip path — polygons & shape()

Predefined polygons, plus a curved edge built with the CSS `shape()` function.

| Class | CSS |
| --- | --- |
| `.clip-polygon-triangle` | clip-path: polygon(50% 0%, 0% 100%, 100% 100%) |
| `.clip-polygon-diamond` | clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%) |
| `.clip-polygon-pentagon` | clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%) |
| `.clip-polygon-hexagon` | clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%) |
| `.clip-polygon-arrow-right` | clip-path: polygon(0% 20%, 60% 20%, 60% 0%, 100% 50%, 60% 100%, 60% 80%, 0% 80%) |
| `.clip-polygon-chevron` | clip-path: polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%) |
| `.clip-shape-wave` | clip-path: shape(from 0% 0%, line to 100% 0%, line to 100% 85%, curve to 0% 85% with 50% 115%, close) |

Every polygon class on a square box, plus the curved `shape()` edge and one custom polygon written inline (a price tag).

#### Polygons, shape() and a custom polygon

HTML:

```html
<div class="clip-polygon-triangle w-12 h-12 bg-vividblue-90"></div>
<div class="clip-polygon-diamond w-12 h-12 bg-teal-70"></div>
<div class="clip-polygon-pentagon w-12 h-12 bg-orange-95"></div>
<div class="clip-polygon-hexagon w-12 h-12 bg-magenta-90"></div>
<div class="clip-polygon-arrow-right w-12 h-12 bg-forestgreen-60"></div>
<div class="clip-polygon-chevron w-12 h-12 bg-royalblue-70"></div>
<div class="clip-shape-wave w-12 h-12 bg-red-70"></div>
<!-- your own shape: a price tag -->
<div class="w-14 h-10 bg-purple-60 shp-shape--arrow"></div>
```

### Clip border

A normal `border` is cut away by `clip-path`. Put `.clip-border-*` on a **wrapper** around the clipped element: stacked `drop-shadow()` filters draw an outline that follows the exact shape (polygon, circle or `shape()`). The color is the wrapper's text color (e.g. `.text-dodgerblue-20`); the clipped element needs an opaque background.

| Class | CSS |
| --- | --- |
| `.clip-border` | filter: drop-shadow(±1px) × 4 — 1px border in currentcolor |
| `.clip-border-2` | filter: drop-shadow(±2px) × 4 — 2px border in currentcolor |
| `.clip-border-4` | filter: drop-shadow(±4px) × 4 — 4px border in currentcolor |

The first hexagon has a normal 6px `border`: the clip cuts it away except on the flat top and bottom. The other three use a `.clip-border-*` wrapper, and the outline follows all six sides.

#### A normal border versus clip-border, clip-border-2 and clip-border-4

HTML:

```html
<!-- a normal border is cut away by the clip -->
<div class="clip-polygon-hexagon w-12 h-12 bg-teal-70 border-solid border-4 border-t-current border-r-current border-b-current border-l-current"></div>

<!-- the wrapper draws the outline in its text color -->
<div class="clip-border">
  <div class="clip-polygon-hexagon w-12 h-12 bg-teal-70"></div>
</div>
<div class="clip-border-2">
  <div class="clip-polygon-hexagon w-12 h-12 bg-teal-70"></div>
</div>
<div class="clip-border-4">
  <div class="clip-polygon-hexagon w-12 h-12 bg-teal-70"></div>
</div>
```

### Shape outside & shape margin

Wraps inline content around a **floated** element. Combine with a float class (`.float-left`) and usually with the matching `.clip-*` class so the visual matches the wrap.

| Class | CSS |
| --- | --- |
| `.shape-none` | shape-outside: none |
| `.shape-circle` | shape-outside: circle(50%) |
| `.shape-ellipse` | shape-outside: ellipse(50% 40%) |
| `.shape-margin-box` | shape-outside: margin-box |
| `.shape-border-box` | shape-outside: border-box |
| `.shape-padding-box` | shape-outside: padding-box |
| `.shape-content-box` | shape-outside: content-box |
| `.shape-m-0` | shape-margin: 0 |
| `.shape-m-0.2` | shape-margin: 0.25rem |
| `.shape-m-0.5` | shape-margin: 0.5rem |
| `.shape-m-1` | shape-margin: 1rem |

**What it does:** `shape-outside` changes the area that inline content has to avoid around a _floated_ element, from the default rectangle to a circle, ellipse, polygon, inset, or even the alpha channel of an image or gradient. `shape-margin` adds breathing room between the shape and the text. **When to use:** editorial layouts, pull-quotes and avatars with text flowing around them. **Gotchas:** the element must be floated and have an explicit width and height (a circle of `50%` is relative to that box); the shape only affects text, not the visual, so pair it with a matching `clip-path`; and there must be enough text next to the float, otherwise you do not see the wrap. See [MDN: shape-outside](https://developer.mozilla.org/en-US/docs/Web/CSS/shape-outside) and [MDN: shape-margin](https://developer.mozilla.org/en-US/docs/Web/CSS/shape-margin).

Look at the left edge of the lines next to the circle: each line starts a bit further in or out, so the text follows the curve with 1rem of room.

#### Circle: float-left + shape-circle + clip-circle

HTML:

```html
<div class="float-left shape-circle clip-circle m-1 w-12 h-12 bg-teal-70"></div>
<div>
  A floated circle with
  <code>shape-outside</code>
  lets the text follow its curve. Look at where each line starts: close to the circle at its middle, and further to the left near its top and bottom. Without
  <code>.shape-circle</code>
  the text would stop at a straight edge, as if the circle were still a square. The class
  <code>.clip-circle</code>
  makes the box look round, and
  <code>.shape-circle</code>
  makes the text treat it as round, so you need both. The margin of 1rem around the float (
  <code>.m-1</code>
  ) becomes the gap between the circle and the words, because
  <code>circle(50%)</code>
  is measured on the margin box. Once the text passes the bottom of the circle, the lines use the full width of the column again, like the last lines of this paragraph.
</div>
```

#### Shape margin: 0 / 0.25rem / 0.5rem / 1rem

`.shape-m-*` pushes the wrapping text away from the shape without changing the element itself. Compare the four cards: the text touches the circle, then keeps a thin, a small and a wide gap. One catch: the shape margin cannot reach past the float's margin box, so give the float a margin at least as big (here `.mr-1.5`), otherwise the words touch the shape at its widest point anyway.

#### shape-m-0, shape-m-0.2, shape-m-0.5 and shape-m-1 side by side

HTML:

```html
<!-- shape-border-box + round-full: the round border edge is the shape.
     mr-1.5 and mb-1 leave room for the shape margin (it cannot reach past the margin box). -->
<div>
  <div class="float-left shape-border-box shape-m-0 round-full mr-1.5 mb-1 w-9 h-9 bg-orange-95"></div>
  The circle is the same size in all four cards. Only the shape margin changes: the room between the round edge and the words. Follow where each line starts next to the circle. More margin keeps the text further away, and the lines still follow the curve.
</div>

<div>
  <div class="float-left shape-border-box shape-m-0.2 round-full mr-1.5 mb-1 w-9 h-9 bg-orange-95"></div>
  The circle is the same size in all four cards. Only the shape margin changes: the room between the round edge and the words. Follow where each line starts next to the circle. More margin keeps the text further away, and the lines still follow the curve.
</div>

<div>
  <div class="float-left shape-border-box shape-m-0.5 round-full mr-1.5 mb-1 w-9 h-9 bg-orange-95"></div>
  The circle is the same size in all four cards. Only the shape margin changes: the room between the round edge and the words. Follow where each line starts next to the circle. More margin keeps the text further away, and the lines still follow the curve.
</div>

<div>
  <div class="float-left shape-border-box shape-m-1 round-full mr-1.5 mb-1 w-9 h-9 bg-orange-95"></div>
  The circle is the same size in all four cards. Only the shape margin changes: the room between the round edge and the words. Follow where each line starts next to the circle. More margin keeps the text further away, and the lines still follow the curve.
</div>
```

#### Other shapes: ellipse, polygon, inset and gradient

Use the classes for the common shapes and an inline `shape-outside` for anything custom. A polygon makes text follow a diagonal edge (a triangle floated left makes lines longer as you go down); `inset(… round …)` follows rounded corners; and a gradient or image makes text wrap around every pixel whose alpha is above `shape-image-threshold`.

#### Text around an ellipse, a triangle, a rounded box and a gradient

HTML:

```html
<!-- shape-ellipse is measured on the margin box: the margin becomes the gap.
     dx-shape--triangle / dx-shape--disc (page CSS): shape-outside: polygon(...) / radial-gradient(closest-side, black 98%, transparent 100%) -->
<div>
  <div class="float-left shape-ellipse clip-ellipse m-0.8 w-12 h-8 bg-vividblue-90"></div>
  The text follows the curve of a wide oval. Each line starts a little after the edge of the shape, so the left edge of the text copies the outline. The lines are short near the middle of the oval and longer near its top and bottom. Below the shape the lines use the full width again.
</div>

<div>
  <div class="float-left shape-m-1 clip-polygon-triangle mr-1 w-10 h-10 bg-magenta-90 dx-shape--triangle"></div>
  A triangle floated left makes the lines shorter as you go down, because the shape gets wider at the bottom. The text keeps the same distance from the slanted edge all the way down. Below the shape the lines use the full width again, so you can see where the triangle ends.
</div>

<div>
  <div class="float-left shape-border-box shape-m-1 round-12 mr-1 mb-1 w-9 h-9 bg-indigo-60"></div>
  Here the text follows a box with large round corners. Next to the straight middle part, all lines start at the same place. Only the lines next to the top and bottom corners move in a little, along the curve. Below the shape the lines use the full width again.
</div>

<div>
  <div class="float-left clip-circle shape-m-1 mr-1.5 mb-1 w-9 h-9 bg-forestgreen-60 dx-shape--disc"></div>
  The shape comes from a gradient. Text wraps around every part of it that is not transparent, here a circle. The same works with a picture that has a transparent background, so the words can follow a real outline. Below the shape the lines use the full width again.
</div>
```

#### Float right and the reference boxes

`.float-right` works mirrored. The reference-box classes (`.shape-margin-box`, `.shape-border-box`, `.shape-padding-box`, `.shape-content-box`) pick which edge of a box with a border radius the text follows.

#### float-right + shape-border-box with rounded corners

HTML:

```html
<div class="text-justify">
  <div class="float-right shape-border-box shape-m-1 round-full ml-1.5 mb-1 w-12 h-12 bg-red-70"></div>
  <div>
    Float right works the same way, mirrored. The shape here is a plain box with the class
    <code>.round-full</code>
    and the class
    <code>.shape-border-box</code>
    , so the text follows the round border edge and the right ends of these lines bend around the circle. No clip-path is needed, because the border radius already makes the box round.
    <code>.shape-m-1</code>
    keeps 1rem of room, and the margin on the left of the float (
    <code>.ml-1.5</code>
    ) must be at least that big, because the shape margin cannot reach past the margin box. This is handy for a photo or a logo at the side of an article. The lines under the shape run across the full width again.
  </div>
</div>
```

### Animate a clip-path: reveal on hover

`clip-path` is animatable between shapes with the same number of points, so a plain transition gives you reveals and morphs. Hover or focus the cards: the left one slides open from `inset(0 72% 0 0)`, the middle one grows a circle, the right one grows a polygon. The label sits under the clipped part, so it is never cut. No JavaScript.

#### transition: clip-path (hover, focus or tap a card)

HTML:

```html
<style>
  .reveal { aspect-ratio: 4 / 3; transition: clip-path 0.6s ease; }
  .reveal-inset  { clip-path: inset(0 72% 0 0 round 8px); }
  .reveal-circle { clip-path: circle(30% at 50% 50%); }
  /* a morph needs the same number of points before and after */
  .reveal-poly   { clip-path: polygon(50% 22%, 82% 50%, 50% 78%, 18% 50%); }
  .card:is(:hover, :focus-within) .reveal-inset  { clip-path: inset(0 0 0 0 round 8px); }
  .card:is(:hover, :focus-within) .reveal-circle { clip-path: circle(75% at 50% 50%); }
  .card:is(:hover, :focus-within) .reveal-poly   { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); }
</style>

<div class="card" tabindex="0">
  <div class="reveal reveal-inset bg-vividblue-90"></div>
  <div>Product 1 <span>Now in stock</span></div>   <!-- the label stays outside the clipped part -->
</div>
<div class="card" tabindex="0">
  <div class="reveal reveal-circle bg-teal-70"></div>
  <div>Product 2 <span>New colors</span></div>
</div>
<div class="card" tabindex="0">
  <div class="reveal reveal-poly bg-royalblue-70"></div>
  <div>Product 3 <span>Last few left</span></div>
</div>
```

### Circle reveal with classes

The circle reveal without your own CSS: `.clip-circle-0` hides everything, `.clip-circle-cover` is a circle big enough to cover the corners, and `.transition-clip` animates between them. Put `.group` on the card and use `group-hover:` and `group-focus-within:`. Hover or Tab to a card.

#### clip-circle-0 and clip-circle to group-hover:clip-circle-cover

HTML:

```html
<!-- .shp-box: size and color of the card (page CSS); the OmniaCSS classes carry the effect -->
<div class="group" tabindex="0">
  <div class="shp-box shp-c2 clip-circle-0 group-hover:clip-circle-cover group-focus-within:clip-circle-cover transition-clip duration-700 ease-in-out"></div>
  <div>Product 1 <span>Grows from nothing</span></div>
</div>
<div class="group" tabindex="0">
  <div class="shp-box shp-c4 clip-circle group-hover:clip-circle-cover group-focus-within:clip-circle-cover transition-clip duration-700 ease-in-out"></div>
  <div>Product 2 <span>Grows from a circle</span></div>
</div>
```

## Browser support

Browsers without support for a shape show the element unclipped (a rectangle). The `.clip-border-*` classes rely on `drop-shadow()`, which is widely supported.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`clip-path`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path) | ✓ 55 (earlier ◐ -webkit- 23) | ✓ 79 | ✓ 3.5 | ✓ 9.1 (earlier ◐ -webkit- 7) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 25) | ✓ 4 | ✓ 9.3 (earlier ◐ -webkit- 7) | ✓ 6.0 (earlier ◐ -webkit- 1.5) | ✓ 42 (earlier ◐ -webkit- 14) |
| [`polygon()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/polygon) | ✓ 37 | ✓ 79 | ✓ 54 | ✓ 10.1 | ✓ 24 | ✓ 37 | ✓ 54 | ✓ 10.3 | ✓ 3.0 | ✓ 24 |
| [`shape()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/shape) | ✓ 135 | ✓ 135 | ✓ 148 | ✓ 18.4 | ✓ 120 | ✓ 135 | ✓ 148 | ✓ 18.4 | ✓ 29.0 | ✓ 89 |
| [`shape-outside`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside) | ✓ 37 | ✓ 79 | ✓ 62 | ✓ 10.1 | ✓ 24 | ✓ 37 | ✓ 62 | ✓ 10.3 | ✓ 3.0 | ✓ 24 |
| [`shape-margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-margin) | ✓ 37 | ✓ 79 | ✓ 62 | ✓ 10.1 (earlier ◐ -webkit- 10.1) | ✓ 24 | ✓ 37 | ✓ 62 | ✓ 10.3 | ✓ 3.0 | ✓ 24 |
| [`drop-shadow()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/filter-function/drop-shadow) | ✓ 18 | ✓ 12 | ✓ 35 | ✓ 6 | ✓ 15 | ✓ 53 | ✓ 35 | ✓ 6 | ✓ 6.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Clip and shape utilities come from `_shapes.scss` in `src/scss/utilities/`. Float utilities (`.float-left`, `.float-right`) live in `_layout_flow.scss`. See [MDN: shape-outside](https://developer.mozilla.org/en-US/docs/Web/CSS/shape-outside).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_shapes.scss` | clip-path (basic shapes, polygons, shape()), .clip-border-*, shape-outside, shape-margin |
| `src/scss/utilities/_layout_flow.scss` | .float-*, .clear-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Corner shape](../borders/corner-shape.md) · [Layout flow](../layout/flow.md) · [Effects](../effects/index.md)
