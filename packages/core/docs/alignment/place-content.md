# Place Content

Source: https://omniacss.eu/docs/alignment/place-content (version 0.18.1)

Shorthand for `align-content` and `justify-content`: position content on both axes at once.

**In one sentence:** `place-content` sets `align-content` (top to bottom) and `justify-content` (left to right) in one class, so it moves the **whole block** of grid tracks or flex lines on both axes at once.

The classic use is centring: `.grid.place-center` centres the tracks horizontally and vertically. It acts on the tracks as a group, not on the items inside their cells (that is [`.place-items-*`](./place-items.md)), so the container must be bigger than its content. A class with one word uses that value on both axes; a class with two words gives the vertical value first. See [MDN: place-content](https://developer.mozilla.org/en-US/docs/Web/CSS/place-content).

| Class | CSS |
| --- | --- |
| `.place-center` | place-content: center |
| `.place-start` | place-content: start |
| `.place-end` | place-content: end |
| `.place-between` | place-content: space-between |
| `.place-around` | place-content: space-around |
| `.place-evenly` | place-content: space-evenly |
| `.place-stretch` | place-content: stretch |
| `.place-baseline` | place-content: baseline |
| `.place-start-center` | place-content: start center |
| `.place-center-start` | place-content: center start |
| `.place-end-left` | place-content: end left |
| `.place-baseline-center` | place-content: baseline center |
| `.place-baseline-right` | place-content: baseline right |
| `.place-flex-start-center` | place-content: flex-start center |
| `.place-flex-end-center` | place-content: flex-end center |
| `.place-between-evenly` | place-content: space-between space-evenly |
| `.place-around-evenly` | place-content: space-around space-evenly |
| `.place-evenly-stretch` | place-content: space-evenly stretch |
| `.place-stretch-evenly` | place-content: stretch space-evenly |

### Every value on a small grid

A grid of two auto-sized columns and two rows inside a 10rem box. The hatched space is what is left over; each value moves the whole block of four.

#### place-content values

HTML:

```html
<div class="grid gap-0.5 place-center h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-start h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-end h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-start-center h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-between h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-around h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-evenly h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
<div class="grid gap-0.5 place-stretch h-10 grid-cols-auto-auto"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>
```

### Real use: a centred hero

A hero section of at least 17rem. `.place-center` puts the heading, text and buttons in the middle of it on both axes, however wide the screen is.

#### Centred hero

HTML:

```html
<section class="grid gap-1 place-center text-center min-block-size-68">
  <h1>Company 1</h1>
  <p>Customers, products and invoices in one place. Start free, upgrade when you grow.</p>
  <div class="flex wrap justify-center gap-0.5">
    <button class="oc-btn">Get started</button>
    <button class="oc-btn oc-btn--outline">See pricing</button>
  </div>
</section>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`place-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 9 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 9 | ✓ 7.0 | ✓ 43 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.13 (2026-12-10).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: place-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Place Content page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Align Self](./align-self.md) · [Place Items](./place-items.md)

```html
<section class="grid gap-1 place-center text-center min-block-size-68">
  <h1>Company 1</h1>
  <p>Customers, products and invoices in one place. …</p>
  <div class="flex wrap justify-center gap-0.5">
    <button class="oc-btn">Get started</button>
    <button class="oc-btn oc-btn--outline">See pricing</button>
  </div>
</section>
```

```html
<section class="grid gap-1 place-center text-center min-block-size-68">
  <h1>Company 1</h1>
  <p>Customers, products and invoices in one place. …</p>
  <div class="flex wrap justify-center gap-0.5">
    <button class="oc-btn">Get started</button>
    <button class="oc-btn oc-btn--outline">See pricing</button>
  </div>
</section>
```
