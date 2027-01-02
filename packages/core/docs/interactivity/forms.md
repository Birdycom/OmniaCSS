# Form controls

Source: https://omniacss.eu/docs/interactivity/forms (version 0.19.10)

### Form controls — what it does

Accent and caret color, appearance, color scheme, resizable boxes, auto-growing fields and the customizable select. [All interactivity utilities](./index.md).

**When to use:** Checkboxes in your brand color, or a text field that grows with its text.

**Gotchas:** With `appearance: none` the browser draws nothing any more: the checked state has to come from your own CSS.

### Accent Color, Appearance, Caret & Color Scheme

**What:** `accent-color` tints native checkboxes, radios, range and progress in one declaration; `appearance` removes or restores native styling; `caret-color` colors the text cursor; `color-scheme` tells the browser which scheme the element supports so it can render native widgets, scrollbars and default colors to match. **Gotchas:** `accent-color` picks a readable contrast color itself, so test light and dark; `appearance: none` removes the focus ring and the check mark, and you must rebuild both. More: [MDN: accent-color](https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color).

| Class | CSS Output |
| --- | --- |
| `.accent-auto` | accent-color: auto |
| `.accent-blue` | accent-color: var(--color-vividblue-95) |
| `.accent-red` | accent-color: var(--color-red-60) |
| `.accent-green` | accent-color: var(--color-green-40) |
| `.appearance-none` | appearance: none |
| `.appearance-auto` | appearance: auto |
| `.caret-auto` | caret-color: auto |
| `.caret-transparent` | caret-color: transparent |
| `.scheme-normal` | color-scheme: normal |
| `.scheme-light` | color-scheme: light |
| `.scheme-dark` | color-scheme: dark |
| `.scheme-light-dark` | color-scheme: light dark |
| `.scheme-only-light` | color-scheme: only light |
| `.scheme-only-dark` | color-scheme: only dark |

**Accent color** is the color the browser uses for the filled part of its own controls: the tick of a checkbox, the dot of a radio button, the filled part of a slider and a progress bar. Each row below holds the same four controls; only the class on the row differs. Opera draws its own form controls and ignores `accent-color`; Chrome, Edge, Firefox and Safari follow it. In a dark theme Chrome and Edge draw the empty part of the slider and the bar light when the accent color is dark, so the filled part keeps its contrast.

#### accent-color: one class recolors every native control in the row

HTML:

```html
<div>
  <label><input type="checkbox" checked> Checkbox</label> <label><input type="radio" checked> Radio</label>
  <input type="range" value="70"> <progress value="60" max="100"></progress>
</div>  <!-- the browser's own color -->
<div class="accent-blue">
  <label><input type="checkbox" checked> Checkbox</label> <label><input type="radio" checked> Radio</label>
  <input type="range" value="70"> <progress value="60" max="100"></progress>
</div>
<div class="accent-red">
  <label><input type="checkbox" checked> Checkbox</label> <label><input type="radio" checked> Radio</label>
  <input type="range" value="70"> <progress value="60" max="100"></progress>
</div>
<div class="accent-green">
  <label><input type="checkbox" checked> Checkbox</label> <label><input type="radio" checked> Radio</label>
  <input type="range" value="70"> <progress value="60" max="100"></progress>
</div>
```

**Caret color** is the color of the caret: the thin blinking line that shows where your next letter will appear in a text field. Click in each field below and look at the blinking line after the text.

#### caret-color: the blinking line in a text field

HTML:

```html
<input aria-label="no class example" class="oc-input" value="Click here">                    <!-- the caret has the text color -->
<input aria-label="caret-red example" class="oc-input caret-red" value="Click here">
<input aria-label="caret-green example" class="oc-input caret-green" value="Click here">
```

**Color scheme** tells the browser whether a part of the page is light or dark. The browser then draws its own parts to match: the calendar of a date field, the list of a select, check marks and scroll bars. The two panels below hold the same fields; only the class on the panel differs. Open the date field and the select in both.

#### color-scheme switches the native widgets

HTML:

```html
<section class="scheme-light">
  <label class="oc-field">
    <span class="oc-label">Delivery date</span>
    <input class="oc-input" type="date" value="2026-11-20">
  </label>
  <label class="oc-field">
    <span class="oc-label">Country</span>
    <select class="oc-select">
      <option>Belgium</option>
      <option>Netherlands</option>
      <option>France</option>
      <option>Germany</option>
    </select>
  </label>
  <label><input type="checkbox" checked=""> Send me the invoice by mail</label>
</section>

<section class="scheme-dark">
  <label class="oc-field">
    <span class="oc-label">Delivery date</span>
    <input class="oc-input" type="date" value="2026-11-20">
  </label>
  <label class="oc-field">
    <span class="oc-label">Country</span>
    <select class="oc-select">
      <option>Belgium</option>
      <option>Netherlands</option>
      <option>France</option>
      <option>Germany</option>
    </select>
  </label>
  <label><input type="checkbox" checked=""> Send me the invoice by mail</label>
</section>
```

### Resize

**What:** lets the user drag the corner of an element to resize it. **When:** textareas (`vertical` only is the common choice) and panels. **Gotcha:** it only works when `overflow` is not `visible`, and it is a pointer feature: keyboard users cannot resize, so do not hide content behind it. More: [MDN: resize](https://developer.mozilla.org/en-US/docs/Web/CSS/resize).

| Class | CSS Output |
| --- | --- |
| `.resize-none` | resize: none |
| `.resize` | resize: both |
| `.resize-x` | resize: horizontal |
| `.resize-y` | resize: vertical |

#### Drag the bottom-right corner of each box

HTML:

```html
<!-- resize needs an overflow other than visible -->
<div class="resize overflow-auto"><strong>.resize</strong><span>both directions</span></div>
<div class="resize-x overflow-auto"><strong>.resize-x</strong><span>width only</span></div>
<div class="resize-y overflow-auto"><strong>.resize-y</strong><span>height only</span></div>
<div class="resize-none overflow-auto"><strong>.resize-none</strong><span>no handle</span></div>
```

Every box sits in its own fixed cell, so dragging one never moves another.

### Field Sizing

Let `<textarea>`, `<input>` and `<select>` grow and shrink with their content — no JavaScript auto-resize needed. Combine with a `min-*`/`max-*` size to keep the field in bounds. **Gotcha:** a field with `field-sizing: content` has no intrinsic width of its own (about one character when empty), so set a `min-inline-size` as well. More: [MDN: field-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing).

| Class | CSS |
| --- | --- |
| `.field-sizing-content` | field-sizing: content |
| `.field-sizing-fixed` | field-sizing: fixed |

`.field-sizing-fixed` is the normal behaviour (a field keeps its own size whatever you type), so it needs no demo: use it to switch a field back inside a form that has `.field-sizing-content`.

#### field-sizing-content: the field grows while you type

HTML:

```html
<div class="flex flex-wrap gap-2 align-items-start">
  <textarea class="field-sizing-content p-0.5 round-2 max-inline-size-md min-inline-size-12" aria-label="Auto-growing textarea">Type here - the textarea grows with its content.</textarea>
  <input class="field-sizing-content p-0.5 round-2" value="short" aria-label="Auto-growing input">
</div>
```

### Customizable Select

`.appearance-base-select` opts a `<select>` (and its `::picker(select)` dropdown) into the new fully stylable rendering, so options can contain icons and rich HTML. **Gotchas:** only Chromium renders it today, other browsers show a normal select (a good fallback); the option content must stay accessible text, and you style the open list through `::picker(select)`. More: [MDN: appearance](https://developer.mozilla.org/en-US/docs/Web/CSS/appearance).

| Class | CSS |
| --- | --- |
| `.appearance-base-select` | appearance: base-select (select and ::picker(select)) |
| `picker:{utility}` | ::picker(select), the open list |
| `picker-icon:{utility}` | ::picker-icon, the arrow of the closed select |
| `checkmark:{utility}` | ::checkmark of an option (on the select: `*:checkmark:`) |

Below: a status select where every option has a colored dot, a name and a short explanation, the open list has rounded corners and a shadow, and the chosen option shows a check mark. All of it is one `<select>`: keyboard, screen reader and form submit work as always. In a browser without support you see the same options as a plain list.

#### appearance-base-select (Chrome 135+; other browsers show a normal select)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>appearance: base-select</code>
  : you see a normal select, and every option shows its name and explanation as plain text.
</div>
<label>
  <span class="oc-label">Order status</span>
  <select class="appearance-base-select" aria-label="Order status" data-fc-rich="">
    <button><selectedcontent></selectedcontent></button>
    <option value="new" selected><span class="dot"></span> <b>New</b><span class="sep">: </span><small>Just came in, nobody has looked at it</small></option>
    <option value="progress"><span class="dot"></span> <b>In progress</b><span class="sep">: </span><small>Somebody is working on it</small></option>
    <option value="shipped"><span class="dot"></span> <b>Shipped</b><span class="sep">: </span><small>On its way to the customer</small></option>
    <option value="cancelled"><span class="dot"></span> <b>Cancelled</b><span class="sep">: </span><small>Stopped, nothing will be sent</small></option>
  </select>
</label>
```

CSS:

```css
select, ::picker(select) { appearance: base-select; }   /* = .appearance-base-select */
::picker(select) { border-radius: 12px; padding: 0.35rem; box-shadow: 0 12px 32px rgb(0 0 0 / 0.18); }
option { display: flex; gap: 0.7rem; padding: 0.55rem 0.7rem; border-radius: 8px; }
option:checked { font-weight: 600; }
option::checkmark { order: 1; margin-inline-start: auto; }   /* the check mark, moved to the end */
selectedcontent small { display: none; }                    /* the closed select shows the name only */
.sep { display: none; }   /* only a plain select (no base-select support) reads it: "New: Just came in …" */
```

### Style the parts with variants

The parts of a customizable select are variants too, so you can style them without your own CSS: `picker:` for the open list (`::picker(select)`), `picker-icon:` for the arrow and `checkmark:` for the check mark of the chosen option. The check mark belongs to each option: put `checkmark:` on the option, or `*:checkmark:` on the select to reach all its options. They only work on a select with `.appearance-base-select`. States stack in front of them: `open:picker-icon:rotate-180` turns the arrow while the list is open. Chrome 135+ and Safari 27; Firefox does not have them yet and shows a normal select, which keeps working.

#### picker:, picker-icon:, checkmark: on a customizable select

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>appearance: base-select</code>
  : you see a normal select. It still works; only the styling of the parts is missing.
</div>
<label>
  <span class="oc-label">Delivery</span>
  <select class="appearance-base-select
                 picker:rounded-lg picker:shadow-lg picker:p-2
                 picker-icon:text-vividblue-80 open:picker-icon:rotate-180
                 *:checkmark:text-green-60 *:checkmark:order-1 *:checkmark:m-inline-start-auto">
    <option value="standard" selected>Standard, 3 to 5 days</option>
    <option value="express">Express, next working day</option>
    <option value="pickup">Pick up at Company 1</option>
  </select>
</label>
```

#### A customizable list box

`appearance: base-select` now also works on a select that shows its options in the page: one with `multiple` or a `size` above 1. The options stay a real form field (keyboard, form submit, screen readers) and `checkmark:` styles the check mark of every chosen option. New in Chromium in 2026 (version not confirmed yet); other browsers show the normal list box.

#### appearance-base-select on select multiple

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser shows the normal list box. It still works; only the styling is missing.
</div>
<label>
  <span class="oc-label">Products</span>
  <select class="appearance-base-select *:checkmark:text-green-60" multiple size="4" name="products">
    <option value="1" selected>Product 1</option>
    <option value="2">Product 2</option>
    <option value="3" selected>Product 3</option>
    <option value="4">Product 4</option>
  </select>
</label>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`accent-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color) | ✓ 93 | ✓ 93 | ✓ 92 | ✓ 26.2 | ◐ 79 | ◐ 93 | ✓ 92 | ✓ 26.2 | ◐ 17.0 | ◐ 66 |
| [`appearance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 12) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 3) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 1) | ✓ 14.0 (earlier ◐ -webkit- 1.0) | ✓ 60 (earlier ◐ -webkit- 14) |
| [`caret-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color) | ✓ 57 | ✓ 79 | ✓ 53 | ✓ 11.1 | ✓ 44 | ✓ 57 | ✓ 53 | ✓ 11.3 | ✓ 7.0 | ✓ 43 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`resize`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize) | ✓ 1 | ✓ 79 | ✓ 4 | ✓ 3 | ✓ 12.1 | ✓ 18 | ✕ | ✕ | ✓ 1.0 | ✓ 14 |
| [`field-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing) | ✓ 123 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 109 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 27.0 | ✓ 82 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`::picker()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::picker) | ✓ 135 | ✓ 135 | ✕ | ✓ 27 | ✓ 120 | ✓ 135 | ✕ | ✓ 27 | ✓ 29.0 | ✓ 89 |
| [`::checkmark`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::checkmark) | ✓ 133 | ✓ 133 | ✕ | ✓ 27 | ✓ 118 | ✓ 133 | ✕ | ✓ 27 | ✓ 29.0 | ✓ 88 |
| [`::picker-icon`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::picker-icon) | ✓ 133 | ✓ 133 | ✕ | ✓ 27 | ✓ 118 | ✓ 133 | ✕ | ✓ 27 | ✓ 29.0 | ✓ 88 |

Notes:

- accent-color, Opera: Opera draws its own form controls and ignores accent-color (tested in Opera 140)
- accent-color, Chrome Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Samsung Internet: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Opera Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- resize, Firefox Android: The property is recognized, but has no effect. See bug 1776834.
- resize, Safari iOS: The property is recognized, but has no effect. See bug 211994.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_interactivity.scss`. See [MDN: accent-color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color), [MDN: appearance](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance), [MDN: caret-color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color), [MDN: color-scheme](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | Classes documented on the Form controls page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Scrolling & touch](./scrolling.md) · [Performance & a11y](./performance-a11y.md)

// Docs only: the build tool of this site cannot write a
