# Display

Source: https://omniacss.eu/docs/flex-grid/display (version 0.19.11)

Choose how an element generates its box: block-level or inline-level flex and grid containers.

### Display — what it does

Setting `display` to `flex` or `grid` turns an element into a container: its direct children become flex or grid items. The block-level versions (`.flex`, `.grid`) take the full available width, the `inline-*` versions only as much as their content and sit in the text flow like a word. Only direct children are affected; nested containers need their own class. `.contents` removes the box itself so its children take part in the parent layout. See [MDN: display](https://developer.mozilla.org/en-US/docs/Web/CSS/display).

**When to use:** Lay out buttons, cards or fields next to each other or in columns.

**Gotchas:** The block-level versions (`.flex`, `.grid`) take the full available width; the inline-* versions only as much as their content.

| Class | Render Mode |
| --- | --- |
| `.flex` | Block-level flex container |
| `.inline-flex` | Inline-level flex container |
| `.grid` | Block-level grid container |
| `.inline-grid` | Inline-level grid container |
| `.block` | Block box (default for div) |
| `.flow-root` | Block box that contains its floats |
| `.contents` | Box disappears, children stay |

### Block-level versus inline-level

The same three items in six containers, each with text before and after. The blue dashed line shows the container itself: block-level containers take a line of their own and the full width, inline-level ones stay in the sentence.

#### display values

HTML:

```html
<div>Text before
  <div class="block"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
text after.</div>

<div>Text before
  <div class="grid gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
text after.</div>

<div>Text before
  <div class="flex gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
text after.</div>

<div>Text before
  <div class="grid grid-cols-3 gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>
text after.</div>

<div>Text before
  <span class="inline-flex gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></span>
text after.</div>

<div>Text before
  <span class="inline-grid grid-cols-3 gap-0.5"><div>Item 1</div><div>Item 2</div><div>Item 3</div></span>
text after.</div>
```

### Real use: a status chip in a sentence

A chip with a dot and a word needs flexbox to line them up. With `.flex` it breaks the sentence; `.inline-flex` keeps it in the text.

#### status chip in a sentence

HTML:

```html
<!-- .flex: the chip breaks the sentence -->
<p>Order 1042 is <span class="flex align-items-center gap-0.3 chip">Paid</span> and leaves the warehouse today.</p>

<!-- .inline-flex: the chip stays in the sentence -->
<p>Order 1042 is <span class="inline-flex align-items-center gap-0.3 chip">Paid</span> and leaves the warehouse today.</p>

<!-- .chip is your own style: padding, radius, background and a dot (::before) -->
```

### display: contents

Wrapper elements that exist only for markup reasons can be dissolved so their children join the grid of the grandparent. Below: a form where every label and field sit in a wrapper div. Gotcha: older browsers dropped `display: contents` elements from the accessibility tree; always test buttons and lists.

#### .contents inside a grid

HTML:

```html
<!-- Without .contents: each wrapper div is one grid item -->
<div class="grid gap-0.6 align-items-center grid-cols-auto-flex">
  <label class="oc-label" for="fx-fa0">Company</label>
  <input class="oc-input" id="fx-fa0" value="Company 1">
  <label class="oc-label" for="fx-fa1">Email</label>
  <input class="oc-input" id="fx-fa1" value="info@company1.example">
  <label class="oc-label" for="fx-fa2">Phone</label>
  <input class="oc-input" id="fx-fa2" value="+32 000 00 00 01">
</div>

<!-- With .contents: labels go into column 1, fields into column 2 -->
<div class="grid gap-0.6 align-items-center grid-cols-auto-flex">
  <div class="contents">
    <label class="oc-label" for="fx-fb0">Company</label>
    <input class="oc-input" id="fx-fb0" value="Company 1">
  </div>
  <div class="contents">
    <label class="oc-label" for="fx-fb1">Email</label>
    <input class="oc-input" id="fx-fb1" value="info@company1.example">
  </div>
  <div class="contents">
    <label class="oc-label" for="fx-fb2">Phone</label>
    <input class="oc-input" id="fx-fb2" value="+32 000 00 00 01">
  </div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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

These utilities come from `_flexbox.scss`. See [MDN: display](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: grid-template-columns: subgrid](https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_flexbox.scss` | Classes documented on the Display page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Flex Direction](./direction.md)
