# Lists & Counters

Source: https://omniacss.eu/docs/lists/ (version 0.19.10)

Utilities for list markers (type, position, image) and for CSS counters, which number any element — not only list items. See [MDN: Using CSS counters](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_counter_styles/Using_CSS_counters).

### Lists & Counters — what it does

The class sets the marker in front of every item: a dot, a square, a number, a letter, or nothing.

**When to use:** Steps in an order (numbers), loose points (dots), or a menu (no marker).

**Gotchas:** Safari can stop announcing a list without markers as a list. Add `role="list"`.

### List style type

`list-style-type` picks the marker for `<ul>`, `<ol>` and any element with `display: list-item`. Besides bullets and decimal numbers it offers alphabetic, roman, greek and many international systems; the `disclosure-*` markers are the open/closed triangles used by `<details>`. Gotcha: `list-style-type: none` removes the list role in Safari VoiceOver, so add `role="list"` when you reset the markers of a navigation or card list. An unknown type falls back to `decimal` or `disc`. See [MDN: list-style-type](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type).

| Class | CSS |
| --- | --- |
| `.list-none` | list-style-type: none |
| `.list-disc` | list-style-type: disc |
| `.list-circle` | list-style-type: circle |
| `.list-square` | list-style-type: square |
| `.list-decimal` | list-style-type: decimal |
| `.list-decimal-zero` | list-style-type: decimal-leading-zero |
| `.list-disclosure-open` | list-style-type: disclosure-open |
| `.list-disclosure-closed` | list-style-type: disclosure-closed |
| `.list-l-alpha` | list-style-type: lower-alpha |
| `.list-u-alpha` | list-style-type: upper-alpha |
| `.list-l-roman` | list-style-type: lower-roman |
| `.list-u-roman` | list-style-type: upper-roman |
| `.list-l-greek` | list-style-type: lower-greek |
| `.list-l-latin` | list-style-type: lower-latin |
| `.list-u-latin` | list-style-type: upper-latin |
| `.list-l-armenian` | list-style-type: lower-armenian |
| `.list-cjk-decimal` | list-style-type: cjk-decimal |

#### Every list-style-type

HTML:

```html
<ul class="list-none m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-disc m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-circle m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-square m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-decimal m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-decimal-zero m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-l-alpha m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-u-alpha m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-l-roman m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-u-roman m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-l-greek m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-l-latin m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-l-armenian m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-cjk-decimal m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-disclosure-open m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
<ul class="list-disclosure-closed m-0 p-inline-start-1.5">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ul>
```

### List style position & image

Position decides whether the marker sits outside the item's box (default, text lines align with each other) or inside it, where the marker is the first inline element of the text and wrapped lines go underneath it. `list-style-image` replaces the marker with an image; the highlighted background below shows each `<li>` box. For coloured or sized markers use the `::marker` pseudo-element instead of images. See [MDN: list-style-position](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-position) and [MDN: list-style-image](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-image).

| Class | CSS |
| --- | --- |
| `.list-inside` | list-style-position: inside |
| `.list-outside` | list-style-position: outside |
| `.list-image-none` | list-style-image: none |
| `.list-image-check` | list-style-image: url(check.svg) |
| `.list-image-dot` | list-style-image: url(dot.svg) |

#### list-style-position: the tinted area is the text box of each item

HTML:

```html
<!-- the bullet hangs outside, wrapped lines line up -->
<ul class="list-disc list-outside p-inline-start-1.5">
  <li>Customer 1 ordered two boxes on Monday; the parcel left on Tuesday.</li>
  <li>Paid by card</li>
  <li>Invoice sent</li>
</ul>
<!-- the bullet is part of the first line -->
<ul class="list-disc list-inside p-inline-start-0">
  <li>Customer 1 ordered two boxes on Monday; the parcel left on Tuesday.</li>
  <li>Paid by card</li>
  <li>Invoice sent</li>
</ul>
```

#### list-style-image

HTML:

```html
<ul class="list-image-check p-inline-start-1.5">
  <li>Order placed</li>
  <li>Payment received</li>
  <li>Parcel shipped</li>
</ul>
<ul class="list-image-dot p-inline-start-1.5">
  <li>Order placed</li>
  <li>Payment received</li>
  <li>Parcel shipped</li>
</ul>
<ul class="list-image-none list-disc p-inline-start-1.5">
  <li>Order placed</li>
  <li>Payment received</li>
  <li>Parcel shipped</li>
</ul>
```

### CSS counters

CSS counters number _any_ element, not only list items, and can be nested (1, 1.1, 1.2). Three steps: `counter-reset` on the parent creates (or restarts) the counter, `counter-increment` on each child adds one, and `.content-counter` prints the value in `::before`. `.content-counters` joins the values of all nested counters (1.2.3). Gotcha: a counter that is reset on a sibling instead of the parent restarts the numbering at the wrong level, and `display: none` elements do not increment. See [MDN: counter-reset](https://developer.mozilla.org/en-US/docs/Web/CSS/counter-reset).

| Class | CSS |
| --- | --- |
| `.counter-reset` | counter-reset: oc |
| `.counter-reset-none` | counter-reset: none |
| `.counter-increment` | counter-increment: oc |
| `.counter-increment-none` | counter-increment: none |
| `.counter-set-0` | counter-set: oc 0 |
| `.content-counter` | ::before { content: counter(oc) ". " } |
| `.content-counters` | ::before { content: counters(oc, ".") " " } |

#### counter-reset + counter-increment + content-counter

HTML:

```html
<!-- The card look (padding, round corners, white text) is page CSS; the counter is all classes -->
<div class="counter-reset">
  <div class="bg-vividblue-90">
    <h4 class="counter-increment content-counter">Install the package</h4>   <!-- 1. -->
    <span>npm install @birdycom/omniacss</span>
  </div>
  <div class="bg-teal-70">
    <h4 class="counter-increment content-counter">Import the CSS</h4>        <!-- 2. -->
    <span>Add omnia_main.css to your page.</span>
  </div>
  <div class="bg-slateblue-70">
    <h4 class="counter-increment content-counter">Compose with utilities</h4> <!-- 3. -->
    <span>Write classes in your HTML.</span>
  </div>
</div>
```

#### Nested numbering with CSS counters (1, 1.1, 1.2 …)

HTML:

```html
<ol class="list-none counter-reset">
  <li class="counter-increment content-counters"><b>Installation</b>      <!-- 1 -->
    <ol class="list-none counter-reset">
      <li class="counter-increment content-counters">npm</li>            <!-- 1.1 -->
      <li class="counter-increment content-counters">CLI</li>            <!-- 1.2 -->
      <li class="counter-increment content-counters">Starter kit</li>    <!-- 1.3 -->
    </ol>
  </li>
  <li class="counter-increment content-counters"><b>Usage</b>             <!-- 2 -->
    <ol class="list-none counter-reset">
      <li class="counter-increment content-counters">Colors</li>         <!-- 2.1 -->
      <li class="counter-increment content-counters">Layout</li>         <!-- 2.2 -->
      <li class="counter-increment content-counters">Dark mode</li>      <!-- 2.3 -->
    </ol>
  </li>
  <li class="counter-increment content-counters"><b>Components</b>
    <ol class="list-none counter-reset">
      <li class="counter-increment content-counters">Buttons</li>
      <li class="counter-increment content-counters">Cards</li>
    </ol>
  </li>
  <li class="counter-increment content-counters"><b>Release</b>
    <ol class="list-none counter-reset">
      <li class="counter-increment content-counters">Versions</li>
      <li class="counter-increment content-counters">Changelog</li>
    </ol>
  </li>
</ol>
```

### Custom counter styles

`@counter-style` defines your own marker system (symbols, suffix, range) and works with both `list-style-type` and `counter()`. It is plain CSS, so declare it next to your component; the style name is then usable as a value. Use `::marker` to colour or resize the marker without touching the text. See [MDN: @counter-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@counter-style).

The list below uses such a counter style. There is no OmniaCSS class for it, because the style is yours: the two CSS rules are in the sample.

#### @counter-style with a colored ::marker

HTML:

```html
<style>
  @counter-style li-steps {
    system: numeric;
    symbols: "0" "1" "2" "3" "4" "5" "6" "7" "8" "9";
    suffix: " - ";
  }
  .li-cs { list-style-type: li-steps; }
  .li-cs li::marker { color: var(--color-vividblue-90); font-weight: 700; }
  /* a lighter blue on a dark background */
  @media (prefers-color-scheme: dark) {
    .li-cs li::marker { color: var(--color-vividblue-40); }
  }
</style>
<ol class="li-cs">
  <li>Choose Product 1</li>
  <li>Add it to the cart</li>
  <li>Pay and wait for the parcel</li>
</ol>
```

CSS:

```css
@counter-style steps {
  system: numeric;
  symbols: "0" "1" "2" "3" "4" "5" "6" "7" "8" "9";
  suffix: " - ";
}

.steps { list-style-type: steps; }
.steps li::marker { color: var(--color-vividblue-90); font-weight: 700; }
/* a lighter blue on a dark background */
@media (prefers-color-scheme: dark) {
  .steps li::marker { color: var(--color-vividblue-40); }
}
```

## Browser support

List and counter utilities are broadly supported; unknown list-style types fall back to `decimal`/`disc`.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`list-style-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| `list-style-type: disclosure-open` | ✓ 89 | ✓ 89 | ✓ 33 | ✓ 15 | ✓ 75 | ✓ 89 | ✓ 33 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`list-style-position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`list-style-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`counter-reset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 25 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`counter-increment`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-increment) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 25 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`counter-set`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-set) | ✓ 85 | ✓ 85 | ✓ 68 | ✓ 17.2 | ✓ 71 | ✓ 85 | ✓ 68 | ✓ 17.2 | ✓ 14.0 | ✓ 60 |
| [`@counter-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@counter-style) | ✓ 91 | ✓ 91 | ✓ 33 | ✓ 17 | ✓ 77 | ✓ 91 | ✓ 33 | ✓ 17 | ✓ 16.0 | ✓ 64 |
| [`::marker`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker) | ✓ 86 | ✓ 86 | ✓ 68 | ✓ 27.3 | ✓ 72 | ✓ 86 | ✓ 68 | ✓ 27.3 | ✓ 14.0 | ✓ 61 |

Notes:

- list-style-position, Safari: In Safari, if a block element is the first child of a list element declared as list-style-position: inside, then the marker box is placed on the same line as the block element.
- list-style-position, Safari iOS: In Safari on iOS, if a block element is the first child of a list element declared as list-style-position: inside, then the marker box is placed on the same line as the block element.
- list-style-image, Firefox: Before Firefox 86, this property did not accept an <image> type, and required the URL of an image.
- list-style-image, Firefox Android: Before Firefox for Android 86, this property did not accept an <image> type, and required the URL of an image.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

List type and position utilities come from `_text.scss`; list images, quotes and counters from `_typography_advanced.scss`. See [MDN: list-style-type](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | .list-* (type), .list-inside, .list-outside |
| `src/scss/utilities/_typography_advanced.scss` | .list-image-*, .list-disclosure-*, .counter-*, .content-counter(s) |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Generated content](../generated-content/index.md) · [Typography](../typography/index.md)
