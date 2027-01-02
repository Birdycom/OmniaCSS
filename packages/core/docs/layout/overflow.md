# Overflow

Source: https://omniacss.eu/docs/layout/overflow (version 0.19.10)

Control how content behaves when it overflows an element's dimensions.

### Overflow — what it does

`overflow` decides what happens to content that does not fit its box: show it (`visible`), cut it (`hidden`, `clip`) or let people scroll (`auto`, `scroll`). The `-x` and `-y` variants set one axis, and `overscroll-*` controls scroll chaining.

**When to use:** Scroll panels, rounded image crops, truncation.

**Gotchas:** Any value other than `visible`/`clip` on one axis turns the other `visible` into `auto`; `hidden` still allows programmatic scrolling while `clip` does not; `overflow` on an ancestor breaks `position: sticky`. See [MDN: overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow) and [MDN: overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior).

| Class | Value |
| --- | --- |
| `.overflow-auto` | auto |
| `.overflow-hidden` | hidden |
| `.overflow-scroll` | scroll |
| `.overflow-visible` | visible |
| `.overflow-clip` | clip |

### Axis Control

Use `.overflow-x-*` or `.overflow-y-*` for specific axes.

### All overflow values

The dashed frame is the element: 11rem wide and 8rem tall, with more content than fits. Scroll the frames that show scrollbars, and see how `visible` lets the content spill out of its frame.

#### Show it or cut it off: overflow-visible, hidden, clip

HTML:

```html
<div class="overflow-visible">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
<div class="overflow-hidden">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
<div class="overflow-clip">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
```

The next four values let the reader scroll to the part that does not fit. Scroll inside each box, with the mouse wheel, by dragging the bars, or with a finger.

#### Let it scroll: overflow-auto, scroll, x-auto, y-auto

HTML:

```html
<div class="overflow-auto">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
<div class="overflow-scroll">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
<div class="overflow-x-auto">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
<div class="overflow-y-auto">
  <span>This bar is wider than the frame</span>
  <span>Order 1 · Customer 1</span>
  <span>Order 2 · Customer 2</span>
  <span>Order 3 · Customer 3</span>
  <span>Order 4 · Customer 4</span>
  <span>Order 5 · Customer 5</span>
  <span>Order 6 · Customer 6</span>
</div>
```

### Overscroll: keep scroll inside the panel

Scroll the inner list to its end and keep scrolling. With `.overscroll-auto` the page behind starts scrolling (scroll chaining); with `.overscroll-contain` the scroll stops at the edge of the panel.

#### overscroll-auto vs overscroll-contain

HTML:

```html
<!-- A list that scrolls on its own (height 9rem) -->
<div class="overflow-y-auto overscroll-auto h-9">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
  <div>Item 6</div>
  <div>Item 7</div>
  <div>Item 8</div>
</div>

<!-- The same list; the page does not scroll on when it reaches the end -->
<div class="overflow-y-auto overscroll-contain h-9">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
  <div>Item 6</div>
  <div>Item 7</div>
  <div>Item 8</div>
</div>
```

#### Overscroll on a dialog backdrop

Since Chrome 144 `overscroll-behavior` also works on boxes that do not scroll themselves, such as the backdrop of a modal dialog: with `backdrop:overscroll-contain` (and `backdrop:overflow-hidden`) a wheel or swipe on the backdrop no longer scrolls the page behind the dialog. Older browsers ignore it; lock the page scroll there as before.

#### backdrop:overscroll-contain on a modal dialog

HTML:

```html
<button type="button" class="oc-btn oc-btn--destructive" commandfor="overscroll-dialog" command="show-modal">Delete Order 1</button>
<dialog class="oc-modal backdrop:overflow-hidden backdrop:overscroll-contain" id="overscroll-dialog" closedby="any" aria-labelledby="overscroll-dialog-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="overscroll-dialog-title">Delete Order 1?</h2>
      <p class="oc-modal-description">Order 1 of Customer 1 is removed. Try to scroll on the backdrop first.</p>
    </div>
    <div class="oc-modal-footer">
      <button type="button" class="oc-btn oc-btn--outline" commandfor="overscroll-dialog" command="close">Cancel</button>
      <button type="button" class="oc-btn oc-btn--destructive" commandfor="overscroll-dialog" command="close">Delete</button>
    </div>
  </div>
</dialog>
```

Without OmniaUI's modal:

```html
<dialog class="backdrop:overflow-hidden backdrop:overscroll-contain">
  <p>Delete Order 1 of Customer 1?</p>
  <form method="dialog"><button>Cancel</button></form>
</dialog>

<!-- the same in CSS -->
<style>
  dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
</style>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`overflow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`overflow-clip-margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin) | ◐ 90 | ◐ 90 | ✓ 102 | ✕ | ◐ 76 | ◐ 90 | ✓ 102 | ✕ | ◐ 15.0 | ◐ 64 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- overflow, Firefox: After Firefox 3.6, the overflow property is correctly applied to table group elements (<thead>, <tbody>, <tfoot>).
- overflow-clip-margin, Chrome: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Edge: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Chrome Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Samsung Internet: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_overflow.scss`. See [MDN: overflow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow), [MDN: overflow-clip-margin](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin), [MDN: dialog](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_overflow.scss` | Classes documented on the Overflow page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Box Sizing](./box-sizing.md) · [Layering](./layering.md)
