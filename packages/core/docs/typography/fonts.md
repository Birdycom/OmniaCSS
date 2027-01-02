# Loading Fonts

Source: https://omniacss.eu/docs/typography/fonts (version 0.19.10)

Where the fonts behind the [Font Family](./font-family.md) classes come from, what `omnia.css` downloads, and how to host the fonts yourself. To see the fonts, open [Font Family](./font-family.md#text-fonts).

### Three kinds of fonts

Every font class falls in one of three groups. Only the first group causes a download.

| Where the font comes from | Classes |
| --- | --- |
| **Google Fonts** Downloaded from Google Fonts through one `@import` at the top of `omnia.css`. | `.font-roboto` `.font-source` `.font-cursive` `.font-fantasy` `.font-emoji` `.font-math` `.font-fangsong` |
| **Installed on the device** Nothing is downloaded. The stack names fonts that almost every computer and phone already has. | `.font-serif` `.font-sansserif` `.font-monospace` |
| **Only if installed** An `@font-face` rule with `local()`: the font is used when the device has it, otherwise the next font in the stack. | `.font-coloremoji` `.font-hieroglyphs` |

### What omnia.css and the on-demand build load

The full `omnia.css` starts with one Google Fonts `@import` for all eight web fonts. The on-demand build (PostCSS `@omnia;` or the engine) is smarter: it keeps only the families your classes use, and drops the import when you use none.

```css
/* Top of omnia.css (shortened) */
@import url("https://fonts.googleapis.com/css2?family=Cedarville+Cursive&family=Cormorant+Infant…&family=Roboto+Flex…&display=swap");

/* On-demand build, page uses only .font-roboto: */
@import url("https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,100…&display=swap");
```

### Why loading matters

When a font is missing, the browser moves down the stack and uses the next font it has. The left tile uses `.font-cursive` with Cedarville Cursive loaded; the right tile shows what a visitor gets without it: the browser's own `cursive` font, which differs per device.

#### Loaded font vs fallback

HTML:

```html
<style>
  .dx-font--cursive.dx-font--cursive { font-family: cursive; }
</style>
<p class="font-cursive">Thank you for your order</p>

<!-- What the browser falls back to when Cedarville Cursive is not loaded -->
<p class="dx-font--cursive">Thank you for your order</p>
```

### Hosting the fonts yourself

The Google import sends each visitor's IP address to Google. To avoid that, download the font files, serve them from your own server and declare them with `@font-face` under the same family name. The classes keep working, because they only refer to the name. Remove the Google `@import` from your copy of the CSS (or use the on-demand build without font classes). This docs site does exactly that.

```css
/* Your own CSS, loaded before omnia.css */
@font-face {
  font-family: "Roboto Flex";
  src: url("/fonts/roboto-flex.woff2") format("woff2");
  font-weight: 100 1000;
  font-display: swap;
}
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-family`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`@import`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@import) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`@font-face`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face) | ✓ 1 | ✓ 12 | ✓ 3.5 | ✓ 3.1 | ✓ 10 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |

Notes:

- font-family, Firefox: Not supported on option elements. See bug 1536148.
- font-family, Safari: Setting font-family: initial behaves like font-family: inherit. See bug 200709.
- font-family, Safari iOS: Setting font-family: initial behaves like font-family: inherit. See bug 200709.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The import and the local font rules live in `omniacss.fonts.scss`. See [MDN: @font-face](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face).

### SCSS source

| File | Contains |
| --- | --- |
| `scss/utilities/_fonts.scss` | Generates one `.font-{name}` class per entry of `$fontfamily` |
| `scss/variables/_variables_typography.scss` | The `$fontfamily` map: class name → font stack |
| `scss/config/omniacss.fonts.scss` | The Google Fonts `@import` and the `@font-face` rules for local fonts |

### Related pages

[Font Family](./font-family.md) · [Loading Fonts](./fonts.md) · [Font Size](./font-size.md) · [Font Weight](./font-weight.md)
