# Font Variants & Text Effects

Source: https://omniacss.eu/docs/typography/variants (version 0.19.12)

### Font Variants & Text Effects — what it does

OpenType features (small caps, ligatures, sub/superscript glyphs, emoji presentation), variable font axes, fallback-font tuning with `font-size-adjust`, hyphenation details, text stroke/fill effects, ruby annotations and MathML styles. Numeric variants are `.font-num-*` on the [Font Style](./font-style.md) page. See [MDN: font-variant](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant).

**When to use:** Small capitals in a title, or real superscript letters.

**Gotchas:** The font must contain the feature. If it does not, nothing changes.

### Caps, ligatures & position

Font features need a font that contains them; otherwise the browser synthesizes or ignores them.

| Class | CSS |
| --- | --- |
| `.font-caps-{normal\|small\|all-small\|petite\|all-petite\|unicase\|titling}` | font-variant-caps |
| `.font-lig-{normal\|none\|common\|no-common\|discretionary\|historical\|contextual}` | font-variant-ligatures |
| `.font-pos-{normal\|sub\|super}` | font-variant-position |
| `.font-east-{normal\|jis04\|simplified\|traditional\|full-width\|proportional\|ruby}` | font-variant-east-asian |
| `.font-emoji-{normal\|text\|emoji\|unicode}` | font-variant-emoji |
| `.font-alt-{normal\|historical}` | font-variant-alternates |
| `.font-variant-{normal\|none}` | font-variant |

#### font-caps-small, font-caps-all-small, font-lig-normal/none, font-emoji-text/emoji

HTML:

```html
<span class="font-caps-small font-2">Small Caps</span>
<span class="font-caps-all-small font-2">All Small</span>
<span class="font-fantasy font-lig-normal font-4">office flow</span>
<span class="font-fantasy font-lig-none font-4">office flow</span>
<span class="font-emoji-text font-2">☎ ✂ ♥</span>
<span class="font-emoji-emoji font-2">☎ ✂ ♥</span>
```

### Variable fonts & size adjust

`font-variation-settings` sets variable font axes directly — it only has effect with a **variable font** (the demo uses Roboto Flex, which OmniaCSS loads as a variable font with a weight axis from 100 to 1000). `font-size-adjust` keeps the x-height equal when a fallback font is used.

| Class | CSS |
| --- | --- |
| `.font-wght-{100…900}` | font-variation-settings: "wght" {n} |
| `.font-wdth-{75\|125}` | font-variation-settings: "wdth" {n} |
| `.font-slnt-n10` | font-variation-settings: "slnt" -10 |
| `.font-variation-normal` | font-variation-settings: normal |
| `.font-size-adjust-{none\|from-font\|0.5\|ex\|cap}` | font-size-adjust |
| `.font-synthesis-{weight\|style\|small-caps}-none` | font-synthesis-{part}: none |
| `.font-lang-normal` | font-language-override: normal |

#### font-wght-200, font-wght-500, font-wght-900

HTML:

```html
<div class="font-roboto font-3 font-wght-200">Omnia</div>
<div class="font-roboto font-3 font-wght-500">Omnia</div>
<div class="font-roboto font-3 font-wght-900">Omnia</div>
```

### Hyphenation, justify & wrap mode

Fine-tune hyphenation (use with `.hyphens-auto` and a `lang` attribute), justification and line wrapping.

| Class | CSS |
| --- | --- |
| `.hyphenate-char-{auto\|dash\|equals}` | hyphenate-character |
| `.hyphenate-limit-{auto\|6\|10}` | hyphenate-limit-chars: auto \| 6 3 2 \| 10 4 4 |
| `.text-justify-{auto\|none\|inter-word\|inter-character}` | text-justify |
| `.text-wrap-mode-{wrap\|nowrap}` | text-wrap-mode |
| `.text-combine-{none\|all}` | text-combine-upright (vertical text) |

Each row compares two classes. The hyphen tiles use `.hyphens-manual` with soft hyphens (`&shy;`), so they work in every browser. `.text-justify-inter-character` looks like `.text-justify-auto` in Chrome, and `.hyphenate-limit-*` only acts on words that `.hyphens-auto` splits, so those have no tile.

#### hyphenate-char, text-justify, text-wrap-mode, text-combine

HTML:

```html
<div lang="en" class="hyphens-manual hyphenate-char-auto">Inter&shy;national&shy;ization require&shy;ments</div>
<div lang="en" class="hyphens-manual hyphenate-char-equals">Inter&shy;national&shy;ization require&shy;ments</div>

<div class="text-justify text-justify-auto">Company 1 ships every order within 24 hours by mail.</div>
<div class="text-justify text-justify-none">Company 1 ships every order within 24 hours by mail.</div>

<div class="text-wrap-mode-wrap">Company 1 ships every order within 24 hours.</div>
<div class="overflow-hidden text-wrap-mode-nowrap">Company 1 ships every order within 24 hours.</div>

<div lang="ja" class="write-vertical-rl">営業<span class="text-combine-none">24</span>時間</div>
<div lang="ja" class="write-vertical-rl">営業<span class="text-combine-all">24</span>時間</div>
```

### Text effects & emphasis

Outline text with a stroke, make the fill transparent, and set the style and color of emphasis marks separately. Emphasis marks come from Chinese and Japanese typography (see [Text emphasis](./modern.md#text-emphasis)); they work on English text too.

| Class | CSS |
| --- | --- |
| `.text-stroke-{0\|1\|2}` | -webkit-text-stroke-width |
| `.text-stroke-{current\|white\|black}` | -webkit-text-stroke-color |
| `.text-fill-{transparent\|current}` | -webkit-text-fill-color |
| `.text-outline` | -webkit-text-stroke: 1px currentcolor; fill: transparent |
| `.emphasis-style-{filled\|open\|double-circle}` | text-emphasis-style |
| `.emphasis-color-{current\|red\|blue}` | text-emphasis-color |

#### text-outline, text-stroke-1 + text-stroke-black

HTML:

```html
<span class="text-outline font-3 font-bold text-vividblue-90 dark:text-dodgerblue">Outline</span>
<span class="text-stroke-1 text-stroke-black font-3 font-bold text-orange-95">Stroke</span>
<span class="emphasis-style-open emphasis-color-red font-2">Only today</span>
```

### Ruby & MathML

Ruby puts a small note above or below a word with `<ruby>` and `<rt>`. It comes from Chinese and Japanese, where the note shows how to read a character; in English you can use it for a pronunciation hint or a translation. The math classes switch a MathML formula between its large display size and the compact size used inside a line of text.

| Class | CSS |
| --- | --- |
| `.ruby-{over\|under\|inter-character}` | ruby-position |
| `.ruby-align-{start\|center\|space-between\|space-around}` | ruby-align |
| `.ruby-overhang-{auto\|none}` | ruby-overhang |
| `.math-{normal\|compact}` | math-style |
| `.math-depth-{auto\|0}` | math-depth: auto-add \| 0 |
| `.math-shift-{normal\|compact}` | math-shift |

#### ruby-over, ruby-under

HTML:

```html
<p>
  <ruby class="ruby-over">
    Leicester
    <rt>LES-ter</rt>
  </ruby>
</p>
<p>
  <ruby class="ruby-under">
    Danke
    <rt>thanks</rt>
  </ruby>
</p>

<!-- The original use: how to read Japanese characters -->
<p>
  <ruby lang="ja" class="ruby-over">
    漢
    <rt>kan</rt>
    字
    <rt>ji</rt>
  </ruby>
</p>
```

#### math-normal, math-compact

HTML:

```html
<p>
  <math class="math-normal"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>
</p>
<p>
  <math class="math-compact"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>
</p>
```

## Browser support

Unsupported font features are ignored and the default glyphs are shown.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-variant-caps`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-caps) | ✓ 52 | ✓ 79 | ✓ 34 | ✓ 9.1 | ✓ 39 | ✓ 52 | ✓ 34 | ✓ 9.3 | ✓ 6.0 | ✓ 41 |
| [`font-variant-ligatures`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures) | ✓ 34 (earlier ◐ -webkit- 31) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 34 | ✓ 9.1 (earlier ◐ -webkit- 7) | ✓ 21 (earlier ◐ -webkit- 18) | ✓ 34 (earlier ◐ -webkit- 31) | ✓ 34 | ✓ 9.3 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 2.0) | ✓ 21 (earlier ◐ -webkit- 18) |
| [`font-variant-position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position) | ✓ 117 | ✓ 117 | ✓ 34 | ✓ 9.1 | ✓ 103 | ✓ 117 | ✓ 34 | ✓ 9.3 | ✓ 24.0 | ✓ 78 |
| [`font-variant-emoji`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-emoji) | ✓ 131 | ✓ 131 | ✓ 141 | ◷ Preview | ✓ 116 | ✓ 131 | ✓ 141 | ⚑ 17.5 | ✓ 29.0 | ✓ 87 |
| [`font-variation-settings`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings) | ✓ 62 | ✓ 17 | ✓ 62 | ✓ 11 | ✓ 49 | ✓ 62 | ✓ 62 | ✓ 11 | ✓ 8.0 | ✓ 46 |
| [`font-size-adjust`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size-adjust) | ✓ 127 | ✓ 127 | ✓ 3 | ✓ 16.4 | ✓ 113 | ✓ 127 | ✓ 4 | ✓ 16.4 | ✓ 28.0 | ✓ 84 |
| [`hyphenate-character`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-character) | ✓ 106 (earlier ◐ -webkit- 6) | ✓ 106 (earlier ◐ -webkit- 79) | ✓ 98 | ✓ 17 (earlier ◐ -webkit- 5.1) | ✓ 92 (earlier ◐ -webkit- 15) | ✓ 106 (earlier ◐ -webkit- 18) | ✓ 98 | ✓ 17 (earlier ◐ -webkit- 5) | ✓ 20.0 (earlier ◐ -webkit- 1.0) | ✓ 72 (earlier ◐ -webkit- 14) |
| [`hyphenate-limit-chars`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars) | ✓ 109 | ✓ 109 | ✓ 137 | ✓ 27.3 | ✓ 95 | ✓ 109 | ✓ 137 | ✓ 27.3 | ✓ 21.0 | ✓ 74 |
| [`text-justify`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify) | ✓ 145 | ✓ 145 | ✓ 55 | ✕ | ✓ 129 | ✓ 145 | ✓ 55 | ✕ | ✓ 31.0 | ✓ 96 |
| [`-webkit-text-stroke`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-stroke) | ✓ 4 | ✓ 15 | ✓ 49 | ✓ 3 | ✓ 15 | ✓ 18 | ✓ 49 | ✓ 2 | ✓ 1.0 | ✓ 14 |
| [`ruby-position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 79) | ✓ 38 | ✓ 18.2 (earlier ◐ -webkit- 7) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 38 | ✓ 18.2 (earlier ◐ -webkit- 7) | ✓ 14.0 | ✓ 60 (earlier ◐ -webkit- 14) |
| [`ruby-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align) | ✓ 128 | ✓ 128 | ✓ 38 | ✓ 18.2 | ✓ 114 | ✓ 128 | ✓ 38 | ✓ 18.2 | ✓ 28.0 | ✓ 85 |
| [`math-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-style) | ✓ 109 | ✓ 109 | ✓ 117 | ✓ 14.1 | ✓ 95 | ✓ 109 | ✓ 117 | ✓ 14.5 | ✓ 21.0 | ✓ 74 |

Notes:

- font-variant-emoji, Safari iOS: behind flag CSS font-variant-emoji property
- font-variation-settings, Safari: Requires macOS 10.13 High Sierra or later.
- font-variation-settings, Safari iOS: Requires iOS 11 or later.
- font-size-adjust, Firefox: Before Firefox 40, font-size-adjust: 0 was incorrectly interpreted as font-size-adjust: none (bug 1144885).
- font-size-adjust, Firefox Android: Before Firefox for Android 40, font-size-adjust: 0 was incorrectly interpreted as font-size-adjust: none (bug 1144885).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_font_variants.scss`; numeric variants from `_fonts.scss`. See [MDN: font-variation-settings](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variation-settings) and [MDN: -webkit-text-stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-text-stroke).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_font_variants.scss` | font variants, variable axes, size-adjust, synthesis, hyphenation, text stroke/fill, emphasis, ruby, math |
| `src/scss/utilities/_fonts.scss` | .font-num-* (font-variant-numeric) |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Modern typography](./modern.md) · [Advanced](./advanced.md) · [Fonts](./fonts.md)
