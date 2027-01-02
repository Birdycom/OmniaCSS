# Gap

Source: https://omniacss.eu/docs/flex-grid/gap (version 0.19.10)

Space between rows and columns of flex and grid containers.

### Gap — what it does

`gap` adds space _between_ items only (never at the outer edge), which removes the need for margin hacks on the first or last child. It works in grid, flexbox and multi-column layouts. `.gap-x-*` sets the column gap, `.gap-y-*` the row gap. The scale is rem based: `.gap-1` is 1rem. The digit after the dot is not a decimal but a step of eighths and quarters: `.gap-0.3` is 0.375rem, `.gap-0.5` is 0.5rem and `.gap-1.2` is 1.25rem (see the table). Gotcha: in a wrapping flexbox the row gap only appears between lines. See [MDN: gap](https://developer.mozilla.org/en-US/docs/Web/CSS/gap).

**When to use:** Space between buttons, cards or fields that stand together.

**Gotchas:** It only works on a flex, grid or multi-column container, not on the items.

| Class | CSS Output |
| --- | --- |
| `.gap-{n}` | gap: n (rows and columns) |
| `.gap-x-{n}` | column-gap: n (between columns) |
| `.gap-y-{n}` | row-gap: n (between rows) |
| `.gap-0` | 0 |
| `.gap-px` | 1px |
| `.gap-0.1` | 0.125rem (2px) |
| `.gap-0.2` | 0.25rem (4px) |
| `.gap-0.3` | 0.375rem (6px) |
| `.gap-0.5` | 0.5rem (8px) |
| `.gap-0.6` | 0.625rem (10px) |
| `.gap-0.7` | 0.75rem (12px) |
| `.gap-0.8` | 0.875rem (14px) |
| `.gap-1` | 1rem (16px) |
| `.gap-1.2` | 1.25rem (20px) |
| `.gap-1.5` | 1.5rem (24px) |
| `.gap-1.7` | 1.75rem (28px) |
| `.gap-2` | 2rem (32px) |
| `.gap-2.2 … .gap-25` | 2.25rem to 25rem, in the same steps: .2 = +0.25rem, .5 = +0.5rem, .7 = +0.75rem |

### Gap scale

The same eight cards in a four column grid. Only the gap changes; the hatched lines between the cards are the gap.

#### gap scale

HTML:

```html
<code>.gap-0</code>
<span>gap: 0</span>
<div class="grid grid-cols-4 gap-0">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div><div>Card 7</div><div>Card 8</div>
</div>
<code>.gap-0.3</code>
<span>gap: 0.375rem</span>
<div class="grid grid-cols-4 gap-0.3">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div><div>Card 7</div><div>Card 8</div>
</div>
<code>.gap-1</code>
<span>gap: 1rem</span>
<div class="grid grid-cols-4 gap-1">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div><div>Card 7</div><div>Card 8</div>
</div>
<code>.gap-2</code>
<span>gap: 2rem</span>
<div class="grid grid-cols-4 gap-2">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div><div>Card 7</div><div>Card 8</div>
</div>
```

### Column gap and row gap apart

`.gap-x-*` and `.gap-y-*` set each direction on its own.

#### column gap and row gap

HTML:

```html
<div class="grid grid-cols-3 gap-x-2 gap-y-0.3">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div>
</div>
<div class="grid grid-cols-3 gap-x-0.3 gap-y-2">
  <div>Card 1</div><div>Card 2</div><div>Card 3</div><div>Card 4</div><div>Card 5</div><div>Card 6</div>
</div>
```

### Real use: a product grid

A card grid needs one class for all spacing. Compare that with margins, where you would have to remove the margin on the last card of every row.

#### product grid with gap

HTML:

```html
<!-- .card and .image are your own styles (border, padding, a colored block) -->
<div class="grid grid-cols-2 md:grid-cols-3 gap-1">
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 1</strong><span>€ 24.00</span></div>
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 2</strong><span>€ 39.50</span></div>
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 3</strong><span>€ 12.90</span></div>
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 4</strong><span>€ 89.00</span></div>
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 5</strong><span>€ 7.50</span></div>
  <div class="card flex flex-col gap-0.3"><div class="image"></div><strong>Product 6</strong><span>€ 54.00</span></div>
</div>
```

### Real use: a wrapping row with only a column gap

A row of filter buttons with `.gap-x-1` looks fine on one line. As soon as it wraps, the lines touch. Add a row gap as well, or use `.gap-*` for both.

#### only a column gap

HTML:

```html
<!-- Only a column gap: the lines touch -->
<div class="resize-x overflow-auto">
  <span>Drag the corner wider or narrower and look at the space between the lines of buttons.</span>
  <button type="button" class="oc-btn oc-btn--outline">All</button>
  <button type="button" class="oc-btn oc-btn--outline">Open</button>
  <button type="button" class="oc-btn oc-btn--outline">Paid</button>
  <button type="button" class="oc-btn oc-btn--outline">Overdue</button>
  <button type="button" class="oc-btn oc-btn--outline">Draft</button>
  <button type="button" class="oc-btn oc-btn--outline">Cancelled</button>
  <button type="button" class="oc-btn oc-btn--outline">This month</button>
  <button type="button" class="oc-btn oc-btn--outline">Last month</button>
  <button type="button" class="oc-btn oc-btn--outline">All</button>
  <button type="button" class="oc-btn oc-btn--outline">Open</button>
  <button type="button" class="oc-btn oc-btn--outline">Paid</button>
  <button type="button" class="oc-btn oc-btn--outline">Overdue</button>
  <button type="button" class="oc-btn oc-btn--outline">Draft</button>
  <button type="button" class="oc-btn oc-btn--outline">Cancelled</button>
  <button type="button" class="oc-btn oc-btn--outline">This month</button>
  <button type="button" class="oc-btn oc-btn--outline">Last month</button>
</div>

<!-- Column gap and row gap -->
<div class="flex flex-wrap gap-x-1 gap-y-0.5">
  <button class="oc-btn oc-btn--outline">All</button>
  <button class="oc-btn oc-btn--outline">Open</button>
  <button class="oc-btn oc-btn--outline">Paid</button>
  <button class="oc-btn oc-btn--outline">Overdue</button>
  <button class="oc-btn oc-btn--outline">Draft</button>
  <button class="oc-btn oc-btn--outline">Cancelled</button>
  <button class="oc-btn oc-btn--outline">This month</button>
  <button class="oc-btn oc-btn--outline">Last month</button>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |
| [`column-gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 3 | ✓ 11.1 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 11.1 |
| [`row-gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap) | ✓ 47 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 34 | ✓ 47 | ✓ 52 | ✓ 10.3 | ✓ 5.0 | ✓ 34 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_gap.scss`. See [MDN: gap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap), [MDN: column-gap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap), [MDN: row-gap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_gap.scss` | Classes documented on the Gap page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Flex Basis](./basis.md) · [Grid Columns](./grid-cols.md)
