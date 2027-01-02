# CSS Functions

Source: https://omniacss.eu/docs/functions/ (version 0.19.10)

### CSS Functions — what it does

CSS can calculate. From `calc()` via `clamp()` to `progress()`, stepped values (`round()`, `mod()`), exponents and trigonometry, tree counting (`sibling-index()`, `sibling-count()`), typed `attr()`, inline conditions with `if()`, `calc-size()` and `random()`. OmniaCSS ships utilities on top of them (`.delay-stagger`, `.fan`, `.text-fluid-*`), and you can use every function in your own CSS next to the tokens. Color functions are on [Color functions](../colors/functions.md). See [MDN: CSS functions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Functions).

**When to use:** A size between a minimum and a maximum, or a delay that grows with every item in a list.

**Gotchas:** OmniaCSS ships utilities on top of them (`.delay-stagger`, `.fan`, `.text-fluid-*`), so you rarely write the functions yourself.

### Function families

| Functions | What they do |
| --- | --- |
| `calc()` | Mix units: `calc(100% - 2rem)` |
| `min()`, `max()`, `clamp()` | Smallest, largest, or a value between a minimum and maximum — see [Fluid values](../fluid.md) |
| `progress()` | Where a value sits between two others, as a number 0…1 |
| `round()`, `mod()`, `rem()` | Snap to a step, remainder (sign of divisor / of dividend) |
| `abs()`, `sign()` | Absolute value, -1 / 0 / 1 |
| `pow()`, `sqrt()`, `hypot()`, `log()`, `exp()` | Exponential functions (type scales, diagonals) |
| `sin()`, `cos()`, `tan()`, `asin()`, `acos()`, `atan()`, `atan2()` | Trigonometry (circular layouts, waves) |
| `sibling-index()`, `sibling-count()` | Position of an element among its siblings, and their number |
| `attr()` | Read an HTML attribute, now typed: `attr(data-x type(<length>))` |
| `if()` | Inline condition on `style()`, `media()` or `supports()` |
| `calc-size()` | Calculate with `auto`, `fit-content` … (animate to auto) |
| `random()` | A random value per element |
| `env()`, `var()`, `counter()`, `url()`, `image-set()` | Environment, variables, counters, images |

### From clamp() to progress()

`clamp(min, value, max)` limits a value. `progress(value, start, end)` goes one step further: it tells you **how far** a value is between two points, as a number from 0 to 1. Use that number for anything: width, opacity, a color mix, a counter. Below, the width of a dashed box (`100cqi`), between 10rem and the full width of its stage, gives that number; four panels use it for a bar, a font size, a color and spacing. Drag the striped bottom-right corner of each box. `progress()` works in current Chrome, Edge and Firefox; where it is missing, every value sits at its middle (the `--p: 0.5` fallback).

#### progress(): one number from 0 to 1 drives width, size, color and spacing

HTML:

```html
<!-- The same wrapper for every panel: the dashed box can be dragged from 10rem to the full width -->
<div class="room">
  <div class="drag">
    <div class="drag-in">
      <div class="track"><div class="bar"></div></div>
    </div>
  </div>
</div>

<!-- Inside .drag-in of the other three panels -->
<div class="fluid">Company 1 news</div>
<div class="shift">Customer 1 <span>Plan: yearly</span></div>
<div class="space"><b>Product 1</b> <b>Product 2</b></div>
```

CSS:

```css
/* --room holds the widest the box can get, as a fixed length */
@property --room { syntax: "<length>"; inherits: true; initial-value: 0px; }
.room { container-type: inline-size; }
.drag {
  --room: 100cqi;                        /* 100cqi of .room, computed to px here */
  container-type: inline-size;
  resize: horizontal; overflow: hidden;
  inline-size: max(50%, 12rem); min-inline-size: 10rem; max-inline-size: 100%;
}
/* Registered as a number: the browser computes it once, so color-mix() can use it too (Firefox needs this). */
@property --p { syntax: "<number>"; inherits: true; initial-value: 0.5; }
.drag-in {
  --p: 0.5;                                                  /* fallback */
  --p: clamp(0, progress(100cqi, 10rem, var(--room)), 1);   /* 0 at 10rem, 1 at full width */
}
/* Room for the tallest state, so nothing around the box jumps while you drag */
.drag-in:has(> .fluid) { grid-template-rows: minmax(5.75rem, auto) auto; }
.drag-in:has(> .space) { grid-template-rows: minmax(10rem, auto) auto; align-items: start; }

/* 1. A bar that fills, changes color and prints its own percentage */
.track { block-size: 3rem; border-radius: 999px; background: var(--oc-muted); overflow: hidden; }
.bar {
  block-size: 100%;
  inline-size: calc(var(--p) * 100%);
  background: color-mix(in oklch, var(--color-blue-60), var(--color-magenta-90) calc(var(--p) * 100%));
  counter-reset: pct calc(var(--p) * 100);                  /* integer context rounds */
}
.bar::after { content: counter(pct) "%"; }

/* 2. Fluid type: 16px at the narrowest, 40px at the widest */
.fluid { font-size: calc(1rem + var(--p) * 1.5rem); }

/* 3. A color that shifts */
.shift { background: color-mix(in oklch, var(--color-teal-70), var(--color-indigo-60) calc(var(--p) * 100%)); }

/* 4. Spacing that grows with the room */
.space {
  padding: calc(0.5rem + var(--p) * 1.5rem);
  gap: calc(0.25rem + var(--p) * 0.75rem);
  border-radius: calc(4px + var(--p) * 20px);
}

/* On a whole page the viewport works too: */
h1 { font-size: calc(1.5rem + progress(100vw, 20rem, 80rem) * 2rem); }
```

In OmniaUI: [Progress](https://omniaui.eu/ui/components/progress) is a finished bar for one value out of a maximum: a backup, a disk, a quota. Use `progress()` above when a size or a color of your own should follow a value; use Progress when you only need to show that value as a bar, with the right role and ARIA for screen readers.

The track is `.oc-progress` (`role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`), the bar inside is `.oc-progress-bar`. Its width is the custom property `--oc-progress-value` (a percentage); the tone is `.oc-progress-bar--success`, `--warning` or `--danger`, without one the bar takes the primary color. In React, Vue and Blade the `value` and `max` props (default 100) set the width and `variant` the tone; `levels` picks the tone from the value instead (warning from 70%, danger from 90%), and `size` (`xs`, `sm`) makes the bar thinner. [Meter row](https://omniaui.eu/ui/components/meter-row) adds a label and the value next to the bar.

Install `@birdycom/omniaui` and load its stylesheet `@birdycom/omniaui/dist/components.css` after OmniaCSS; the components come from `@birdycom/omniaui-react`, `@birdycom/omniaui-vue` or the Laravel package `birdycom/omniaui-laravel` (`<x-oc::progress>`). All props: [Progress in OmniaUI](https://omniaui.eu/ui/components/progress).

#### In OmniaUI: Progress

HTML:

```html
<div class="oc-progress" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Backup"><div class="oc-progress-bar oc-progress-bar--success" style="--oc-progress-value: 100%"></div></div>
<div class="oc-progress" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="oc-progress-bar oc-progress-bar--warning" style="--oc-progress-value: 80%"></div></div>
<div class="oc-progress" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100" aria-label="Quota"><div class="oc-progress-bar oc-progress-bar--danger" style="--oc-progress-value: 95%"></div></div>
```

React:

```tsx
<Progress value={100} variant="success" aria-label="Backup" />
<Progress value={80} variant="warning" aria-label="Storage" />
<Progress value={95} variant="danger" aria-label="Quota" />
```

Vue:

```vue
<OcProgress :value="100" variant="success" label="Backup" />
<OcProgress :value="80" variant="warning" label="Storage" />
<OcProgress :value="95" variant="danger" label="Quota" />
```

Blade:

```blade
<x-oc::progress :value="100" variant="success" label="Backup" />
<x-oc::progress :value="80" variant="warning" label="Storage" />
<x-oc::progress :value="95" variant="danger" label="Quota" />
```

### Stepped values: round(), mod(), rem()

`round(strategy, value, step)` snaps to a multiple of _step_ (`nearest`, `up`, `down`, `to-zero`). The bar below only grows in whole 3rem steps, whatever the container width.

#### inline-size: round(down, 100%, 3rem)

HTML:

```html
<div class="fn-resize">                <!-- resize: horizontal; container-type: inline-size -->
  <div class="fn-steps">              <!-- the 3rem grid lines -->
    <div class="fn-snap"></div>
  </div>
</div>
```

CSS:

```css
.fn-resize { container-type: inline-size; resize: horizontal; overflow: hidden; }
.fn-steps  { block-size: 3rem; background: repeating-linear-gradient(90deg, var(--oc-muted) 0 calc(3rem - 2px), var(--oc-border-strong) 0 3rem); }
.fn-snap   { block-size: 100%; inline-size: round(down, 100%, 3rem); }   /* no transition: only the steps show */

/* More examples */
.grid-auto { grid-template-columns: repeat(round(down, 100cqi, 16rem) / 16rem, 1fr); }
.hue-wrap  { rotate: mod(450deg, 360deg); }               /* 90deg */
.offset    { margin-left: rem(-7px, 3px); }                /* -1px (sign of the dividend) */
.distance  { inline-size: abs(var(--delta)); }
.direction { translate: calc(sign(var(--delta)) * 1rem); }
```

### Exponential: pow(), sqrt(), hypot(), log(), exp()

A modular type scale is one formula: `1rem × 1.25step`. `hypot()` gives the diagonal of a box, `sqrt()` and `log()` smooth large ranges.

#### font-size: calc(1rem * pow(1.25, var(--step)))

HTML:

```html
<div class="fn-scale">
  <span style="--step: -1">Aa<small>-1</small></span>
  <span style="--step: 0">Aa<small>0</small></span>
  <span style="--step: 1">Aa<small>1</small></span>
  <span style="--step: 2">Aa<small>2</small></span>
  <span style="--step: 3">Aa<small>3</small></span>
  <span style="--step: 4">Aa<small>4</small></span>
  <span style="--step: 5">Aa<small>5</small></span>
</div>
```

CSS:

```css
.fn-scale { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-around; }
.fn-scale span { font-size: calc(1rem * pow(1.25, var(--step))); }

.diagonal { inline-size: hypot(30rem, 20rem); }          /* ≈ 36.06rem */
.root     { inline-size: calc(sqrt(2) * 10rem); }
.soft     { opacity: calc(log(var(--n) + 1) / log(101)); }
```

### Trigonometry + tree counting: a circle without JavaScript

Each dot computes its own angle from `sibling-index()` and `sibling-count()`, then its position with `cos()` and `sin()`. Add or remove dots and the circle redistributes itself; the color mixes between two Omnia tokens along the way.

#### cos() / sin() with sibling-index()

HTML:

```html
<div class="fn-orbit">
  <span></span><span></span><span></span><span></span><span></span>
  <span></span><span></span><span></span><span></span><span></span>
</div>
```

CSS:

```css
.fn-orbit { position: relative; inline-size: 14rem; aspect-ratio: 1; }
.fn-orbit > span {
  --a: calc((sibling-index() - 1) * 360deg / sibling-count());
  --i: calc((sibling-index() - 1) / (sibling-count() - 1));    /* 0 for the first dot, 1 for the last */
  position: absolute;
  left: calc(50% + cos(var(--a)) * 5.5rem - 1.1rem);
  top:  calc(50% + sin(var(--a)) * 5.5rem - 1.1rem);
  background: color-mix(in oklch, var(--color-blue-50), var(--color-magenta-50) calc(var(--i) * 100%));
}
/* Registered as a number, so each dot computes its own value; Firefox needs this inside color-mix(). */
@property --i { syntax: "<number>"; inherits: false; initial-value: 0; }
.fn-orbit { animation: fn-turn 18s linear infinite; }
@keyframes fn-turn { to { rotate: 1turn; } }
```

### Tree counting utilities

OmniaCSS wraps the most useful patterns in classes. Set the step with `.stagger-*` (or `--oc-stagger`) on the parent or the child.

| Class | CSS |
| --- | --- |
| `.delay-stagger` | transition-delay: calc((sibling-index() - 1) * var(--oc-stagger, 60ms)) |
| `.delay-stagger-reverse` | transition-delay: calc((sibling-count() - sibling-index()) * var(--oc-stagger, 60ms)) |
| `.animate-delay-stagger` | animation-delay: calc((sibling-index() - 1) * var(--oc-stagger, 60ms)) |
| `.stagger-{30\|60\|100\|150\|250}` | --oc-stagger: {n}ms |
| `.fan` | rotate: calc((sibling-index() - (sibling-count() + 1) / 2) * var(--oc-fan, 6deg)) |
| `.fan-{3\|6\|10\|15}` | --oc-fan: {n}deg |

Move the mouse over a list: the items turn and slide right one after the other. One class on the list sets the step, `.delay-stagger` on each item multiplies it by the item's position from the top, `.delay-stagger-reverse` from the bottom.

#### Hover the lists: .delay-stagger and .delay-stagger-reverse

HTML:

```html
<ul class="group stagger-100">
  <li class="group-hover:bg-vividblue-90 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">First item</li>
  <li class="group-hover:bg-vividblue-90 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Second item</li>
  <li class="group-hover:bg-vividblue-90 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Third item</li>
  <li class="group-hover:bg-vividblue-90 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Fourth item</li>
  <li class="group-hover:bg-vividblue-90 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Fifth item</li>
</ul>

<ul class="group stagger-60">
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger-reverse">First item</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger-reverse">Second item</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger-reverse">Third item</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger-reverse">Fourth item</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger-reverse">Fifth item</li>
</ul>
```

`.fan` turns each card by its distance from the middle card. `.fan-3` … `.fan-15` on the hand set the angle step (the default is 6deg).

#### A hand of cards: .fan and .fan-3 … .fan-15

HTML:

```html
<div class="fn-hand fn-hand--spread"><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div></div>
<div class="fn-hand fan-3"><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div></div>
<div class="fn-hand fan-10"><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div></div>
<div class="fn-hand fan-15"><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div></div>
```

CSS:

```css
/* Card look and the hover, page CSS around the .fan classes */
.fn-hand { display: flex; justify-content: center; }
.fn-hand > div { inline-size: 4rem; aspect-ratio: 5 / 7; margin-inline: -0.9rem; border-radius: 10px; transition: rotate 0.3s, translate 0.3s; }
.fn-hand--spread:hover > div { --oc-fan: 14deg; }
.fn-hand > div:hover { translate: 0 -0.75rem; }
```

#### Loader: .animate-bounce .animate-delay-stagger .stagger-150

HTML:

```html
<div class="flex justify-center align-items-end gap-1 w-full pt-2">
  <span class="size-2 round-full bg-vividblue-80 animate-bounce animate-delay-stagger stagger-150"></span>
  <span class="size-2 round-full bg-vividblue-80 animate-bounce animate-delay-stagger stagger-150"></span>
  <span class="size-2 round-full bg-vividblue-80 animate-bounce animate-delay-stagger stagger-150"></span>
  <span class="size-2 round-full bg-vividblue-80 animate-bounce animate-delay-stagger stagger-150"></span>
</div>
```

### Typed attr(): data straight from HTML

`attr()` used to work only in `content`. With a type it works in every property: `attr(data-value type(<percentage>), 0%)`. The bar chart below has no inline styles, only data attributes.

#### Bar chart from data-value attributes

HTML:

```html
<div class="fn-chart">
  <div data-label="HTML"><span data-value="92%"></span></div>
  <div data-label="CSS"><span data-value="78%"></span></div>
  <div data-label="SVG"><span data-value="45%"></span></div>
  <div data-label="JS"><span data-value="18%"></span></div>
</div>
```

CSS:

```css
.fn-chart div { display: flex; align-items: center; gap: 0.6rem; }
.fn-chart div::before { content: attr(data-label); }
.fn-chart span::after { content: attr(data-value); }
.fn-chart span {
  inline-size: 40%;                                             /* fallback */
  inline-size: attr(data-value type(<percentage>), 0%);
}
/* other types: attr(data-size type(<length>)), attr(data-color type(<color>)), attr(data-n type(<integer>)) */
```

In OmniaUI: [Chart tokens](https://omniaui.eu/ui/components/chart) are the colors and a few small helpers for simple charts without a chart library: a row of bars, a legend and a pie. Use `attr()` above to read a value from your own markup; use the chart tokens when you want bars and a legend that already share five series colors, in light and dark.

`.oc-chart-bars` is a row of bars: the height of each `li` is `--oc-bar` (a percentage of the row). `.oc-chart-legend` lists the series with an `.oc-chart-swatch` each. The colors come by position: the first child gets `--oc-chart-1`, the second `--oc-chart-2`, up to `--oc-chart-5`, so the bars and the legend match without any color class. Give the row `role="img"` and an `aria-label` with the values. These are classes only, the same in React and Vue.

Install `@birdycom/omniaui` and load its stylesheet `@birdycom/omniaui/dist/components.css` after OmniaCSS. More examples, the pie and the line chart: [Chart in OmniaUI](https://omniaui.eu/ui/components/chart).

#### In OmniaUI: Chart tokens

HTML:

```html
<div class="inline-size-full">
  <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
    <li style="--oc-bar:40%"></li>
    <li style="--oc-bar:65%"></li>
    <li style="--oc-bar:50%"></li>
    <li style="--oc-bar:85%"></li>
  </ul>
  <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
    <li><span class="oc-chart-swatch"></span>Q1</li>
    <li><span class="oc-chart-swatch"></span>Q2</li>
    <li><span class="oc-chart-swatch"></span>Q3</li>
    <li><span class="oc-chart-swatch"></span>Q4</li>
  </ul>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div>
      <ul className="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
        <li style={{ "--oc-bar": "40%" } as CSSProperties} /><li style={{ "--oc-bar": "65%" } as CSSProperties} /><li style={{ "--oc-bar": "50%" } as CSSProperties} /><li style={{ "--oc-bar": "85%" } as CSSProperties} />
      </ul>
      <ul className="oc-chart-legend oc-chart-legend--mt-0.75">
        <li><span className="oc-chart-swatch" />Q1</li><li><span className="oc-chart-swatch" />Q2</li><li><span className="oc-chart-swatch" />Q3</li><li><span className="oc-chart-swatch" />Q4</li>
      </ul>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div>
    <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
      <li style="--oc-bar:40%"></li><li style="--oc-bar:65%"></li><li style="--oc-bar:50%"></li><li style="--oc-bar:85%"></li>
    </ul>
    <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
      <li><span class="oc-chart-swatch"></span>Q1</li><li><span class="oc-chart-swatch"></span>Q2</li><li><span class="oc-chart-swatch"></span>Q3</li><li><span class="oc-chart-swatch"></span>Q4</li>
    </ul>
  </div>
</template>
```

Blade:

```blade
<div>
  <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
    <li style="--oc-bar:40%"></li><li style="--oc-bar:65%"></li><li style="--oc-bar:50%"></li><li style="--oc-bar:85%"></li>
  </ul>
  <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
    <li><span class="oc-chart-swatch"></span>Q1</li><li><span class="oc-chart-swatch"></span>Q2</li><li><span class="oc-chart-swatch"></span>Q3</li><li><span class="oc-chart-swatch"></span>Q4</li>
  </ul>
</div>
```

### if(): conditions inside a value

`if()` picks a value based on `style()`, `media()` or `supports()`, without a separate rule. Browsers without `if()` need a plain value. When the `if()` holds a `var()`, a plain value on the line above is not enough: those browsers only reject the declaration while they compute the style, and then the background is simply gone. So keep the plain value in the rule and put the `if()` inside `@supports`.

#### background: if(style(--fn-state: done): …; style(--fn-state: busy): …; else: …)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>if()</code>
  : all three cards show the grey fallback.
</div>
<div class="fn-status" style="--fn-state: done">Task 1 is done</div>
<div class="fn-status" style="--fn-state: busy">Task 2 is busy</div>
<div class="fn-status" style="--fn-state: idle">Task 3 waits</div>
```

CSS:

```css
.fn-status {
  color: var(--color-white-50);
  background: var(--color-gray-80);                            /* fallback */
}
/* In @supports: an if() with var() inside would wipe out the fallback line in browsers without if(). */
@supports (color: if(else: red)) {
  .fn-status {
    background: if(
      style(--fn-state: done): var(--color-forestgreen-60);
      style(--fn-state: busy): var(--color-orange-95);
      else: var(--color-gray-80)
    );
  }
}
.card { padding: if(media(width >= 40rem): 2rem; else: 1rem); }
.grid { display: if(supports(display: grid-lanes): grid-lanes; else: grid); }
```

In OmniaUI: [Status dot](https://omniaui.eu/ui/components/status-dot) is a small light with a text for the state of a job: working, waiting, done, error or idle. Use `if()` above when one property of your own should switch on a condition; use the status line when you need these five states, with fixed colors, on many screens.

A line is `.oc-status` with an `.oc-status-dot`, the text in `.oc-status__text` and an optional `.oc-status__meta` at the end (a time, a count). The tone is the modifier on the dot: `.oc-status-dot--working` (it pulses), `--waiting`, `--done`, `--error` or `--idle`. The dot is decoration (`aria-hidden`), so the text must name the state. In React `<Status tone="…" meta="…">`, in Vue `<OcStatus>`, in Blade `<x-oc::status>`; `<StatusDot>` is the dot alone. [Severity card](https://omniaui.eu/ui/components/severity-card) does the same for a whole card.

Install `@birdycom/omniaui` and load its stylesheet `@birdycom/omniaui/dist/components.css` after OmniaCSS; the components come from `@birdycom/omniaui-react`, `@birdycom/omniaui-vue` or `birdycom/omniaui-laravel`. All tones and props: [Status dot in OmniaUI](https://omniaui.eu/ui/components/status-dot).

#### In OmniaUI: Status dot

HTML:

```html
<div class="grid gap-0.5 inline-size-cap-22">
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Working · Reading src/styles/theme.css and three other files</span><span class="oc-status__meta">2:14</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">Waiting for your answer</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Done · 3 files changed</span><span class="oc-status__meta">12 min</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--error" aria-hidden="true"></span><span class="oc-status__text">Stopped: the build failed</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Idle</span></p>
</div>
```

React:

```tsx
import { Status } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-0.5 inline-size-cap-22">
      <Status tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</Status>
      <Status tone="waiting">Waiting for your answer</Status>
      <Status tone="done" meta="12 min">Done · 3 files changed</Status>
      <Status tone="error">Stopped: the build failed</Status>
      <Status tone="idle">Idle</Status>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStatus } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-0.5 inline-size-cap-22">
    <OcStatus tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</OcStatus>
    <OcStatus tone="waiting">Waiting for your answer</OcStatus>
    <OcStatus tone="done" meta="12 min">Done · 3 files changed</OcStatus>
    <OcStatus tone="error">Stopped: the build failed</OcStatus>
    <OcStatus tone="idle">Idle</OcStatus>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-0.5 inline-size-cap-22">
    <x-oc::status tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</x-oc::status>
    <x-oc::status tone="waiting">Waiting for your answer</x-oc::status>
    <x-oc::status tone="done" meta="12 min">Done · 3 files changed</x-oc::status>
    <x-oc::status tone="error">Stopped: the build failed</x-oc::status>
    <x-oc::status tone="idle">Idle</x-oc::status>
</div>
```

### calc-size() and interpolate-size: animate to auto

`interpolate-size: allow-keywords` (utility `.interpolate-size-keywords`) lets `height: auto` animate. `calc-size(auto, size + 1rem)` calculates with intrinsic sizes. Open the accordion: no JavaScript, no max-height trick.

#### details + ::details-content + interpolate-size

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>interpolate-size</code>
  : the answers open and close at once, without the slide.
</div>
<details class="interpolate-size-keywords">
  <summary>How does this open smoothly?</summary>
  <p>
    The
    <code>::details-content</code>
    pseudo-element animates its block-size from 0 to auto, because the parent allows keyword interpolation.
    <code>content-visibility</code>
    switches with
    <code>allow-discrete</code>
    at the end.
  </p>
</details>
<details class="interpolate-size-keywords">
  <summary>Does it work without JavaScript?</summary>
  <p>
    Yes. The browser opens and closes the element; the transition is plain CSS on
    <code>::details-content</code>
    .
  </p>
</details>
<details class="interpolate-size-keywords">
  <summary>What happens in older browsers?</summary>
  <p>The panel opens at once, without the slide. The content is the same, so nothing breaks.</p>
</details>
```

CSS:

```css
/* .interpolate-size-keywords = interpolate-size: allow-keywords */
.fn-acc::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 0.35s, content-visibility 0.35s allow-discrete;
}
.fn-acc[open]::details-content { block-size: auto; }

/* Only for one property: */
.panel { block-size: calc-size(auto, size + 2rem); }
```

In OmniaUI: [Accordion](https://omniaui.eu/ui/components/accordion) is the pattern above ready-made: native `details` and `summary`, with borders, spacing, a chevron and the same slide with `interpolate-size`. Use `calc-size()` and `interpolate-size` yourself for one panel of your own; use the accordion for a list of questions or settings that should look the same everywhere.

The list is `.oc-accordion`, each item a `details.oc-accordion-item` with a `summary.oc-accordion-trigger` and the text in `.oc-accordion-content`. Items with the same `name` open one at a time, without JavaScript; `open` opens an item from the start. In React `<Accordion>` takes `name` for all items and `flush` for no outer border, `<AccordionItem>` takes `title`, `name` and `open`; in Vue `<OcAccordion>`, in Blade `<x-oc::accordion>`.

Install `@birdycom/omniaui` and load its stylesheet `@birdycom/omniaui/dist/components.css` after OmniaCSS. All props and variants: [Accordion in OmniaUI](https://omniaui.eu/ui/components/accordion).

#### In OmniaUI: Accordion

HTML:

```html
<div class="oc-accordion">
  <details class="oc-accordion-item" name="faq" open>
    <summary class="oc-accordion-trigger">Is it accessible?</summary>
    <div class="oc-accordion-content"><p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p></div>
  </details>
  <details class="oc-accordion-item" name="faq">
    <summary class="oc-accordion-trigger">Does it need JavaScript?</summary>
    <div class="oc-accordion-content"><p>No. Items with the same <code>name</code> open one at a time.</p></div>
  </details>
  <details class="oc-accordion-item" name="faq">
    <summary class="oc-accordion-trigger">Is it animated?</summary>
    <div class="oc-accordion-content"><p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p></div>
  </details>
</div>
```

React:

```tsx
import { Accordion, AccordionItem } from "@birdycom/omniaui-react";

export function Example() {
  // items with the same name open one at a time (native exclusive <details>)
  return (
    <Accordion>
      <AccordionItem name="faq" title="Is it accessible?" open>
        <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
      </AccordionItem>
      <AccordionItem name="faq" title="Does it need JavaScript?">
        <p>No. Items with the same <code>name</code> open one at a time.</p>
      </AccordionItem>
      <AccordionItem name="faq" title="Is it animated?">
        <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
      </AccordionItem>
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem } from "@birdycom/omniaui-vue";

const first = ref(true);
</script>

<template>
  <!-- OcAccordion gives its items one group name: one open at a time -->
  <OcAccordion name="faq">
    <OcAccordionItem v-model:open="first" title="Is it accessible?">
      <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Does it need JavaScript?">
      <p>No. Items with the same <code>name</code> open one at a time.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Is it animated?">
      <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
{{-- items with the same name open one at a time (native exclusive <details>) --}}
<x-oc::accordion>
    <x-oc::accordion.item name="faq" title="Is it accessible?" open>
        <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="faq" title="Does it need JavaScript?">
        <p>No. Items with the same <code>name</code> open one at a time.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="faq" title="Is it animated?">
        <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
```

### random(): a different value per element

Every piece of confetti gets its own position and angle. Browsers without `random()` keep the line above it: a pseudo-random spread from `sin()` of the sibling index.

#### translate: random(-24rem, 24rem) random(-5.5rem, 5.5rem)

HTML:

```html
<div class="fn-confetti">
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</div>
```

CSS:

```css
.fn-confetti { position: relative; block-size: 13rem; overflow: hidden; }
.fn-confetti i:nth-child(3n)     { background: var(--color-vividblue-80); }
.fn-confetti i:nth-child(3n + 1) { background: var(--color-magenta-50); }
.fn-confetti i {
  position: absolute; left: 50%; top: 50%;
  background: var(--color-orange-50);
  /* fallback: deterministic spread */
  translate: calc(sin(sibling-index() * 57deg) * 9rem) calc(cos(sibling-index() * 91deg) * 3.5rem);
  rotate: calc(sibling-index() * 47deg);
  /* random() per element */
  translate: random(-24rem, 24rem) random(-5.5rem, 5.5rem);
  rotate: random(0deg, 360deg);
}
@media (max-width: 40rem) { .fn-confetti i { translate: random(-10rem, 10rem) random(-5.5rem, 5.5rem); } }
.dice { --n: random(1, 6, by 1); }                       /* steps */
.same { rotate: random(--shared, 0deg, 90deg); }         /* same value for every element */
```

### env(): safe areas and the device

There is no live example here: on a desktop browser these values are 0 (no notch, no home bar, no title bar overlay, no virtual keyboard). Open a page with these rules on a phone or as an installed app to see the extra padding.

```css
.app-bar { padding-bottom: max(1rem, env(safe-area-inset-bottom)); }   /* notch / home bar */
.screen  { height: calc(100dvh - env(safe-area-inset-top)); }          /* = .h-screen-safe */
.titlebar { inline-size: env(titlebar-area-width, 100%); }              /* installed PWA */
.kb-aware { padding-bottom: env(keyboard-inset-height, 0px); }           /* virtual keyboard */
```

## Browser support

`calc()`, `min()`, `max()`, `clamp()`, the stepped, exponential and trigonometric functions work in every current browser. `progress()`, `sibling-index()` and typed `attr()` are new; `if()`, `calc-size()` and `random()` are not everywhere yet — every demo here writes a fallback first.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`calc()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc) | ✓ 26 (earlier ◐ -webkit- 19) | ✓ 12 | ✓ 16 | ✓ 7 (earlier ◐ -webkit- 6) | ✓ 15 | ✓ 28 | ✓ 16 | ✓ 7 (earlier ◐ -webkit- 6) | ✓ 1.5 | ✓ 14 |
| [`clamp()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/clamp) | ✓ 79 | ✓ 79 | ✓ 75 | ✓ 13.1 | ✓ 66 | ✓ 79 | ✓ 79 | ✓ 13.4 | ✓ 12.0 | ✓ 57 |
| [`progress()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/progress) | ✓ 138 | ✓ 138 | ✓ 155 | ✓ 26 | ✓ 122 | ✓ 138 | ✓ 155 | ✓ 26 | ✓ 30.0 | ✓ 91 |
| [`round()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/round) | ✓ 125 | ✓ 125 | ✓ 118 | ✓ 15.4 | ✓ 111 | ✓ 125 | ✓ 118 | ✓ 15.4 | ✓ 27.0 | ✓ 83 |
| [`mod()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/mod) | ✓ 125 | ✓ 125 | ✓ 118 | ✓ 15.4 | ✓ 111 | ✓ 125 | ✓ 118 | ✓ 15.4 | ✓ 27.0 | ✓ 83 |
| [`pow()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/pow) | ✓ 120 | ✓ 120 | ✓ 118 | ✓ 15.4 | ✓ 106 | ✓ 120 | ✓ 118 | ✓ 15.4 | ✓ 25.0 | ✓ 80 |
| [`sin()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sin) | ✓ 111 | ✓ 111 | ✓ 108 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 108 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`sibling-index()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sibling-index) | ✓ 138 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 122 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 30.0 | ✓ 91 |
| [`sibling-count()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sibling-count) | ✓ 138 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 122 | ✓ 138 | ✓ 154 | ✓ 26.2 | ✓ 30.0 | ✓ 91 |
| [`attr()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`if()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/if) | ✓ 137 | ✓ 137 | ✕ | ✓ 27.3 | ✓ 121 | ✓ 137 | ✕ | ✓ 27.3 | ✓ 30.0 | ✓ 90 |
| [`calc-size()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`random()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/random) | ✓ 156 | ✓ 156 | ✓ 161 | ✓ 26.2 | ✓ 140 | ✓ 156 | ✓ 161 | ✓ 26.2 | ✕ | ✓ 104 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ◷ Preview | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |

Notes:

- calc(), Firefox: Before Firefox 59 calc() is not supported in rgb() and other color functions.; Before Firefox 57 calc(1*2*3) is not parsed successfully.; Firefox 57 increased the number of places calc() could substitute another value. See bug 1350857.
- calc(), Firefox Android: Before Firefox for Android 59 calc() is not supported in rgb() and other color functions.; Before Firefox for Android 57 calc(1*2*3) is not parsed successfully.; Firefox for Android 57 increased the number of places calc() could substitute another value. See bug 1350857.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The tree-counting utilities come from `_css_functions.scss`; fluid values from `_clamp.scss`. See [MDN: progress()](https://developer.mozilla.org/en-US/docs/Web/CSS/progress), [MDN: sibling-index()](https://developer.mozilla.org/en-US/docs/Web/CSS/sibling-index) and [MDN: if()](https://developer.mozilla.org/en-US/docs/Web/CSS/if).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_css_functions.scss` | .delay-stagger, .animate-delay-stagger, .stagger-*, .fan, .fan-*, .bg-current-*, .border-current-* |
| `src/scss/utilities/_clamp.scss` | .text-fluid-*, .w-fluid-*, clamp() mixin |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Fluid values](../fluid.md) · [Color functions](../colors/functions.md) · [Units](../units/index.md)
