# Font Weight

Source: https://omniacss.eu/docs/typography/font-weight (version 0.19.12)

Utilities for controlling the font weight (thickness) of text.

### Font Weight — what it does

The weight is how thick the letters are, from 100 (thin) to 900 (black). Normal text is 400, bold is 700.

**When to use:** Headings, labels and the one word that matters in a sentence.

**Gotchas:** The font must have the weight. If not, the browser shows the nearest one, so two classes can look the same.

| Class | Value |
| --- | --- |
| `.font-thin` | font-weight: 100 |
| `.font-extralight` | font-weight: 200 |
| `.font-light` | font-weight: 300 |
| `.font-normal` | font-weight: 400 |
| `.font-medium` | font-weight: 500 |
| `.font-semibold` | font-weight: 600 |
| `.font-bold` | font-weight: 700 |
| `.font-extrabold` | font-weight: 800 |
| `.font-black` | font-weight: 900 |
| `.font-extrablack` | font-weight: 1000 |

`.font-normal` also sets `font-style: normal`; see [Font Style](./font-style.md).

### All weights

A font only shows the weights it has. This demo uses `.font-roboto` (Roboto Flex), a variable font with every weight from 100 to 1000, so each row really is a step thicker. With a font that has only regular and bold, the browser rounds to the nearest weight it has.

#### font-thin … font-extrablack

HTML:

```html
<div class="font-roboto">
  <p class="font-thin">Company 1</p>
  <p class="font-extralight">Company 1</p>
  <p class="font-light">Company 1</p>
  <p class="font-normal">Company 1</p>
  <p class="font-medium">Company 1</p>
  <p class="font-semibold">Company 1</p>
  <p class="font-bold">Company 1</p>
  <p class="font-extrabold">Company 1</p>
  <p class="font-black">Company 1</p>
  <p class="font-extrablack">Company 1</p>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-weight`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_fonts.scss`. See [MDN: font-weight](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_fonts.scss` | Classes documented on the Font Weight page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Font Size](./font-size.md) · [Font Style](./font-style.md)
