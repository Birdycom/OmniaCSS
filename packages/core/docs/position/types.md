# Position Types

Source: https://omniacss.eu/docs/position/types (version 0.19.11)

Control the positioning method of an element.

**What:** `position` decides how an element takes part in layout and what its `top / right / bottom / left` ([inset](./inset.md)) values mean. `static` is the default and ignores insets; `relative` keeps its place in the flow but can be nudged, and becomes the reference box for absolute children; `absolute` leaves the flow and is placed against the nearest positioned ancestor; `fixed` sticks to the viewport; `sticky` is relative until a scroll threshold is reached, then sticks. **When:** overlays, badges and corner labels (absolute in relative), sticky table headers and navbars, floating buttons (fixed). **Gotchas:** an absolute element needs a positioned ancestor (`.relative`), otherwise it jumps to the page; `sticky` needs an inset (`.top-0`) and stops working inside an ancestor with `overflow: hidden`; a transformed ancestor becomes the reference of its `fixed` children. More: [MDN: position](https://developer.mozilla.org/en-US/docs/Web/CSS/position).

### Position Types — what it does

`position` decides whether an element stays in the flow of the page, and what `top`, `right`, `bottom` and `left` measure from.

**When to use:** `relative` for a container, `absolute` for a badge or layer in it, `sticky` for a header that stays in view.

**Gotchas:** An `absolute` element leaves the flow: it takes no space, and other content can end up under it.

| Class | Value |
| --- | --- |
| `.relative` | relative |
| `.absolute` | absolute |
| `.fixed` | fixed |
| `.sticky` | sticky |
| `.static` | static |

### static and relative

Both columns hold the same three boxes, and box 2 has `.top-1 .left-2` (1rem down, 2rem right) in both. On the left box 2 is `.static`, so the offsets are ignored. On the right it is `.relative`: it moves, but the dashed outline shows that its old place stays reserved, so box 3 does not move up.

#### static ignores offsets, relative moves but keeps its space

HTML:

```html
<!-- static: top and left are ignored -->
<div>Box 1</div>
<div class="static top-1 left-2">Box 2 <small>static</small></div>
<div>Box 3</div>

<!-- relative: Box 2 moves 1rem down and 2rem right; its old space stays empty -->
<div>Box 1</div>
<div class="relative top-1 left-2">Box 2 <small>relative</small></div>
<div>Box 3</div>
```

### absolute

An absolute box is placed against the nearest positioned parent: the grey area with `.relative`. On the left the four boxes sit in its corners. On the right the badge is taken out of the flow: the title and text of the card are laid out as if the badge were not there.

#### absolute inside a relative parent

HTML:

```html
<!-- Four children placed in the corners of a relative parent -->
<span>.relative parent</span>
<div class="relative h-12">
  <div class="absolute top-0.5 left-0.5">top-0.5<br>left-0.5</div>
  <div class="absolute top-0.5 right-0.5">top-0.5<br>right-0.5</div>
  <div class="absolute bottom-0.5 left-0.5">bottom-0.5<br>left-0.5</div>
  <div class="absolute bottom-0.5 right-0.5">bottom-0.5<br>right-0.5</div>
</div>

<!-- A badge in the corner of a card -->
<div class="relative">
  <span class="absolute top-0.5 right-0.5">New</span>
  <strong>Product 1</strong>
  <p>The badge sits in the top-right corner of this card. It takes no space, so the title and this text start at the top as usual.</p>
</div>
```

### fixed

A `.fixed` element sticks to the browser window, so a real one would float over this whole docs page. To keep it inside the demo, the frame below has `.contain-layout`: a parent with layout containment (or a `transform`) becomes the box that fixed children use. Scroll the mini page: the text moves, the button stays in the bottom-right corner.

#### fixed: scroll the mini page, the button stays

HTML:

```html
<!-- On a real page: the button stays in the corner of the browser window -->
<a class="fixed bottom-1 right-1 z-50" href="#top">Back to top</a>

<!-- In this demo a frame with contain-layout catches the fixed button,
     so it stays in the corner of the frame instead of the window -->
<div class="contain-layout">
  <div class="overflow-auto h-15">
    <h4>Company 1 news</h4>
    <p>Scroll down inside this frame.</p>
    <h4>Product 1 is back in stock</h4>
    <h4>New prices for Product 2</h4>
    <h4>Customer 1 tells their story</h4>
    <h4>Opening hours</h4>
    <p>End of the page. The button never moved.</p>
  </div>
  <div class="fixed bottom-1 right-1">.fixed .bottom-1 .right-1</div>
</div>
```

### sticky

A `.sticky` element scrolls normally until it reaches its offset (`.top-0`), then it stays there, but only while its own parent is still in view. Scroll both boxes. On the left each group header sticks and is pushed away by the next group. On the right the menu stays next to the text while you read.

#### sticky: scroll the boxes

HTML:

```html
<!-- Group headers: each one sticks to the top until the next group pushes it away -->
<div class="overflow-auto h-17">
  <section>
    <header class="sticky top-0">Group 1</header>
    <div><span>Customer 1</span><span>info@company1.example</span></div>
    <div><span>Customer 2</span><span>info@company2.example</span></div>
    <div><span>Customer 3</span><span>info@company3.example</span></div>
    <div><span>Customer 4</span><span>info@company4.example</span></div>
    <div><span>Customer 5</span><span>info@company5.example</span></div>
  </section>
  <section>
    <header class="sticky top-0">Group 2</header>
    <div><span>Customer 6</span><span>info@company6.example</span></div>
    <div><span>Customer 7</span><span>info@company7.example</span></div>
    <div><span>Customer 8</span><span>info@company8.example</span></div>
    <div><span>Customer 9</span><span>info@company9.example</span></div>
    <div><span>Customer 10</span><span>info@company10.example</span></div>
  </section>
  <section>
    <header class="sticky top-0">Group 3</header>
    <div><span>Customer 11</span><span>info@company11.example</span></div>
    <div><span>Customer 12</span><span>info@company12.example</span></div>
    <div><span>Customer 13</span><span>info@company13.example</span></div>
    <div><span>Customer 14</span><span>info@company14.example</span></div>
    <div><span>Customer 15</span><span>info@company15.example</span></div>
  </section>
</div>

<!-- A side menu that stays 1rem below the top while you read -->
<div class="overflow-auto h-17">
  <div class="flex align-items-start gap-1">
    <nav class="sticky top-1"><b>On this page</b><span>Order</span><span>Delivery</span><span>Invoice</span></nav>
    <div>
      <h4>Order</h4>
      <p>Customer 1 orders Product 1 and Product 2 in the web shop of Company 1.</p>
      <h4>Delivery</h4>
      <p>The order is packed the next day and delivered within three days.</p>
      <h4>Invoice</h4>
      <p>The invoice is sent by email to info@company1.example and is due in thirty days.</p>
      <p>End of the text.</p>
    </div>
  </div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_position.scss`. See [MDN: position](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_position.scss` | Classes documented on the Position Types page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Inset](./inset.md)
