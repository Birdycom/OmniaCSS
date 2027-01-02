# Grow & Shrink

Source: https://omniacss.eu/docs/flex-grid/grow-shrink (version 0.19.10)

Control how flex items share leftover space (grow) or give up space when the container is too small (shrink).

### Grow & Shrink — what it does

`flex-grow` distributes _extra_ space among items in proportion to their grow factor; `flex-shrink` decides who gives up space when the content is too wide. By default items do not grow (0) but do shrink (1), which is why long rows squeeze before they overflow. Use `.flex-shrink-0` on fixed elements such as avatars and icons, and `.flex-grow` on the item that should absorb the free space. A shrinking item never goes below its min-content size unless you set `.min-w-0`. See [MDN: flex-grow](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-grow) and [MDN: flex-shrink](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-shrink).

**When to use:** A search field that fills the row, next to a button that keeps its size.

**Gotchas:** Long text does not shrink below its longest word. Add `.min-w-0` to allow it.

| Class | Behavior |
| --- | --- |
| `.flex-grow` | Grow to fill empty space (flex-grow: 1) |
| `.flex-grow-0` | Maintain original size (do not grow) |
| `.flex-shrink` | Allow item to shrink (flex-shrink: 1) |
| `.flex-shrink-0` | Prevent item from shrinking |

### Grow in action

Three items with the same width in a wide container. The hatched area is free space; watch who takes it.

#### flex-grow

HTML:

```html
<!-- No grow (default) -->
<div class="flex gap-0.5">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- .flex-grow on Item 2 -->
<div class="flex gap-0.5">
  <div>Item 1</div>
  <div class="flex-grow">Item 2<small>.flex-grow</small></div>
  <div>Item 3</div>
</div>

<!-- .flex-grow on all three -->
<div class="flex gap-0.5">
  <div class="flex-grow">Item 1<small>.flex-grow</small></div>
  <div class="flex-grow">Item 2<small>.flex-grow</small></div>
  <div class="flex-grow">Item 3<small>.flex-grow</small></div>
</div>
```

### Real use: a search field that fills the toolbar

Put `.flex-grow` on the one element that should absorb the free space, here the search field next to two buttons.

#### search field that fills the row

HTML:

```html
<!-- No grow: the field keeps its own width -->
<div class="flex gap-0.5 align-items-center">
  <input type="search" placeholder="Search customers">
  <button class="oc-btn oc-btn--secondary">Filter</button>
  <button class="oc-btn oc-btn--default">New</button>
</div>

<!-- The field takes all free space -->
<div class="flex gap-0.5 align-items-center">
  <input class="flex-grow min-w-0" type="search" placeholder="Search customers">
  <button class="oc-btn oc-btn--secondary">Filter</button>
  <button class="oc-btn oc-btn--default">New</button>
</div>

<div class="resize-x overflow-auto">
  <span>Drag the bottom-right corner to make the toolbar narrower or wider.</span>
  <input type="search" aria-label="Search" placeholder="Search">
  <button type="button" class="oc-btn oc-btn--secondary">Filter</button>
  <button type="button" class="oc-btn oc-btn--default">New</button>
  <input class="flex-grow min-w-0" type="search" aria-label="Search" placeholder="Search">
  <button type="button" class="oc-btn oc-btn--secondary">Filter</button>
  <button type="button" class="oc-btn oc-btn--default">New</button>
</div>
```

### Shrink in action

Shrinking only happens when the items do not fit. Three items ask for 12rem each in a box of about 30rem.

#### flex-shrink

HTML:

```html
<div class="resize-x overflow-auto">
  <span>Each item asks for 12rem, but the box is narrower. Drag the corner to make it wider or narrower.</span>
  <ul>
    <li>
      On a narrow screen the boxes show only their number: 1, 2 and 3 are Item 1, Item 2 and Item 3, each with
      <code>.basis-12</code>
      .
    </li>
  </ul>
  <div class="basis-12"><span>Item </span>1<small>.basis-12</small></div>
  <div class="basis-12"><span>Item </span>2<small>.basis-12</small></div>
  <div class="basis-12"><span>Item </span>3<small>.basis-12</small></div>
  <div class="basis-12 flex-shrink-0"><span>Item </span>1<small>.flex-shrink-0</small></div>
  <div class="basis-12"><span>Item </span>2<small>.basis-12</small></div>
  <div class="basis-12"><span>Item </span>3<small>.basis-12</small></div>
  <div class="basis-12 flex-shrink-0"><span>Item </span>1<small>.flex-shrink-0</small></div>
  <div class="basis-12 flex-shrink-0"><span>Item </span>2<small>.flex-shrink-0</small></div>
  <div class="basis-12 flex-shrink-0"><span>Item </span>3<small>.flex-shrink-0</small></div>
</div>

<!-- .flex-shrink (default): all three shrink -->
<div class="flex gap-0.5">
  <div class="basis-12">Item 1</div>
  <div class="basis-12">Item 2</div>
  <div class="basis-12">Item 3</div>
</div>

<!-- Item 1 keeps 12rem -->
<div class="flex gap-0.5">
  <div class="basis-12 flex-shrink-0">Item 1</div>
  <div class="basis-12">Item 2</div>
  <div class="basis-12">Item 3</div>
</div>

<!-- Nobody shrinks: the row overflows (overflow-x-auto lets it scroll) -->
<div class="flex gap-0.5 overflow-x-auto">
  <div class="basis-12 flex-shrink-0">Item 1</div>
  <div class="basis-12 flex-shrink-0">Item 2</div>
  <div class="basis-12 flex-shrink-0">Item 3</div>
</div>
```

### Real use: a long title that truncates

The most common flexbox surprise: a flex item never gets narrower than its content. `.min-w-0` allows it, and then `.truncate` can do its work.

#### long title that truncates

HTML:

```html
<div class="resize-x overflow-auto">
  <span>Drag the corner: in the second row the title gets an ellipsis, the date stays inside the card.</span>
  <div class="flex-shrink-0">P1</div>
  <div class="flex-1">
    <div class="truncate">Invoice 2026-0142 for Company 1: spring collection with express delivery</div>
    <div class="truncate">Customer 1, info@company1.example</div>
  </div>
  <span class="flex-shrink-0">3 March</span>
  <div class="flex-shrink-0">P1</div>
  <div class="flex-1 min-w-0">
    <div class="truncate">Invoice 2026-0142 for Company 1: spring collection with express delivery</div>
    <div class="truncate">Customer 1, info@company1.example</div>
  </div>
  <span class="flex-shrink-0">3 March</span>
</div>
```

## Flex Shorthand

Common combined grow, shrink, and basis patterns.

Three items request 6rem each in a container that only has about 12rem. Shrinking items squeeze evenly; items with `.flex-shrink-0` keep their size and overflow.

| Class | CSS Output |
| --- | --- |
| `.flex-1` | flex: 1 1 0% |
| `.flex-auto` | flex: 1 1 auto |
| `.flex-initial` | flex: 0 1 auto |
| `.flex-none` | flex: none |

Three items with different text lengths, the same shorthand class on all three.

#### flex shorthand with different content

HTML:

```html
<div class="resize-x overflow-auto">
  <span>
    Drag the corner narrower:
    <code>.flex-initial</code>
    items shrink and wrap their text,
    <code>.flex-none</code>
    items keep their width and overflow.
  </span>
  <div class="flex-1">Short</div>
  <div class="flex-1">A much longer label</div>
  <div class="flex-1">Mid size</div>
  <div class="flex-auto">Short</div>
  <div class="flex-auto">A much longer label</div>
  <div class="flex-auto">Mid size</div>
  <div class="flex-initial">Short</div>
  <div class="flex-initial">A much longer label</div>
  <div class="flex-initial">Mid size</div>
  <div class="flex-none">Short</div>
  <div class="flex-none">A much longer label</div>
  <div class="flex-none">Mid size</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-grow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-grow) | ✓ 29 (earlier ◐ -webkit- 22) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`flex-shrink`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink) | ✓ 29 (earlier ◐ -webkit- 22) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 8) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 8) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`flex`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

Notes:

- flex-grow, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-grow, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.
- flex-shrink, Firefox: Since Firefox 28, multi-line flexbox is supported.; Before Firefox 32, Firefox wasn't able to animate values starting or stopping at 0.
- flex-shrink, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.; Before Firefox for Android 32, Firefox for Android wasn't able to animate values starting or stopping at 0.
- flex, Firefox: Since Firefox 28, multi-line flexbox is supported.; Before Firefox 32, Firefox wasn't able to animate values starting or stopping at 0.; Until Firefox 61, flex items that are sized according to their content are sized using fit-content, not max-content.
- flex, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.; Before Firefox for Android 32, Firefox for Android wasn't able to animate values starting or stopping at 0.; Until Firefox for Android 61, flex items that are sized according to their content are sized using fit-content, not max-content.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_flexbox.scss`. See [MDN: flex-grow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-grow), [MDN: flex-shrink](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink), [MDN: flex](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Grow & Shrink page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Flex Wrap](./wrap.md) · [Flex Basis](./basis.md)
