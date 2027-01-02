# Text Decoration

Source: https://omniacss.eu/docs/typography/text-decoration (version 0.19.10)

Utilities for controlling the decoration (lines, styles, and thickness) of text.

### Text Decoration — what it does

Draws a line under, over or through the text. A second class sets the style of that line.

**When to use:** Links in running text, old prices, and words with a spelling mistake.

**Gotchas:** People take underlined text for a link. Use bold to stress a word.

| Class | CSS |
| --- | --- |
| `.underline` `.overline` `.line-through` | text-decoration-line: underline \| overline \| line-through |
| `.no-underline` | text-decoration-line: none |
| `.decoration-spelling-error` `.decoration-grammar-error` | text-decoration-line: spelling-error \| grammar-error (the line the browser itself draws under a mistake) |
| `.decoration-{solid\|double\|dotted\|dashed\|wavy}` | text-decoration-style |
| `.decoration-0` … `.decoration-5` | text-decoration-thickness: 0em … 0.5em (steps of 0.1em) |
| `.decoration-auto` | text-decoration-thickness: auto |
| `.decoration-{color}` | text-decoration-color (every palette color, e.g. `.decoration-red`) |
| `.decoration-{color}-{10…95}` | the same color at 10 … 95% opacity |
| `.underline-offset-1` … `.underline-offset-4` | text-underline-offset: -0.4em … -0.1em (line moves up, into the letters) |
| `.underline-offset-5` … `.underline-offset-9` | text-underline-offset: 0.1em … 0.5em (line moves down) |
| `.underline-offset-normal` | text-underline-offset: 0em |
| `.underline-{auto\|under\|left\|right}` | text-underline-position |
| `.decoration-skip-spaces-{all\|none}` | text-decoration-skip-spaces |
| `.decoration-inset-auto` | text-decoration-inset: auto |
| `.decoration-clone` `.decoration-slice` | box-decoration-break (how padding and borders behave when an inline element wraps) |

### Line

Pick where the line goes: under, over or through the text. `.no-underline` removes the underline that links get from the browser.

#### underline, overline, line-through, no-underline

HTML:

```html
<p class="underline">Company 1</p>
<p class="overline">Company 1</p>
<p class="line-through">€ 49.00</p>
<p><a class="no-underline" tabindex="0">Plain link</a></p>
```

### Skip ink: why a line can look broken

By default the browser leaves a small gap in an underline wherever a letter hangs below the line, such as g, j, p, q and y. That keeps links easy to read, but a wavy or thick line then looks broken. Compare the three tiles: the first skips, the second sets `text-decoration-skip-ink: none`, the third moves the line below the letters with `.underline-under`.

#### skip-ink auto vs none vs underline-under

HTML:

```html
<!-- Default: the line skips the letters that hang below it -->
<p class="underline decoration-2 decoration-vividblue">Shipping</p>

<!-- One continuous line (OmniaCSS has no class for this: set the property) -->
<p class="underline decoration-2 decoration-vividblue decoration-skip-ink-none">Shipping</p>

<!-- Or move the line below the letters -->
<p class="underline underline-under decoration-2 decoration-vividblue">Shipping</p>
```

### Style

Change the line itself: solid, double, dotted, dashed or wavy. The demo turns skipping off (on the wrapper; the property is inherited), so every line runs on under letters like g and y.

#### decoration-solid, double, dotted, dashed, wavy

HTML:

```html
<div class="decoration-skip-ink-none">
  <p class="underline decoration-solid decoration-1">Typography</p>
  <p class="underline decoration-double decoration-1">Typography</p>
  <p class="underline decoration-dotted decoration-1">Typography</p>
  <p class="underline decoration-dashed decoration-1">Typography</p>
  <p class="underline decoration-wavy decoration-1">Typography</p>
</div>
```

### Thickness

The number is the thickness in tenths of the font size: `.decoration-1` is 0.1em, `.decoration-3` is 0.3em. Because it is in em, the line grows with the text. `.decoration-auto` lets the font decide.

#### decoration-auto, decoration-1 … decoration-5

HTML:

```html
<p class="underline decoration-auto decoration-teal decoration-skip-ink-none">Quality</p>
<p class="underline decoration-1 decoration-teal decoration-skip-ink-none">Quality</p>
<p class="underline decoration-2 decoration-teal decoration-skip-ink-none">Quality</p>
<p class="underline decoration-3 decoration-teal decoration-skip-ink-none">Quality</p>
<p class="underline decoration-4 decoration-teal decoration-skip-ink-none">Quality</p>
<p class="underline decoration-5 decoration-teal decoration-skip-ink-none">Quality</p>
```

### Underline offset

Move the underline away from the text. Classes 5 to 9 push it down in steps of 0.1em; classes 1 to 4 are negative and pull it up into the letters, which is only useful for special effects.

#### underline-offset-normal, 5, 7, 9

HTML:

```html
<p class="underline underline-offset-normal decoration-1 decoration-orange">Pricing</p>
<p class="underline underline-offset-5 decoration-1 decoration-orange">Pricing</p>
<p class="underline underline-offset-7 decoration-1 decoration-orange">Pricing</p>
<p class="underline underline-offset-9 decoration-1 decoration-orange">Pricing</p>
```

### Color, and putting it together

Give the line its own color with `.decoration-{color}`. Two everyday uses: a red wavy line that marks a spelling mistake, and a link that only shows its line when you point at it. Hover the link to try it.

#### Spelling mark and hover link

HTML:

```html
<style>
  .td-noskip { text-decoration-skip-ink: none; }
</style>
<p class="td-noskip">
  Please
  <span class="underline decoration-wavy decoration-red decoration-1">recieve</span>
  the order.
</p>
<p>
  <a class="no-underline hover:underline focus-visible:underline decoration-2 decoration-vividblue underline-offset-6" tabindex="0">Contact Company 1</a>
</p>
```

## Browser support

All current browsers support these properties. `text-decoration-skip-spaces` and `text-decoration-inset` are newer; browsers without them simply draw the normal line.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-decoration-line`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line) | ✓ 57 | ✓ 79 | ✓ 36 | ✓ 12.1 (earlier ◐ -webkit- 8) | ✓ 44 | ✓ 57 | ✓ 36 | ✓ 12.2 (earlier ◐ -webkit- 8) | ✓ 7.0 | ✓ 43 |
| `text-decoration-line: spelling-error` | ✓ 121 | ✓ 121 | ✓ 137 | ✓ 26.2 | ✓ 107 | ✓ 121 | ✓ 137 | ✓ 26.2 | ✓ 25.0 | ✓ 81 |
| [`text-decoration-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style) | ✓ 57 | ✓ 79 | ✓ 36 | ✓ 12.1 (earlier ◐ -webkit- 8) | ✓ 44 | ✓ 57 | ✓ 36 | ✓ 12.2 (earlier ◐ -webkit- 8) | ✓ 7.0 | ✓ 43 |
| [`text-decoration-thickness`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness) | ✓ 89 | ✓ 89 | ✓ 70 | ✓ 12.1 | ✓ 75 | ✓ 89 | ✓ 79 | ✓ 12.2 | ✓ 15.0 | ✓ 63 |
| [`text-decoration-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-color) | ✓ 57 | ✓ 79 | ✓ 36 | ✓ 12.1 (earlier ◐ -webkit- 8) | ✓ 44 | ✓ 57 | ✓ 36 | ✓ 12.2 (earlier ◐ -webkit- 8) | ✓ 7.0 | ✓ 43 |
| [`text-underline-offset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset) | ✓ 87 | ✓ 87 | ✓ 70 | ✓ 12.1 | ✓ 73 | ✓ 87 | ✓ 79 | ✓ 12.2 | ✓ 14.0 | ✓ 62 |
| [`text-underline-position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position) | ✓ 33 | ✓ 12 | ✓ 74 | ✓ 12.1 (earlier ◐ -webkit- 9) | ✓ 20 | ✓ 33 | ✓ 79 | ✓ 12.2 (earlier ◐ -webkit- 9) | ✓ 2.0 | ✓ 20 |
| [`text-decoration-skip-ink`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink) | ✓ 64 | ✓ 79 | ✓ 70 | ✓ 15.4 | ✓ 50 | ✓ 64 | ✓ 79 | ✓ 15.4 | ✓ 9.0 | ✓ 46 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_text.scss`. See [MDN: text-decoration-line](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line), [MDN: text-decoration-style](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style), [MDN: text-decoration-thickness](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness), [MDN: text-decoration-color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-color).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | Classes documented on the Text Decoration page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Text Align](./text-align.md) · [Text Transform](./text-transform.md)
