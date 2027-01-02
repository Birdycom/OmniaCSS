# Creative CSS

Source: https://omniacss.eu/docs/creative/ (version 0.19.11)

Effects people usually reach for JavaScript or images to build, made with CSS and the Omnia tokens only: animated gradient borders (`@property`), neon buttons, 3D flip cards, glassmorphism, text fills, typing and wave text, clip-path reveals, a scroll-driven reading bar, a theme switch with `:has()`, retro 3D type and loaders. Every effect respects `prefers-reduced-motion`.

The examples are built with OmniaCSS classes such as `.border-conic-spin`, `.shadow-neon`, `.glass`, `.animate-typing` and `.text-shadow-3d`, with variants such as `hover:`, `before:` and `group-hover:`. The few lines of CSS in a sample are custom: the size of that specimen, or the switch, which is a component. Each sample says which part that is.

### Animated glowing border

The OmniaCSS class `.border-conic-spin` turns a conic gradient round the border (a registered `@property` angle) and puts a blurred copy behind it as the glow. Tune it with `--oc-conic-colors`, `--oc-conic-speed`, `--oc-conic-blur` and `--oc-conic-fill`.

#### .border-conic-spin

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<div class="cr-glow border-conic-spin grid place-items-center font-bold text-white-50 conic-fill-black-30">Glowing border</div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-glow { inline-size: min(100%, 20rem); block-size: 11rem; border-radius: 18px; font-size: 1.3rem; }
</style>
```

### Neon button

The fill is the button's `::before`, styled with the `before:` variant: it scales in from the left on `hover:` and `focus-visible:`. `.shadow-neon` adds three layers of light in the shadow color.

#### before: variant + .shadow-neon

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<button type="button" class="cr-neon relative overflow-hidden uppercase font-bold letterspacing-9 cursor-pointer text-skycyan-50 border-skycyan-50 transition-all duration-500 hover:text-black-40 focus-visible:text-black-40 hover:shadow-neon focus-visible:shadow-neon focus-visible:outline-none before:absolute before:inset-0 before:bg-skycyan-50 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 hover:before:scale-x-100 focus-visible:before:scale-x-100"><span class="relative">Neon</span></button>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-neon { padding: 1.1rem 3rem; border-width: 2px; border-style: solid; border-radius: 6px; background: transparent; font-family: inherit; font-size: 1.4rem; }
</style>
```

### 3D flip card

`.perspective-1000` on the card, `.transform-3d` on the inner layer and `.backface-hidden` on both faces; `group-hover:rotate-prop-y-180` turns it over. Hover, or Tab to the link on the front.

#### perspective + transform-3d + backface-hidden

HTML:

```html
<div class="cr-flip group perspective-1000"><div class="relative h-full transform-3d transition-transform duration-700 ease-overshoot group-hover:rotate-prop-y-180 group-focus-within:rotate-prop-y-180">
  <div class="cr-face absolute inset-0 grid backface-hidden round-8 text-center font-bold text-white-50 bg-vividblue-90"><b>Product 1</b><span>Front side</span><a tabindex="0" class="cr-flip-link">Show the price</a></div>
  <div class="cr-face absolute inset-0 grid backface-hidden round-8 text-center font-bold text-white-50 bg-purple-60 rotate-prop-y-180"><b>24 euro</b><span>a month, stop any time</span></div>
</div></div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-flip { inline-size: min(100%, 17rem); block-size: 14rem; }
  .cr-face { place-content: center; gap: 0.4rem; padding: 1.25rem; font-size: 1.1rem; }
  .cr-face b { font-size: 1.5rem; }
  .cr-face span { font-weight: 400; }
  .cr-flip-link { color: var(--color-white-50); text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
</style>
```

### Glassmorphism

`.glass` gives a translucent white tint, a faint edge and `backdrop-filter: blur() saturate()`; the blobs behind it drift with `.animate-float`.

#### .glass over .animate-float blobs

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<div class="relative grid place-items-center overflow-hidden cr-glass-stage">
<span class="cr-blob absolute w-9 h-9 round-full blur-sm animate-float bg-magenta-50"></span><span class="cr-blob absolute w-9 h-9 round-full blur-sm animate-float bg-vividblue-80"></span><span class="cr-blob absolute w-5 h-5 round-full blur-sm animate-float bg-orange-50"></span>
<div class="cr-glass glass relative grid text-white-50"><b>Glass card</b><span>.glass: blur(14px) saturate(1.4)</span></div>
</div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-glass-stage { min-block-size: 18rem; }
  .cr-blob:nth-child(1) { top: 10%; left: 18%; }
  .cr-blob:nth-child(2) { bottom: 8%; right: 18%; animation-delay: -3s; }
  .cr-blob:nth-child(3) { top: 45%; left: 48%; --oc-float-duration: 8s; }
  .cr-glass { gap: 0.5rem; inline-size: min(85%, 22rem); padding: 1.75rem; border-radius: 18px; font-size: 1.05rem; box-shadow: 0 1rem 2.5rem oklch(from var(--color-black-50) l c h / 0.35); }
  .cr-glass b { font-size: 1.2rem; }
</style>
```

### Text fill on hover

Outline text with `.text-stroke-2` and `.text-fill-transparent`; a gradient clipped to the text (`.bg-clip-text`) grows from `.bg-size-x-0` to `hover:bg-size-full`.

#### .bg-clip-text + .bg-size-x-0 hover:bg-size-full

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<div class="cr-fill m-0 font-black letterspacing-7 cursor-default text-white-60 text-stroke-2 text-stroke-current text-fill-transparent bg-clip-text bg-linear-to-r from-skycyan to-skycyan bg-no-repeat bg-pos-left bg-size-x-0 hover:bg-size-full transition-all duration-700">OMNIA</div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-fill { font-size: clamp(3rem, 12vw, 6.5rem); }
</style>
```

### Typing animation

`.animate-typing` animates the width in `ch` with `steps()`, one step per character, and blinks its end border as the caret. Set `--oc-typing-chars` to the length of the line.

#### .animate-typing with --oc-typing-chars: 26

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<div class="cr-type animate-typing text-green-30" style="--oc-typing-chars: 26">npx omniacss build --watch</div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-type { font-family: var(--oc-font-mono, monospace); font-size: clamp(1rem, 3.6vw, 1.7rem); }
</style>
```

### Wave text with sibling-index()

One animation, `.animate-wave`, and the OmniaCSS `.animate-delay-stagger` utility gives every letter its own delay from its position. No `nth-child` list, no inline delays. `--oc-wave-color` is the color at the top of the jump.

#### .animate-wave .animate-delay-stagger .stagger-100 on each letter

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<p class="cr-wave flex m-0 font-black text-white-50 wave-color--magenta-50" aria-label="OMNIACSS">
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">O</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">M</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">N</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">I</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">A</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">C</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">S</span>
  <span class="animate-wave animate-delay-stagger stagger-100" aria-hidden="true">S</span>
</p>

<style>
  /* Custom: the size of the word and the soft magenta shadow under the letters. */
  .cr-wave { gap: 0.05em; font-size: clamp(2.2rem, 9vw, 4.5rem); }
  .cr-wave span { text-shadow: 0 0.15em 0.3em oklch(from var(--color-magenta-50) l c h / 0.6); }
  /* the color at the top of the jump: set --oc-wave-color in a class of your own */
  .wave-color--magenta-50 { --oc-wave-color: var(--color-magenta-50); }
</style>
```

### Clip-path reveal

A circle grows from `.clip-circle-0` to `group-hover:clip-circle-cover`; `.transition-clip` animates the `clip-path`, so it spreads like ink.

#### .clip-circle-0 to group-hover:clip-circle-cover

HTML:

```html
<div class="cr-reveal group relative grid place-items-center overflow-hidden round-8 bg-black-30 text-white-60 font-bold cursor-crosshair">Hover me<div class="cr-reveal-top absolute inset-0 grid place-items-center bg-teal-70 text-white-50 clip-circle-0 group-hover:clip-circle-cover transition-clip duration-700 ease-in-out">Order 1 is ready</div></div>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-reveal { inline-size: min(100%, 34rem); block-size: 14rem; font-size: 1.3rem; }
  .cr-reveal-top { font-size: 1.6rem; }
</style>
```

### Scroll-driven reading progress

The bar is the OmniaCSS preset `.animate-scroll-progress`, driven by scroll instead of time. `.timeline-scroll` points it at the nearest scroll box instead of the page. Scroll the text box. More on [Scroll animations](../scroll-animations/index.md).

#### .animate-scroll-progress .timeline-scroll

HTML:

```html
<div class="cr-read relative overflow-y-auto round-6">
  <div class="cr-read-bar sticky top-0 bg-vividblue-90 animate-scroll-progress timeline-scroll"></div>
  <p>Scroll this box. The bar at the top grows from 0 to 100% while you read.</p>
  <p>It is a normal @keyframes animation, but its progress comes from the scroll position of the nearest scroll container instead of a clock.</p>
  <p>On a real page use .animate-scroll-progress on its own: it follows the scroll of the whole page.</p>
  <p>Browsers without scroll-driven animations show the bar full width and still.</p>
  <p>No scroll listeners, no requestAnimationFrame, and it runs off the main thread.</p>
  <p>End of the article.</p>
</div>

<style>
  /* Custom: the size, border and text of the box. */
  .cr-read { block-size: 15rem; border: 1px solid var(--oc-border); background: var(--oc-card); color: var(--oc-foreground); }
  .cr-read-bar { block-size: 8px; }
  .cr-read p { margin: 0; padding: 0.75rem 1.5rem; line-height: 1.6; font-size: 1.05rem; max-inline-size: 60ch; }
</style>
```

### Day/night switch with :has()

A real checkbox with `.appearance-none`; its `::before` is the thumb. The panel switches theme through `:has(.cr-switch:checked)`. A switch is a component, not a utility, so this example keeps its own CSS; OmniaUI has it ready-made as `.oc-switch` (and `.oc-theme-switch` for a light, dark or system choice).

#### appearance: none + ::before thumb + :has()

HTML:

```html
<div class="cr-switch-stage"><input type="checkbox" class="cr-switch appearance-none" aria-label="Night mode"><span>Click the switch: day or night</span></div>

<style>
  /* Custom CSS: a switch is a component (ready-made in OmniaUI as .oc-switch). .appearance-none is OmniaCSS. */
  .cr-switch-stage { display: grid; place-items: center; align-content: center; gap: 1.25rem; inline-size: min(100%, 30rem); min-block-size: 12rem; padding: 2rem; font-size: 1.15rem; border-radius: 14px; background: var(--color-white-2); color: var(--color-black-40); transition: background 0.4s, color 0.4s; }
  .cr-switch-stage:has(.cr-switch:checked) { background: var(--color-black-40); color: var(--color-white-60); }
  .cr-switch { position: relative; inline-size: 6rem; block-size: 3rem; margin: 0; border-radius: 999px; background: var(--color-mistblue-30); cursor: pointer; transition: background 0.4s; }
  .cr-switch::before { content: ""; position: absolute; inset-block: 0.3rem; inset-inline-start: 0.3rem; inline-size: 2.4rem; border-radius: 50%; background: var(--color-orange-50); box-shadow: 0 0 0 0.3rem oklch(from var(--color-orange-50) l c h / 0.35); transition: translate 0.4s cubic-bezier(0.3, 1.5, 0.5, 1), background 0.4s, box-shadow 0.4s; }
  .cr-switch:checked { background: var(--color-indigo-60); }
  .cr-switch:checked::before { translate: 3rem 0; background: transparent; box-shadow: inset -0.7rem -0.35rem 0 0 var(--color-yellow-50); }
  .cr-switch:focus-visible { outline: 2px solid var(--color-vividblue-80); outline-offset: 3px; }
</style>
```

### Retro 3D text

`.text-shadow-3d` stacks seven solid shadows, each one step further and one Omnia tone darker, plus a soft drop. `hover:text-shadow-3d-2` doubles the step, so the extrusion grows while the word rises.

#### .text-shadow-3d hover:text-shadow-3d-2

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<p class="cr-retro m-0 font-black text-yellow-50 text-shadow-3d hover:text-shadow-3d-2 transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5">RETRO</p>

<style>
  /* Custom: only the size of this specimen. The effect is the OmniaCSS classes above. */
  .cr-retro { font-size: clamp(3rem, 12vw, 6.5rem); }
</style>
```

### Loaders

A conic gradient (`.bg-conic` with `.from-*` and `.to-*`) cut into a ring by `.mask-ring` and turned by `.animate-spin`; and dots that beat one after another: `.animate-beat` plus `.animate-delay-stagger .stagger-150`, which computes the delay from `sibling-index()`. Without `sibling-index()` (Firefox) the dots beat together.

#### .mask-ring + .animate-spin, and .animate-beat with stagger

HTML:

```html
<!-- Shown on a dark background: var(--color-black-40) -->
<div class="w-7 h-7 round-full bg-conic from-transparent from-pos-10 to-skycyan mask-ring animate-spin" role="img" aria-label="Loading"></div>

<div class="cr-dots flex align-items-center h-7" role="img" aria-label="Loading">
  <i class="size-1.5 round-full bg-magenta-50 animate-beat animate-delay-stagger stagger-150"></i>
  <i class="size-1.5 round-full bg-magenta-50 animate-beat animate-delay-stagger stagger-150"></i>
  <i class="size-1.5 round-full bg-magenta-50 animate-beat animate-delay-stagger stagger-150"></i>
  <i class="size-1.5 round-full bg-magenta-50 animate-beat animate-delay-stagger stagger-150"></i>
</div>

<style>
  /* Custom: only the gap between the dots (OmniaCSS has no 0.8rem gap step). */
  .cr-dots { gap: 0.8rem; }
</style>
```

## Browser support

Everything here works in current browsers. Without scroll-driven animations (Firefox) the reading bar shows full width and stands still; without `sibling-index()` (Firefox) every letter and dot starts at the same moment.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
| [`backface-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5.1) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`clip-path`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path) | ✓ 55 (earlier ◐ -webkit- 23) | ✓ 79 | ✓ 3.5 | ✓ 9.1 (earlier ◐ -webkit- 7) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 25) | ✓ 4 | ✓ 9.3 (earlier ◐ -webkit- 7) | ✓ 6.0 (earlier ◐ -webkit- 1.5) | ✓ 42 (earlier ◐ -webkit- 14) |
| `background-clip: text` | ✓ 120 | ✓ 120 | ◐ 49 | ✓ 14 | ✓ 106 | ✓ 120 | ◐ 49 | ✓ 14 | ✓ 25.0 | ✓ 80 |
| [`animation-timeline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |
| [`sibling-index()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sibling-index) | ✓ 138 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 122 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 30.0 | ✓ 91 |
| [`mask`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.1) | ✓ 106 (earlier ◐ -webkit- 15) | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`:has()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |

Notes:

- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- background-clip: text, Firefox: partial implementation; Does not work with background-attachment: fixed (bug 1313757), in multi-layer backgrounds with other values (bug 1481498), and in some other special cases (see bug 1656784).
- background-clip: text, Firefox Android: partial implementation; Does not work with background-attachment: fixed (bug 1313757), in multi-layer backgrounds with other values (bug 1481498), and in some other special cases (see bug 1656784).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The examples use the OmniaCSS utilities listed below and the tokens from `oc-colors.css`. See [MDN: @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property), [MDN: backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) and [MDN: scroll()](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_effects_advanced.scss` | .border-conic-spin, .shadow-neon, .text-shadow-neon, .text-shadow-3d, .text-shadow-3d-2 |
| `src/scss/utilities/_filters.scss` | .glass |
| `src/scss/utilities/_motion_transforms.scss` | .animate-float, .animate-typing, .animate-wave, .animate-beat, .animate-spin, .transition-clip |
| `src/scss/utilities/_shapes.scss` | .clip-circle-0, .clip-circle-cover |
| `src/scss/utilities/_mask_extras.scss` | .mask-ring |
| `src/scss/utilities/_backgrounds.scss` | .bg-size-x-0, .bg-size-full |
| `src/scss/utilities/_animation_properties.scss` | .ease-overshoot, .rotate-prop-y-180 |
| `src/scss/utilities/_scroll_animations.scss` | .animate-scroll-progress, .timeline-scroll |
| `src/scss/utilities/_css_functions.scss` | .animate-delay-stagger, .stagger-* |
| `src/scss/utilities/_colors_tokens.scss` | --color-* tokens used by every example |

### Compiled output

The classes are generated on demand like every OmniaCSS utility: use them in your markup and the build adds them. Only the few custom lines shown in a sample go into your own stylesheet.

### Related pages

[Animations](../effects/animations.md) · [Scroll animations](../scroll-animations/index.md) · [CSS Functions](../functions/index.md)
