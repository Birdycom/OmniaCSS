# Advanced Typography

Source: https://omniacss.eu/docs/typography/advanced (version 0.19.11)

### Advanced Typography — what it does

Utilities for complex text behavior including line clamping, truncation, and orphans control.

**When to use:** A title that stops after two lines, or a file name on one line with dots at the end.

**Gotchas:** The hidden part stays in the HTML: a screen reader still reads all of it.

### Line clamp

Cut a text off after a number of lines and end it with an ellipsis (…). Handy for card previews. The three tiles hold the same text.

Classes: `.line-clamp-1` … `.line-clamp-6`, and `.line-clamp-none` to show everything again. Put the class on the text itself, not on a box with padding, or the hidden lines peek out in the padding.

#### line-clamp-2, line-clamp-3, line-clamp-none

HTML:

```html
<p class="line-clamp-2">Product 1 is a sturdy bag for everyday use. It has two outer pockets, a padded laptop sleeve and straps you can adjust. Company 1 makes it from recycled fabric and ships it within 24 hours.</p>
<p class="line-clamp-3">Product 1 is a sturdy bag for everyday use. It has two outer pockets, a padded laptop sleeve and straps you can adjust. Company 1 makes it from recycled fabric and ships it within 24 hours.</p>
<p class="line-clamp-none">Product 1 is a sturdy bag for everyday use. It has two outer pockets, a padded laptop sleeve and straps you can adjust. Company 1 makes it from recycled fabric and ships it within 24 hours.</p>
```

### Truncation

`.truncate` keeps text on one line and ends it with an ellipsis when it does not fit. Compare it with the same names without the class, which wrap onto a second line.

#### truncate

HTML:

```html
<!-- With .truncate: each line ends with … when it does not fit -->
<div class="truncate">Customer 1 · info@company1.example</div>
<div class="truncate">Product 1 · Sturdy everyday bag with laptop sleeve</div>
<div class="truncate">Order 1042 · shipped to Customer 1</div>

<!-- Without: long lines wrap -->
<div>Customer 1 · info@company1.example</div>
<div>Product 1 · Sturdy everyday bag with laptop sleeve</div>
<div>Order 1042 · shipped to Customer 1</div>
```

### Balanced headings and hyphens

`.text-balance` spreads the words of a heading evenly over its lines, so no single word ends up alone. `.text-pretty` only fixes the last line, which suits paragraphs. `.hyphens-auto` lets the browser split long words with a hyphen in a narrow column; it needs a `lang` attribute and a hyphenation dictionary for that language in the browser. With `.hyphens-manual` you mark the break points yourself with `&shy;`, which works in every browser.

| Class | CSS |
| --- | --- |
| `.text-balance` | text-wrap: balance |
| `.text-pretty` | text-wrap: pretty (avoids a lone last word) |
| `.text-nowrap` | text-wrap: nowrap |
| `.hyphens-auto` | hyphens: auto |
| `.hyphens-manual` | hyphens: manual (only at &shy;) |
| `.hyphens-none` | hyphens: none |

#### default, text-balance, text-pretty

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>text-wrap: pretty</code>
  : the third panel wraps like the default one.
  <code>text-balance</code>
  works.
</div>
<div>Free delivery on every order from Company 1 now</div>
<div class="text-balance">Free delivery on every order from Company 1 now</div>
<div class="text-pretty">Free delivery on every order from Company 1 now</div>
<h2>Free delivery on every order from Company 1 now</h2>
<h2 class="text-balance">Free delivery on every order from Company 1 now</h2>
<h2 class="text-pretty">Free delivery on every order from Company 1 now</h2>
```

#### hyphens-none, hyphens-manual, hyphens-auto in a narrow column

HTML:

```html
<div class="hyphens-none" lang="en">Internationalization requirements are documented separately.</div>
<!-- manual: you mark the places where a word may break with &shy; -->
<div class="hyphens-manual" lang="en">Inter&shy;national&shy;ization require&shy;ments are docu&shy;mented sepa&shy;rately.</div>
<!-- auto: the browser finds the places itself -->
<div class="hyphens-auto" lang="en">Internationalization requirements are documented separately.</div>
```

### Long words: break-words and wrap-anywhere

A word that is longer than its column (a German compound in a large title, an e-mail address, a long link) runs off the screen by default. `.break-words` (or `.wrap-break-word`) breaks such a word only when it does not fit on a line of its own. `.wrap-anywhere` does the same, and also lets a flex or grid item shrink below the length of that word, so a narrow card stays narrow. Add `.hyphens-auto` and a `lang` attribute to get a hyphen at the break.

| Class | CSS |
| --- | --- |
| `.break-words` | overflow-wrap: break-word |
| `.wrap-break-word` | overflow-wrap: break-word |
| `.wrap-anywhere` | overflow-wrap: anywhere (also lowers the min-content width) |
| `.wrap-normal` | overflow-wrap: normal |

#### default, break-words, wrap-anywhere with a long title and e-mail address

HTML:

```html
<p>Datenschutzerklärung</p>
<p>info@company1.example</p>
<div class="break-words" lang="de">
  <p>Datenschutzerklärung</p>
  <p>info@company1.example</p>
</div>
<div class="wrap-anywhere hyphens-auto" lang="de">
  <p>Datenschutzerklärung</p>
  <p>info@company1.example</p>
</div>
<h1 class="break-words" lang="de">Datenschutzerklärung</h1>
<!-- anywhere: also lets a flex or grid item shrink below the word -->
<p class="wrap-anywhere">info@company1.example</p>
<!-- with a hyphen at the break -->
<h1 class="break-words hyphens-auto" lang="de">Geschäftsbedingungen</h1>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
| [`hyphens`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens) | ✓ 55 (earlier ◐ -webkit- 13) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 5.1) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 18) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 4.2) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 42 (earlier ◐ -webkit- 14) |
| [`overflow-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap) | ✓ 23 (earlier ◐ 1) | ✓ 18 (earlier ◐ 12) | ✓ 49 (earlier ◐ 3.5) | ✓ 7 (earlier ◐ 1) | ✓ 12.1 (earlier ◐ 10.5) | ✓ 25 (earlier ◐ 18) | ✓ 49 (earlier ◐ 4) | ✓ 7 (earlier ◐ 1) | ✓ 1.5 (earlier ◐ 1.0) | ✓ 12.1 (earlier ◐ 11) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_typography_advanced.scss`. See [MDN: text-wrap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap), [MDN: hyphens](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens), [MDN: overflow-wrap](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_typography_advanced.scss` | Classes documented on the Advanced Typography page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Line Height](./line-height.md) · [Modern](./modern.md)
