# Fluid values (clamp, min, max)

Source: https://omniacss.eu/docs/fluid (version 0.19.11)

Use CSS `clamp()`, `min()`, and `max()` for responsive values without media queries: font-size and width scale with the viewport and stay within bounds. The next step, `progress()`, and the other math functions are on [CSS Functions](./functions/index.md#progress).

## clamp(), min(), and max()

**min()** returns the smallest of its arguments; **max()** the largest. **clamp(MIN, VAL, MAX)** is equivalent to `max(MIN, min(VAL, MAX))`. The preferred value (VAL) is often viewport-relative (e.g. `7vw + 1rem`).

[MDN: clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp) · [MDN: min()](https://developer.mozilla.org/en-US/docs/Web/CSS/min) · [MDN: max()](https://developer.mozilla.org/en-US/docs/Web/CSS/max)

| Function | Meaning |
| --- | --- |
| `min(A, B, …)` | Smallest value. Use to cap (e.g. width at most 65ch). |
| `max(A, B, …)` | Largest value. Use to set a minimum (e.g. font-size at least 1rem). |
| `clamp(MIN, VAL, MAX)` | VAL clamped between MIN and MAX. |

## Fluid own values

`p-[fluid(1,3)]` grows linearly from 1rem on a 20rem (320px) screen to 3rem on an 80rem (1280px) screen and stays at those sizes outside that range: `clamp(1rem, calc(1rem + 3.33333vw - 0.66667rem), 3rem)`. Own screen range: `w-[fluid(16px,32px,30,60)]` (30rem to 60rem). Plain numbers are steps of that utility's scale, `px` becomes rem. Works with variants (`md:p-[fluid(1,3)]`). Only in the on-demand build (CLI, Vite plugin), not in the ready-made CSS or the CDN file.

## min() and max()

Use `min()` / `max()` on **width** for the same effect as width + min-width/max-width. Same idea for **padding** and **margin**. Override fluid-cap/floor with CSS variables in a class of your own: `.my-cap { --w-cap-a: 40vw; --w-cap-b: 50ch; }`. For fixed widths use generated classes like `w-50vw`, `w-65ch` (see `_clamp.scss`).

| Class | Effect |
| --- | --- |
| `.text-min` | font-size: max(1rem, 1.2vw) |
| `.w-fluid-cap` | width: min(90vw, 65ch); override with `--w-cap-a`, `--w-cap-b` |
| `.w-fluid-floor` | width: max(20rem, 50vw); override with `--w-floor-a`, `--w-floor-b` |
| `.p-min`, `.m-min` | padding/margin: min(1rem, 5vw) |
| `.p-max`, `.m-max` | padding/margin: max(0.5rem, 2vw) |
| `.w-50vw`, `.w-65ch`, … | fixed width (from `$fluid-w-vw` / `$fluid-w-ch`) |

#### min() and max(): resize the window and watch the numbers

HTML:

```html
<div class="text-min">Order 1 for Customer 1 ships today.</div>                 <!-- font-size: max(1rem, 1.2vw) -->
<div class="w-fluid-cap bg-teal-70">65ch on wide screens, 90vw on phones</div>     <!-- width: min(90vw, 65ch) -->
<div class="w-fluid-cap bg-slateblue-70 fl-bar--cap">Custom: at most 40vw or 50ch</div>     <!-- width: min(40vw, 50ch) -->
<div class="w-fluid-floor bg-chocolate-80">Never narrower than 20rem</div>        <!-- width: max(20rem, 50vw) -->
<div class="p-min bg-purple-60">Padding shrinks on small screens</div>            <!-- padding: min(1rem, 5vw) -->
<div class="p-max bg-forestgreen-60">Padding grows on large screens</div>         <!-- padding: max(0.5rem, 2vw) -->
<div class="w-65ch bg-crimson-70">Fixed at 65 characters</div>                     <!-- also w-50vw … -->
<!-- .m-min and .m-max do the same as .p-min and .p-max, for margin -->

<style>
  /* your own caps for .w-fluid-cap: set its two tokens in a class of your own */
  .fl-bar--cap { --w-cap-a: 40vw; --w-cap-b: 50ch; }
</style>
```

## Fluid font-size (clamp)

`.text-fluid`, `.text-fluid-heading`, and `.text-fluid-heading-wide` (clamp(1.8rem, 7vw + 1rem, 5rem)). Defaults in `src/scss/utilities/_clamp.scss`.

| Variable / Class | Default / Effect |
| --- | --- |
| `$fluid-font-*` | 1rem / 1.2vw / 1.25rem |
| `$fluid-heading-*` | 1.5rem / 2.5vw / 2rem |
| `.text-fluid-heading-wide` | clamp(1.8rem, 7vw + 1rem, 5rem) |

#### Fluid font-size (clamp): resize the window

HTML:

```html
<p class="text-fluid">Body text for Product 1</p>                 <!-- clamp(1rem, 1.2vw, 1.25rem) -->
<h2 class="text-fluid-heading">Section heading</h2>  <!-- clamp(1.5rem, 2.5vw, 2rem) -->
<h1 class="text-fluid-heading-wide">Big title</h1>    <!-- clamp(1.8rem, 7vw + 1rem, 5rem) -->
```

The classes above follow the window. To see `clamp()` react without resizing the window, use container units: inside a container, `cqi` is 1% of the container width. Drag the right edge of the box and watch the heading and the padding grow until they hit their maximum.

#### Drag the box: clamp() with container units (cqi)

HTML:

```html
<div class="box">
  <div class="card">
    <h4>Product 1 for Customer 1</h4>
    <div>Box: <b data-fl-box="">…</b> · heading: <b data-fl-h="">…</b> · padding: <b data-fl-p="">…</b></div>
    <span data-fl-s="min">minimum</span>
    <span data-fl-s="mid">scaling</span>
    <span data-fl-s="max">maximum</span>
  </div>
</div>
<!-- The box size, the values and the minimum / scaling / maximum meter are written by a small docs script -->
```

CSS:

```css
.box  { container-type: inline-size; resize: horizontal; overflow: hidden; inline-size: 60%; min-inline-size: 14rem; max-inline-size: 100%; }
.card { padding: clamp(0.75rem, 4cqi, 2.5rem); }
.card h4 { font-size: clamp(1.25rem, 7cqi, 3rem); }   /* minimum below about 290px, maximum above about 690px */
/* 1cqi = 1% of the container width, so the values follow the box, not the window */
```

## Fluid width

`.w-fluid` and `.max-w-fluid` use clamp for readable line length. Variables: `$fluid-width-min`, `$fluid-width-preferred`, `$fluid-width-max`.

#### Fluid width: w-fluid = clamp(20rem, 90vw, 65ch)

HTML:

```html
<div class="w-fluid bg-vividblue-90">A readable line length: 20rem at least, 65ch at most.</div>
<div class="max-w-fluid bg-teal-70">Full width of the box, but never wider than the clamp.</div>
```

## Custom use

Override variables before importing OmniaCSS.

Use the `fluid-clamp($property, $min, $preferred, $max)` mixin in your SCSS. See `_clamp.scss`.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`clamp()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/clamp) | ✓ 79 | ✓ 79 | ✓ 75 | ✓ 13.1 | ✓ 66 | ✓ 79 | ✓ 79 | ✓ 13.4 | ✓ 12.0 | ✓ 57 |
| [`min()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/min) | ✓ 79 | ✓ 79 | ✓ 75 | ✓ 11.1 | ✓ 66 | ✓ 79 | ✓ 79 | ✓ 11.3 | ✓ 12.0 | ✓ 57 |
| [`max()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max) | ✓ 79 | ✓ 79 | ✓ 75 | ✓ 11.1 | ✓ 66 | ✓ 79 | ✓ 79 | ✓ 11.3 | ✓ 12.0 | ✓ 57 |
| [`font-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_clamp.scss`. See [MDN: clamp()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/clamp), [MDN: min()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/min), [MDN: max()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max), [MDN: font-size](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_clamp.scss` | Classes documented on the Fluid values (clamp, min, max) page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[AI assistants (MCP)](./ai.md) · [CSS Functions](./functions/index.md)

// Docs only: write the live computed values next to each fluid example. (() => { const px = (v) => Math.round(parseFloat(v)) + 'px'; const update = () => { for (const el of document.querySelectorAll('[data-fl-vw]')) el.textContent = innerWidth + 'px'; for (const row of document.querySelectorAll('.fl-row')) { const out = row.querySelector('[data-fl-prop]'); const el = row.querySelector('[data-fl-el]'); if (out && el) out.textContent = px(getComputedStyle(el).getPropertyValue(out.dataset.flProp)); } for (const box of document.querySelectorAll('[data-fl-drag]')) { const h = box.querySelector('h4'); const card = box.querySelector('.fl-card'); const fs = parseFloat(getComputedStyle(h).fontSize); const root = parseFloat(getComputedStyle(document.documentElement).fontSize); box.querySelector('[data-fl-box]').textContent = Math.round(box.clientWidth) + 'px'; box.querySelector('[data-fl-h]').textContent = px(fs); box.querySelector('[data-fl-p]').textContent = px(getComputedStyle(card).paddingLeft); const state = fs <= root * 1.25 + 0.5 ? 'min' : fs >= root * 3 - 0.5 ? 'max' : 'mid'; for (const s of box.querySelectorAll('[data-fl-s]')) s.classList.toggle('is-on', s.dataset.flS === state); } }; addEventListener('resize', update); const ro = new ResizeObserver(update); document.querySelectorAll('[data-fl-drag]').forEach((b) => ro.observe(b)); update(); })();
