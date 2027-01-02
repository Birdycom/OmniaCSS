# Line Height

Source: https://omniacss.eu/docs/typography/line-height (version 0.19.11)

Utilities for controlling the vertical spacing between lines of text.

### Line Height — what it does

The height of one line of text, and so the space between the lines. A number without a unit is a multiple of the font size.

**When to use:** Loose for running text, tight for large titles.

**Gotchas:** The fixed heights in rem do not grow with the text, so large letters can overlap.

| Class | line-height |
| --- | --- |
| `.lineheight-none` | 1 (grows with the font size) |
| `.lineheight-tight` | 1.25 (grows with the font size) |
| `.lineheight-snug` | 1.375 (grows with the font size) |
| `.lineheight-normal` | normal (grows with the font size) |
| `.lineheight-relaxed` | 1.625 (grows with the font size) |
| `.lineheight-loose` | 2 (grows with the font size) |
| `.lineheight-0.6` | 0.625rem (fixed) |
| `.lineheight-0.7` | 0.75rem (fixed) |
| `.lineheight-0.8` | 0.875rem (fixed) |
| `.lineheight-1` | 1rem (fixed) |
| `.lineheight-1.1` | 1.125rem (fixed) |
| `.lineheight-1.2` | 1.25rem (fixed) |
| `.lineheight-1.5` | 1.5rem (fixed) |
| `.lineheight-1.7` | 1.75rem (fixed) |
| `.lineheight-1.8` | 1.875rem (fixed) |
| `.lineheight-2` | 2rem (fixed) |
| `.lineheight-2.5` | 2.5rem (fixed) |

### Relative line heights

These classes multiply the font size, so the spacing stays right when the text gets bigger or smaller. Read the same paragraph in each tile, from the closest lines to the widest: tight lines feel crowded, loose lines feel airy. For body text, `.lineheight-relaxed` or a value near 1.5 reads best.

#### lineheight-none, tight, snug, normal, relaxed, loose

HTML:

```html
<p class="lineheight-none">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
<p class="lineheight-tight">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
<p class="lineheight-snug">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
<p class="lineheight-normal">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
<p class="lineheight-relaxed">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
<p class="lineheight-loose">Company 1 ships every order within 24 hours. You get an e-mail with a tracking link as soon as your parcel leaves our warehouse.</p>
```

### Fixed line heights

The numbered classes set a fixed height in rem, whatever the font size. Use them to line up text with icons or form fields. Watch out: a fixed height that is smaller than the font makes lines overlap. All three tiles use 2rem text: 1.5rem lines overlap, 2rem lines touch, 2.5rem lines read well.

#### lineheight-1.5, lineheight-2 and lineheight-2.5 on 2rem text

HTML:

```html
<p class="font-2 lineheight-1.5">Free delivery on every order</p>  <!-- lines overlap -->
<p class="font-2 lineheight-2">Free delivery on every order</p>    <!-- lines touch -->
<p class="font-2 lineheight-2.5">Free delivery on every order</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`line-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_text.scss`. See [MDN: line-height](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | Classes documented on the Line Height page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Letter Spacing](./letter-spacing.md) · [Advanced](./advanced.md)
