# Place Self

Source: https://omniacss.eu/docs/alignment/place-self (version 0.19.11)

Shorthand for `align-self` and `justify-self`: place one grid item inside its cell on both axes.

### Place Self — what it does

**In one sentence:** `place-self` moves **one** grid item on both axes (top to bottom and left to right) inside its own cell; put it on the child.

**When to use:** Center one item of a grid in its cell, such as a badge or a close button.

**Gotchas:** A flex item only uses the `align-self` half.

It sets `align-self` and `justify-self` in one class. It is the quickest way to pin one element to a corner of its cell (`.place-self-end`) or to centre a lone badge. For flex items only the top-to-bottom part is used. See [MDN: place-self](https://developer.mozilla.org/en-US/docs/Web/CSS/place-self).

| Class | CSS |
| --- | --- |
| `.place-self-auto` | place-self: auto |
| `.place-self-start` | place-self: start |
| `.place-self-center` | place-self: center |
| `.place-self-end` | place-self: end |
| `.place-self-stretch` | place-self: stretch |

### Every value on the first cell

A 2 x 2 grid with `.place-items-start`, so items 2, 3 and 4 wait in the top-left corner of their cells. Only the red item 1 carries the class in the label.

#### place-self values

HTML:

```html
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div class="place-self-auto">1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div class="place-self-start">1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div class="place-self-center">1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div class="place-self-end">1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div class="place-self-stretch">1</div><div>2</div><div>3</div><div>4</div></div>
```

### Real use: a badge on a product image

The image and the badge share one grid cell (`.col-start-1.row-start-1` on both). The image stretches to fill the cell; `place-self` pins the badge to a corner or the middle, without `position: absolute`.

#### Badges on product images

HTML:

```html
<div class="grid">
  <div class="col-start-1 row-start-1" aria-hidden="true"></div>
  <span class="col-start-1 row-start-1 place-self-start">New</span>
</div>
<div>Product 1</div>
<code>.place-self-start</code>
<div class="grid">
  <div class="col-start-1 row-start-1" aria-hidden="true"></div>
  <span class="col-start-1 row-start-1 place-self-end">€ 24.00</span>
</div>
<div>Product 2</div>
<code>.place-self-end</code>
<div class="grid">
  <div class="col-start-1 row-start-1" aria-hidden="true"></div>
  <span class="col-start-1 row-start-1 place-self-center">Sold out</span>
</div>
<div>Product 3</div>
<code>.place-self-center</code>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`place-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 11 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 11 | ✓ 7.0 | ✓ 43 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: place-self](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Place Self page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Place Items](./place-items.md)
