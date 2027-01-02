# Scrolling & touch

Source: https://omniacss.eu/docs/interactivity/scrolling (version 0.19.10)

### Scrolling & touch — what it does

Smooth scrolling, scroll snapping, CSS carousels with scroll markers, scroll anchoring and touch gestures. [All interactivity utilities](./index.md).

**When to use:** Links that glide to a section, or a row of photos that stops at every photo.

**Gotchas:** Set `scroll-behavior: smooth` on the scroll container (often `html`), not on every element.

### Scroll Behavior

**What:** `scroll-behavior: smooth` animates jumps caused by anchor links and `scrollTo()`. **When:** in-page navigation. **Gotchas:** set it on the scroll container (often `html`), not on every element; wrap it in a `prefers-reduced-motion: no-preference` query for motion-sensitive users; sticky headers need `scroll-margin-top` on the targets so they do not hide the heading. More: [MDN: scroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior).

| Class | CSS Output |
| --- | --- |
| `.scroll-auto` | scroll-behavior: auto |
| `.scroll-smooth` | scroll-behavior: smooth |

#### scroll-smooth: the box glides to the part, scroll-auto jumps

HTML:

```html
<div class="grid gap-1 w-full" data-sb-demo="">
  <div class="flex gap-1" role="group" aria-label="Go to a part in both boxes">
    <button class="oc-btn oc-btn--sm oc-btn--outline" type="button" data-sb-part="0">Part 1</button>
    <button class="oc-btn oc-btn--sm oc-btn--outline" type="button" data-sb-part="1">Part 2</button>
    <button class="oc-btn oc-btn--sm oc-btn--outline" type="button" data-sb-part="2">Part 3</button>
  </div>
  <div class="grid gap-1 grid-cols-fit-56">
    <div class="grid gap-0.5">
      <code>.scroll-auto</code>
      <div class="scroll-auto overflow-y-auto round-5 border border-solid border-border block-size-9" data-sb-box="">
        <p class="p-1 m-0 block-size-9">Part 1</p>
        <p class="p-1 m-0 block-size-9">Part 2</p>
        <p class="p-1 m-0 block-size-9">Part 3</p>
      </div>
    </div>
    <div class="grid gap-0.5">
      <code>.scroll-smooth</code>
      <div class="scroll-smooth overflow-y-auto round-5 border border-solid border-border block-size-9" data-sb-box="">
        <p class="p-1 m-0 block-size-9">Part 1</p>
        <p class="p-1 m-0 block-size-9">Part 2</p>
        <p class="p-1 m-0 block-size-9">Part 3</p>
      </div>
    </div>
  </div>
</div>

<script>
  // scroll only the boxes; scroll-behavior decides whether that jumps or glides
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sb-part]");
    if (b) for (const box of b.closest("[data-sb-demo]").querySelectorAll("[data-sb-box]"))
      box.scrollTo({ top: box.children[b.dataset.sbPart].offsetTop - box.offsetTop });
  });
</script>
```

The buttons move both boxes to the same part: the left box jumps, the right one glides. Only the boxes scroll, not the page. This one example needs a few lines of JavaScript (shown in the sample): `scroll-behavior` only shows when something scrolls the box, and a plain link would also move this whole page. On your own page a link such as `<a href="#part-3">` does the same for the whole page when `.scroll-smooth` is on `<html>`.

### Scroll Snap

**What:** the scroller (`scroll-snap-type`) decides the axis and strictness, each child (`scroll-snap-align`) says where it wants to rest. **When:** carousels, galleries, onboarding steps, full-page sections. **Gotchas:** `mandatory` can trap users when an item is taller than the scrollport, so prefer `proximity` for long content; add `scroll-padding` to compensate for sticky bars. More: [MDN: scroll-snap-type](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type).

| Class | CSS Output |
| --- | --- |
| `.snap-start` | scroll-snap-align: start |
| `.snap-end` | scroll-snap-align: end |
| `.snap-center` | scroll-snap-align: center |
| `.snap-align-none` | scroll-snap-align: none |
| `.snap-normal` | scroll-snap-stop: normal |
| `.snap-always` | scroll-snap-stop: always |
| `.snap-none` | scroll-snap-type: none |
| `.snap-x` | scroll-snap-type: x mandatory |
| `.snap-y` | scroll-snap-type: y mandatory |
| `.snap-both` | scroll-snap-type: both mandatory |
| `.snap-proximity` | scroll-snap-type: both proximity |

#### Scroll snap carousel: swipe on a touch screen, or drag the scroll bar

HTML:

```html
<div class="snap-x overflow-x-auto scroll-smooth scrollbar-thin oc-carousel">
  <div class="snap-start"><b>Slide 1</b><span>1 of 5</span></div>
  <div class="snap-start"><b>Slide 2</b><span>2 of 5</span></div>
  <div class="snap-start"><b>Slide 3</b><span>3 of 5</span></div>
  <div class="snap-start"><b>Slide 4</b><span>4 of 5</span></div>
  <div class="snap-start"><b>Slide 5</b><span>5 of 5</span></div>
</div>
```

The other snap classes (`.snap-center`, `.snap-end`, `.snap-always`, `.snap-y`, `.snap-proximity` …) have their own examples on the [Scroll snap](../scroll-snap/index.md) page. This one is made for touch: on a phone or tablet you swipe sideways and the slide clicks into place. With a mouse, drag the thin scroll bar under the slide, or hold Shift and turn the scroll wheel.

### Scroll Markers (CSS carousels)

Generates a group of navigation dots for a scroll container. Each child gets a `::scroll-marker` you can style; combine with `.snap-x` and `.overflow-x-auto` for a CSS-only carousel. **Gotcha:** Chromium only for now; without support the container is a plain scroll-snap list, which is a fine fallback. More: [MDN: ::scroll-marker](https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-marker).

| Class | CSS |
| --- | --- |
| `.scroll-markers-none` | scroll-marker-group: none |
| `.scroll-markers-before` | scroll-marker-group: before |
| `.scroll-markers-after` | scroll-marker-group: after |
| `.scroll-markers-before-tabs` | scroll-marker-group: before tabs (fallback: before) |
| `.scroll-markers-after-tabs` | scroll-marker-group: after tabs (fallback: after) |

#### CSS-only carousel with scroll markers (dots appear in Chrome 135+)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not draw scroll markers: there are no dots, but you can still scroll or swipe the slides.
</div>
<div class="snap-x overflow-x-auto scroll-smooth scrollbar-none scroll-markers-after oc-carousel">
  <div class="snap-start"><b>Slide 1</b><span>1 of 5</span></div>
  <div class="snap-start"><b>Slide 2</b><span>2 of 5</span></div>
  <div class="snap-start"><b>Slide 3</b><span>3 of 5</span></div>
  <div class="snap-start"><b>Slide 4</b><span>4 of 5</span></div>
  <div class="snap-start"><b>Slide 5</b><span>5 of 5</span></div>
</div>
<!-- the look of the dots: .oc-carousel::scroll-marker { … } (site CSS of these docs) -->
```

#### Markers as tabs

`scroll-marker-group` takes a second keyword since Chrome 154: `links` (the default, every marker is a link) or `tabs` (the group is one tab stop and the arrow keys move between markers, like a tab list). Chromium 135 to 153 reject the whole declaration with `tabs`, so write the plain value first as a fallback. `.scroll-markers-before-tabs` and `.scroll-markers-after-tabs` do that for you: plain markers everywhere, tabs behind `@supports`.

#### scroll-markers-after-tabs (Chrome 154+)

HTML:

```html
<div class="sup-note sup-note--tabs">
  <b>Not in this browser yet.</b>
  Your browser does not know the <code>tabs</code> keyword: the dots stay links with one Tab stop each, or there are no dots at all.
</div>
<div class="snap-x overflow-x-auto scroll-smooth scrollbar-none scroll-markers-after-tabs oc-carousel">
  <div class="snap-start"><b>Slide 1</b><span>1 of 5</span></div>
  <div class="snap-start"><b>Slide 2</b><span>2 of 5</span></div>
  <div class="snap-start"><b>Slide 3</b><span>3 of 5</span></div>
  <div class="snap-start"><b>Slide 4</b><span>4 of 5</span></div>
  <div class="snap-start"><b>Slide 5</b><span>5 of 5</span></div>
</div>
```

The same in plain CSS:

```css
.carousel {
  scroll-marker-group: before;      /* Chromium 135–153 */
  scroll-marker-group: before tabs; /* Chrome 154+: the markers behave as tabs */
}
```

### Touch Action

**What:** tells the browser which touch gestures it may handle. **When:** `pan-y` on a horizontal slider so vertical page scrolling still works, `none` on custom drawing surfaces, `manipulation` to remove the double-tap-to-zoom delay on buttons. **Gotcha:** restricting gestures can block zoom and scroll for users, so scope it to the element that needs it. More: [MDN: touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action).

| Class | CSS Output |
| --- | --- |
| `.touch-auto` | touch-action: auto |
| `.touch-none` | touch-action: none |
| `.touch-pan-x` | touch-action: pan-x |
| `.touch-pan-y` | touch-action: pan-y |
| `.touch-pinch-zoom` | touch-action: pinch-zoom |
| `.touch-manipulation` | touch-action: manipulation |
| `.touch-pan-left` | touch-action: pan-left |
| `.touch-pan-right` | touch-action: pan-right |
| `.touch-pan-up` | touch-action: pan-up |
| `.touch-pan-down` | touch-action: pan-down |

**You need a touch screen to see these classes work.** They change what a finger may do (scroll, zoom, swipe); a mouse is not affected. To try them on a computer, open the developer tools of your browser and switch on the phone or touch mode.

### Scroll Anchoring & Print Color

Disable scroll anchoring for feeds that should not jump, and force backgrounds and colors to print exactly (badges, charts). **What:** scroll anchoring keeps the visible content steady when content above it loads. Opt out only where it fights your own scroll logic. More: [MDN: overflow-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-anchor).

| Class | CSS |
| --- | --- |
| `.overflow-anchor-auto` | overflow-anchor: auto |
| `.overflow-anchor-none` | overflow-anchor: none |
| `.print-exact` | print-color-adjust: exact |
| `.print-economy` | print-color-adjust: economy |

No live demo for these four: scroll anchoring only shows while content is loaded above the part you are reading, and print colors only show in a print preview (Ctrl+P). Use `.overflow-anchor-none` on a feed that you scroll yourself, and `.print-exact` on a badge or chart whose colors must survive printing.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scroll-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior) | ✓ 61 | ✓ 79 | ✓ 36 | ✓ 15.4 | ✓ 48 | ✓ 61 | ✓ 36 | ✓ 15.4 | ✓ 8.0 | ✓ 45 |
| [`scroll-snap-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 11 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-stop`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop) | ✓ 75 | ✓ 79 | ✓ 103 | ✓ 15 | ✓ 62 | ✓ 75 | ✓ 103 | ✓ 15 | ✓ 11.0 | ✓ 54 |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`scroll-marker-group`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`touch-action`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action) | ✓ 36 | ✓ 12 | ✓ 52 | ✓ 13 | ✓ 23 | ✓ 36 | ✓ 52 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |
| [`overflow-anchor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor) | ✓ 56 | ✓ 79 | ✓ 66 | ✓ 27 | ✓ 43 | ✓ 56 | ✓ 66 | ✓ 27 | ✓ 6.0 | ✓ 43 |
| [`print-color-adjust`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust) | ✓ 136 (earlier ◐ -webkit- 17) | ✓ 136 (earlier ◐ -webkit- 79) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 121 (earlier ◐ -webkit- 15) | ✓ 136 (earlier ◐ -webkit- 18) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 29.0 (earlier ◐ -webkit- 1.0) | ✓ 90 (earlier ◐ -webkit- 14) |
| [`scrollbar-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 25.0 | ✓ 81 |
| [`scrollbar-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 25.0 | ✓ 81 |

Notes:

- touch-action, Firefox: Not applicable to Firefox platforms that support neither pointer nor touch events.
- scrollbar-color, Safari: Requires macOS 26 or later.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_interactivity.scss`. See [MDN: scroll-behavior](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior), [MDN: scroll-snap-align](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align), [MDN: scroll-snap-stop](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop), [MDN: scroll-snap-type](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | Classes documented on the Scrolling & touch page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Cursor & selection](./cursor-selection.md) · [Form controls](./forms.md)
