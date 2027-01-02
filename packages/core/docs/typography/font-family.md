# Font Family

Source: https://omniacss.eu/docs/typography/font-family (version 0.19.12)

### Font Family — what it does

Set the typeface of an element with one class. Each class sets a `font-family` stack: a list of fonts, of which the browser uses the first one it has. Every font is shown large further down, under [Text fonts](./font-family.md#text-fonts), [Emoji and math](./font-family.md#symbol-fonts) and [Other writing systems](./font-family.md#other-scripts); to learn which fonts are downloaded and how, read [Loading Fonts](./fonts.md).

**When to use:** Another typeface for titles, code or a quote.

**Gotchas:** The browser uses the first font it has; if none match, it falls back to the default.

| Class | Font stack | Kind |
| --- | --- | --- |
| `.font-roboto` | "Roboto Flex", sans-serif | Sans-serif |
| `.font-source` | "Source Sans Pro", sans-serif | Sans-serif |
| `.font-serif` | Times, "Times New Roman", Georgia, serif | Serif |
| `.font-sansserif` | Verdana, Arial, Helvetica, sans-serif | Sans-serif |
| `.font-monospace` | "Lucida Console", Courier, monospace | Monospace |
| `.font-mono` | var(--oc-font-mono, ui-monospace, "Cascadia Code", Consolas, "Lucida Console", monospace) | The monospace font of the theme |
| `.font-cursive` | "Cedarville Cursive", cursive | Handwriting |
| `.font-fantasy` | "Cormorant Infant", fantasy | Display serif |
| `.font-emoji` | "Noto Emoji", emoji | Emoji (one color) |
| `.font-coloremoji` | "Noto Color Emoji", emoji | Emoji (in color) |
| `.font-math` | "Noto Sans Math" | Math symbols |
| `.font-fangsong` | "Noto Serif JP", "Noto Sans JP", fangsong | Japanese |
| `.font-hieroglyphs` | "Noto Sans Egyptian Hieroglyphs" | Egyptian hieroglyphs |

### Text fonts

The seven fonts for normal reading text. Each row shows a sentence and the full alphabet with numbers. Under the class name you see the font stack and where the font comes from.

#### Text font specimens

HTML:

```html
<code>.font-roboto</code>
<small>"Roboto Flex", sans-serif</small>
<small>Google Fonts</small>
<div>
  <p class="font-roboto">Company 1 ships every order within 24 hours.</p>
  <p class="font-roboto">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @</p>
</div>
<code>.font-source</code>
<small>"Source Sans Pro", sans-serif</small>
<small>Google Fonts</small>
<div>
  <p class="font-source">Company 1 ships every order within 24 hours.</p>
  <p class="font-source">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @</p>
</div>
<code>.font-serif</code>
<small>Times, "Times New Roman", Georgia, serif</small>
<small>Installed on the device</small>
<div>
  <p class="font-serif">Company 1 ships every order within 24 hours.</p>
  <p class="font-serif">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @</p>
</div>
<code>.font-sansserif</code>
<small>Verdana, Arial, Helvetica, sans-serif</small>
<small>Installed on the device</small>
<div>
  <p class="font-sansserif">Company 1 ships every order within 24 hours.</p>
  <p class="font-sansserif">
    ABCDEFGHIJKLMNOPQRSTUVWXYZ
    <br>
    abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @
  </p>
</div>
<code>.font-monospace</code>
<small>"Lucida Console", Courier, monospace</small>
<small>Installed on the device</small>
<div>
  <p class="font-monospace">Company 1 ships every order within 24 hours.</p>
  <p class="font-monospace">
    ABCDEFGHIJKLMNOPQRSTUVWXYZ
    <br>
    abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @
  </p>
</div>
<code>.font-cursive</code>
<small>"Cedarville Cursive", cursive</small>
<small>Google Fonts</small>
<div>
  <p class="font-cursive">Company 1 ships every order within 24 hours.</p>
  <p class="font-cursive">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @</p>
</div>
<code>.font-fantasy</code>
<small>"Cormorant Infant", fantasy</small>
<small>Google Fonts</small>
<div>
  <p class="font-fantasy">Company 1 ships every order within 24 hours.</p>
  <p class="font-fantasy">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789 &amp; ! ? € @</p>
</div>
```

### .font-mono follows the theme

.font-mono uses the theme token `--oc-font-mono`: set it once in your theme and every .font-mono follows. .font-monospace keeps its own fixed stack.

#### font-mono and font-monospace

HTML:

```html
<p class="font-mono">SKU P1-0042 · € 49.00</p>
<p class="font-monospace">SKU P1-0042 · € 49.00</p>
<!-- In your theme: :root { --oc-font-mono: "Cascadia Code", Consolas, monospace; } -->
```

### Using the classes

A font family is inherited: put the class on a parent and every child uses it, then give single elements their own class. Combine it with a size and a weight class. The two cards below hold the same content; only the font classes differ.

#### Mixing families in one card

HTML:

```html
<!-- The parent sets the body font; children inherit it -->
<div class="font-source">
  <h3 class="font-fantasy font-2 font-semibold">Product 1</h3>
  <p>A sturdy bag for everyday use. Made by Company 1.</p>
  <p class="font-monospace">SKU P1-0042 · € 49.00</p>
</div>

<div class="font-serif">
  <h3 class="font-roboto font-2 font-bold">Product 1</h3>
  <p>A sturdy bag for everyday use. Made by Company 1.</p>
  <p class="font-monospace">SKU P1-0042 · € 49.00</p>
</div>
```

### Emoji and math

Fonts for symbols rather than words. `.font-emoji` draws emoji as plain shapes in the text color; `.font-coloremoji` draws them in full color.

#### font-emoji, font-coloremoji, font-math

HTML:

```html
<p class="font-emoji">😀🚀📦✅</p>
<p class="font-coloremoji">😀🚀📦✅</p>
<p class="font-math">∑∫√π≈∞</p>
```

### Other writing systems

Two classes are for text that is not written in Latin letters. The name `.font-fangsong` is a little misleading: fangsong is a Chinese brush style, but the class asks first for **Noto Serif JP**, a Japanese font. Use it for Japanese text; the browser's own fangsong font is only the last fallback.

#### font-fangsong, font-hieroglyphs

HTML:

```html
<p class="font-fangsong" lang="ja">日本語の文章</p>
<p class="font-hieroglyphs">𓀀 𓁐 𓃒 𓆣 𓋹</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-family`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`@font-face`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face) | ✓ 1 | ✓ 12 | ✓ 3.5 | ✓ 3.1 | ✓ 10 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`@import`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@import) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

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

Every class comes from the `$fontfamily` map, and this page shows every entry of it. Add your own entry there to get a new `.font-{name}` class. See [MDN: font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family).

### SCSS source

| File | Contains |
| --- | --- |
| `scss/utilities/_fonts.scss` | Generates one `.font-{name}` class per entry of `$fontfamily` |
| `scss/variables/_variables_typography.scss` | The `$fontfamily` map: class name → font stack |
| `scss/config/omniacss.fonts.scss` | The Google Fonts `@import` and the `@font-face` rules for local fonts |

### Related pages

[Loading Fonts](./fonts.md) · [Font Size](./font-size.md) · [Font Weight](./font-weight.md)
