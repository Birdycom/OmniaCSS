# Transitions

Source: https://omniacss.eu/docs/effects/transitions (version 0.19.11)

Animate the change between two states (for example normal → `:hover`) with `.transition-{property}`, `.duration-{ms}`, `.ease-{curve}` and `.delay-{ms}`. Nothing moves until a value changes: every demo below reacts when you hover it, focus it with the keyboard, or press its Run button.

### Transitions — what it does

A transition animates a property from its old to its new value when it changes, instead of switching instantly. You choose _which_ property (`.transition-*`), _how long_ (`.duration-*`), _how it accelerates_ (`.ease-*`) and _when it starts_ (`.delay-*`).

**When to use:** Hover, focus and state changes: color, opacity, shadow, transform.

**Gotchas:** The `.transition-*` classes only set the property, so always add a `.duration-*` (without one the duration is 0 and nothing animates); put the transition classes on the base state, not only on `:hover`, or the way back is instant; `transition-all` is convenient but animates everything (including layout properties); `display` and `height: auto` do not animate without `transition-behavior: allow-discrete` / `interpolate-size`.

**Reduced motion:** OmniaCSS shortens every transition to 0.01ms when the visitor asks for reduced motion, so the demos below then jump straight to their end state. See [MDN: transition](https://developer.mozilla.org/en-US/docs/Web/CSS/transition).

### Transition property

| Class | CSS |
| --- | --- |
| `.transition-all` | transition-property: all (no duration of its own: add `.duration-*`) |
| `.transition-colors` | transition-property: color, background-color, border-color, text-decoration-color, fill, stroke |
| `.transition-opacity` | transition-property: opacity |
| `.transition-shadow` | transition-property: box-shadow |
| `.transition-transform` | transition-property: transform, translate, scale, rotate |
| `.transition-filter` | transition-property: filter, backdrop-filter (a blur or grayscale that fades away: see [Filters](./filters.md#blur-demo)) |
| `.transition-clip` | transition-property: clip-path (a circle that grows: see [Shapes](../shapes/index.md#clip-reveal)) |
| `.transition-none` | transition-property: none |
| `.transition-discrete` · `.transition-normal` | transition-behavior: allow-discrete / normal |

Hover each card or Tab through them: each one animates a single property over 300ms. The last card has the same scale change as the fourth but `.transition-none`, so it jumps.

#### Hover or focus each card: one property animates

HTML:

```html
<!-- .tr-card: shapes and sizes from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<button type="button" class="tr-card transition-colors duration-300 hover:bg-teal-70 hover:text-white-50 focus:bg-teal-70 focus:text-white-50"><span>Hover or Tab</span><span>the background turns teal</span></button>
<button type="button" class="tr-card transition-opacity duration-300 hover:opacity-50 focus-visible:opacity-50"><span>Hover or Tab</span><span>fades to 50%</span></button>
<button type="button" class="tr-card transition-shadow duration-300 hover:shadow-xl focus-visible:shadow-xl"><span>Hover or Tab</span><span>the shadow grows</span></button>
<button type="button" class="tr-card transition-transform duration-300 ease-out hover:scale-105 focus-visible:scale-105"><span>Hover or Tab</span><span>scales to 105%</span></button>
<button type="button" class="tr-card transition-none hover:scale-105 focus-visible:scale-105"><span>Hover or Tab</span><span>jumps, no animation</span></button>
<button type="button" class="tr-card transition-all duration-500 ease-out hover:shadow-xl focus-visible:shadow-xl hover:-translate-y-0.2 focus-visible:-translate-y-0.2"><span>Hover or Tab</span><span>shadow and lift together</span></button>
```

## Duration

`.duration-{ms}` sets how long the change takes. Every dot travels the same distance with the same curve; only the duration differs.

| Class | CSS |
| --- | --- |
| `.duration-{75,100,150,200,300,500,700,1000}` | transition-duration: 75ms, 100ms, 150ms, 200ms, 300ms, 500ms, 700ms, 1000ms |

Press Run: all eight dots start together and stop at the dark line, the finish. The lane goes on behind it, so a curve that shoots past the finish stays inside the lane. Short durations (100 to 150ms) suit small feedback such as a button, 200 to 300ms suits panels and menus, longer durations only large movements.

#### Duration race

HTML:

```html
<!-- .tr-race, .fx-track, .tr-track, .tr-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="tr-race">
  <label class="oc-btn oc-btn--sm fx-toggle"><input type="checkbox" class="sr-only fx-run"><span class="fx-off">Run</span><span class="fx-on">Reset</span></label>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-75"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-100"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-150"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-200"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-300"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-500"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-700"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform ease-in-out duration-1000"></span></div></div>
</div>

<style>
  .tr-track { container-type: inline-size; }
  /* Run is a checkbox in a label: the label shows Run or Reset */
  .fx-toggle:has(:checked) .fx-off, .fx-toggle:not(:has(:checked)) .fx-on { display: none; }
  /* The new value: with Run every dot moves to the finish line at 85% of its lane, so an
     overshoot stays inside the lane; the classes decide how it gets there */
  .tr-race:has(.fx-run:checked) .tr-dot { translate: calc((100cqi - 100%) * 0.85) 0; }
</style>
```

## Timing & easing

The easing curve controls acceleration: same distance, same duration (`.duration-1000`), different curve. `.ease-spring` and `.ease-bounce` use the CSS `linear()` function, `.ease-steps-4` jumps in four steps.

| Class | CSS |
| --- | --- |
| `.ease-linear` | transition-timing-function: linear |
| `.ease-in` | transition-timing-function: cubic-bezier(0.4, 0, 1, 1) |
| `.ease-out` | transition-timing-function: cubic-bezier(0, 0, 0.2, 1) |
| `.ease-in-out` | transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) |
| `.ease-overshoot` | transition-timing-function: cubic-bezier(0.3, 1.4, 0.5, 1): shoots a little past the end and settles |
| `.ease-spring` / `.ease-bounce` | transition-timing-function: linear(…): overshoot / bounce |
| `.ease-steps-4` | transition-timing-function: steps(4, end) |
| `.ease-step-start` · `.ease-step-end` | transition-timing-function: step-start / step-end |

Press Run and watch the start and the finish: `.ease-in` starts slowly, `.ease-out` brakes at the end, `.ease-overshoot` goes a little past the line once, `.ease-spring` shoots past the line and comes back, `.ease-bounce` bounces against it, `.ease-steps-4` jumps. All arrive after one second.

#### Easing race

HTML:

```html
<!-- .tr-race, .fx-track, .tr-track, .tr-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="tr-race">
  <label class="oc-btn oc-btn--sm fx-toggle"><input type="checkbox" class="sr-only fx-run"><span class="fx-off">Run</span><span class="fx-on">Reset</span></label>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-linear"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-in"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-out"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-in-out"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-overshoot"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-spring"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-bounce"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-1000 ease-steps-4"></span></div></div>
</div>

<style>
  .tr-track { container-type: inline-size; }
  /* Run is a checkbox in a label: the label shows Run or Reset */
  .fx-toggle:has(:checked) .fx-off, .fx-toggle:not(:has(:checked)) .fx-on { display: none; }
  /* The new value: with Run every dot moves to the finish line at 85% of its lane, so an
     overshoot stays inside the lane; the classes decide how it gets there */
  .tr-race:has(.fx-run:checked) .tr-dot { translate: calc((100cqi - 100%) * 0.85) 0; }
</style>
```

## Delay

`.delay-{ms}` waits before the transition starts, handy for staggered effects.

| Class | CSS |
| --- | --- |
| `.delay-{0,75,100,150,200,300,500}` | transition-delay: 0ms, 75ms, 100ms, 150ms, 200ms, 300ms, 500ms |
| `.delay-stagger` · `.delay-stagger-reverse` | transition-delay: (sibling-index() - 1) × var(--oc-stagger, 60ms), or counted from the last sibling |

Press Run: every dot has the same duration (500ms) but waits a little longer before it leaves.

#### Delay race

HTML:

```html
<!-- .tr-race, .fx-track, .tr-track, .tr-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="tr-race">
  <label class="oc-btn oc-btn--sm fx-toggle"><input type="checkbox" class="sr-only fx-run"><span class="fx-off">Run</span><span class="fx-on">Reset</span></label>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-0"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-75"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-100"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-150"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-200"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-300"></span></div></div>
  <div class="fx-track"><div class="tr-track"><span class="tr-dot transition-transform duration-500 ease-out delay-500"></span></div></div>
</div>

<style>
  .tr-track { container-type: inline-size; }
  /* Run is a checkbox in a label: the label shows Run or Reset */
  .fx-toggle:has(:checked) .fx-off, .fx-toggle:not(:has(:checked)) .fx-on { display: none; }
  /* The new value: with Run every dot moves to the finish line at 85% of its lane, so an
     overshoot stays inside the lane; the classes decide how it gets there */
  .tr-race:has(.fx-run:checked) .tr-dot { translate: calc((100cqi - 100%) * 0.85) 0; }
</style>
```

In practice: filter chips that appear one after the other. Each chip has `.delay-stagger`, which waits 60ms longer for every next sibling, so you do not need a delay class per chip. Press Show.

#### delay-stagger: chips appear one by one

HTML:

```html
<!-- .tr-run, .tr-chips, .tr-chip: the row and the chip look from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="tr-run">
  <label class="oc-btn oc-btn--sm fx-toggle"><input type="checkbox" class="sr-only fx-run"><span class="fx-off">Show</span><span class="fx-on">Hide</span></label>
  <div class="tr-chips">
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">Customer 1</span>
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">Paid</span>   <!-- waits 60ms -->
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">This month</span>   <!-- waits 120ms -->
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">Over € 500</span>   <!-- waits 180ms -->
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">Product 1</span>   <!-- waits 240ms -->
    <span class="tr-chip transition-all duration-500 ease-out delay-stagger">Company 1</span>   <!-- waits 300ms -->
  </div>
</div>

<style>
  .fx-toggle:has(:checked) .fx-off, .fx-toggle:not(:has(:checked)) .fx-on { display: none; }
  /* The new value: Show fills the chips; .delay-stagger starts each one 60ms after the one before */
  .tr-chip { opacity: 0.6; translate: 0 0.4rem; }
  .tr-run:has(.fx-run:checked) .tr-chip { background: var(--color-teal-70); color: var(--color-white-50); opacity: 1; translate: 0 0; }
</style>
```

## Combined examples

Real interface patterns built from utility classes. Hover them, or Tab to them with the keyboard.

### Button lift, icon turn, card spring

A button that lifts, a button whose arrow turns from down to up (`.group` on the button, `.group-hover:rotate-180` and `.group-focus-visible:rotate-180` on the arrow), and a card with a spring.

#### Button lift, icon turn, card spring

HTML:

```html
<button type="button" class="oc-btn transition-all duration-200 ease-out hover:-translate-y-0.2 focus-visible:-translate-y-0.2 hover:shadow-lg focus-visible:shadow-lg">Save invoice</button>

<!-- the arrow: the Omnia webicon mdi:chevron-down as inline SVG -->
<button type="button" class="oc-btn oc-btn--outline group">Options
  <svg class="transition-transform duration-700 ease-spring group-hover:rotate-180 group-focus-visible:rotate-180" viewBox="0 0 24 24" width="1.5em" height="1.5em" fill="currentColor" data-webicon="mdi:chevron-down" aria-hidden="true"><path d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z"/></svg>
</button>

<!-- .tr-tile: the card look from page CSS (decoration only) -->
<a class="tr-tile transition-transform duration-500 ease-spring hover:scale-110 focus-visible:scale-110" tabindex="0"><strong>Customer 1</strong><small>12 orders</small></a>
```

### Animate a custom property

A gradient cannot transition, but `@property` turns a custom property into a typed, animatable value. Hover or focus a ring: `--tr-p` goes from 0 to its target, so the ring fills and the number counts up with it.

#### @property + transition (progress ring)

HTML:

```html
<style>
  .tr-ring { --tr-c: light-dark(var(--color-teal-70), var(--color-teal-10)); position: relative; display: grid; place-items: center; inline-size: 9rem; aspect-ratio: 1 / 1; border-radius: 50%; background: conic-gradient(var(--tr-c) calc(var(--tr-p) * 1%), var(--oc-border-strong) 0); transition: --tr-p 1.2s ease-out; cursor: pointer; }
  .tr-ring::before { content: ""; position: absolute; inset: 16px; border-radius: 50%; background: var(--oc-card); }
  .tr-ring::after { position: relative; counter-reset: tr-p var(--tr-p); content: counter(tr-p) "%"; font-size: 1.6rem; font-weight: 800; color: var(--oc-foreground); }
  .tr-ring:is(:hover, :focus-visible) { --tr-p: 75; }
  .tr-ring:focus-visible { outline: 2px solid var(--oc-ring); outline-offset: 4px; }
</style>
<figure>
  <div class="tr-ring" tabindex="0" role="img" aria-label="Progress, 75 percent on hover or focus"></div>
  <figcaption>Fills to 75%</figcaption>
</figure>
<figure>
  <div class="tr-ring" tabindex="0" role="img" aria-label="Progress, 40 percent on hover or focus"></div>
  <figcaption>Fills to 40%</figcaption>
</figure>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`transition-timing-function`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`transition-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior) | ✓ 117 | ✓ 117 | ◐ 129 | ✓ 17.4 | ✓ 103 | ✓ 117 | ◐ 129 | ✓ 17.4 | ✓ 24.0 | ✓ 78 |
| [`transition-property`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`transition-duration`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`transition-delay`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-delay) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- transition, Firefox: Before Firefox 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- transition, Firefox Android: Before Firefox for Android 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox for Android 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox for Android 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- transition-behavior, Firefox: partial implementation; Transitioning the display property with allow-discrete, a common use case for this property, is not supported. For further details, see subfeatures and bug 1882408.
- transition-behavior, Firefox Android: partial implementation; Transitioning the display property with allow-discrete, a common use case for this property, is not supported. For further details, see subfeatures and bug 1882408.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_motion_transforms.scss`. See [MDN: transition](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition), [MDN: transition-timing-function](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function), [MDN: transition-behavior](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior), [MDN: transition-property](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_motion_transforms.scss` | Classes documented on the Transitions page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Blend Modes](./blend.md) · [Transforms](./transforms.md)
