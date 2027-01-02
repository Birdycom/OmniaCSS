# Height

Source: https://omniacss.eu/docs/sizing/height (version 0.19.11)

Utilities for setting the height of an element using rem-based scales, percentages, intrinsic keywords or viewport units.

### Height — what it does

Height utilities set `height`. Unlike width, a percentage height only works when the parent has a definite height; otherwise it falls back to `auto`, which is the number one reason `.h-full` "does not work". Prefer letting content define the height and use `min-height` for floors. See [MDN: height](https://developer.mozilla.org/en-US/docs/Web/CSS/height).

**When to use:** Bars, avatars and areas with a height that is known in advance.

**Gotchas:** A percentage needs a parent with a height of its own. Text can run out of a fixed height.

### Scale Classes

| Class | Value |
| --- | --- |
| `.h-1` | 1rem (16px) |
| `.h-4` | 4rem (64px) |
| `.h-8` | 8rem (128px) |
| `.h-12` | 12rem (192px) |
| `.h-full` | 100% |
| `.h-screen` | 100vh |
| `.h-px` | 1px |

All bars stand on the same baseline. A thin line is drawn every 1rem (16px), a darker line every 4rem (64px), so you can read each height off the grid. The number in the class is the height in rem.

#### Height scale on one baseline

HTML:

```html
<!-- bars on one baseline: only the height class differs (the ruler lines are decoration) -->
<span style="--at:0">0</span>
<span style="--at:4">4rem</span>
<span style="--at:8">8rem</span>
<span style="--at:12">12rem</span>
<div class="flex align-items-end gap-1">
  <div class="h-1"></div>   <!-- 1rem = 16px -->
  <div class="h-2"></div>   <!-- 2rem = 32px -->
  <div class="h-3"></div>   <!-- 3rem = 48px -->
  <div class="h-4"></div>   <!-- 4rem = 64px -->
  <div class="h-6"></div>   <!-- 6rem = 96px -->
  <div class="h-8"></div>   <!-- 8rem = 128px -->
  <div class="h-10"></div>   <!-- 10rem = 160px -->
  <div class="h-12"></div>   <!-- 12rem = 192px -->
</div>
<div><code>.h-1</code><span>1rem 16px</span></div>
<div><code>.h-2</code><span>2rem 32px</span></div>
<div><code>.h-3</code><span>3rem 48px</span></div>
<div><code>.h-4</code><span>4rem 64px</span></div>
<div><code>.h-6</code><span>6rem 96px</span></div>
<div><code>.h-8</code><span>8rem 128px</span></div>
<div><code>.h-10</code><span>10rem 160px</span></div>
<div><code>.h-12</code><span>12rem 192px</span></div>
```

### Keyword Classes

| Class | Value |
| --- | --- |
| `.h-auto` | auto |
| `.h-min` | min-content |
| `.h-max` | max-content |
| `.h-fit` | fit-content |
| `.h-stretch` | stretch — fills the containing block, margins included (falls back to `-webkit-fill-available` / `-moz-available`) |
| `.h-screen` | 100vh |

The dashed frame is the parent. In the first five tiles the parent is `.h-8` (8rem tall). The keywords that follow the content stay small; `.h-full` and `.h-stretch` fill the parent. The last tile shows the classic mistake: the parent has no height, so `.h-full` has nothing to be 100% of.

#### Keyword heights in an 8rem parent

HTML:

```html
<style>
  .sup-note { display: block; padding: 0.6rem 0.85rem; border: 1px dashed var(--oc-border-strong, var(--oc-border)); border-radius: 8px; background: var(--oc-card); color: var(--oc-muted-foreground); font-size: 0.85rem; line-height: 1.45; }
  .sup-note b { color: var(--oc-foreground); font-weight: 600; }
  .sz-fill { box-sizing: border-box; display: grid; place-items: center; padding: 0.3rem 0.5rem; border-radius: 4px; background: var(--sz-c); color: var(--color-white-50); font-size: 0.75rem; font-weight: 600; line-height: 1.3; text-align: center; }
</style>
<div class="sup-note">
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>height: stretch</code>
  : the
  <code>.h-stretch</code>
  box keeps its content height.
</div>
<!-- The parent is 8rem high (.h-8); only the class on the child differs -->
<div class="h-8">
  <div class="h-auto sz-fill">Content</div>
</div>   <!-- content height -->
<div class="h-8">
  <div class="h-fit sz-fill">Content</div>
</div>    <!-- content height -->
<div class="h-8">
  <div class="h-min sz-fill">Content</div>
</div>    <!-- content height -->
<div class="h-8">
  <div class="h-full sz-fill">Content</div>
</div>   <!-- 100% of 8rem -->
<div class="h-8">
  <div class="h-stretch sz-fill">Content</div>
</div>  <!-- fills the parent -->

<!-- A parent without a height: .h-full has no effect -->
<div class="h-full sz-fill">Content</div>
```

### Viewport heights: vh, dvh, svh, lvh

On mobile the browser toolbar slides away while scrolling, so `100vh` is as tall as the _largest_ viewport and the bottom of a "full screen" element can hide behind the toolbar. Three newer unit families fix this: `svh` is the _small_ viewport (toolbar visible), `lvh` the _large_ one (toolbar hidden) and `dvh` the _dynamic_ viewport that follows the toolbar and therefore resizes while scrolling. OmniaCSS ships `.h-dvh`, `.min-h-dvh` and `.max-h-dvh`; `.h-screen-safe` additionally subtracts the safe-area insets of notched devices. On desktop all units are identical. See [MDN: viewport units](https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths).

| Class / unit | Meaning |
| --- | --- |
| `.h-screen` | 100vh — largest viewport (legacy) |
| `.h-dvh` | 100dvh — dynamic: follows the browser UI |
| `.min-h-dvh` | min-height: 100dvh |
| `.h-screen-safe` | 100dvh minus safe-area insets |
| `.h-svh` / `.min-h-svh` / `.max-h-svh` | 100svh: the small viewport (toolbar shown) |
| `.h-lvh` / `.min-h-lvh` / `.max-h-lvh` | 100lvh: the large viewport (toolbar hidden) |
| `.h-{25\|50\|75\|200\|300}{svh\|lvh\|dvh}` | height: n svh / lvh / dvh, e.g. .h-50svh = height: 50svh |
| `.min-h-{25\|50\|75\|200\|300}{svh\|lvh\|dvh}` | min-height: n svh / lvh / dvh, e.g. .min-h-200svh = two screens |

Each bar is 10% of a viewport height, measured with a different unit. On a desktop browser the four bars are equally tall. Open this page on a phone: the `svh` bar is shorter than the `lvh` bar, and the `dvh` bar changes while the toolbar slides in and out.

#### 10vh, 10svh, 10lvh and 10dvh side by side

HTML:

```html
<!-- Four bars, each 10% of a viewport height in another unit -->
<div class="flex align-items-end gap-1">
  <div class="h-10vh">vh</div>
  <div class="h-10svh">svh</div>
  <div class="h-10lvh">lvh</div>
  <div class="h-10dvh">dvh</div>
</div>

<div><code>10vh</code><span>Largest viewport</span></div>
<div><code>10svh</code><span>Toolbar visible</span></div>
<div><code>10lvh</code><span>Toolbar hidden</span></div>
<div><code>10dvh</code><span>Follows the toolbar</span></div>

<!-- In practice: a full-screen layout whose footer stays visible on mobile -->
<section class="min-h-dvh flex flex-col">
  <main class="flex-1">Page content</main>
  <footer>Always visible on mobile</footer>
</section>
```

### Parts and multiples of a screen

From `.h-25svh` to `.h-300svh` and `.min-h-25svh` to `.min-h-300svh` (also `lvh` and `dvh`): a half screen, or a hero that runs over two or three screens.

#### h-25svh, h-50svh

HTML:

```html
<!-- Shown at half size (.zoom-50) so both bars fit: without it, .h-50svh is half the screen height -->
<div class="flex align-items-end justify-center gap-2">
  <div class="grid justify-items-center gap-0.3"><div class="zoom-50"><div class="bg-teal-70 w-8 h-25svh"></div></div><span class="sz-val">.h-25svh</span></div>
  <div class="grid justify-items-center gap-0.3"><div class="zoom-50"><div class="bg-teal-70 w-8 h-50svh"></div></div><span class="sz-val">.h-50svh</span></div>
</div>
```

## Browser support

`stretch` is new; the class also sets the prefixed `-webkit-fill-available` / `-moz-available` fallbacks.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| `height: fit-content` | ✓ 46 | ✓ 79 | ✓ 94 (earlier ◐ -moz- 41) | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 33 | ✓ 46 | ✓ 94 (earlier ◐ -moz- 41) | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 5.0 | ✓ 33 |
| `height: stretch` | ✓ 138 (earlier ◐ 28) | ✓ 138 (earlier ◐ 79) | ◐ 146 | ✓ 27 (earlier ◐ 9) | ✓ 122 (earlier ◐ 15) | ✓ 138 (earlier ◐ 28) | ◐ 146 | ✓ 27 (earlier ◐ 9) | ◐ 5.0 | ✓ 91 (earlier ◐ 15) |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

Notes:

- height: stretch, Firefox: as -webkit-fill-available
- height: stretch, Firefox Android: as -webkit-fill-available
- height: stretch, Samsung Internet: as -webkit-fill-available

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_sizing.scss`. See [MDN: height](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing.scss` | Classes documented on the Height page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Width](./width.md) · [Size Icon](./size-icon.md)
