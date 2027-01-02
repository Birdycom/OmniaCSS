# Keyframe Animations

Source: https://omniacss.eu/docs/effects/animations (version 0.19.10)

Standard motion patterns for loaders, notifications, and interaction feedback.

### Keyframe Animations — what it does

The `.animate-*` classes start a ready-made `@keyframes` animation: `spin` rotates forever (loaders), `ping` scales and fades out (notification dots), `pulse` breathes the opacity (skeletons) and `bounce` hops vertically (scroll hints).

**When to use:** Status feedback and loading states, not decoration.

**Gotchas:** Infinite animations are distracting and costly, so use them sparingly; animations of `transform` and `opacity` are cheapest.

**Reduced motion:** When the visitor asks for reduced motion, the OmniaCSS base styles cut every animation to one cycle of 0.01ms, so a spinner stands still: always give a loader a text such as "Saving…" too. For custom timing, delays and fill modes see [Animation Properties](./animation-properties.md). See [MDN: animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation).

| Class | CSS |
| --- | --- |
| `.animate-spin` | animation: oc-spin 1s linear infinite (a full turn) |
| `.animate-ping` | animation: oc-ping 1s cubic-bezier(0, 0, 0.2, 1) infinite (scale to 2 and fade out) |
| `.animate-pulse` | animation: oc-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite (opacity to 0.5 and back) |
| `.animate-bounce` | animation: oc-bounce 1s infinite (up 25% of its height and back) |
| `.animate-float` | animation: oc-float 6s ease-in-out infinite alternate (to translate --oc-float-x 2rem / --oc-float-y -1.5rem, scale --oc-float-scale 1.15; duration --oc-float-duration) |
| `.animate-float--subtle` | the oc-float animation with --oc-float-x 0, --oc-float-y -0.375rem (6px) and --oc-float-scale 1: a calm float up and back; none with prefers-reduced-motion |
| `.animate-typing` | width from 0 to --oc-typing-chars (20) × 1ch in steps(--oc-typing-chars), alternate over --oc-typing-duration (3.5s), plus a blinking 0.6ch end border as the caret; nowrap, overflow hidden |
| `.animate-wave` | animation-name: oc-wave; 1.4s ease-in-out infinite as longhands (a jump of --oc-wave-height -0.35em in --oc-wave-color, then a rest) |
| `.animate-beat` | animation-name: oc-beat; 1s ease-in-out infinite as longhands (scale 0.5 to 1.1 and opacity 0.4 to 1) |
| `.animate-none` | animation: none |

### The four presets

Each tile runs one class on a plain shape. The Pause button stops them all (it does what `.animate-paused` does), so you can look at a single frame.

#### animate-spin, animate-ping, animate-pulse, animate-bounce

HTML:

```html
<!-- Loader -->
<div class="spinner animate-spin"></div>

<!-- Live dot: a pinging copy behind a still dot -->
<span class="dot">
  <span class="animate-ping"></span>
  <span></span>
</span>

<!-- Skeleton lines -->
<div class="lines animate-pulse">
  <span></span>
  <span></span>
  <span></span>
</div>

<!-- Ball -->
<div class="ball animate-bounce"></div>

<style>
  /* Shapes only; the motion comes from the .animate-* classes */
  .spinner { inline-size: 4rem; aspect-ratio: 1; border-radius: 50%; border: 6px solid var(--oc-border); border-top-color: light-dark(var(--color-teal-70), var(--color-teal-10)); }
  .dot { position: relative; display: block; inline-size: 1.75rem; aspect-ratio: 1; }
  .dot span { position: absolute; inset: 0; border-radius: 50%; background: var(--color-red-70); }
  .lines { display: grid; gap: 10px; }
  .lines span { block-size: 0.9rem; border-radius: 6px; background: light-dark(var(--color-indigo-60), var(--color-mediumpurple-10)); }
  .lines span:nth-child(2) { inline-size: 70%; }
  .lines span:nth-child(3) { inline-size: 45%; }
  .ball { inline-size: 3rem; aspect-ratio: 1; border-radius: 50%; background: var(--color-orange-60); }
</style>
```

### The real classes, in practice

Where each preset belongs in an interface: a button that is busy saving, an inbox with a new message, a card whose content is still loading, and a hint to scroll down. The pause button works here too.

#### Saving button, inbox dot, skeleton card, scroll hint

HTML:

```html
<div>
  <button type="button" class="oc-btn">
    <span class="btn-spinner animate-spin" aria-hidden="true"></span>Saving…
  </button>
</div>

<div>
  <button type="button" class="oc-btn oc-btn--outline relative">Inbox
    <span class="badge" aria-hidden="true"><span class="animate-ping"></span><span></span></span>
  </button>
  <span class="text-balance">1 new message from Customer 1</span>
</div>

<div class="skeleton animate-pulse" aria-label="Loading Customer 1">
  <span></span>
  <div><span></span><span></span></div>
</div>

<div class="hint">
  <span>Scroll for more</span>
  <span class="arrow animate-bounce" aria-hidden="true"></span>
</div>

<style>
  .btn-spinner { display: inline-block; inline-size: 1em; aspect-ratio: 1; margin-inline-end: 8px; border-radius: 50%;
    border: 2px solid oklch(from currentColor l c h / 0.35); border-top-color: currentColor; }
  .badge { position: absolute; inset: -6px -6px auto auto; inline-size: 14px; aspect-ratio: 1; }
  .badge span { position: absolute; inset: 0; border-radius: 50%; background: var(--color-red-70); }
  .skeleton { display: grid; grid-template-columns: 3rem 1fr; gap: 12px; align-items: center; }
  .skeleton > span { inline-size: 3rem; aspect-ratio: 1; border-radius: 50%; background: var(--oc-border); }
  .skeleton div { display: grid; gap: 8px; }
  .skeleton div span { block-size: 0.8rem; border-radius: 6px; background: var(--oc-border); }
  .skeleton div span + span { inline-size: 60%; }
  .hint { display: grid; justify-items: center; gap: 4px; }
  .arrow { inline-size: 1.25rem; aspect-ratio: 1; border-inline-end: 4px solid currentColor; border-block-end: 4px solid currentColor; rotate: 45deg; }
</style>
```

### Showcase presets

Four presets for livelier pages, each tuned with variables. `.animate-wave` and `.animate-beat` are written as longhands, so `.animate-delay-stagger` can give every child its own delay (without `sibling-index()`, in Firefox, they move together). See them in larger examples on [Creative CSS](../creative/index.md).

#### animate-float, animate-typing, animate-wave, animate-beat

HTML:

```html
<span class="block w-5 h-5 round-full bg-teal-70 animate-float"></span>

<!-- --oc-typing-chars = the number of characters; use a monospace font -->
<span class="block font-monospace animate-typing" style="--oc-typing-chars: 16">Order 1 is ready</span>

<span class="an-wave flex wave-color--magenta-90" aria-label="Hello">
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">H</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">e</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">l</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">l</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">o</span>
</span>

<span class="an-dots flex" role="img" aria-label="Loading">
  <i class="block size-1 round-full animate-beat animate-delay-stagger stagger-150"></i>
  <i class="block size-1 round-full animate-beat animate-delay-stagger stagger-150"></i>
  <i class="block size-1 round-full animate-beat animate-delay-stagger stagger-150"></i>
</span>

<style>
  /* Custom: the size of the word, the gap between the dots and a dot color for both themes */
  .an-wave { font-size: 2rem; font-weight: 900; }
  /* the color at the top of the jump: set --oc-wave-color in a class of your own */
  .wave-color--magenta-90 { --oc-wave-color: var(--color-magenta-90); }
  .an-dots { gap: 0.5rem; }
  .an-dots i { background: light-dark(var(--color-indigo-60), var(--color-mediumpurple-10)); }
</style>
```

### A subtle float

A calm 6px float up and back, without scale, that stops for people who ask for reduced motion.

#### animate-float, animate-float--subtle

HTML:

```html
<span class="block w-5 h-5 round-full bg-teal-70 animate-float"></span>

<span class="block w-5 h-5 round-full bg-teal-70 animate-float--subtle"></span>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`animation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`@keyframes`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes) | ✓ 43 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`animation-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_motion_transforms.scss`. See [MDN: animation](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation), [MDN: @keyframes](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes), [MDN: animation-name](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_motion_transforms.scss` | Classes documented on the Keyframe Animations page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Transforms](./transforms.md) · [Animation Properties](./animation-properties.md)
