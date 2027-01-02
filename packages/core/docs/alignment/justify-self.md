# Justify Self

Source: https://omniacss.eu/docs/alignment/justify-self (version 0.19.12)

Align one grid item along the inline axis inside its cell with `.justify-self-{value}`.

### Justify Self — what it does

**In one sentence:** `justify-self` moves **one** grid item along the **inline axis** (left to right) inside its own cell; put it on the child. In flexbox it does nothing: use `.ml-auto` there.

**When to use:** One item in a grid has to sit differently from the others.

**Gotchas:** Flex items ignore it. Use an `auto` margin to push one flex item away.

It overrides the grid's `justify-items` for a single item. Flex items share one main axis, so there is no cell to move in; an auto inline margin (`.ml-auto`) pushes a flex item to the end instead. See [MDN: justify-self](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-self).

| Class | CSS |
| --- | --- |
| `.justify-self-auto` | justify-self: auto |
| `.justify-self-start` | justify-self: start |
| `.justify-self-center` | justify-self: center |
| `.justify-self-end` | justify-self: end |
| `.justify-self-stretch` | justify-self: stretch |
| `.justify-self-left` | justify-self: left |
| `.justify-self-right` | justify-self: right |
| `.justify-self-baseline` | justify-self: baseline |
| `.justify-self-baseline-first` | justify-self: first baseline |
| `.justify-self-baseline-last` | justify-self: last baseline |
| `.justify-self-normal` | justify-self: normal |
| `.justify-self-self-start` | justify-self: self-start |
| `.justify-self-self-end` | justify-self: self-end |
| `.justify-self-center-safe` | justify-self: safe center |
| `.justify-self-center-unsafe` | justify-self: unsafe center |

### Every value on the middle cell

A three-column grid with `.justify-items-start`. Only the purple item B carries the class in the label; A and C follow the grid.

#### justify-self values

HTML:

```html
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-auto">B</div><div>C</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-start">B</div><div>C</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-center">B</div><div>C</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-end">B</div><div>C</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-stretch">B</div><div>C</div></div>
<div class="grid grid-cols-3 gap-0.5 justify-items-start"><div>A</div><div class="justify-self-right">B</div><div>C</div></div>
```

### Real use: a form button

A two-column form whose button spans both columns. Grid items stretch by default, so the button becomes a wide bar. `.justify-self-end` on the button alone fixes that.

#### Form button with justify-self

HTML:

```html
<!-- No justify-self: the button stretches over both columns -->
<form class="grid grid-cols-2">
  <div class="oc-field">
    <label class="oc-field-label" for="g-co-0">Company</label>
    <input class="oc-input" id="g-co-0" value="Company 1">
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="g-em-0">E-mail</label>
    <input class="oc-input" id="g-em-0" type="email" value="info@company1.example">
  </div>
  <button type="button" class="oc-btn col-span-2">Save</button>
</form>

<!-- .justify-self-end: the button keeps its own width, at the right -->
<form class="grid grid-cols-2">
  <div class="oc-field">
    <label class="oc-field-label" for="g-co-1">Company</label>
    <input class="oc-input" id="g-co-1" value="Company 1">
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="g-em-1">E-mail</label>
    <input class="oc-input" id="g-em-1" type="email" value="info@company1.example">
  </div>
  <button type="button" class="oc-btn col-span-2 justify-self-end">Save</button>
</form>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`justify-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self) | ✓ 57 | ✓ 16 | ✓ 45 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 45 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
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

These utilities come from `_alignment.scss`. See [MDN: justify-self](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Justify Self page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Justify Items](./justify-items.md) · [Align Content](./align-content.md)
