# Scroll-driven Animations

Source: https://omniacss.eu/docs/scroll-animations/ (version 0.19.10)

### Scroll-driven Animations — what it does

Drive CSS animations by scroll progress instead of time. Use a ready-made preset (`.animate-view-fade-in`, `.animate-scroll-progress`) or combine your own animation with `.timeline-*` and `.animate-range-*`. Presets are wrapped in `@supports`, so content stays visible in browsers without support. See [MDN: Scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations).

**When to use:** A progress bar above an article, or cards that fade in while you scroll.

**Gotchas:** Presets are wrapped in `@supports`, so content stays visible in browsers without support.

### Presets

Complete scroll-driven animations: add one class. **What:** instead of running for a number of seconds, the animation progresses as the user scrolls, entirely on the compositor and without `IntersectionObserver` or scroll listeners. **When:** reading-progress bars, reveal-on-scroll, parallax, sticky headers that shrink. **Gotchas:** the presets use `scroll(root)` or `view()`; `view()` looks at the _nearest scrolling ancestor_, so it works inside any scroll container, while `scroll(root)` needs the page itself to scroll. The animation has no duration: `animation-duration` is ignored (`auto`), and `animation: x 1s` shorthands reset the timeline, so set the timeline after the shorthand. Presets switch off for `prefers-reduced-motion`. More: [MDN: Scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations).

| Class | CSS |
| --- | --- |
| `.animate-scroll-progress` | scaleX 0 → 1 driven by scroll(root) — reading progress bar |
| `.animate-view-fade-in` | fade + slide up while the element enters the scrollport |
| `.animate-view-zoom-in` | fade + scale up while the element enters the scrollport |

#### animate-view-fade-in + animate-view-zoom-in (reveal on scroll)

HTML:

```html
<div class="scroller" tabindex="0" aria-label="Scrollable demo">
  <p>Scroll this box down ↓</p>
  <div class="gap"></div>
  <div class="animate-view-fade-in card"><strong>.animate-view-fade-in</strong><span>fades in while entering</span></div>
  <div class="animate-view-zoom-in card"><strong>.animate-view-zoom-in</strong><span>zooms in while entering</span></div>
  <div class="animate-view-fade-in card"><strong>.animate-view-fade-in</strong><span>no JavaScript, no IntersectionObserver</span></div>
  <div class="animate-view-zoom-in card"><strong>.animate-view-zoom-in</strong><span>scrubbed by the scroll position</span></div>
  <div class="animate-view-fade-in card"><strong>.animate-view-fade-in</strong><span>scroll back up to reverse it</span></div>
</div>

<style>
  /* The box must really scroll: view() follows the nearest scroll container */
  .scroller { display: grid; gap: 1rem; block-size: 17rem; padding: 1rem; overflow-y: auto; }
  .gap { block-size: 10rem; }
</style>
```

#### scroll(): progress bar of a scroll container

HTML:

```html
<div class="scroller" tabindex="0" aria-label="Scrollable demo with progress bar">
  <!-- The preset follows the page (scroll(root)); .timeline-scroll points it at this box instead -->
  <div class="bar animate-scroll-progress timeline-scroll"></div>
  <p>Scroll this box: the bar at the top follows the progress.</p>
  <div class="card"><strong>Section one</strong><span>The bar is sticky and scaled by <code>scroll()</code>.</span></div>
  <div class="card"><strong>Section two</strong><span>0% at the top, 100% at the bottom.</span></div>
  <div class="card"><strong>Section three</strong><span>The class is <code>.animate-scroll-progress</code>.</span></div>
  <div class="card"><strong>Section four</strong><span>Nothing here listens to scroll events.</span></div>
  <div class="card"><strong>Section five</strong><span>Almost there.</span></div>
  <div class="card"><strong>The end</strong><span>Bar full.</span></div>
</div>

<!-- For the whole page use the preset as it is: it follows scroll(root) -->
<div class="fixed top-0 left-0 w-full animate-scroll-progress block-size-0.2 bg-vividblue-90"></div>

<style>
  .scroller { block-size: 17rem; overflow-y: auto; }
  .bar { position: sticky; inset-block-start: 0; block-size: 6px; background: var(--color-vividblue-90); }
</style>
```

### Animation timeline

Which timeline drives the animation on the element. **What:** `scroll()` follows how far a scroller is scrolled (0% to 100%); `view()` follows how far the element itself has travelled through the scrollport (entering, covering, exiting). **When:** use `scroll()` for progress bars and header effects, `view()` for reveals, parallax and highlights. **Gotchas:** the axis matters (`.timeline-scroll-x`, `.timeline-view-x` for horizontal scrollers); the scroller must really overflow, and `overflow: hidden` ancestors also count as scrollers and can steal the timeline. More: [MDN: animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline).

| Class | CSS |
| --- | --- |
| `.timeline-auto` | animation-timeline: auto |
| `.timeline-none` | animation-timeline: none |
| `.timeline-scroll` | animation-timeline: scroll() (also retargets a preset: `.animate-scroll-progress .timeline-scroll` follows the nearest scroll box) |
| `.timeline-scroll-x` | animation-timeline: scroll(x) |
| `.timeline-scroll-root` | animation-timeline: scroll(root) |
| `.timeline-view` | animation-timeline: view() |
| `.timeline-view-x` | animation-timeline: view(x) |
| `.timeline-oc` | animation-timeline: --oc-timeline |

#### view(): parallax layers

HTML:

```html
<div class="scroller" tabindex="0" aria-label="Scrollable parallax demo">
  <p>Scroll this box down ↓ (mouse wheel, touch or the scrollbar)</p>
  <div class="gap"></div>
  <div class="row">
    <div class="window"><div class="layer"></div><span>No animation</span></div>
    <div class="window"><div class="layer slow timeline-view"></div><span>Slow layer</span></div>
    <div class="window"><div class="layer fast timeline-view"></div><span>Fast layer</span></div>
  </div>
  <div class="gap"></div>
  <p>Scroll back up ↑</p>
</div>

<style>
  .scroller { block-size: 20rem; overflow-y: auto; }
  .gap { block-size: 12rem; }
  .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
  /* overflow: clip, not hidden: an overflow: hidden box is a scroll container
     and would become the timeline of the layer, so nothing would move */
  .window { position: relative; block-size: 10rem; overflow: clip; background: var(--color-skycyan-20); }
  .layer { position: absolute; inset: -40% 0;
    background: radial-gradient(circle, var(--color-orange-60) 0 2.25rem, transparent 2.3rem); }
  /* Longhands only: the animation shorthand would reset the timeline of .timeline-view */
  .slow, .fast { animation-timing-function: linear; animation-fill-mode: both; }
  .slow { animation-name: slow; }
  .fast { animation-name: fast; }
  @keyframes slow { from { translate: 0 -8%; } to { translate: 0 8%; } }
  @keyframes fast { from { translate: 0 -30%; } to { translate: 0 30%; } }
</style>
```

#### view(inline): items scale up while they cross the middle of a horizontal scroller

HTML:

```html
<div class="strip" tabindex="0" aria-label="Horizontal scrollable demo">
  <div class="item timeline-view-x">One</div>
  <div class="item timeline-view-x">Two</div>
  <div class="item timeline-view-x">Three</div>
  <div class="item timeline-view-x">Four</div>
  <div class="item timeline-view-x">Five</div>
  <div class="item timeline-view-x">Six</div>
  <div class="item timeline-view-x">Seven</div>
  <div class="item timeline-view-x">Eight</div>
</div>

<style>
  .strip { display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x proximity; }
  .item { flex: 0 0 9rem; scroll-snap-align: start; background: var(--color-teal-70); }
  /* Longhands only, so .timeline-view-x keeps the timeline */
  .item { animation-name: pop; animation-timing-function: linear; animation-fill-mode: both; }
  @keyframes pop { 0%, 100% { scale: 0.7; opacity: 0.3; } 50% { scale: 1; opacity: 1; } }
</style>
```

### Animation range

Which part of the timeline the animation runs in. **What:** a view timeline has named phases: `entry` (starts to enter until fully inside), `contain`, `cover` (whole crossing) and `exit`; you can also use offsets like `entry 0% entry 50%`. **When:** to let a reveal finish early (`entry`) or to fade an element out at the end (`exit`). **Gotcha:** `animation-range` shorthand resets when you write the `animation` shorthand afterwards, so order your declarations. More: [MDN: animation-range](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range).

#### timeline-view + animate-range-entry / cover / exit

HTML:

```html
<div class="scroller" tabindex="0" aria-label="Scrollable range demo">
  <div class="gap"></div>
  <p>Scroll this box slowly down ↓ and watch when each bar fills.</p>
  <div class="card"><strong>.animate-range-entry</strong> fills while the card enters the box<span class="meter"><span class="fill timeline-view animate-range-entry"></span></span></div>
  <div class="card"><strong>.animate-range-entry-half</strong> fills during the first half of the entry<span class="meter"><span class="fill timeline-view animate-range-entry-half"></span></span></div>
  <div class="card"><strong>.animate-range-contain</strong> fills while the card is completely inside<span class="meter"><span class="fill timeline-view animate-range-contain"></span></span></div>
  <div class="card"><strong>.animate-range-cover</strong> fills over the whole trip, from entering to gone<span class="meter"><span class="fill timeline-view animate-range-cover"></span></span></div>
  <div class="card"><strong>.animate-range-exit</strong> fills while the card leaves at the top<span class="meter"><span class="fill timeline-view animate-range-exit"></span></span></div>
  <p>The last two bars fill while their cards leave at the top.</p>
  <div class="gap end"></div>
</div>

<style>
  .scroller { block-size: 17rem; overflow-y: auto; }
  .gap { block-size: 10rem; }
  .gap.end { block-size: 18rem; } /* room for the last cards to leave the box */
  .meter { display: block; block-size: 8px; background: var(--oc-muted); }
  /* Longhands only, so the timeline and range classes stay in charge */
  .fill { display: block; block-size: 100%; background: var(--color-teal-70); transform-origin: 0 50%;
    animation-name: grow; animation-timing-function: linear; animation-fill-mode: both; }
  @keyframes grow { from { scale: 0 1; } to { scale: 1 1; } }
</style>
```

| Class | CSS |
| --- | --- |
| `.animate-range-normal` | animation-range: normal |
| `.animate-range-cover` | animation-range: cover |
| `.animate-range-contain` | animation-range: contain |
| `.animate-range-entry` | animation-range: entry |
| `.animate-range-exit` | animation-range: exit |
| `.animate-range-entry-half` | animation-range: entry 0% entry 50% |
| `.animate-range-scroll` | animation-range: scroll |
| `.animate-range-scroll-entry` | animation-range: scroll 0% entry 0% |
| `.animate-range-exit-scroll` | animation-range: exit 100% scroll 100% |

#### The scroll range name

A view timeline also knows the range `scroll`: the whole scroll range of the scroller, also before the element enters and after it left. `.animate-range-scroll-entry` runs from the top of the scroller until the element starts to enter, `.animate-range-exit-scroll` from the moment it has left until the end. Chrome uses it for "more above" and "more below" indicators in a scroller. Chrome 147+; other browsers ignore the class and keep the range of the preset.

#### animate-range-scroll: one animation over the whole scroll range

HTML:

```html
<div class="oc-alert oc-alert--info mb-1" role="status" id="range-scroll-note">
  <p class="oc-alert-description"><b>Not in this browser yet.</b> Your browser does not know the range <code>scroll</code>: both boxes behave the same.</p>
</div>

<!-- Default range: each card fades in while it enters -->
<div class="scroller" tabindex="0" aria-label="Scrollable demo with the default range">
  <div class="animate-view-fade-in card"><strong>Order 1</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in card"><strong>Order 2</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in card"><strong>Order 3</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in card"><strong>Order 4</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in card"><strong>Order 5</strong><span>Customer 1</span></div>
</div>

<!-- Range scroll: one fade over the whole scroll range -->
<div class="scroller" tabindex="0" aria-label="Scrollable demo with the scroll range">
  <div class="animate-view-fade-in animate-range-scroll card"><strong>Order 1</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in animate-range-scroll card"><strong>Order 2</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in animate-range-scroll card"><strong>Order 3</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in animate-range-scroll card"><strong>Order 4</strong><span>Customer 1</span></div>
  <div class="animate-view-fade-in animate-range-scroll card"><strong>Order 5</strong><span>Customer 1</span></div>
</div>

<script>
  if (CSS.supports("animation-range: scroll")) document.getElementById("range-scroll-note").hidden = true;
</script>

<style>
  /* The box must really scroll: view() follows the nearest scroll container */
  .scroller { display: grid; gap: 1rem; block-size: 17rem; padding: 1rem; overflow-y: auto; }
</style>
```

Chrome's example for scroll indicators:

```css
/* Chrome's example, with the classes in the comments */
.indicator-before { animation-range: scroll 0% entry 0%; }   /* .animate-range-scroll-entry */
.indicator-after  { animation-range: exit 100% scroll 100%; } /* .animate-range-exit-scroll */
```

### Named timelines & scope

Create the named timeline `--oc-timeline` on a scroller or subject and use it elsewhere with `.timeline-oc`. `.timeline-scope-oc` on a common ancestor makes it visible to elements outside the subtree. **What:** a named timeline lets an element that is _not_ a descendant of the scroller (a sticky header, a sidebar, a progress indicator) follow it. **Gotcha:** without `timeline-scope` on a shared ancestor the name is only visible to the descendants of the element that defines it, and the name must be unique inside that scope. More: [MDN: timeline-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/timeline-scope).

#### scroll-timeline-oc + timeline-scope-oc + timeline-oc: indicator outside the scroller

HTML:

```html
<div class="timeline-scope-oc grid gap-1 w-full">
  <!-- outside the scroller, but it follows it -->
  <div class="timeline-oc"></div>
  <div class="scroll-timeline-oc" tabindex="0" aria-label="Scrollable named timeline demo">
    <p>The bar above lives outside this box.</p>
    <strong>One</strong>
    <span>scroll-timeline: --oc-timeline</span>
    <strong>Two</strong>
    <span>timeline-scope on the shared parent</span>
    <strong>Three</strong>
    <span>animation-timeline: --oc-timeline</span>
    <strong>Four</strong>
    <span>keep scrolling</span>
    <strong>Five</strong>
    <span>done</span>
  </div>
</div>
```

| Class | CSS |
| --- | --- |
| `.scroll-timeline-oc` | scroll-timeline: --oc-timeline block |
| `.scroll-timeline-oc-x` | scroll-timeline: --oc-timeline inline |
| `.view-timeline-oc` | view-timeline: --oc-timeline block |
| `.view-timeline-oc-x` | view-timeline: --oc-timeline inline |
| `.timeline-scope-oc` | timeline-scope: --oc-timeline |
| `.timeline-scope-none` | timeline-scope: none |

### Timeline functions

The anonymous forms need no names: `scroll(<scroller> <axis>)` takes `nearest` (default), `root` or `self` plus `block`, `inline`, `x` or `y`; `view(<axis> <inset>)` can shrink the observed area with an inset such as `view(block 10% 10%)`.

| Function | Description |
| --- | --- |
| `scroll()` | Anonymous scroll progress timeline of the nearest (or root) scroller |
| `view()` | Anonymous view progress timeline — the element crossing the scrollport |

### Usage example

Combine an existing animation with a timeline and range.

```html
<div class="animate-spin timeline-view animate-range-cover">…</div>

/* Custom keyframes */
.card {
  animation: my-reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 100%;
}
```

## Browser support

Presets are wrapped in `@supports (animation-timeline: scroll())`: browsers without support show the content without animation.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`animation-timeline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`animation-timeline: scroll`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline/scroll) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`animation-timeline: view`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline/view) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`animation-range`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`scroll-timeline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`view-timeline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`timeline-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope) | ✓ 116 | ✓ 116 | ✓ 159 | ✓ 26 | ✓ 102 | ✓ 116 | ✓ 159 | ✓ 26 | ✓ 24.0 | ✓ 78 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Scroll-driven animation utilities come from `_scroll_animations.scss` in `src/scss/utilities/`. See [MDN: animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_scroll_animations.scss` | .timeline-*, .animate-range-*, .scroll-timeline-*, .view-timeline-*, .timeline-scope-*, presets |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Animations](../effects/animations.md) · [View transitions](../view-transitions/index.md) · [Scrollbars](../scrollbars/index.md)
