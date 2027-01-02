# Place Items

Source: https://omniacss.eu/docs/alignment/place-items (version 0.19.12)

Shorthand for `align-items` and `justify-items`: align grid items on both axes inside their cells.

### Place Items — what it does

**In one sentence:** `place-items` sets `align-items` (top to bottom) and `justify-items` (left to right) at once, so every grid item moves inside **its own cell**; in flexbox only the top-to-bottom part works.

**When to use:** Center the content of every grid cell, in both directions.

**Gotchas:** A flex container only uses the `align-items` half and ignores `justify-items`.

`.place-items-center` is the shortest way to centre content in every cell, for example icon tiles, logos, or a single child (`.grid.place-items-center`). One value is used for both axes. To move the whole block of tracks instead, use [`.place-*`](./place-content.md). See [MDN: place-items](https://developer.mozilla.org/en-US/docs/Web/CSS/place-items).

| Class | CSS |
| --- | --- |
| `.place-items-center` | place-items: center |
| `.place-items-start` | place-items: start |
| `.place-items-end` | place-items: end |
| `.place-items-stretch` | place-items: stretch |
| `.place-items-baseline` | place-items: baseline |

### Every value in a 2 x 2 grid

Four cells (hatched), one item in each. Items 2 and 4 have bigger text so you can see the baseline value at work.

#### place-items values

HTML:

```html
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-start h-9"><div>1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-center h-9"><div>1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-end h-9"><div>1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-stretch h-9"><div>1</div><div>2</div><div>3</div><div>4</div></div>
<div class="grid grid-cols-2 grid-rows-2 gap-0.5 place-items-baseline h-9"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

### Real use: a logo wall

Four logos of different widths in a 2 x 2 grid with lines between the cells. With `.place-items-center` each logo sits in the middle of its cell.

#### Logo wall

HTML:

```html
<div class="grid grid-cols-2 grid-rows-2">
  <span>Company 1</span>
  <span>Co 2</span>
  <span>Company 3 Ltd</span>
  <span>Company 4</span>
</div>
<div class="grid grid-cols-2 grid-rows-2 place-items-center">
  <span>Company 1</span>
  <span>Co 2</span>
  <span>Company 3 Ltd</span>
  <span>Company 4</span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`place-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 11 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 11 | ✓ 7.0 | ✓ 43 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: place-items](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Place Items page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Place Content](./place-content.md) · [Place Self](./place-self.md)
