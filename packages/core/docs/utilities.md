# Utilities

Source: https://omniacss.eu/docs/utilities (version 0.19.11)

Core utility system: functions, variables, mixins, pseudo-class modifiers, interactivity, and SVG helpers. Source file for each topic is shown next to the section title below.

## Cursor

Control the mouse cursor style on an element.

| Class | Value |
| --- | --- |
| `.cursor-auto` | auto |
| `.cursor-default` | default |
| `.cursor-pointer` | pointer |
| `.cursor-wait` | wait |
| `.cursor-text` | text |
| `.cursor-move` | move |
| `.cursor-help` | help |
| `.cursor-not-allowed` | not-allowed |
| `.cursor-grab` | grab |
| `.cursor-grabbing` | grabbing |
| `.cursor-crosshair` | crosshair |

#### Move the mouse over each tile: the pointer changes

HTML:

```html
<button class="cursor-pointer bg-vividblue-90">Link or button</button>
<div class="cursor-grab bg-teal-70">Something to drag</div>
<button class="cursor-not-allowed bg-red-70" disabled>Not possible now</button>
<abbr class="cursor-help bg-slateblue-70" title="Opening hours: 9 to 17">More info</abbr>
<div class="cursor-crosshair bg-chocolate-80">Pick a point</div>
<div class="cursor-wait bg-purple-60">Busy loading</div>
```

## User Select

Control whether text can be selected by the user. Drag over the text in each box below, or click the e-mail address once.

| Class | Value |
| --- | --- |
| `.select-none` | none |
| `.select-text` | text |
| `.select-all` | all |
| `.select-auto` | auto |

#### Try to select the text in each box

HTML:

```html
<div class="select-none">Add to cart</div>
<div class="select-text">Customer 1, Main Street 1</div>
<div class="select-all">info@<wbr>company1.example</div>
```

## Pointer Events

| Class | Value |
| --- | --- |
| `.pointer-events-none` | none |
| `.pointer-events-auto` | auto |

### Hover through a layer

A label or a glass layer on top of a button normally catches the mouse. With `.pointer-events-none` the layer lets the pointer through, so the button below still reacts.

#### pointer-events-none and pointer-events-auto on a layer over a button

HTML:

```html
<div class="grid">
  <button type="button" class="oc-btn oc-btn--lg bg-vividblue-90 hover:bg-vividblue-95 text-white transition-colors">Save order</button>
  <!-- on top of the button: lets the pointer through -->
  <div class="pointer-events-none">Layer on top</div>
  <button type="button" class="oc-btn oc-btn--lg bg-vividblue-90 hover:bg-vividblue-95 text-white transition-colors" tabindex="-1">Save order</button>
  <div class="pointer-events-auto">Layer on top</div>
</div>
```

## Scroll Behavior

Control smooth vs instant scrolling.

| Class | Value |
| --- | --- |
| `.scroll-auto` | auto (instant) |
| `.scroll-smooth` | smooth |

### Scroll Snap

| Class | Property | Value |
| --- | --- | --- |
| `.snap-none` | scroll-snap-type | none |
| `.snap-x` | scroll-snap-type | x mandatory |
| `.snap-y` | scroll-snap-type | y mandatory |
| `.snap-both` | scroll-snap-type | both mandatory |
| `.snap-start` | scroll-snap-align | start |
| `.snap-center` | scroll-snap-align | center |
| `.snap-end` | scroll-snap-align | end |
| `.snap-always` | scroll-snap-stop | always |
| `.snap-normal` | scroll-snap-stop | normal |

### Scroll Margin & Padding

`scroll-padding` on a scroll container keeps snapped or scrolled-to items away from its edges (a fixed header, a row of cards with room at the start); `scroll-margin` on an item does the same from the item's side, for example a heading that a link jumps to. The number is a step of the padding scale, so `scroll-p-1` = 1rem like `p-1`: `0` = 0, `0.2` = 0.25rem, `0.5` = 0.5rem, `1` = 1rem, `2` = 2rem, `3` = 3rem, `4` = 4rem, up to `10` = 10rem, with the same in-between steps as padding (`0.1`, `0.3`, `0.6`, `1.2`, `1.5`, `1.7` …; the table lists the whole numbers) (0.19.1; before that `1` was 0.25rem and `4` was 1rem: `omniacss migrate scroll-scale` converts old names). The sides `t`, `r`, `b`, `l`, the axes `x`, `y` and the plain class have every step; the logical ones (`-inline`, `-block`, `s`, `e`, `bs`, `be`, which follow the writing direction) have the same steps. The snap row above uses `.scroll-pl-1`.

| Pattern | Property | Values |
| --- | --- | --- |
| `.scroll-m-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mt-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-top | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-ml-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-left | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-p-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pt-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-top | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pl-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-left | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mr-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-right | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mb-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-bottom | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mx-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-left and scroll-margin-right | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-my-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-top and scroll-margin-bottom | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-m-inline-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-inline | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-m-block-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-block | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-ms-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-inline-start | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-me-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-inline-end | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mbs-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-block-start | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-mbe-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-margin-block-end | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pr-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-right | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pb-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-bottom | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-px-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-left and scroll-padding-right | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-py-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-top and scroll-padding-bottom | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-p-inline-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-inline | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-p-block-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-block | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-ps-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-inline-start | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pe-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-inline-end | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pbs-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-block-start | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |
| `.scroll-pbe-{0,1,2,3,4,5,6,7,8,9,10}` | scroll-padding-block-end | 0 · 1rem · 2rem · 3rem · 4rem · 5rem · 6rem · 7rem · 8rem · 9rem · 10rem |

### A row that snaps

Scroll each row sideways (drag on a touch screen, Shift + wheel, or the scrollbar). With `.snap-x` on the row and `.snap-start` or `.snap-center` on the cards, the row always stops on a card; `.snap-none` stops anywhere.

#### snap-x with snap-start or snap-center, and snap-none

HTML:

```html
<div class="overflow-x-auto snap-x scroll-pl-1" tabindex="0" aria-label="Cards that snap to the start">
  <div class="snap-start bg-teal-70">Product 1<small>1 of 4</small></div>
  <div class="snap-start bg-slateblue-70">Product 2<small>2 of 4</small></div>
  <div class="snap-start bg-chocolate-80">Product 3<small>3 of 4</small></div>
  <div class="snap-start bg-purple-60">Product 4<small>4 of 4</small></div>
</div>

<!-- in the middle instead of at the start -->
<div class="overflow-x-auto snap-x" tabindex="0" aria-label="Cards that snap to the centre">
  <div class="snap-center bg-teal-70">Product 1<small>1 of 4</small></div>
  <div class="snap-center bg-slateblue-70">Product 2<small>2 of 4</small></div>
  <div class="snap-center bg-chocolate-80">Product 3<small>3 of 4</small></div>
  <div class="snap-center bg-purple-60">Product 4<small>4 of 4</small></div>
</div>

<div class="overflow-x-auto snap-none" tabindex="0" aria-label="Cards without snapping">
  <div class="bg-teal-70">Product 1<small>1 of 4</small></div>
  <div class="bg-slateblue-70">Product 2<small>2 of 4</small></div>
  <div class="bg-chocolate-80">Product 3<small>3 of 4</small></div>
  <div class="bg-purple-60">Product 4<small>4 of 4</small></div>
</div>
```

## Touch Action

Control how an element responds to touch gestures.

| Class | Value |
| --- | --- |
| `.touch-auto` | auto |
| `.touch-none` | none |
| `.touch-pan-x` | pan-x |
| `.touch-pan-y` | pan-y |
| `.touch-pan-left` | pan-left |
| `.touch-pan-right` | pan-right |
| `.touch-pan-up` | pan-up |
| `.touch-pan-down` | pan-down |
| `.touch-pinch-zoom` | pinch-zoom |
| `.touch-manipulation` | manipulation |

## Resize

| Class | Value |
| --- | --- |
| `.resize-none` | none |
| `.resize` | both |
| `.resize-x` | horizontal |
| `.resize-y` | vertical |

### Boxes the reader can resize

Drag the striped corner of each box. `resize` only works on an element whose `overflow` is not `visible`, so add `.overflow-auto` or `.overflow-hidden`.

#### resize, resize-x and resize-y

HTML:

```html
<div class="resize overflow-auto">Notes<span>both directions</span></div>
<div class="resize-x overflow-auto">Notes<span>width only</span></div>
<div class="resize-y overflow-auto">Notes<span>height only</span></div>
<textarea class="resize-none"></textarea>
```

## Appearance & Accent

| Class | Property | Value |
| --- | --- | --- |
| `.appearance-none` | appearance | none |
| `.appearance-auto` | appearance | auto |
| `.accent-auto` | accent-color | auto |
| `.accent-blue` | accent-color | var(--color-vividblue-95) |
| `.accent-red` | accent-color | var(--color-red-60) |
| `.accent-green` | accent-color | var(--color-green-40) |

Opera draws its own form controls and ignores `accent-color`; Chrome, Edge, Firefox and Safari follow it.

#### accent-blue, accent-red, accent-green: one class colors every form control

HTML:

```html
<form class="accent-blue">
  <label><input type="checkbox" checked> Send the invoice</label>
  <label><input type="radio" name="pay-accent-blue" checked> Pay by card</label>
  <input type="range" value="70" aria-label="Amount">
  <progress value="0.6" aria-label="Progress"></progress>
</form>
<form class="accent-red">
  <label><input type="checkbox" checked> Send the invoice</label>
  <label><input type="radio" name="pay-accent-red" checked> Pay by card</label>
  <input type="range" value="70" aria-label="Amount">
  <progress value="0.6" aria-label="Progress"></progress>
</form>
<form class="accent-green">
  <label><input type="checkbox" checked> Send the invoice</label>
  <label><input type="radio" name="pay-accent-green" checked> Pay by card</label>
  <input type="range" value="70" aria-label="Amount">
  <progress value="0.6" aria-label="Progress"></progress>
</form>
```

## Caret Color & Color Scheme

| Class | Property | Value |
| --- | --- | --- |
| `.caret-auto` | caret-color | auto |
| `.caret-transparent` | caret-color | transparent |
| `.caret-blue` | caret-color | var(--color-vividblue-95) |
| `.scheme-normal` | color-scheme | normal |
| `.scheme-light` | color-scheme | light |
| `.scheme-dark` | color-scheme | dark |
| `.scheme-light-dark` | color-scheme | light dark |

### Caret color and light or dark controls

Click in the fields to see the text cursor. `.scheme-light` and `.scheme-dark` tell the browser which theme a part of the page has, so its own checkboxes, sliders and scrollbars match, and `light-dark()` picks the matching color.

#### caret-blue, caret-transparent, scheme-light and scheme-dark

HTML:

```html
<input class="caret-blue" value="Customer 1" aria-label="Caret blue">
<input class="caret-transparent" value="Customer 1" aria-label="Caret transparent">
<div class="scheme-light">
  <label><input type="checkbox" checked=""> Send the invoice</label>
  <input type="range" value="60" aria-label="Amount, light">
</div>
<div class="scheme-dark">          <!-- the browser draws dark controls here -->
  <label><input type="checkbox" checked=""> Send the invoice</label>
  <input type="range" value="60" aria-label="Amount, dark">
</div>
<style>
  .scheme-dark { background: light-dark(white, black); }   /* light-dark() follows color-scheme */
</style>
```

Components follow the scheme of their area too: the soft gradient button [`.oc-btn--soft`](https://omniaui.eu/ui/components/button#soft-gradient) in OmniaUI shows its light gradient inside `.scheme-light` and its dark one inside `.scheme-dark` (see also [`light-dark()` with images](./colors/functions.md#light-dark-images)).

## Will Change

Hint the browser about upcoming changes for GPU optimization.

| Class | Value |
| --- | --- |
| `.will-change-auto` | auto |
| `.will-change-scroll` | scroll-position |
| `.will-change-contents` | contents |
| `.will-change-transform` | transform |

## SVG Utilities

Control SVG fill, stroke, and stroke-width properties.

### Fill

| Class | Value |
| --- | --- |
| `.fill-none` | none |
| `.fill-current` | currentColor |
| `.fill-black` | var(--color-black-50) |
| `.fill-white` | var(--color-white-50) |
| `.fill-blue-500` | var(--color-vividblue-70) |
| `.fill-red-500` | var(--color-red-50) |
| `.fill-green-500` | var(--color-green-10) |

### Stroke

| Class | Value |
| --- | --- |
| `.stroke-none` | none |
| `.stroke-current` | currentColor |
| `.stroke-black` | var(--color-black-50) |
| `.stroke-white` | var(--color-white-50) |
| `.stroke-blue-500` | var(--color-vividblue-70) |

### Stroke Width

| Class | Value |
| --- | --- |
| `.stroke-0` | 0 |
| `.stroke-1` | 1 |
| `.stroke-2` | 2 |
| `.stroke-3` | 3 |

#### fill-*, stroke-* and stroke-1 / stroke-2 / stroke-3

HTML:

```html
<svg class="fill-blue-500 stroke-none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
<svg class="fill-none stroke-blue-500 stroke-1" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
<svg class="fill-none stroke-blue-500 stroke-2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
<svg class="fill-none stroke-blue-500 stroke-3" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
<svg class="fill-red-500 stroke-white stroke-2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>   <!-- on a dark field -->
<svg class="fill-green-500 stroke-none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>
```

## Pseudo-class Modifiers

Many text and color utilities support pseudo-class prefixes for interactive states.

| Prefix | Pseudo-class | Example |
| --- | --- | --- |
| `hover:` | :hover | `.hover:underline` |
| `focus:` | :focus | `.focus:text-center` |
| `active:` | :active | `.active:line-through` |

#### hover:, focus: and active: prefixes

HTML:

```html
<button type="button" class="oc-btn oc-btn--lg bg-vividblue-90 hover:bg-vividblue-95 text-white transition-colors">Hover me</button>
<a class="hover:underline" tabindex="0">Hover this link</a>
<input class="focus:text-center" value="Click in this field" aria-label="Focus demo">
```

## One size scale

The name of a size is the size in rem, everywhere. `.p-1`, `.gap-1`, `.size-1`, `.top-1`, `.min-w-1`, `.translate-y-1` and `.space-x-1` are all 1rem; `0.2` is 0.25rem, `0.5` is 0.5rem, up to `10` (10rem). The minimum and maximum widths and heights and the logical sizes (`.inline-size-{n}`, `.block-size-{n}`, `.inline-size-cap-{n}`) go on to `24` (24rem) and then `26, 28, 30, 32, 34, 36, 40, 44`. Before 0.19.1 these classes counted in quarters (`.size-4` was 1rem). **Convert your project once:** `omniacss migrate quarter-scale . --write` (dry run without `--write`; a second run is refused). Projects that write Tailwind class names through the compat layer (the `@birdycom/omniacss-migrate` Vite plugin) keep their Tailwind sizes: the command skips them. Families: size, min-w, min-h, max-h, inline-size and block-size (and their min/max and cap), top, right, bottom, left, inset (and -x, -y, -bs, -be, -inline, -block), start, end, translate-x/y/z, border-spacing, indent, shape-m, overflow-clip-margin, column-rule-inset, row-rule-inset, space-x, space-y (negative ones too). Other sizes: an [own value](./utilities.md#own-values) such as `.top-[12.5]`.

## Own values in square brackets

`p-[12.5]` is `padding: 12.5rem` (a plain number is a step of that utility's own scale), `p-[12.5px]` becomes `0.78125rem`, and `calc()`, `var()`, `%`, `vw` and `em` stay as written (use `_` for a space: `w-[calc(100%_-_2rem)]`). Negative: `-mt-[3]`. Variants work too: `md:p-[12.5]`. This only works in the on-demand build (`omniacss build`, the Vite plugin, the CLI); the ready-made CSS and the CDN file contain no such classes. `p-[fluid(1,3)]` grows from 1rem to 3rem between a 320px and a 1280px screen (see [Fluid values](./fluid.md#fluid-own-values)).

## Accessibility

Utilities for screen readers and Windows High Contrast mode support.

| Class | CSS | Description |
| --- | --- | --- |
| `.sr-only` | position: absolute; width: 1px; height: 1px; clip: rect(0,0,0,0); … | Hidden visually, accessible to screen readers |
| `.not-sr-only` | position: static; width: auto; height: auto; clip: auto; … | Undoes sr-only to show element again |
| `.forced-color-auto` | forced-color-adjust: auto | Browser may override colors in High Contrast |
| `.forced-color-none` | forced-color-adjust: none | Prevent color override in High Contrast |

### Usage Example

```html
<!-- Label only for screen readers -->
<span class="sr-only">Close navigation menu</span>

<!-- Show sr-only label on focus (e.g. skip link) -->
<a href="#main" class="sr-only focus:not-sr-only">
  Skip to main content
</a>

<!-- Preserve custom colors in Windows High Contrast -->
<div class="forced-color-none">
  Custom-styled badge
</div>
```

### Text for screen readers only

The button shows only a number; a screen reader also reads "unread messages" from the `.sr-only` text. The skip link stays hidden until you reach it with Tab: `.focus:not-sr-only` shows it while it has focus.

#### sr-only and focus:not-sr-only

HTML:

```html
<button type="button" class="oc-btn oc-btn--lg bg-vividblue-90 text-white">
  Inbox
  <span>3</span>
  <span class="sr-only">unread messages</span>
</button>

<!-- hidden until it gets focus with Tab; not-sr-only resets the padding, so give it back with focus:p-* -->
<a class="sr-only focus:not-sr-only focus:p-block-0.6 focus:p-inline-1" href="#accessibility">Skip to main content</a>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@layer`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer) | ✓ 99 | ✓ 99 | ✓ 97 | ✓ 15.4 | ✓ 85 | ✓ 99 | ✓ 97 | ✓ 15.4 | ✓ 18.0 | ✓ 68 |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 11 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-stop`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop) | ✓ 75 | ✓ 79 | ✓ 103 | ✓ 15 | ✓ 62 | ✓ 75 | ✓ 103 | ✓ 15 | ✓ 11.0 | ✓ 54 |
| [`scroll-margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin) | ✓ 69 | ✓ 79 | ✓ 90 | ✓ 14.1 (earlier ◐ 11) | ✓ 56 | ✓ 69 | ✓ 90 | ✓ 14.5 (earlier ◐ 11) | ✓ 10.0 | ✓ 48 |
| [`scroll-margin-top`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-top) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 14.1 (earlier ◐ 11) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 14.5 (earlier ◐ 11) | ✓ 10.0 | ✓ 48 |
| [`scroll-margin-left`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-left) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 14.1 (earlier ◐ 11) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 14.5 (earlier ◐ 11) | ✓ 10.0 | ✓ 48 |
| [`scroll-padding`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 14.1 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 14.5 | ✓ 10.0 | ✓ 48 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Utilities are generated from functions, variables, mixins, and utility SCSS in `src/scss/`.

### SCSS Source Files

| File | Contains |
| --- | --- |
| `src/scss/functions/_functions.scss` | str-replace, sizing generation functions |
| `src/scss/variables/_variables.scss` | Core variable definitions |
| `src/scss/variables/_mixins.scss` | Respond mixin for breakpoints |
| `src/scss/variables/_modifiers.scss` | Pseudo-class modifier map (hover:, focus:, etc.) |
| `src/scss/utilities/_interactivity.scss` | Cursor, user-select, pointer-events, scroll, touch, resize, accent, caret, will-change |
| `src/scss/utilities/_svg.scss` | Fill, stroke, stroke-width for SVG |
| `src/scss/utilities/_accessibility.scss` | Screen reader (sr-only), forced-color-adjust |
| `public/css/omnia_main.css` | Compiled CSS output |

### Generation Pattern

```css
// _interactivity.scss — cursor generation
@each $cursor-key, $cursor-val in $cursor {
  .cursor-#{$cursor-key} {
    cursor: $cursor-val;
  }
}
```

### Related Pages

[Responsive](./responsive.md) · [Layout](./layout/index.md) · [Typography](./typography/index.md)
