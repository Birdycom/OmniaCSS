# Modern Typography

Source: https://omniacss.eu/docs/typography/modern (version 0.19.10)

### Modern Typography — what it does

Newer typography features: trim the extra space above and below text with `text-box`, drop caps with `initial-letter`, emphasis marks, CJK spacing control and font rendering switches. These complement the [Advanced](./advanced.md) utilities (line clamp, text-wrap, hyphens). See [MDN: text-box](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box).

**When to use:** A label exactly in the middle of a button, or a large first letter of an article.

**Gotchas:** Not every browser has all of it. Where it is missing, the text keeps its normal look.

### Text box trim

Removes the half-leading above the cap height and below the baseline, so text is optically centered in buttons and badges.

| Class | CSS |
| --- | --- |
| `.text-box-normal` | text-box: normal |
| `.text-box-trim` | text-box: trim-both cap alphabetic |
| `.text-box-trim-start` | text-box-trim: trim-start; text-box-edge: cap alphabetic |
| `.text-box-trim-end` | text-box-trim: trim-end; text-box-edge: cap alphabetic |
| `.text-box-trim-ex` | text-box: trim-both ex alphabetic |

#### text-box-normal vs text-box-trim

HTML:

```html
<span class="text-box-normal inline-block p-0.5 round-2 font-2 text-dodgerblue-95 dark:text-dodgerblue-30 bg-dodgerblue-mix-30">Omnia</span>
<span class="text-box-trim inline-block p-0.5 round-2 font-2 text-forestgreen-95 dark:text-forestgreen-30 bg-forestgreen-mix-30">Omnia</span>
```

### Text wrap style & white space

`.text-stable` keeps earlier lines stable while the user edits text. The `white-space-collapse` classes control space collapsing independently of wrapping (`.text-balance`, `.text-pretty` live in Advanced).

| Class | CSS |
| --- | --- |
| `.text-stable` | text-wrap-style: stable |
| `.text-wrap-auto` | text-wrap-style: auto |
| `.whitespace-collapse` | white-space-collapse: collapse |
| `.whitespace-preserve` | white-space-collapse: preserve |
| `.whitespace-preserve-breaks` | white-space-collapse: preserve-breaks |
| `.whitespace-preserve-spaces` | white-space-collapse: preserve-spaces |
| `.whitespace-break-spaces` | white-space-collapse: break-spaces |

Each tile holds the same two source lines, with four spaces in the middle of each line. Look at what happens to those spaces and to the line break. `.whitespace-preserve-spaces` is not in Chrome yet (it looks like the first tile there). `.text-stable` and `.text-wrap-auto` give the same picture in every browser today: they only change how lines re-wrap while someone is typing, so they have no example.

#### whitespace-collapse, preserve, preserve-breaks, break-spaces

HTML:

```html
<!-- The same source text in each: four spaces in the middle of each line, and a line break -->
<div class="whitespace-collapse font-monospace">Order    1042
Shipped    today</div>
<div class="whitespace-preserve font-monospace">Order    1042
Shipped    today</div>
<div class="whitespace-preserve-breaks font-monospace">Order    1042
Shipped    today</div>
<div class="whitespace-break-spaces font-monospace">Order    1042
Shipped    today</div>
```

### Initial letter

Drop caps on the first letter of a paragraph. `.initial-letter-3-2` = 3 lines tall, sunk 2 lines.

| Class | CSS |
| --- | --- |
| `.initial-letter-normal` | ::first-letter { initial-letter: normal } |
| `.initial-letter-2` | ::first-letter { initial-letter: 2 } |
| `.initial-letter-3` | ::first-letter { initial-letter: 3 } |
| `.initial-letter-3-2` | ::first-letter { initial-letter: 3 2 } |

Compare the three sizes: the number is how many lines high the first letter is. The large letter has no room of its own, so the lines next to it start right against it. In the wide tile below, variants on `::first-letter` add that room (`first-letter:m-inline-end-0.5`), a bold weight and a color: a real drop cap with classes only.

#### initial-letter-2, initial-letter-3, initial-letter-3-2 and a styled drop cap

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>initial-letter</code>
  : the first letter stays at text size (only the bold weight and the color of the last tile show).
</div>
<p class="initial-letter-2">Company 1 packs every order by hand and ships it within 24 hours. You get an e-mail with a tracking link as soon as the parcel leaves the warehouse.</p>
<p class="initial-letter-3">Company 1 packs every order by hand and ships it within 24 hours. You get an e-mail with a tracking link as soon as the parcel leaves the warehouse.</p>
<p class="initial-letter-3-2">Company 1 packs every order by hand and ships it within 24 hours. You get an e-mail with a tracking link as soon as the parcel leaves the warehouse.</p>

<!-- A styled drop cap: room after the letter, bold and blue, with first-letter: variants -->
<p class="initial-letter-3 first-letter:m-inline-end-0.5 first-letter:font-bold first-letter:text-vividblue-90 dark:first-letter:text-vividblue-40">
  OmniaCSS generates utility classes from SCSS source files. Each class does one thing, so you compose layouts directly in your markup without writing custom CSS for every component. The first letter of this paragraph is three lines high and the text flows around it.
</p>
```

### Text emphasis

Emphasis marks are small dots or circles placed above or below every letter. They come from Chinese and Japanese, which have no italics: there, marks like these stress a word. The marks work on any text, so you can also use them on English words, for example to make a short label stand out.

| Class | CSS |
| --- | --- |
| `.emphasis-none` | text-emphasis: none |
| `.emphasis-dot` | text-emphasis: filled dot |
| `.emphasis-circle` | text-emphasis: filled circle |
| `.emphasis-open-circle` | text-emphasis: open circle |
| `.emphasis-sesame` | text-emphasis: filled sesame |
| `.emphasis-triangle` | text-emphasis: filled triangle |
| `.emphasis-over` | text-emphasis-position: over right |
| `.emphasis-under` | text-emphasis-position: under right |

#### emphasis-dot, emphasis-sesame, emphasis-open-circle, emphasis-under

HTML:

```html
<p><span class="emphasis-dot">Only today</span></p>
<p><span class="emphasis-circle">Only today</span></p>
<p><span class="emphasis-open-circle">Only today</span></p>
<p><span class="emphasis-sesame">Only today</span></p>
<p><span class="emphasis-triangle">Only today</span></p>
<p><span class="emphasis-circle emphasis-under">Only today</span></p>

<!-- The original use: stress a Japanese word -->
<p>Sale <span lang="ja" class="emphasis-sesame">今日だけ</span></p>
```

### CJK spacing & hanging punctuation

`text-spacing-trim` trims full-width punctuation, `text-autospace` adds space between CJK and Latin text, and `hanging-punctuation` lets quotes hang outside the text block.

| Class | CSS |
| --- | --- |
| `.text-spacing-trim-normal` | text-spacing-trim: normal |
| `.text-spacing-trim-auto` | text-spacing-trim: auto |
| `.text-spacing-trim-space-all` | text-spacing-trim: space-all |
| `.text-spacing-trim-space-first` | text-spacing-trim: space-first |
| `.text-autospace-normal` | text-autospace: normal |
| `.text-autospace-auto` | text-autospace: auto |
| `.text-autospace-none` | text-autospace: no-autospace |
| `.hanging-none` | hanging-punctuation: none |
| `.hanging-first` | hanging-punctuation: first |
| `.hanging-last` | hanging-punctuation: last |
| `.hanging-first-last` | hanging-punctuation: first allow-end last |
| `.break-auto-phrase` | word-break: auto-phrase |

Each row compares two classes on the same Japanese text. Top row: the brackets and the comma. Middle row: the gap between the Latin word, the number and the Japanese letters. Bottom row: where a narrow column breaks its lines. The `hanging-*` classes work only in Safari; Chrome and Firefox ignore them, so they have no example here.

#### text-spacing-trim, text-autospace and break-auto-phrase

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>text-spacing-trim</code>
  or
  <code>break-auto-phrase</code>
  : in those two rows both panels look the same.
  <code>text-autospace</code>
  works.
</div>
<div lang="ja" class="text-spacing-trim-space-all">「東京」、（大阪）。</div>
<div lang="ja" class="text-spacing-trim-normal">「東京」、（大阪）。</div>

<div lang="ja" class="text-autospace-none">OmniaCSSは2026年に</div>
<div lang="ja" class="text-autospace-normal">OmniaCSSは2026年に</div>

<!-- A narrow column: mo-cjk--col (page CSS) is max-inline-size: 7em -->
<div lang="ja" class="mo-cjk--col">日本語の文章を読みやすく改行します。</div>
<div lang="ja" class="mo-cjk--col break-auto-phrase">日本語の文章を読みやすく改行します。</div>
```

### Font rendering & tab size

Switches for variable font optical sizing, kerning, synthesized bold/italic, color font palettes and the width of tab characters in `<pre>`.

| Class | CSS |
| --- | --- |
| `.font-optical-auto` | font-optical-sizing: auto |
| `.font-optical-none` | font-optical-sizing: none |
| `.font-kerning-auto` | font-kerning: auto |
| `.font-kerning-normal` | font-kerning: normal |
| `.font-kerning-none` | font-kerning: none |
| `.font-synthesis-none` | font-synthesis: none |
| `.font-palette-light` | font-palette: light |
| `.font-palette-dark` | font-palette: dark |
| `.tab-2` | tab-size: 2 |
| `.tab-4` | tab-size: 4 |
| `.tab-8` | tab-size: 8 |

Each row compares two classes on the same words. Kerning moves letter pairs such as A and V closer together (here in `.font-serif`, whose kerning is strong). Optical sizing lets a variable font (here Roboto Flex) draw large text thinner and tighter. `.font-synthesis-none` stops the browser from faking a bold or italic style that the font does not have (Cedarville Cursive has only one style). `.font-palette-light` and `.font-palette-dark` only work with a color font that ships light and dark palettes; none of the fonts OmniaCSS loads has them, so they have no example.

#### font-kerning, font-optical and font-synthesis-none

HTML:

```html
<div class="font-serif font-kerning-normal"><span>AVATAR</span></div>
<div class="font-serif font-kerning-none"><span>AVATAR</span></div>

<div class="font-roboto font-optical-auto">Rag 3</div>
<div class="font-roboto font-optical-none">Rag 3</div>

<div class="font-cursive font-bold font-italic">Thank you</div>
<div class="font-cursive font-bold font-italic font-synthesis-none">Thank you</div>
```

The same code block three times, indented with tab characters: the class decides how wide one tab is (2, 4 or 8 spaces).

#### tab-2, tab-4, tab-8 on a pre block

HTML:

```html
<!-- Each line is indented with real tab characters -->
<pre class="tab-2">{
  "id": 1,
  "tags": [
    "new"
  ]
}</pre>
<pre class="tab-4">…</pre>
<pre class="tab-8">…</pre>
```

## Browser support

Every class is a progressive enhancement: unsupported browsers ignore it and render the default typography.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-box`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box) | ✓ 133 | ✓ 133 | ✓ 154 | ✓ 18.2 | ✓ 118 | ✓ 133 | ✓ 154 | ✓ 18.2 | ✓ 29.0 | ✓ 88 |
| [`text-wrap-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style) | ✓ 130 | ✓ 130 | ✓ 124 | ✓ 17.5 | ✓ 115 | ✓ 130 | ✓ 124 | ✓ 17.5 | ✓ 28.0 | ✓ 86 |
| [`white-space-collapse`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space-collapse) | ✓ 114 | ✓ 114 | ✓ 124 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 124 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
| [`text-spacing-trim`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-spacing-trim) | ✓ 123 | ✓ 123 | ✕ | ✕ | ✓ 109 | ✓ 123 | ✕ | ✕ | ✓ 27.0 | ✓ 82 |
| [`text-autospace`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-autospace) | ✓ 140 | ✓ 140 | ✓ 145 | ✓ 18.4 | ✓ 124 | ✓ 140 | ✓ 145 | ✓ 18.4 | ✓ 30.0 | ✓ 92 |
| [`hanging-punctuation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation) | ✕ | ✕ | ✕ | ✓ 26.5 | ✕ | ✕ | ✕ | ✓ 26.5 | ✕ | ✕ |
| [`initial-letter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter) | ✓ 110 | ✓ 110 | ✕ | ◐ 9 | ✓ 96 | ✓ 110 | ✕ | ◐ 9 | ✓ 21.0 | ✓ 74 |
| [`text-emphasis`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis) | ✓ 99 (earlier ◐ -webkit- 25) | ✓ 99 (earlier ◐ -webkit- 79) | ✓ 46 | ✓ 7 (earlier ◐ -webkit- 7) | ✓ 85 (earlier ◐ -webkit- 15) | ✓ 99 (earlier ◐ -webkit- 25) | ✓ 46 | ✓ 7 (earlier ◐ -webkit- 7) | ✓ 18.0 (earlier ◐ -webkit- 1.5) | ✓ 68 (earlier ◐ -webkit- 14) |
| [`font-optical-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing) | ✓ 79 | ✓ 17 | ✓ 62 | ✓ 13.1 | ✓ 66 | ✓ 79 | ✓ 62 | ✓ 13.4 | ✓ 12.0 | ✓ 57 |
| [`font-kerning`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-kerning) | ✓ 33 | ✓ 79 | ✓ 32 | ✓ 9 (earlier ◐ -webkit- 6) | ✓ 20 | ✓ 33 | ✓ 32 | ✓ 9 (earlier ◐ -webkit- 6) | ✓ 2.0 | ✓ 20 |
| [`font-synthesis`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis) | ✓ 97 | ✓ 97 | ✓ 34 | ✓ 9 | ✓ 83 | ✓ 97 | ✓ 34 | ✓ 9 | ✓ 18.0 | ✓ 68 |
| [`font-palette`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-palette) | ✓ 101 | ✓ 101 | ✓ 107 | ✓ 15.4 | ✓ 87 | ✓ 101 | ✓ 107 | ✓ 15.4 | ✓ 19.0 | ✓ 70 |
| [`tab-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/tab-size) | ✓ 21 | ✓ 79 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 15 | ✓ 25 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 1.5 | ✓ 14 |
| `word-break: auto-phrase` | ✓ 119 | ✓ 119 | ✕ | ◷ Preview | ✓ 105 | ✓ 119 | ✕ | ✕ | ✓ 25.0 | ✓ 79 |

Notes:

- text-autospace, Chrome: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Edge: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Firefox: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Safari: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Opera: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Chrome Android: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Firefox Android: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Safari iOS: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Samsung Internet: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- text-autospace, Opera Android: The initial value is no-autospace instead of normal (see csswg-drafts issue #12386).
- initial-letter, Safari: with -webkit- prefix; See bug 229090 for the unprefixed property.
- initial-letter, Safari iOS: with -webkit- prefix; See bug 229090 for the unprefixed property.; Does not support decimal values. See bug 296785.
- word-break: auto-phrase, Chrome: In Chrome, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.
- word-break: auto-phrase, Edge: In Edge, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.
- word-break: auto-phrase, Opera: In Opera, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.
- word-break: auto-phrase, Chrome Android: In Chrome Android, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.
- word-break: auto-phrase, Samsung Internet: In Samsung Browser, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.
- word-break: auto-phrase, Opera Android: In Opera Android, this value affects text whose content language resolves to Japanese (ja) or Korean (ko). Japanese uses an ML-based phrase-breaking engine, while Korean uses ICU's non-ML phrase-breaking path. For other locales, it behaves as normal.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Modern typography utilities come from `_typography_modern.scss` in `src/scss/utilities/`. See [MDN: initial-letter](https://developer.mozilla.org/en-US/docs/Web/CSS/initial-letter) and [MDN: text-spacing-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/text-spacing-trim).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_typography_modern.scss` | .text-box-*, .text-stable, .whitespace-*, .text-spacing-trim-*, .text-autospace-*, .hanging-*, .initial-letter-*, .emphasis-*, .font-optical-*, .font-kerning-*, .tab-* |
| `src/scss/utilities/_typography_advanced.scss` | line-clamp, text-wrap, hyphens, text-overflow |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Advanced](./advanced.md) · [Line height](./line-height.md) · [Writing modes](../writing-modes/index.md)
