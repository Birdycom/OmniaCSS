# Align Self

Source: https://omniacss.eu/docs/alignment/align-self (version 0.19.12)

Override the cross-axis alignment of one single child with `.align-self-{value}`.

### Align Self — what it does

**In one sentence:** `align-self` moves **one** item along the **cross axis** (top to bottom in a flex row, left to right in `.flex-col`, up or down in a grid cell) and overrides the container's `align-items`.

**When to use:** One item has to sit differently from the others in the same row.

**Gotchas:** An `auto` margin on the item wins: then `align-self` does nothing.

It is set on the _child_, never on the container. Typical use: keep one button at its natural width in a card, or keep a badge at the top while everything else is centred. `auto` means "do what the parent's align-items says". In flexbox, an auto margin (`.mt-auto`) wins over `align-self`. See [MDN: align-self](https://developer.mozilla.org/en-US/docs/Web/CSS/align-self).

| Class | CSS |
| --- | --- |
| `.align-self-auto` | align-self: auto |
| `.align-self-start` | align-self: start |
| `.align-self-center` | align-self: center |
| `.align-self-end` | align-self: end |
| `.align-self-stretch` | align-self: stretch |
| `.align-self-baseline` | align-self: baseline |
| `.align-self-baseline-first` | align-self: first baseline |
| `.align-self-baseline-last` | align-self: last baseline |
| `.align-self-normal` | align-self: normal |
| `.align-self-flex-start` | align-self: flex-start |
| `.align-self-flex-end` | align-self: flex-end |
| `.align-self-self-start` | align-self: self-start |
| `.align-self-self-end` | align-self: self-end |
| `.align-self-center-safe` | align-self: safe center |
| `.align-self-center-unsafe` | align-self: unsafe center |

### Every value on one item

The container is 8rem high and has `.align-items-start`. Only the green item carries the class in the label; the outlined items follow the container.

#### align-self values

HTML:

```html
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-auto">Item 2</div><div>Item 3</div></div>
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-start">Item 2</div><div>Item 3</div></div>
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-center">Item 2</div><div>Item 3</div></div>
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-end">Item 2</div><div>Item 3</div></div>
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-stretch">Item 2</div><div>Item 3</div></div>
<div class="flex gap-0.5 align-items-start h-8"><div>Item 1</div><div class="align-self-baseline font-1.5">Large</div><div class="align-self-baseline oc-demo-text--0.8">small</div></div>
```

### Real use: the button in a card

Each card is a `.flex.flex-col`, so its cross axis runs left to right and the button stretches to the full width by default. `.align-self-start` or `.align-self-end` keeps it at its natural width. `.mt-auto` (a margin, not align-self) pins it to the bottom, so the buttons line up although the texts differ in length.

#### Card buttons with align-self

HTML:

```html
<style>
  .al-card-tag { align-self: flex-start; max-inline-size: 100%; font-size: 0.75rem; overflow-wrap: anywhere; }
</style>
<code class="al-card-tag">default: stretch</code>
<div>Product 1</div>
<div>Short text.</div>
<button type="button" class="oc-btn oc-btn--sm mt-auto">Add to cart</button>
<code class="al-card-tag">.align-self-start</code>
<div>Product 2</div>
<div>A longer description that takes a few lines, so this card has more text than the others.</div>
<button type="button" class="oc-btn oc-btn--sm mt-auto align-self-start">Add to cart</button>
<code class="al-card-tag">.align-self-end</code>
<div>Product 3</div>
<div>Medium length text for this one.</div>
<button type="button" class="oc-btn oc-btn--sm mt-auto align-self-end">Add to cart</button>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`align-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: align-self](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Align Self page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Align Items](./align-items.md) · [Place Content](./place-content.md)
