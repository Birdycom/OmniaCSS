# Width

Source: https://omniacss.eu/docs/sizing/width (version 0.19.11)

Utilities for setting the width of an element using rem-based scales, percentages or intrinsic keywords.

### Width — what it does

Width utilities set `width` (the inline size in horizontal writing modes). Use the scale for fixed components, fractions for proportional columns and the keywords when the content should decide: `.w-fit` shrink-wraps but never exceeds the available space, `.w-min` is the narrowest possible (longest word), `.w-max` never wraps. `.w-full` is 100% of the parent's content box, so it overflows once you add padding and border without `box-sizing: border-box`; `.w-stretch` fills the container _including_ margins. See [MDN: width](https://developer.mozilla.org/en-US/docs/Web/CSS/width).

**When to use:** A fixed column, a field that fills its container, or a button as wide as its text.

**Gotchas:** A fixed width does not fit every screen. Add `.max-w-full` so it can become smaller.

### Scale Classes

| Class | Value |
| --- | --- |
| `.w-0` | 0px |
| `.w-1` | 1rem (16px) |
| `.w-2` | 2rem (32px) |
| `.w-4` | 4rem (64px) |
| `.w-8` | 8rem (128px) |
| `.w-12` | 12rem (192px) |
| `.w-16` | 16rem (256px) |
| `.w-20` | 20rem (320px) |
| `.w-full` | 100% |

Every bar starts at the same left edge on a ruler: a short tick is 1rem (16px), a long tick 4rem (64px). The number in the class is the width in rem, so `.w-8` ends exactly at the 8rem mark.

#### Width scale on a ruler

HTML:

```html
<!-- bars on a ruler (the ruler is decoration); only the width class differs -->
<span></span>
<span style="--at:0">0</span>
<span style="--at:4">4rem</span>
<span style="--at:8">8rem</span>
<span style="--at:12">12rem</span>
<span style="--at:16">16rem</span>
<span style="--at:20">20rem</span>
<div><code>.w-1</code></div>
<span class="w-1"></span>
<span>1rem = 16px</span>
<div><code>.w-2</code></div>
<span class="w-2"></span>
<span>2rem = 32px</span>
<div><code>.w-4</code></div>
<span class="w-4"></span>
<span>4rem = 64px</span>
<div><code>.w-8</code></div>
<span class="w-8"></span>
<span>8rem = 128px</span>
<div><code>.w-12</code></div>
<span class="w-12"></span>
<span>12rem = 192px</span>
<div><code>.w-16</code></div>
<span class="w-16"></span>
<span>16rem = 256px</span>
<div><code>.w-20</code></div>
<span class="w-20"></span>
<span>20rem = 320px</span>
<div><code>.w-full</code></div>
<span class="w-full">100% of the parent</span>
```

### Percentage Fractions

| Class | Value |
| --- | --- |
| `.w-perc-1/2` | 50% |
| `.w-perc-1/3` | 33.33% |
| `.w-perc-1/4` | 25% |
| `.w-perc-2/3` | 66.67% |
| `.w-perc-3/4` | 75% |
| `.w-perc-1/5 … .w-perc-11/12` | Fifths to twelfths |

Each grey track is the parent (100%). The colored part is the fraction, the striped part is what is left. The thin lines mark every quarter.

#### Fractions of the parent

HTML:

```html
<span></span>
<span style="--at:0%">0</span>
<span style="--at:25%">25%</span>
<span style="--at:50%">50%</span>
<span style="--at:75%">75%</span>
<span style="--at:100%">100%</span>
<div><code>.w-perc-1/4</code></div>
<span class="w-perc-1/4">25%</span>
<span>75% left</span>
<div><code>.w-perc-1/3</code></div>
<span class="w-perc-1/3">33.33%</span>
<span>66.67% left</span>
<div><code>.w-perc-1/2</code></div>
<span class="w-perc-1/2">50%</span>
<span>50% left</span>
<div><code>.w-perc-2/3</code></div>
<span class="w-perc-2/3">66.67%</span>
<span>33.33% left</span>
<div><code>.w-perc-3/4</code></div>
<span class="w-perc-3/4">75%</span>
<span>25% left</span>
<div><code>.w-full</code></div>
<span class="w-full">100%</span>

<!-- In a layout: a sidebar and content side by side -->
<div class="flex">
  <aside class="w-perc-1/3">Sidebar</aside>
  <main class="w-perc-2/3">Content</main>
</div>
```

### Keyword Classes

| Class | Value |
| --- | --- |
| `.w-auto` | auto |
| `.w-min` | min-content |
| `.w-max` | max-content |
| `.w-fit` | fit-content |
| `.w-stretch` | stretch — fills the containing block, margins included (falls back to `-webkit-fill-available` / `-moz-available`) |
| `.w-screen` | 100vw |
| `.w-dvw` | 100dvw |

The dashed frame is the parent (16rem wide). Each keyword gets a short text and a long text, so you can see what the content does to the width. Look at `.w-max`: the long text stays on one line and runs out of its parent.

#### Keyword widths with short and long content

HTML:

```html
<div>
  <span>Short text</span>
  <div class="w-auto">Customer 1</div>
</div>
<div>
  <span>Long text</span>
  <div class="w-auto">Monthly invoice for Customer 1, Product 1 and Product 2</div>
</div>
<div>
  <span>Short text</span>
  <div class="w-fit">Customer 1</div>
</div>
<div>
  <span>Long text</span>
  <div class="w-fit">Monthly invoice for Customer 1, Product 1 and Product 2</div>
</div>
<div>
  <span>Short text</span>
  <div class="w-min">Customer 1</div>
</div>
<div>
  <span>Long text</span>
  <div class="w-min">Monthly invoice for Customer 1, Product 1 and Product 2</div>
</div>
<div>
  <span>Short text</span>
  <div class="w-max">Customer 1</div>
</div>
<div>
  <span>Long text</span>
  <div class="w-max">Monthly invoice for Customer 1, Product 1 and Product 2</div>
</div>
<div>
  <span>Short text</span>
  <div class="w-stretch mh-1">Customer 1</div>
</div>
<div>
  <span>Long text</span>
  <div class="w-stretch mh-1">Monthly invoice for Customer 1, Product 1 and Product 2</div>
</div>
```

Viewport widths: `.w-screen` is `100vw` and includes the scrollbar, which causes horizontal scrolling on desktop; prefer `.w-full` for page-wide boxes. `.w-dvw` uses the dynamic viewport and is mainly useful on mobile.

## Browser support

`stretch` is new; the class also sets the prefixed `-webkit-fill-available` / `-moz-available` fallbacks.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`width: fit-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content) | ✓ 46 (earlier ◐ -webkit- 22) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 94 (earlier ◐ -moz- 3) | ✓ 11 (earlier ◐ -webkit- 7) | ✓ 33 (earlier ◐ -webkit- 15) | ✓ 46 (earlier ◐ -webkit- 25) | ✓ 94 (earlier ◐ -moz- 4) | ✓ 11 (earlier ◐ -webkit- 7) | ✓ 5.0 (earlier ◐ -webkit- 1.5) | ✓ 33 (earlier ◐ -webkit- 14) |
| `width: stretch` | ✓ 138 (earlier ◐ 22) | ✓ 138 (earlier ◐ 79) | ◐ 146 | ✓ 27 (earlier ◐ 7) | ✓ 122 (earlier ◐ 15) | ✓ 138 (earlier ◐ 25) | ◐ 146 | ✓ 27 (earlier ◐ 7) | ◐ 5.0 | ✓ 91 (earlier ◐ 14) |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

Notes:

- width: stretch, Firefox: as -webkit-fill-available
- width: stretch, Firefox Android: as -webkit-fill-available
- width: stretch, Samsung Internet: as -webkit-fill-available

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_sizing.scss`. See [MDN: width](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width), [MDN: width: fit-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing.scss` | Classes documented on the Width page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Height](./height.md)
