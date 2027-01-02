# Flex Wrap

Source: https://omniacss.eu/docs/flex-grid/wrap (version 0.19.10)

Decide whether flex items stay on one line or wrap onto multiple lines.

### Flex Wrap — what it does

By default a flex container keeps all items on one line and shrinks them (`nowrap`). With `.flex-wrap` (alias `.wrap`) items that do not fit move to the next line. `wrap-reverse` stacks the new lines upwards. Gotcha: wrapped lines are independent, so items in different lines do not align in columns; use grid for that. The distance between lines is controlled by `.align-*` (align-content) and the gap utilities. See [MDN: flex-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap).

**When to use:** Tags, chips and buttons that may continue on the next line.

**Gotchas:** Items on the last line do not line up with the columns above. Use a grid for that.

| Class | Behavior |
| --- | --- |
| `.flex-nowrap` | Force items onto a single line (prevent wrap) |
| `.flex-wrap` | Wrap items onto multiple lines (standard) |
| `.wrap` | Short alias for .flex-wrap |
| `.flex-wrap-reverse` | Wrap items onto multiple lines in reverse order |
| `.flex-wrap-balance` | Wrap and spread the items evenly over the lines (Chrome 150+; elsewhere plain wrap) |
| `.flex-wrap-reverse-balance` | The same with new lines above (elsewhere plain wrap-reverse) |

### The three wrap modes

Eight items of the same fixed width in a container that is too narrow for all of them. Compare where the items that do not fit end up.

#### flex-wrap values

HTML:

```html
<!-- every item is 7rem wide -->
<div class="flex flex-nowrap gap-0.5 overflow-x-auto">
  <div class="w-7">Item 1</div><div class="w-7">Item 2</div><div class="w-7">Item 3</div><div class="w-7">Item 4</div><div class="w-7">Item 5</div><div class="w-7">Item 6</div><div class="w-7">Item 7</div><div class="w-7">Item 8</div>
</div>
<div class="flex flex-wrap gap-0.5">
  <div class="w-7">Item 1</div><div class="w-7">Item 2</div><div class="w-7">Item 3</div><div class="w-7">Item 4</div><div class="w-7">Item 5</div><div class="w-7">Item 6</div><div class="w-7">Item 7</div><div class="w-7">Item 8</div>
</div>
<div class="flex flex-wrap-reverse gap-0.5">
  <div class="w-7">Item 1</div><div class="w-7">Item 2</div><div class="w-7">Item 3</div><div class="w-7">Item 4</div><div class="w-7">Item 5</div><div class="w-7">Item 6</div><div class="w-7">Item 7</div><div class="w-7">Item 8</div>
</div>
```

New in 2026: `.flex-wrap-balance` spreads the items evenly over the lines, so the last line no longer holds one lonely item. It is experimental (Chrome 150+) and falls back to plain `flex-wrap: wrap`; see the example on [Newest CSS](../experimental-css/index.md#flex-balance).

### Real use: a row of tags

The feature tags of Product 1 should wrap instead of running off the card. Drag the box narrower and watch the `.flex-wrap` row add lines while the `.flex-nowrap` row only gets cut off.

#### tags that wrap

HTML:

```html
<!-- Wrap: the tags move to a new line -->
<div class="resize-x overflow-auto">
  <span>Drag the bottom-right corner of this box to make it narrower or wider.</span>
  <span>Wireless</span>
  <span>Bluetooth 5.3</span>
  <span>Noise cancelling</span>
  <span>USB-C</span>
  <span>30 h battery</span>
  <span>Foldable</span>
  <span>In stock</span>
  <span>Free shipping</span>
  <span>2-year warranty</span>
  <span>Wireless</span>
  <span>Bluetooth 5.3</span>
  <span>Noise cancelling</span>
  <span>USB-C</span>
  <span>30 h battery</span>
  <span>Foldable</span>
  <span>In stock</span>
  <span>Free shipping</span>
  <span>2-year warranty</span>
</div>

<!-- No wrap: one line that scrolls sideways -->
<div class="flex flex-nowrap gap-0.5 overflow-x-auto">
  <span class="tag">Wireless</span>
  <span class="tag">Bluetooth 5.3</span>
  <span class="tag">Noise cancelling</span>
  <span class="tag">USB-C</span>
  <span class="tag">30 h battery</span>
  <span class="tag">Foldable</span>
  <span class="tag">In stock</span>
  <span class="tag">Free shipping</span>
  <span class="tag">2-year warranty</span>
</div>
<!-- .tag is your own style (padding, border, radius) -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_flexbox.scss`. See [MDN: flex-wrap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Flex Wrap page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Flex Direction](./direction.md) · [Grow & Shrink](./grow-shrink.md)
