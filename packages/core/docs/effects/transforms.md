# Scale & Rotate

Source: https://omniacss.eu/docs/effects/transforms (version 0.19.10)

Resize and rotate elements with `.scale-{n}` and `.rotate-{deg}`. They use the individual CSS properties `scale` and `rotate`, so each class works on its own and classes combine freely (no extra `.transform` class needed). In every example the dashed outline shows the original place of the box.

### Scale & Rotate — what it does

`scale` grows or shrinks an element and `rotate` turns it, both around the `transform-origin` (the center by default, change it with `.origin-*`).

**When to use:** Hover and focus feedback, icons, decorative tilts.

**Gotchas:** Transforms do not change layout (neighbours do not move and the original space stays reserved), they create a stacking context, and scaling text can make it blurry. These classes use the individual `scale` and `rotate` properties, so they combine without overriding each other. See [MDN: scale](https://developer.mozilla.org/en-US/docs/Web/CSS/scale), [MDN: rotate](https://developer.mozilla.org/en-US/docs/Web/CSS/rotate) and [MDN: transform-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin).

| Class | CSS |
| --- | --- |
| `.scale-{0,50,75,90,95,100,105,110,125,150}` | scale: 0, .5, .75, .9, .95, 1, 1.05, 1.1, 1.25, 1.5 |
| `.scale-x-{n}` · `.scale-y-{n}` | scale one axis only (same steps) |
| `.rotate-0` · `.rotate-45` · `.rotate-90` · `.rotate-180` | rotate: 0deg / 45deg / 90deg / 180deg |
| `.origin-{side}` | transform-origin: center, top, top right, right, bottom right, bottom, bottom left, left, top left |
| `.hover:scale-{95,100,105,110,125,150}` · `.hover:rotate-{0,1,2,3,6,12,45,90,180}` | applied on :hover; combine with .transition-transform |
| `.focus-visible:scale-{95…125}` · `.focus-visible:rotate-{0…180}` | the same on keyboard focus |
| `.group-hover:scale-{105,110,125}` · `.group-hover:rotate-180` | applied when a parent with `.group` is hovered |
| `.group-focus-visible:rotate-180` | rotate: 180deg when a parent with `.group` has keyboard focus (v0.18.0) |

All scale values on the same box. Below 100 the box shrinks inside its dashed outline; above 100 it grows past it, while the outline (the space the layout keeps) stays the same.

#### All scale values

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  @media (max-width: 640px) { .tf-box { font-size: 0.72rem; } }
</style>
<div class="tf-box scale-0">0</div>
<div class="tf-box scale-50">50</div>
<div class="tf-box scale-75">75</div>
<div class="tf-box scale-90">90</div>
<div class="tf-box scale-95">95</div>
<div class="tf-box scale-100">100</div>
<div class="tf-box scale-105">105</div>
<div class="tf-box scale-110">110</div>
<div class="tf-box scale-125">125</div>
<div class="tf-box scale-150">150</div>
```

Rotation turns the box around its center. The number stays readable so you can follow the turn: at `.rotate-180` it is upside down. The last box combines two classes.

#### Rotate

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost"><div class="tf-box rotate-0">0°</div></div>
<div class="tf-ghost"><div class="tf-box rotate-45">45°</div></div>
<div class="tf-ghost"><div class="tf-box rotate-90">90°</div></div>
<div class="tf-ghost"><div class="tf-box rotate-180">180°</div></div>
<div class="tf-ghost"><div class="tf-box scale-75 rotate-45">both</div></div>
```

Every box is turned 45 degrees with `.rotate-45`; only the origin differs. The orange dot marks the origin: it is the one point that stays in place. The tiles are laid out like the origins themselves (top left in the top-left corner).

#### All transform origins (rotate-45)

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-ghost:has(> .tf-box[class*="translate-"]) { isolation: isolate; }
  .tf-ghost:has(> .tf-box[class*="translate-"])::after { z-index: -1; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-top-left"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-top"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-top-right"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-left"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-center"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-right"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-bottom-left"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-bottom"></div></div>
<div class="tf-ghost"><div class="tf-box rotate-45 origin-bottom-right"></div></div>
```

Hover a box, or press Tab to focus it: the change animates because each box also has `.transition-transform` and a `.duration-*`. The first two use OmniaCSS `focus-visible:` variants; skew has none, so the third box gets one rule of its own for keyboard focus.

#### On hover and focus (transition + hover variant)

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="tf-ghost"><button type="button" class="tf-box transition-transform duration-300 ease-out hover:scale-125 focus-visible:scale-125">hover</button></div>
<div class="tf-ghost"><button type="button" class="tf-box transition-transform duration-500 ease-spring hover:rotate-180 focus-visible:rotate-180">hover</button></div>
<div class="tf-ghost"><button type="button" class="tf-box transition-transform duration-300 hover:skew-x-12">hover</button></div>
```

In practice: a card that grows a little on hover or focus, a button whose arrow slides forward, and a disclosure whose arrow turns over when it opens (click it).

#### Practical: card, button arrow, disclosure

HTML:

```html
<!-- .tf-use, .tf-arrow, .tf-chev: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<a class="tf-use transition-transform duration-300 ease-out hover:scale-105 focus-visible:scale-105" href="/products/1"><strong>Product 1</strong><small>€ 49 · grows to 105% on hover or focus</small></a>
<div class="tf-use"><strong>Invoice 1</strong><small>Customer 1 · € 1,280</small><span><a class="oc-btn" href="/invoices/1">Open invoice <span class="tf-arrow" aria-hidden="true">→</span></a></span></div>
<details class="tf-use"><summary>Shipping details <span class="tf-chev" aria-hidden="true">↓</span></summary><small>Ships within 2 days to Customer 1, info@company1.example.</small></details>
```

## Translate & Skew

Move elements with `.translate-x-{n}` / `.translate-y-{n}` (CSS `translate`; x and y combine) and tilt them with `.skew-x-{deg}` / `.skew-y-{deg}`. Translating never changes the layout: the space of the original box stays reserved.

**What it does:** `translate` moves an element along x and/or y without touching the layout; `skew` slants it. **When to use:** slide-in effects, hover lifts, parallelogram buttons. **Gotchas:** percentages (`.translate-x-full`) are relative to the element's own size, not its parent; skew has no individual CSS property yet, so `.skew-x-*` and `.skew-y-*` set `transform` (they share it through custom properties, so x and y combine). See [MDN: translate](https://developer.mozilla.org/en-US/docs/Web/CSS/translate) and [MDN: skew()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/skew).

| Class | CSS |
| --- | --- |
| `.translate-x-{0,0.2,0.5,0.7,1,1.2,1.5,2,…,10,full}` | translate (x) on the padding scale (0.19.1; before: quarters): 0 / 0.25rem / 0.5rem / 0.75rem / 1rem … 10rem / 100%; negative: `.-translate-x-{n}`; more: `.translate-x-[12]` (on-demand build) |
| `.translate-y-{same steps}` | translate (y) |
| `.skew-x-{0,3,6,12}` | transform: skewX(…deg) |
| `.skew-y-{0,3,6,12}` | transform: skewY(…deg) |
| `.hover:translate-x-{0.2,0.5,1,2}` · `.hover:-translate-y-{0.2,0.5,1,2}` · `.hover:skew-{x,y}-{6,12}` | applied on :hover |
| `.focus-visible:translate-y-{0,0.2}` · `.focus-visible:-translate-y-0.2` | applied on keyboard focus |

The box leaves its dashed outline; the outline is where the layout still thinks the box is. `.translate-x-full` moves it by its own width.

#### Translate

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-ghost:has(> .tf-box[class*="translate-"]) { isolation: isolate; }
  .tf-ghost:has(> .tf-box[class*="translate-"])::after { z-index: -1; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost"><div class="tf-box translate-x-1">x 1rem</div></div>
<div class="tf-ghost"><div class="tf-box translate-y-1">y 1rem</div></div>
<div class="tf-ghost"><div class="tf-box translate-x-2 translate-y-0.5">x + y</div></div>
<div class="tf-ghost"><div class="tf-box translate-x-full">100%</div></div>
```

#### Skew

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost"><div class="tf-box skew-x-6">x 6°</div></div>
<div class="tf-ghost"><div class="tf-box skew-x-12">x 12°</div></div>
<div class="tf-ghost"><div class="tf-box skew-y-6">y 6°</div></div>
<div class="tf-ghost"><div class="tf-box skew-y-12">y 12°</div></div>
```

Hover a box or Tab to it. The first slides right, the second lifts. The third is the everyday version: a card that lifts by a quarter rem, with the OmniaCSS `focus-visible:-translate-y-0.2` variant for the keyboard.

#### Hover and focus: slide and lift

HTML:

```html
<!-- .tf-ghost, .tf-box, .tf-use: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-ghost:has(> .tf-box[class*="translate-"]) { isolation: isolate; }
  .tf-ghost:has(> .tf-box[class*="translate-"])::after { z-index: -1; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost"><button type="button" class="tf-box transition-transform duration-300 ease-out hover:translate-x-2">hover</button></div>
<div class="tf-ghost"><button type="button" class="tf-box transition-transform duration-300 ease-out hover:-translate-y-1">hover</button></div>
<a class="tf-use transition-transform duration-200 ease-out hover:-translate-y-0.2 focus-visible:-translate-y-0.2 w-perc-4/5" tabindex="0"><strong>Customer 1</strong><small>lifts 0.25rem</small></a>
```

## 3D Transforms

Depth with `.perspective-*`, `.rotate-x-*` / `.rotate-y-*`, `.transform-3d` and `.backface-hidden`.

**What it does:** `perspective` on a parent sets how strongly its children recede into the screen (smaller value = stronger effect); `transform-style: preserve-3d` (`.transform-3d`) lets nested children keep their own depth; `backface-visibility: hidden` hides an element once it is turned away from you. **When to use:** flip cards, tilt-on-hover, product spins. **Gotchas:** perspective goes on the _parent_ of the rotating element, `overflow` and `filter` on the parent flatten the 3D scene, and `.rotate-*` only turns around z: use `.rotate-x-*` / `.rotate-y-*` (or `rotate: y 40deg`) to turn around the other axes. See [MDN: perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/perspective) and [MDN: backface-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility).

| Class | CSS |
| --- | --- |
| `.perspective-{none,100,250,300,500,750,800,1000,1200,1500,2000}` | perspective: none / 100px … 2000px |
| `.perspective-origin-{center,top,bottom,left,right,top-left,top-right,bottom-left,bottom-right}` | perspective-origin |
| `.rotate-x-{n}` · `.rotate-y-{n}` · `.rotate-z-{n}` | transform: rotateX/Y/Z(0, 1, 2, 3, 6, 12, 15, 30, 45, 60, 90, 180deg) |
| `.translate-z-{0,0.2,0.5,1,2,3,4,6,8,10}` · `.scale-z-{n}` | move towards the viewer / scale depth |
| `.transform-flat` · `.transform-3d` | transform-style: flat / preserve-3d |
| `.backface-visible` · `.backface-hidden` | backface-visibility |

### Perspective strength

Every box is turned 60 degrees around the y axis with `.rotate-y-60`; only the perspective on its parent (the dashed outline) differs. With a small perspective the near edge looms large and the far edge shrinks; with `.perspective-none` there is no depth and the box just looks narrower.

#### perspective-100 … perspective-none (same rotate-y-60)

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost perspective-100"><div class="tf-box rotate-y-60">100</div></div>
<div class="tf-ghost perspective-250"><div class="tf-box rotate-y-60">250</div></div>
<div class="tf-ghost perspective-500"><div class="tf-box rotate-y-60">500</div></div>
<div class="tf-ghost perspective-1000"><div class="tf-box rotate-y-60">1000</div></div>
<div class="tf-ghost perspective-none"><div class="tf-box rotate-y-60">none</div></div>
```

The three axes in the same `.perspective-500`: x tips the box backwards, y turns it like a door, z turns it flat on the screen.

#### rotate-x, rotate-y, rotate-z

HTML:

```html
<!-- .tf-ghost, .tf-box: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<style>
  .tf-box, button.tf-box { font-size: 0.72rem; }
  .tf-box { position: relative; display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: 8px; background: var(--color-vividblue-90); color: var(--color-white-50); font-size: 0.85rem; font-weight: 700; }
  button.tf-box { border: 0px; font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 700; cursor: pointer; }
  .tf-box:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 3px; }
</style>
<div class="tf-ghost perspective-500"><div class="tf-box rotate-x-45">x 45°</div></div>
<div class="tf-ghost perspective-500"><div class="tf-box rotate-y-45">y 45°</div></div>
<div class="tf-ghost perspective-500"><div class="tf-box rotate-z-45">z 45°</div></div>
```

### Flip card with backface-hidden

Hover the card or focus it with Tab. Both faces have `.backface-hidden`, the back face is turned 180 degrees in advance, and the card uses `.transform-3d` so the faces keep their depth. With reduced motion the card switches sides without the turn.

#### transform-3d + backface-hidden

HTML:

```html
<div class="perspective-1000" tabindex="0" aria-label="Product 1 card, focus to see the back">
  <div class="transform-3d">
    <div class="backface-hidden"><strong>Product 1</strong><span>Hover or focus to flip</span></div>
    <div class="backface-hidden"><strong>€ 49</strong><span>In stock · ships in 2 days</span></div>
  </div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`transform`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform) | ✓ 36 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`rotate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`scale`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`transform-origin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin) | ✓ 36 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 1) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 15) |
| [`perspective`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`perspective-origin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective-origin) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`transform-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-style) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`backface-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5.1) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- perspective, Safari iOS: In iOS 13, the perspective property did not function properly. The issues were fixed in iOS 14.
- transform-style, Safari: Before Safari 17, ::before and ::after pseudo elements were not included in the 3D rendering context (see bug 256430).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_motion_transforms.scss`. See [MDN: transform](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform), [MDN: translate](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate), [MDN: rotate](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate), [MDN: scale](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_motion_transforms.scss` | Classes documented on the Scale & Rotate page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Transitions](./transitions.md) · [Animations](./animations.md)
