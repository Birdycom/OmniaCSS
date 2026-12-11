# Gradients

Source: https://omniacss.eu/docs/gradients/ (version 0.18.1)

Compose gradients from two kinds of classes: a **shape/direction** class (`.bg-linear-to-r`, `.bg-radial`, `.bg-conic`, …) and **color stops** (`.from-{color}`, optional `.via-{color}`, `.to-{color}`) for every Omnia color plus `white`, `black`, `current` and `transparent`. See [MDN: gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient).

**What it does:** CSS gradients are generated images: _linear_ blends along a line, _radial_ out from a point, _conic_ around a point. The classes set the shape and the `.from-*`, `.via-*` and `.to-*` classes set the stops from Omnia colors. **When to use:** hero backgrounds, buttons, borders (via `border-image`), gradient text, progress and chart backgrounds. **Gotchas:** a gradient is a `background-image`, so it replaces other background images and can be tinted with `background-blend-mode`; the default interpolation is sRGB which can look muddy between complementary colors (use `in oklch`); and gradients are not animatable directly (use `@property` or move the background position). See [MDN: gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient) and [MDN: linear-gradient()](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient).

### Linear gradients

Direction keywords (`to-t`, `to-tr`, … `to-tl`) or fixed angles. `.bg-linear-to-r-oklch` interpolates in OKLCH for smoother mid tones.

| Class | CSS |
| --- | --- |
| `.bg-linear-to-{t\|tr\|r\|br\|b\|bl\|l\|tl}` | background-image: linear-gradient(to {direction}, stops) |
| `.bg-linear-{0\|45\|90\|135\|180\|225\|270\|315}` | background-image: linear-gradient({n}deg, stops) |
| `.bg-linear-to-r-oklch` | background-image: linear-gradient(to right in oklch, stops) |

Every swatch blends from dark indigo to light sky cyan. The arrow points the way the gradient runs, from the `from` color to the `to` color. Keywords name a side or corner; angle classes count clockwise from the top (0 = up).

#### All linear directions and angles

HTML:

```html
<!-- Direction keywords -->
<div class="bg-linear-to-t from-indigo to-skycyan"><span style="--gr-rot: -90deg;">→</span></div>
<div class="bg-linear-to-tr from-indigo to-skycyan"><span style="--gr-rot: -45deg;">→</span></div>
<div class="bg-linear-to-r from-indigo to-skycyan"><span style="--gr-rot: 0deg;">→</span></div>
<div class="bg-linear-to-br from-indigo to-skycyan"><span style="--gr-rot: 45deg;">→</span></div>
<div class="bg-linear-to-b from-indigo to-skycyan"><span style="--gr-rot: 90deg;">→</span></div>
<div class="bg-linear-to-bl from-indigo to-skycyan"><span style="--gr-rot: 135deg;">→</span></div>
<div class="bg-linear-to-l from-indigo to-skycyan"><span style="--gr-rot: 180deg;">→</span></div>
<div class="bg-linear-to-tl from-indigo to-skycyan"><span style="--gr-rot: -135deg;">→</span></div>

<!-- Fixed angles -->
<div class="bg-linear-0 from-indigo to-skycyan"><span style="--gr-rot: -90deg;">→</span></div>
<div class="bg-linear-45 from-indigo to-skycyan"><span style="--gr-rot: -45deg;">→</span></div>
<div class="bg-linear-90 from-indigo to-skycyan"><span style="--gr-rot: 0deg;">→</span></div>
<div class="bg-linear-135 from-indigo to-skycyan"><span style="--gr-rot: 45deg;">→</span></div>
<div class="bg-linear-180 from-indigo to-skycyan"><span style="--gr-rot: 90deg;">→</span></div>
<div class="bg-linear-225 from-indigo to-skycyan"><span style="--gr-rot: 135deg;">→</span></div>
<div class="bg-linear-270 from-indigo to-skycyan"><span style="--gr-rot: 180deg;">→</span></div>
<div class="bg-linear-315 from-indigo to-skycyan"><span style="--gr-rot: 225deg;">→</span></div>
```

Where a gradient earns its place. All text sits on dark stops (indigo, purple, blue), so white text stays readable along the whole gradient.

Besides palette colors, the stops take four keywords: `white`, `black`, `current` (the text color) and `transparent`, for example `.from-black .to-transparent`.

#### from-black to-transparent, from-current, bg-radial from-white

HTML:

```html
<!-- fade over a picture -->
<div class="bg-teal-70 overflow-hidden">
  <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black to-transparent font-bold text-white-50">Product 1</div>
</div>

<!-- the first stop follows the text color -->
<div class="text-crimson-70 bg-linear-to-r from-current to-transparent"></div>

<!-- a white glow on a flat color -->
<div class="bg-indigo-60">
  <div class="bg-radial from-white to-transparent inset-0 round-inherit absolute"></div>
</div>
```

#### Gradients in real UI: a header band, a button and an avatar ring

HTML:

```html
<!-- header bands: two dark colors, white text -->
<div class="bg-linear-to-r from-indigo to-purple">
  <strong>Company 1</strong>
  <span>Annual report 2026</span>
</div>
<div>A header band with a quiet two-color blend. Indigo and purple are both dark, so the white title reads well from left to right.</div>
<div class="bg-linear-to-br from-stormblue to-blue"><strong>Customer 1</strong><span>Plan: yearly</span></div>
<div>
  <button type="button" class="oc-btn oc-btn--pill bg-linear-to-r from-blue to-indigo text-white">Renew plan</button>
  A button with the same idea: two dark blues, white label.
</div>
<div class="bg-linear-to-r from-twilightblue to-indigo">
  <strong>Product 1</strong>
  <span>New this week</span>
</div>
<div>
  <div class="bg-conic from-orange via-purple to-orange"><span>P1</span></div>
  A conic ring around an avatar, like a story or status ring.
</div>
```

### Radial gradients

Circle or ellipse, optionally positioned at an edge or corner.

| Class | CSS |
| --- | --- |
| `.bg-radial` | radial-gradient(stops) |
| `.bg-radial-circle` | radial-gradient(circle, stops) |
| `.bg-radial-ellipse` | radial-gradient(ellipse, stops) |
| `.bg-radial-at-{t\|b\|l\|r\|tl\|br}` | radial-gradient(at {position}, stops) |

Both swatches use the same stops, light in the centre. On a wide box `.bg-radial-circle` stays perfectly round; `.bg-radial-ellipse` (and plain `.bg-radial`) stretches with the box.

#### Circle versus ellipse

HTML:

```html
<div class="bg-radial-circle from-skycyan to-duskblue"></div>
<div class="bg-radial-ellipse from-skycyan to-duskblue"></div>
```

### Conic gradients

Colors rotate around a center point — pie charts, color wheels, spinners.

| Class | CSS |
| --- | --- |
| `.bg-conic` | conic-gradient(stops) |
| `.bg-conic-90 / .bg-conic-180` | conic-gradient(from 90deg \| 180deg, stops) |
| `.bg-conic-at-t` | conic-gradient(at top, stops) |
| `.bg-conic-wheel` | conic-gradient(red, yellow, lime, aqua, blue, magenta, red) |

A conic gradient sweeps around the centre. With hard stops (two positions per color) it becomes a pie chart; `.bg-conic-wheel` is a ready-made hue wheel.

#### Conic gradients in practice: a pie chart and a color wheel

HTML:

```html
<!-- pie chart: each color gets a start and an end position -->
<style>
  .pie { background: conic-gradient(var(--color-teal-70) 0 45%, var(--color-indigo-60) 45% 75%, var(--color-orange-95) 75% 100%); }
</style>
<div class="pie round-full"></div>

<div class="align-items-center grid-cols-auto-1fr">
  <div><i class="bg-teal-70"></i>Product 1: 45%</div>
  <div><i class="bg-indigo-60"></i>Product 2: 30%</div>
  <div><i class="bg-orange-95"></i>Product 3: 25%</div>
</div>
<div class="align-items-center grid-cols-auto-1fr">
  <div class="bg-conic-wheel"></div>
  <div><code>.bg-conic-wheel</code>: all hues in a circle, for color pickers.</div>
</div>
```

### Repeating gradients

Stripes and rings from the `from` and `to` colors (10px bands).

| Class | CSS |
| --- | --- |
| `.bg-repeating-stripes` | repeating-linear-gradient(45deg, from 0 10px, to 10px 20px) |
| `.bg-repeating-stripes-x` | repeating-linear-gradient(90deg, from 0 10px, to 10px 20px) |
| `.bg-repeating-rings` | repeating-radial-gradient(circle, from 0 10px, to 10px 20px) |

Three repeating patterns from the same two-color pair, plus a classic use: warning tape on a restricted area.

#### Stripes and rings

HTML:

```html
<div class="bg-repeating-stripes from-indigo to-skycyan"></div>
<div class="bg-repeating-stripes-x from-indigo to-skycyan"></div>
<div class="bg-repeating-rings from-indigo to-skycyan"></div>

<!-- warning tape -->
<div class="bg-repeating-stripes from-yellow to-black h-1.5"></div>
```

### Color stops & gradient text

Stops set custom properties, so they combine with every gradient class. `.text-gradient` clips the gradient to the text.

| Class | CSS |
| --- | --- |
| `.from-{color}` | --oc-gradient-from: var(--color-{color}-100) (base color names only, e.g. `.from-teal`) |
| `.via-{color}` | --oc-gradient-via + three-stop gradient |
| `.to-{color}` | --oc-gradient-to: var(--color-{color}-100) |
| `.from-/to-/via-{white\|black\|current\|transparent}` | keyword stops |
| `.from-pos-{n} / .via-pos-{n} / .to-pos-{n}` | --oc-gradient-from-pos / -via-pos / -to-pos: n% (0 to 100 in steps of 5, plus 33 and 66) |
| `.text-gradient` | background-clip: text; color: transparent |

`.text-gradient` clips the background to the letters. Keep it for big headings, and pick stops that both contrast with the page. The stops here are set through the custom properties, so they can switch between light and dark mode.

#### text-gradient on a large heading

HTML:

```html
<h2 class="text-gradient bg-linear-to-r from-blue to-purple">Plan your week in one place</h2>

<!-- the heading above: any color as a stop, also light-dark(), through the two stop tokens in a class of your own -->
<h2 class="text-gradient bg-linear-to-r gr-headline--brand">Plan your week in one place</h2>

<style>
  .gr-headline--brand { --oc-gradient-from: light-dark(var(--color-blue-60), var(--color-vividblue-40));
                        --oc-gradient-to: light-dark(var(--color-purple-60), var(--color-magenta-40)); }
</style>
```

### All radial shapes and positions

The same two stops with every radial class. `at-t`, `at-bl` style names place the center at an edge or corner.

The light centre shows where each class puts the middle of the gradient: at an edge (`at-t`, `at-r`, …) or in a corner (`at-tl`, `at-br`).

#### Every radial position

HTML:

```html
<div class="bg-radial-circle from-skycyan to-duskblue"></div>
<div class="bg-radial-ellipse from-skycyan to-duskblue"></div>
<div class="bg-radial-at-t from-skycyan to-duskblue"></div>
<div class="bg-radial-at-b from-skycyan to-duskblue"></div>
<div class="bg-radial-at-l from-skycyan to-duskblue"></div>
<div class="bg-radial-at-r from-skycyan to-duskblue"></div>
<div class="bg-radial-at-tl from-skycyan to-duskblue"></div>
<div class="bg-radial-at-br from-skycyan to-duskblue"></div>
```

### All conic variants

Conic gradients sweep around a center, ideal for pie charts, color wheels and loading rings. `.bg-conic-90` and `-180` rotate the start angle (watch where the blue lands); `.bg-conic-at-t` moves the center to the top edge; `.bg-conic-wheel` is a full hue wheel with its own colors. The other classes need color stops: end on the start color (`from-yellow via-blue to-yellow`) to avoid a hard seam.

Each disc starts with indigo, passes orange halfway and ends on indigo again (no hard seam). Watch where the orange lands: at the bottom for `.bg-conic`, on the left after a 90° turn, at the top after 180°.

#### Every conic variant

HTML:

```html
<div class="bg-conic from-indigo via-orange to-indigo round-full"></div>
<div class="bg-conic-90 from-indigo via-orange to-indigo round-full"></div>
<div class="bg-conic-180 from-indigo via-orange to-indigo round-full"></div>
<div class="bg-conic-at-t from-indigo via-orange to-indigo round-full"></div>
<div class="bg-conic-wheel round-full"></div>
```

### Interpolation color space: sRGB vs OKLCH

`linear-gradient(in oklch, …)` blends in a perceptual color space, so mid-points stay vivid instead of turning grey. Compare the middle of both bars (same stops).

Same stops, two color spaces. Look at the middle of each pair of bars: in sRGB yellow to blue passes through a dull grey, in OKLCH it stays bright.

#### bg-linear-to-r vs bg-linear-to-r-oklch

HTML:

```html
<div class="bg-linear-to-r from-yellow to-blue"></div>
<div class="bg-linear-to-r-oklch from-yellow to-blue"></div>

<div class="bg-linear-to-r from-green to-magenta"></div>
<div class="bg-linear-to-r-oklch from-green to-magenta"></div>
```

### Animate a gradient with @property

A gradient cannot transition, but a registered custom property can. `@property --angle` makes the angle numeric, so a transition (or animation) on it spins the gradient smoothly. Hover or focus the card. This is plain CSS (Chrome, Edge, Safari 16.4+, Firefox 128+).

#### @property --angle + transition (hover or focus the card)

HTML:

```html
<div class="inline-size-full" tabindex="0">
  <strong>Hover or focus me</strong>
  <span>The angle turns from 0deg to 360deg</span>
</div>
```

CSS:

```css
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.card { background: linear-gradient(var(--angle), var(--color-blue-60), var(--color-indigo-60), var(--color-purple-60));
        transition: --angle 1.2s ease; }
.card:hover { --angle: 360deg; }
```

## Browser support

Linear and radial gradients work everywhere; conic gradients and `in oklch` interpolation need a modern browser — older ones show no background image.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`linear-gradient()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient) | ✓ 26 (earlier ◐ -webkit- 10) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`radial-gradient()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient) | ✓ 26 (earlier ◐ -webkit- 13) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`conic-gradient()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/conic-gradient) | ✓ 69 | ✓ 79 | ✓ 83 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 83 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |
| [`repeating-linear-gradient()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient) | ✓ 26 (earlier ◐ -webkit- 10) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 7 (earlier ◐ -webkit- 5) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| `Interpolation color space` | ✓ 111 | ✓ 111 | ✓ 127 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 127 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| `background-clip: text` | ✓ 120 | ✓ 120 | ◐ 49 | ✓ 14 | ✓ 106 | ✓ 120 | ◐ 49 | ✓ 14 | ✓ 25.0 | ✓ 80 |

Notes:

- repeating-linear-gradient(), Firefox: Before Firefox 36, gradients weren't applied on the pre-multiplied color space, leading to shades of grey unexpectedly appearing when used with transparency.
- repeating-linear-gradient(), Firefox Android: Before Firefox for Android 36, gradients weren't applied on the pre-multiplied color space, leading to shades of grey unexpectedly appearing when used with transparency.
- background-clip: text, Firefox: partial implementation; Does not work with background-attachment: fixed (bug 1313757), in multi-layer backgrounds with other values (bug 1481498), and in some other special cases (see bug 1656784).
- background-clip: text, Firefox Android: partial implementation; Does not work with background-attachment: fixed (bug 1313757), in multi-layer backgrounds with other values (bug 1481498), and in some other special cases (see bug 1656784).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.13 (2026-12-10).

## Source & Further Reading

Gradient utilities come from `_gradients.scss`; the older presets `.bg-image-gradient-*` stay in `_backgrounds.scss`. See [MDN: linear-gradient()](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_gradients.scss` | .bg-linear-*, .bg-radial-*, .bg-conic-*, .bg-repeating-*, .from-*, .via-*, .to-*, .text-gradient |
| `src/scss/utilities/_backgrounds.scss` | .bg-image-*, .bg-pos-*, .bg-size-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Backgrounds](../layout/backgrounds.md) · [Colors](../colors/index.md) · [Border sides & images](../borders/sides-images.md)
