# Flex Direction

Source: https://omniacss.eu/docs/flex-grid/direction (version 0.19.12)

Set the main axis of a flex container with `.flex-row` and `.flex-col` (and their reverse variants).

### Flex Direction — what it does

`flex-direction` defines the main axis and the order items follow it. `row` (default) runs along the inline direction, `column` stacks items. The `-reverse` variants only reverse the _visual_ order: tab order and screen readers still follow the DOM, so use them sparingly. Combine with a breakpoint prefix (`.flex-col md:flex-row`) for layouts that stack on small screens. See [MDN: flex-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction).

**When to use:** Stack items on a phone and put them side by side on a wide screen.

**Gotchas:** The reverse classes only change what you see: Tab and screen readers keep the order of the HTML.

| Class | Direction |
| --- | --- |
| `.flex-row` | Horizontal (start to end) |
| `.flex-row-reverse` | Horizontal (end to start) |
| `.flex-col` | Vertical (top to bottom) |
| `.flex-col-reverse` | Vertical (bottom to top) |

### All four directions

The same three items in four containers. Look at where Item 1 starts and where the free space (the hatched area) ends up.

#### flex-direction values

HTML:

```html
<div class="flex flex-row gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="flex flex-row-reverse gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="flex flex-col gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
<div class="flex flex-col-reverse gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
```

### Real use: toolbar or stacked menu

The same four buttons, only the direction differs. A row gives a toolbar (`.align-items-start` keeps the buttons at their own height), a column gives a menu where every button is as wide as the container. Add a breakpoint prefix (`.flex-col md:flex-row`) to switch between the two.

#### toolbar and stacked menu

HTML:

```html
<!-- Toolbar -->
<div class="flex flex-row gap-0.5 align-items-start">
  <button class="oc-btn oc-btn--secondary">New</button>
  <button class="oc-btn oc-btn--secondary">Edit</button>
  <button class="oc-btn oc-btn--secondary">Copy</button>
  <button class="oc-btn oc-btn--secondary">Delete</button>
</div>

<!-- Stacked menu: only the direction changes -->
<div class="flex flex-col gap-0.5">
  <button class="oc-btn oc-btn--secondary">New</button>
  <button class="oc-btn oc-btn--secondary">Edit</button>
  <button class="oc-btn oc-btn--secondary">Copy</button>
  <button class="oc-btn oc-btn--secondary">Delete</button>
</div>
```

### Real use: chat messages

The reverse variant mirrors a row without changing the HTML: the avatar of your own messages moves to the right. Screen readers still read avatar first, then text, which is what you want here.

#### flex-row-reverse in a chat

HTML:

```html
<div class="flex flex-col gap-1">
  <div class="flex flex-row gap-0.6 align-items-center">
    <div class="avatar">C1</div>
    <div class="bubble">Hello, is order 1042 ready to ship?</div>
  </div>
  <div class="flex flex-row-reverse gap-0.6 align-items-center">
    <div class="avatar">You</div>
    <div class="bubble">Yes, it leaves the warehouse today.</div>
  </div>
  <div class="flex flex-row gap-0.6 align-items-center">
    <div class="avatar">C1</div>
    <div class="bubble">Great, thank you.</div>
  </div>
</div>
<!-- .avatar and .bubble are your own styles (round badge, rounded box) -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-direction`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`grid-template-columns: subgrid`](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid) | ✓ 117 | ✓ 117 | ✓ 71 | ✓ 16 | ✓ 103 | ✓ 117 | ✓ 79 | ✓ 16 | ✓ 24.0 | ✓ 78 |
| `display: contents` | ✓ 65 | ✓ 79 | ✓ 37 | ✓ 11.1 | ✓ 52 | ✓ 65 | ✓ 37 | ✓ 11.3 | ✓ 9.0 | ✓ 47 |

Notes:

- flex-direction, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-direction, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_flexbox.scss`. See [MDN: flex-direction](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Flex Direction page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Display](./display.md) · [Flex Wrap](./wrap.md)
