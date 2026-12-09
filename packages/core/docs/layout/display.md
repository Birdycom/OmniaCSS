# Display

Source: https://omniacss.eu/docs/layout/display (version 0.18.1)

Control the display box type of an element using `.block`, `.inline`, `.none`, and more.

**What it does:** `display` decides how an element takes part in layout: as a full-width _block_, as a flowing _inline_ piece of text, as an _inline-block_ (flows like text, sizes like a box), or not at all (`none`). **When to use:** switch an element between these roles, hide things responsibly, or clear floats with `flow-root`. **Gotchas:** `.none` removes the element from the accessibility tree and layout (use `.invisible` to keep its space); width, height and vertical margins are ignored on `inline` elements; and `contents` removes the box but keeps the children, which has had accessibility bugs on buttons and tables. Flex and grid have their own pages. See [MDN: display](https://developer.mozilla.org/en-US/docs/Web/CSS/display).

| Class | Value |
| --- | --- |
| `.block` | block |
| `.inline-block` | inline-block |
| `.inline` | inline |
| `.none` | none |
| `.flow-root` | flow-root |
| `.contents` | contents |
| `.list-item` | list-item |
| `.d-none` | none |
| `.d-block` | block |
| `.d-inline` | inline |
| `.d-inline-block` | inline-block |
| `.d-flex` | flex |
| `.d-inline-flex` | inline-flex |
| `.d-grid` | grid |
| `.d-inline-grid` | inline-grid |
| `.d-flow-root` | flow-root |
| `.d-contents` | contents |
| `.sm:d-* / .md:d-* / .lg:d-*` | the d- classes from 36rem / 50rem / 64rem |

### block, inline-block and inline

Each card holds the same line of text with two colored boxes in it; only the display class on the boxes changes. Look at where the boxes go and what their padding does to the lines of text around them.

#### block, inline-block, inline

HTML:

```html
<!-- The same text three times; only the class on the two boxes changes -->
<style>
  .dp-box { padding: 10px 14px; border-radius: 6px; background: var(--color-vividblue-90); color: var(--color-white-50); font-weight: 600; font-size: 0.85rem; line-height: 1.3; }
  .dp-box.block + .dp-box.block { margin-block-start: 6px; }
</style>
<p>Text before <span class="block dp-box">Box 1</span><span class="block dp-box">Box 2</span> text after the boxes.</p>
<p>Text before <span class="inline-block dp-box">Box 1</span> <span class="inline-block dp-box">Box 2</span> text after the boxes.</p>
<p>Text before <span class="inline dp-box">Box 1</span> <span class="inline dp-box">Box 2 with longer text</span> text after the boxes.</p>

<!-- Box look in this demo (page CSS): padding: 10px 14px; border-radius: 6px; a flat color with white text -->
```

### none versus invisible

Both rows hide _Card 2_. With `.none` the card is gone and the others close the gap; with `.invisible` the card is not drawn, but its space stays.

#### none, invisible

HTML:

```html
<style>
  .dp-box { padding: 10px 14px; border-radius: 6px; background: var(--color-vividblue-90); color: var(--color-white-50); font-weight: 600; font-size: 0.85rem; line-height: 1.3; }
</style>
<!-- .none: Card 2 is removed, Card 3 moves up -->
<div class="dp-box">Card 1</div>
<div class="none dp-box">Card 2</div>
<div class="dp-box">Card 3</div>

<!-- .invisible: Card 2 is not drawn, but its place stays empty -->
<div class="dp-box">Card 1</div>
<div class="invisible dp-box">Card 2</div>
<div class="dp-box">Card 3</div>
```

### contents

Both rows are flex rows. The dashed wrapper around _A_ and _B_ is normally one flex item (left). With `.contents` the wrapper box disappears and A and B become flex items next to C (right).

#### contents

HTML:

```html
<style>
  .dp-box { padding: 10px 14px; border-radius: 6px; background: var(--color-vividblue-90); color: var(--color-white-50); font-weight: 600; font-size: 0.85rem; line-height: 1.3; }
</style>
<div class="dp-box">A</div>
<div class="dp-box">B</div>
<div class="dp-box">C</div>
<div class="contents">
  <div class="dp-box">A</div>
  <div class="dp-box">B</div>
</div>
<div class="dp-box">C</div>
```

### list-item

`.list-item` gives any element a list marker, like an `<li>`. Combine it with a marker class such as `.list-disc` or `.list-decimal`.

#### list-item

HTML:

```html
<!-- Plain blocks: no markers -->
<div class="block">Order received</div>
<div class="block">Payment checked</div>
<div class="block">Sent to Customer 1</div>

<!-- Bullets -->
<div class="list-item list-disc">Order received</div>
<div class="list-item list-disc">Payment checked</div>
<div class="list-item list-disc">Sent to Customer 1</div>

<!-- Numbers -->
<div class="list-item list-decimal">Order received</div>
<div class="list-item list-decimal">Payment checked</div>
<div class="list-item list-decimal">Sent to Customer 1</div>
<!-- Markers sit outside the box: give the parent some padding-left (here 1.8rem) -->
```

### d-none, d-block, d-flex

Every display value also has a `d-` name (`.d-none`, `.d-block`, `.d-inline`, `.d-inline-block`, `.d-flex`, `.d-inline-flex`, `.d-grid`, `.d-inline-grid`, `.d-flow-root`, `.d-contents`), with `sm:`, `md:` and `lg:` versions. Handy for markup that already uses `d-none` and `d-block`. Below, the row is hidden on a phone and shows up as a flex row from 50rem; the note does the opposite.

#### d- classes

HTML:

```html
<!-- Hidden on a phone, a flex row from 50rem -->
<div class="d-none md:d-flex flex-wrap gap-2">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>

<!-- Shown on a phone only -->
<div class="d-block md:d-none">Small screen: the cards are hidden</div>
```

### Why flow-root

A floated child takes no height, so a parent with a border collapses around it (left). `.flow-root` makes the parent contain its floats (right) without clearfix hacks.

#### flow-root contains floats

HTML:

```html
<!-- Without flow-root: the frame does not grow around the float -->
<div class="border-2 border-solid p-0.5">
  <div class="float-left">float</div>
</div>

<!-- With flow-root: the frame contains the float -->
<div class="flow-root border-2 border-solid p-0.5">
  <div class="float-left">float</div>
</div>
```

## Browser support

Swipe the table sideways to see every browser.

| Feature | Desktop | Mobile |
| --- | --- | --- |
| Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | 1 | 12 | 1 | 1 | 7 | 18 | 4 | 1 | 1.0 | 10.1 |

- Supported
- Partial support
- Coming: in preview / beta
- Behind a flag
- Not supported

Version = first release with support. Hover a cell for notes. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.7 (2026-10-22).

## Source & Further Reading

These utilities come from `_display.scss`. See [MDN: display](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_display.scss` | Classes documented on the Display page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Box Sizing](./box-sizing.md)
