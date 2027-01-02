# Text Align

Source: https://omniacss.eu/docs/typography/text-align (version 0.19.12)

Utilities for controlling the horizontal alignment of text.

### Text Align — what it does

Places the lines of a text inside its box: left, centered, right, or stretched to both edges.

**When to use:** Numbers in a table (right), or a short title above a page (center).

**Gotchas:** Long centered text is hard to read, and justified text gets wide gaps in a narrow column.

| Class | Value |
| --- | --- |
| `.text-left` | text-align: left |
| `.text-center` | text-align: center |
| `.text-right` | text-align: right |
| `.text-justify` | text-align: justify |
| `.text-start` | text-align: start (left in English, right in Arabic or Hebrew) |
| `.text-end` | text-align: end |

### Left, center, right and justify

The same paragraph four times. Look at the edges of the lines: they line up on the left, around the middle, on the right, or on both sides (justify stretches the spaces between words).

#### text-left, text-center, text-right, text-justify

HTML:

```html
<p class="text-left">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves.</p>
<p class="text-center">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves.</p>
<p class="text-right">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves.</p>
<p class="text-justify">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves.</p>
```

### Start and end follow the writing direction

`.text-start` and `.text-end` mean "where lines begin" and "where they end". In a right-to-left page (`dir="rtl"`) they flip on their own, so you do not need separate classes for Arabic or Hebrew.

#### text-end in ltr and rtl

HTML:

```html
<p class="text-end" dir="ltr">Total: € 49.00</p>  <!-- right -->
<p class="text-end" dir="rtl">Total: € 49.00</p>  <!-- left -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_text.scss`. See [MDN: text-align](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | Classes documented on the Text Align page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Font Style](./font-style.md) · [Text Decoration](./text-decoration.md)
