# Stacking / Z-Index

Source: https://omniacss.eu/docs/position/z-index (version 0.19.10)

Control the stacking order of elements that overlap.

**What:** `z-index` orders overlapping boxes inside a _stacking context_; higher numbers paint on top. **When:** dropdowns above content, sticky headers above scrolling rows, overlays above everything. **Gotchas:** `z-index` only works on positioned elements (anything but `static`) and on flex or grid children; a parent that creates a stacking context (`position` + `z-index`, `opacity < 1`, `transform`, `isolation: isolate`) traps its children, so `.z-50` inside a low parent still loses to a sibling of that parent. Keep a small scale (the 0 to 50 steps here) instead of ever larger numbers. More: [MDN: Understanding z-index](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index).

### Stacking / Z-Index — what it does

`z-index` decides which of two overlapping elements is on top: the higher number wins.

**When to use:** Elements that overlap, such as a sticky header above the content.

**Gotchas:** It works on positioned elements and on flex and grid items, and only inside the same stacking context.

| Class | Value |
| --- | --- |
| `.z-0` | 0 |
| `.z-10` | 10 |
| `.z-20` | 20 |
| `.z-30` | 30 |
| `.z-40` | 40 |
| `.z-50` | 50 |
| `.z-auto` | auto |

### Stacking Demo

Both stacks hold the same three cards in the same code order: A, then B, then C. Without a z-index the card that comes last in the code (C) is on top. With a z-index the highest number wins, so card A with `.z-30` comes to the front.

`.z-40` works like the other steps. `.z-auto` is the default: the element paints in code order, as in the left stage below.

#### Code order versus z-index

HTML:

```html
<!-- No z-index: the last one in the code paints on top -->
<div class="relative">
  <div class="absolute">A</div>
  <div class="absolute">B</div>
  <div class="absolute">C</div>
</div>

<!-- Same order in the code, now the highest number is on top -->
<div class="relative">
  <div class="absolute z-30">A</div>
  <div class="absolute z-20">B</div>
  <div class="absolute z-10">C</div>
</div>

<b>A</b>
<small>1st in the code</small>
<b>B</b>
<small>2nd in the code</small>
<b>C</b>
<small>3rd in the code</small>
<div class="z-30"><b>A</b><small>z-30</small></div>
<div class="z-20"><b>B</b><small>z-20</small></div>
<div class="z-10"><b>C</b><small>z-10</small></div>
```

### When a higher z-index loses

On the left the dark-red card has `.z-50` and still lies _under_ the green card with `.z-0`. The reason: Parent A has `.relative .z-10`, which makes it a stacking context, so z-50 only counts inside Parent A; the browser first stacks the parents (10 against 20), and everything in Parent B paints above everything in Parent A. On the right Parent A has no z-index, so it is no stacking context and the z-50 card wins.

#### Stacking context: a high z-index cannot escape its parent

HTML:

```html
<!-- Problem: z-50 is trapped inside Parent A (z-10), and Parent B (z-20) paints above all of A -->
<div class="z-10">
  Parent A: relative z-10
  <div class="z-50"><b>z-50</b><small>inside Parent A</small></div>
</div>
<div class="z-20">
  Parent B: relative z-20
  <div class="z-0"><b>z-0</b><small>inside Parent B</small></div>
</div>

<!-- Fix: Parent A has no z-index, so its z-50 competes with Parent B directly -->
<div>
  Parent A: relative
  <div class="z-50"><b>z-50</b><small>inside Parent A</small></div>
</div>
<div class="z-20">
  Parent B: relative z-20
  <div class="z-0"><b>z-0</b><small>inside Parent B</small></div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`z-index`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_layering.scss`. See [MDN: z-index](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layering.scss` | Classes documented on the Stacking / Z-Index page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Inset](./inset.md)
