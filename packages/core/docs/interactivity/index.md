# Interactivity

Source: https://omniacss.eu/docs/interactivity/ (version 0.18.1)

Utilities for controlling user interaction: cursor styles, user selection, pointer events, scroll behavior, snap, touch actions, resize, will-change, accent color, appearance, caret style and color scheme — plus newer features: auto-growing form fields (`field-sizing`), customizable `<select>`, `reading-flow`, CSS carousel scroll markers, scroll anchoring and print color control.

### The four pages at a glance

This group has four pages. Below is one small, real example from each: try it, then open the page for every class and the details.

#### Interactivity at a glance: one example per page

HTML:

```html
<!-- 1. cursor and selection -->
<div class="cursor-pointer">pointer</div>
<div class="cursor-help">help</div>
<div class="cursor-not-allowed">not-allowed</div>
<span class="select-all">info@company1.example</span>

<!-- 2. a row that snaps (the cards have a fixed width, e.g. 10rem) -->
<div class="overflow-x-auto snap-x">
  <div class="snap-start">Product 1</div>
  <div class="snap-start">Product 2</div>
  <div class="snap-start">Product 3</div>
  <div class="snap-start">Product 4</div>
  <div class="snap-start">Product 5</div>
  <div class="snap-start">Product 6</div>
</div>

<!-- 3. native controls in one color, a field that grows -->
<label><input type="checkbox" class="accent-green" checked=""> Send me the invoice</label>
<label><input type="radio" name="ix-plan" class="accent-green" checked=""> Monthly plan</label>
<label>Seats <input type="range" class="accent-green" min="1" max="10" value="6" aria-label="Seats"></label>
<label>Name <input type="text" class="field-sizing-content" value="Customer 1" aria-label="Name"></label>

<!-- 4. Tab follows the order you see -->
<div class="flex flex-row-reverse reading-flow-flex-visual">
  <button type="button" class="oc-btn oc-btn--secondary">Step 3</button>
  <button type="button" class="oc-btn oc-btn--secondary">Step 2</button>
  <button type="button" class="oc-btn oc-btn--secondary">Step 1</button>
</div>
<p>Without the class, Tab would go 3, 2, 1: backwards.</p>
```

### Open a page

| Page | What it is for | Main classes |
| --- | --- | --- |
| [Cursor, selection & pointer](./cursor-selection.md) | What the mouse pointer looks like, what the reader can select, which elements ignore the mouse | `.cursor-*`, `.select-*`, `.pointer-events-*` |
| [Scrolling & touch](./scrolling.md) | Smooth scrolling, rows and carousels that snap, CSS carousel dots, what a finger may do on a touch screen | `.scroll-smooth`, `.snap-*`, `.scroll-markers-*`, `.touch-*` |
| [Form controls](./forms.md) | Colors of native controls and the text cursor, light or dark widgets, boxes the reader can resize, fields that grow, a select you can style | `.accent-*`, `.caret-*`, `.scheme-*`, `.resize-*`, `.field-sizing-content`, `.appearance-base-select` |
| [Performance & accessibility](./performance-a11y.md) | A hint for smooth animations, and a Tab order that follows the layout you see | `.will-change-*`, `.reading-flow-*` |

## Browser support

Unsupported values are ignored and the browser keeps its default behaviour, so these classes are safe progressive enhancements.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`cursor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 95 | ✓ 13.4 | ✓ 1.0 | ✓ 14 |
| [`user-select`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select) | ✓ 54 (earlier ◐ -webkit- 1) | ✓ 79 (earlier ◐ -webkit- 12) | ✓ 69 (earlier ◐ -webkit- 49) | ◐ 3 | ✓ 41 (earlier ◐ -webkit- 15) | ✓ 54 (earlier ◐ -webkit- 18) | ✓ 79 (earlier ◐ -webkit- 49) | ◐ 3 | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 41 (earlier ◐ -webkit- 14) |
| [`pointer-events`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 4 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`resize`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize) | ✓ 1 | ✓ 79 | ✓ 4 | ✓ 3 | ✓ 12.1 | ✓ 18 | ✕ | ✕ | ✓ 1.0 | ✓ 14 |
| [`scroll-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior) | ✓ 61 | ✓ 79 | ✓ 36 | ✓ 15.4 | ✓ 48 | ✓ 61 | ✓ 36 | ✓ 15.4 | ✓ 8.0 | ✓ 45 |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`touch-action`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action) | ✓ 36 | ✓ 12 | ✓ 52 | ✓ 13 | ✓ 23 | ✓ 36 | ✓ 52 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |
| [`accent-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color) | ✓ 93 | ✓ 93 | ✓ 92 | ✓ 26.2 | ◐ 79 | ◐ 93 | ✓ 92 | ✓ 26.2 | ◐ 17.0 | ◐ 66 |
| [`appearance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 12) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 3) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 1) | ✓ 14.0 (earlier ◐ -webkit- 1.0) | ✓ 60 (earlier ◐ -webkit- 14) |
| [`caret-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color) | ✓ 57 | ✓ 79 | ✓ 53 | ✓ 11.1 | ✓ 44 | ✓ 57 | ✓ 53 | ✓ 11.3 | ✓ 7.0 | ✓ 43 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`will-change`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change) | ✓ 36 | ✓ 79 | ✓ 36 | ✓ 9.1 | ✓ 23 | ✓ 36 | ✓ 36 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |
| [`field-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing) | ✓ 123 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 109 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 27.0 | ✓ 82 |
| `appearance: base-select` | ✓ 135 | ✓ 135 | ⚑ 149 | ✓ 27 | ✓ 120 | ✓ 135 | ✕ | ✓ 27 | ✓ 29.0 | ✓ 89 |
| [`reading-flow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow) | ✓ 137 | ✓ 137 | ✕ | ✕ | ✓ 121 | ✓ 137 | ✕ | ✕ | ✓ 30.0 | ✓ 90 |
| [`scroll-marker-group`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`overflow-anchor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor) | ✓ 56 | ✓ 79 | ✓ 66 | ✓ 27 | ✓ 43 | ✓ 56 | ✓ 66 | ✓ 27 | ✓ 6.0 | ✓ 43 |
| [`print-color-adjust`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust) | ✓ 136 (earlier ◐ -webkit- 17) | ✓ 136 (earlier ◐ -webkit- 79) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 121 (earlier ◐ -webkit- 15) | ✓ 136 (earlier ◐ -webkit- 18) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 29.0 (earlier ◐ -webkit- 1.0) | ✓ 90 (earlier ◐ -webkit- 14) |

Notes:

- cursor, Firefox: Starting in Firefox 67, the maximum size allowed for custom cursors is 32x32 pixels due to cursors being misused by certain malicious sites.
- cursor, Safari iOS: This property is only supported on iPads with an external pointing device.; Unsupported values use the default pointer as a fallback.
- user-select, Safari: with -webkit- prefix
- user-select, Safari iOS: with -webkit- prefix
- resize, Firefox Android: The property is recognized, but has no effect. See bug 1776834.
- resize, Safari iOS: The property is recognized, but has no effect. See bug 211994.
- touch-action, Firefox: Not applicable to Firefox platforms that support neither pointer nor touch events.
- accent-color, Opera: Opera draws its own form controls and ignores accent-color (tested in Opera 140)
- accent-color, Chrome Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Samsung Internet: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Opera Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- appearance: base-select, Firefox: behind flag dom.select.customizable_select.enabled

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.7 (2026-10-22).

## Source & Further Reading

Interactivity utilities come from `_interactivity.scss` in `src/scss/utilities/`. See [MDN: field-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing) and [MDN: reading-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/reading-flow).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | cursor, user-select, pointer-events, resize, scroll, snap, touch-action, accent/caret/scheme, will-change, field-sizing, base-select, reading-flow, scroll markers, overflow-anchor, print-color-adjust |
| `src/scss/utilities/_scrollbar.scss` | scrollbar-width, scrollbar-gutter, scrollbar-color |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Scrollbars](../scrollbars/index.md) · [Entry animations](../starting-style/index.md) · [Utilities](../utilities.md)
