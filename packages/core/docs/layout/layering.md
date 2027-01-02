# Layering

Source: https://omniacss.eu/docs/layout/layering (version 0.19.11)

Control the stacking order (Z-index), visibility, and isolation of elements.

### Layering — what it does

`z-index` orders overlapping elements along the z axis, `isolation: isolate` starts a new stacking context, and `visibility` hides an element while keeping its space.

**When to use:** Dropdowns, sticky headers, overlays.

**Gotchas:** `z-index` only works on positioned elements (`.relative`, `.absolute`, `.fixed`, `.sticky`) and flex/grid items; a high z-index inside a stacking context can never rise above a sibling context, so `.isolate` on a component is the cleanest way to stop z-index wars. See [MDN: z-index](https://developer.mozilla.org/en-US/docs/Web/CSS/z-index) and [MDN: isolation](https://developer.mozilla.org/en-US/docs/Web/CSS/isolation).

### Z-Index

| Class | Value |
| --- | --- |
| `.z-0` | 0 |
| `.z-10` | 10 |
| `.z-20` | 20 |
| `.z-30` | 30 |
| `.z-40` | 40 |
| `.z-50` | 50 |
| `.z-auto` | auto |

`.z-auto` is the default: the element paints in source order, as in the left stage below, and does not start a stacking context of its own. Use it to undo a z-index class, for example at a breakpoint.

### Stacking order

Both stages hold the same three positioned cards in the same source order. Left, without z-index, the card that comes last in the HTML paints on top. Right, the z-index classes reverse that: Card 1 (`.z-30`) is now on top.

#### source order vs z-index

HTML:

```html
<!-- ly-box = page CSS of this demo: an absolute card; ly-box--1/2/3 give its color and place (top 1rem / 2.75rem / 4.5rem, left 6% / 29% / 52%) -->
<!-- Without z-index: the last card in the HTML paints on top -->
<div class="relative h-11">
  <div class="ly-box ly-box--1">Card 1</div>
  <div class="ly-box ly-box--2">Card 2</div>
  <div class="ly-box ly-box--3">Card 3</div>
</div>

<!-- Same HTML order, now with z-index: Card 1 is on top -->
<div class="relative h-11">
  <div class="ly-box ly-box--1 z-30">Card 1<small>.z-30</small></div>
  <div class="ly-box ly-box--2 z-20">Card 2<small>.z-20</small></div>
  <div class="ly-box ly-box--3 z-10">Card 3<small>.z-10</small></div>
</div>
```

### Visibility & Isolation

| Class | Property |
| --- | --- |
| `.visible` | visibility: visible |
| `.invisible` | visibility: hidden |
| `.isolate` | isolation: isolate |

```html
<div class="relative z-50 invisible md:visible">
  High priority overlay
</div>
```

### All z-index levels

Six overlapping cards from `.z-0` to `.z-50`. In the HTML they are written in reverse order (z-50 first), yet each higher number still paints on top of the card before it.

#### z-0 … z-50 (source order is reversed)

HTML:

```html
<!-- z-50 comes first in the HTML, z-0 last; the higher number still paints on top -->
<!-- ly-at--* = page CSS of this demo: the place of each card (left 0 to 76%, top 0.75rem to 5.25rem) -->
<div class="relative h-10">
  <div class="absolute z-50 ly-at--76 bg-forestgreen-60">z-50</div>
  <div class="absolute z-40 ly-at--60 bg-red-70">z-40</div>
  <div class="absolute z-30 ly-at--45 bg-orange-95">z-30</div>
  <div class="absolute z-20 ly-at--30 bg-purple-60">z-20</div>
  <div class="absolute z-10 ly-at--15 bg-teal-70">z-10</div>
  <div class="absolute z-0 ly-at--0 bg-vividblue-90">z-0</div>
</div>
```

### Isolation: contain the z-index war

Both cards hold a child with `z-50` and sit next to a `z-10` badge. Without isolation the left child escapes and covers the badge; with `.isolate` on the card (right) its children stay inside the card and the badge wins.

#### isolate

HTML:

```html
<!-- Without isolation: the child's z-50 beats the badge's z-10 -->
<div class="relative h-11">
  <div class="absolute">                 <!-- the card -->
    Card
    <div class="absolute z-50">z-50 child</div>
  </div>
  <div class="absolute z-10">z-10 badge</div>
</div>

<!-- .isolate on the card: its z-50 only counts inside the card -->
<div class="relative h-11">
  <div class="absolute isolate">
    Card
    <div class="absolute z-50">z-50 child</div>
  </div>
  <div class="absolute z-10">z-10 badge</div>
</div>
```

### visible vs invisible

`.invisible` hides the middle card but keeps its box, so the third card stays where it was; compare with `.none` on the [Display](./display.md) page, which also removes the space.

#### visible, invisible

HTML:

```html
<div class="flex gap-1">
  <span class="visible bg-vividblue-90">.visible</span>
  <span class="invisible bg-orange-95">.invisible</span>
  <span class="bg-forestgreen-60">next card: the gap stays</span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`isolation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation) | ✓ 41 | ✓ 79 | ✓ 36 | ✓ 8 | ✓ 28 | ✓ 41 | ✓ 36 | ✓ 8 | ✓ 4.0 | ✓ 28 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_layering.scss`. See [MDN: visibility](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility), [MDN: isolation](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layering.scss` | Classes documented on the Layering page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Overflow](./overflow.md) · [Backgrounds](./backgrounds.md)
