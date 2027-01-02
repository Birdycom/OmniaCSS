# Typography

Source: https://omniacss.eu/docs/typography/ (version 0.19.12)

Core utilities for controlling font styles, text alignment, and advanced typographic features.

Typography classes set how text looks: its size, weight, font and style, how lines are spaced and aligned, and newer features such as drop caps and balanced headings. Every card below shows one page with a small live sample made with the classes from that page. Click a title to open the page.

### Size, weight and style

The three basic choices for any text.

[Font size](./font-size.md)

`.font-0.7` to `.font-4`: a fixed size scale in rem.

AaAaAaAa

[Font weight](./font-weight.md)

`.font-thin` to `.font-extrablack`: from hairline to very heavy.

AaAaAaAa

[Font style](./font-style.md)

`.font-italic`, `.font-oblique` and `.font-normal`.

Customer 1Customer 1

### Fonts

Which font a text uses, which fonts there are, and how they are loaded.

[Font family](./font-family.md)

The classes that pick a font, with every font shown large: `.font-roboto`, `.font-serif`, `.font-monospace` …

Company 1Company 1Company 1

[Loading fonts](./fonts.md)

What OmniaCSS downloads, and how to host the fonts yourself.

Thank you

### Text layout

How lines of text sit next to and below each other.

[Text align](./text-align.md)

`.text-left`, `.text-center`, `.text-justify`, `.text-start`.

Left

Center

Right

[Line height](./line-height.md)

The room between lines: `.lineheight-tight` to `.lineheight-loose`, or a fixed rem value.

Tight lines sit close together, as in this short text.

Loose lines leave a lot of room between them.

[Letter spacing](./letter-spacing.md)

`.letterspacing-2` pulls letters in, -9 spreads them.

Spring sale

New arrivals

### Decoration and transform

Lines on the text, and the case of the letters.

[Text decoration](./text-decoration.md)

Underline, line-through and overline, with style, thickness, offset and color.

Please recieve

€ 59.00 **€ 49.00**

[Text transform](./text-transform.md)

`.uppercase`, `.lowercase`, `.capitalize` and `.normalcase`.

order shippedorder shipped

### Advanced and modern

Line clamps and balanced headings, drop caps and emphasis marks, small caps and text outlines.

[Advanced](./advanced.md)

`.line-clamp-*`, `.truncate`, `.text-balance` and hyphens.

Product 1 is a sturdy bag for everyday use. It has two outer pockets, a padded laptop sleeve and straps you can adjust.

[Modern typography](./modern.md)

Drop caps, emphasis marks, trimmed text boxes, CJK spacing and tab size.

Company 1 packs every order by hand and ships it within 24 hours.

Only today

[Variants and effects](./variants.md)

Small caps, ligatures, variable font weight, text outlines and ruby notes.

Small caps

Weight 800

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`line-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
| [`hyphens`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens) | ✓ 55 (earlier ◐ -webkit- 13) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 5.1) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 18) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 4.2) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 42 (earlier ◐ -webkit- 14) |
| [`font-family`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`@font-face`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face) | ✓ 1 | ✓ 12 | ✓ 3.5 | ✓ 3.1 | ✓ 10 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`font-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`font-weight`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`font-variation-settings`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings) | ✓ 62 | ✓ 17 | ✓ 62 | ✓ 11 | ✓ 49 | ✓ 62 | ✓ 62 | ✓ 11 | ✓ 8.0 | ✓ 46 |
| [`@import`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@import) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`letter-spacing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`text-box`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box) | ✓ 133 | ✓ 133 | ✓ 154 | ✓ 18.2 | ✓ 118 | ✓ 133 | ✓ 154 | ✓ 18.2 | ✓ 29.0 | ✓ 88 |
| [`text-wrap-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style) | ✓ 130 | ✓ 130 | ✓ 124 | ✓ 17.5 | ✓ 115 | ✓ 130 | ✓ 124 | ✓ 17.5 | ✓ 28.0 | ✓ 86 |
| [`text-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

Notes:

- font-family, Firefox: Not supported on option elements. See bug 1536148.
- font-family, Safari: Setting font-family: initial behaves like font-family: inherit. See bug 200709.
- font-family, Safari iOS: Setting font-family: initial behaves like font-family: inherit. See bug 200709.
- font-style, Firefox: Before Firefox 44, oblique was not distinguished from italic.
- font-style, Firefox Android: Before Firefox for Android 44, oblique was not distinguished from italic.
- font-variation-settings, Safari: Requires macOS 10.13 High Sierra or later.
- font-variation-settings, Safari iOS: Requires iOS 11 or later.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The typography utilities come from five SCSS partials in `src/scss/utilities/`. See [MDN: font](https://developer.mozilla.org/en-US/docs/Web/CSS/font) and [MDN: text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_fonts.scss` | Font family, size, style and weight |
| `src/scss/utilities/_text.scss` | Text align, decoration, transform, letter spacing, line height |
| `src/scss/utilities/_typography_advanced.scss` | text-wrap, line clamp, truncation, font smoothing, hyphens |
| `src/scss/utilities/_typography_modern.scss` | text-box trimming, initial letters, emphasis marks, whitespace collapsing, kerning |
| `src/scss/utilities/_font_variants.scss` | Font variants, variable font axes, font-size-adjust, text stroke and fill, ruby |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Font Size](./font-size.md) · [Font Family](./font-family.md) · [Modern Typography](./modern.md)
