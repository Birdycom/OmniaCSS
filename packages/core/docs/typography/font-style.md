# Font Style

Source: https://omniacss.eu/docs/typography/font-style (version 0.19.12)

Utilities for controlling the style of a font (italic or oblique).

### Font Style — what it does

Sets text upright or slanted. `italic` uses the drawn italic letters of the font; `oblique` slants the normal ones.

**When to use:** Titles of books and films, foreign words, or a quote.

**Gotchas:** A font without italic letters gets slanted ones made by the browser, which look less good.

| Class | Value |
| --- | --- |
| `.font-normal` | font-style: normal (also font-weight: 400) |
| `.font-italic` | font-style: italic |
| `.font-oblique` | font-style: oblique |

### Normal, italic and oblique

Italic uses the slanted letters the designer drew for the font; oblique slants the normal letters. Most fonts have only an italic, so the two usually look the same, as they do here. `.font-normal` turns a slanted text upright again, for example inside an `<em>`.

#### font-normal, font-italic, font-oblique

HTML:

```html
<style>
  .fst { font-size: 1.6rem; line-height: 1.25; }
</style>
<p class="fst font-normal">Customer 1</p>
<p class="fst font-italic">Customer 1</p>
<p class="fst font-oblique">Customer 1</p>
<p class="fst"><em class="font-normal">Customer 1</em></p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`font-weight`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

Notes:

- font-style, Firefox: Before Firefox 44, oblique was not distinguished from italic.
- font-style, Firefox Android: Before Firefox for Android 44, oblique was not distinguished from italic.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_fonts.scss`. See [MDN: font-style](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style), [MDN: font-weight](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_fonts.scss` | Classes documented on the Font Style page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Font Weight](./font-weight.md) · [Text Align](./text-align.md)
