# Text Transform

Source: https://omniacss.eu/docs/typography/text-transform (version 0.19.11)

Utilities for controlling the capitalization of text.

### Text Transform — what it does

Changes how the letters are shown, in capitals or small letters. The text in the HTML stays the same.

**When to use:** Short labels and buttons that have to be in capitals.

**Gotchas:** `capitalize` changes every word, also small ones such as "of" and "the".

| Class | Value |
| --- | --- |
| `.uppercase` | text-transform: uppercase (all capitals) |
| `.lowercase` | text-transform: lowercase (no capitals) |
| `.capitalize` | text-transform: capitalize (first letter of each word) |
| `.normalcase` | text-transform: none (the text as written) |
| `.normal-case` | text-transform: none, the same as .normalcase (the Tailwind name) |

### One text, five results

Every row has the same HTML text: `order SHIPPED to customer 1`. Only the class changes what you see; the text itself, for example for copy and paste or search engines, stays as written.

#### uppercase, lowercase, capitalize, normalcase, normal-case

HTML:

```html
<p class="normalcase">order SHIPPED to customer 1</p>
<p class="normal-case">order SHIPPED to customer 1</p>
<p class="uppercase">order SHIPPED to customer 1</p>
<p class="lowercase">order SHIPPED to customer 1</p>
<p class="capitalize">order SHIPPED to customer 1</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-transform`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 11 |

Notes:

- text-transform, Chrome: The text-transform property does not work for ::first-line pseudo-elements (nor for the one-colon syntax). See bug 40214861.
- text-transform, Safari: The text-transform property does not work for ::first-line pseudo-elements (also not for the old one-colon syntax). See bug 3409.
- text-transform, Opera: Since Opera 15, the text-transform property does not work for ::first-line pseudo-elements (nor for the one-colon syntax). See bug 40214861.
- text-transform, Chrome Android: The text-transform property does not work for ::first-line pseudo-elements (nor for the one-colon syntax). See bug 40214861.
- text-transform, Safari iOS: The text-transform property does not work for ::first-line pseudo-elements (also not for the old one-colon syntax). See bug 3409.
- text-transform, Samsung Internet: The text-transform property does not work for ::first-line pseudo-elements (nor for the one-colon syntax). See bug 40214861.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_text.scss`. See [MDN: text-transform](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | Classes documented on the Text Transform page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Text Decoration](./text-decoration.md) · [Letter Spacing](./letter-spacing.md)
