# Aspect Ratio

Source: https://omniacss.eu/docs/sizing/aspect (version 0.19.11)

Utilities for setting the preferred aspect ratio of an element.

### Aspect Ratio — what it does

`aspect-ratio` keeps width and height in proportion, so media boxes reserve their space before an image or video loads (no layout shift) and cards stay uniform. It needs one _auto_ dimension: if both width and height are set, the ratio is ignored. The ratio is a preferred value: content that is taller than the box (or `min-height`) makes it grow, unless you add `.overflow-hidden` and a fixed size. For replaced elements like `<img>` and `<video>`, `.aspect-auto` uses the intrinsic ratio of the file. See [MDN: aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio).

**When to use:** Images, videos and cards that keep their shape at every width.

**Gotchas:** With both a width and a height set, the ratio is ignored. Content that is too tall also stretches the box.

| Class | Value |
| --- | --- |
| `.aspect-1` | 1 / 1 |
| `.aspect-16` | 16 / 9 |
| `.aspect-4` | 4 / 3 |
| `.aspect-3` | 3 / 2 |
| `.aspect-2` | 2 / 3 |
| `.aspect-21` | 21 / 9 |
| `.aspect-auto` | auto |

### Ratio values

All six boxes have the same width and stand on one baseline, so only the height changes. They are ordered from flat to tall. Under each box you see how tall it is compared with its width.

#### Every ratio at the same width

HTML:

```html
<!-- six boxes of the same width (here in a 6-column grid); only the ratio class differs -->
<div class="grid grid-cols-6 gap-1 align-items-end">
  <div class="aspect-21"><strong>21 : 9</strong></div>
  <div><code>.aspect-21</code><span>Height = 43% of width</span></div>
  <div class="aspect-16"><strong>16 : 9</strong></div>
  <div><code>.aspect-16</code><span>Height = 56% of width</span></div>
  <div class="aspect-3"><strong>3 : 2</strong></div>
  <div><code>.aspect-3</code><span>Height = 67% of width</span></div>
  <div class="aspect-4"><strong>4 : 3</strong></div>
  <div><code>.aspect-4</code><span>Height = 75% of width</span></div>
  <div class="aspect-1"><strong>1 : 1</strong></div>
  <div><code>.aspect-1</code><span>Height = width</span></div>
  <div class="aspect-2"><strong>2 : 3</strong></div>
  <div><code>.aspect-2</code><span>Height = 150% of width</span></div>
</div>
```

### Real uses

Three common places for a ratio: a 16:9 video area, a 4:3 product image and a 1:1 round avatar. The colored fields stand in for the real video and photo; the space is reserved before the file loads, so nothing below jumps.

#### Video, card image and avatar

HTML:

```html
<div class="aspect-16"><span>.aspect-16</span></div>
<strong>Product 1 demo video</strong>
<p>A 16:9 area for a video or an embedded player.</p>
<div class="aspect-4"><span>.aspect-4</span>Product photo 4 : 3</div>
<strong>Product 1</strong>
<p>Every card image has the same shape, whatever photo you upload.</p>
<div class="aspect-1 round-full">C1</div>
<div class="text-center">
  <strong>Customer 1</strong>
  <p>info@company1.example</p>
  <p><code>.aspect-1 .round-full</code></p>
</div>
```

### Ratio with images and content overflow

Pair the ratio with `.object-cover` to crop a differently shaped image to the box. The dashed outline in each tile is the 16:9 shape. Short content fits it; long content makes the box grow past it; with `.overflow-hidden .min-h-0` the box keeps its ratio and the text is cut off.

#### Ratio gotcha

HTML:

```html
<style>
  .sz-ghost { position: relative; inline-size: 100%; max-inline-size: 13rem; }
  .sz-ghost::after { content: ""; position: absolute; inset: 0px 0px auto; aspect-ratio: 16 / 9; border: 2px dashed var(--oc-foreground); border-radius: 6px; opacity: 0.6; pointer-events: none; }
</style>
<!-- Short content: the box keeps 16:9 -->
<div class="sz-ghost">
  <div class="aspect-16">16 : 9, short content</div>
</div>

<!-- Too much content: the box grows taller than 16:9 -->
<div class="sz-ghost">
  <div class="aspect-16">This text is longer than the box has room for, so the box grows taller than the dashed 16:9 shape. The browser does this on purpose: aspect-ratio is only a preferred size, and the box has a minimum height of auto, so it grows to keep all the text readable. Customer 1 can still read every word of this note.</div>
</div>

<!-- Keeps 16:9, the extra text is clipped -->
<div class="sz-ghost">
  <div class="aspect-16 overflow-hidden min-h-0">This text is longer than the box has room for. Because overflow is hidden and the minimum height is 0, the box keeps its 16:9 shape and the rest of the text is cut off at the bottom edge. Customer 1 can no longer read the end of this note, so only use this for content that may be cut.</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_aspect.scss`. See [MDN: aspect-ratio](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_aspect.scss` | Classes documented on the Aspect Ratio page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Container](./container.md)
