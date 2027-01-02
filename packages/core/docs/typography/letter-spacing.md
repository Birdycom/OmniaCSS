# Letter Spacing

Source: https://omniacss.eu/docs/typography/letter-spacing (version 0.19.12)

Utilities for controlling the tracking (horizontal spacing) between characters.

### Letter Spacing — what it does

Adds or removes space between all letters. The value is in `em`, so it grows with the text.

**When to use:** Small labels in capitals (wider) and very large titles (tighter).

**Gotchas:** Do not use it on running text: words become harder to recognise.

| Class | letter-spacing |
| --- | --- |
| `.letterspacing-4` | -0.1em |
| `.letterspacing-3` | -0.075em |
| `.letterspacing-2` | -0.05em |
| `.letterspacing-1` | -0.025em |
| `.letterspacing-normal` | 0em |
| `.letterspacing-8` | 0.025em |
| `.letterspacing-7` | 0.05em |
| `.letterspacing-6` | 0.075em |
| `.letterspacing-5` | 0.1em |
| `.letterspacing-9` | 0.2em |

The numbers are not in order of width: `1` to `4` pull letters closer (4 is the tightest), `5` to `8` push them apart (8 is the smallest step), and `9` is the widest. The table and the demo are sorted from tight to wide.

### From tight to wide

The same words with every letter-spacing class. Tight spacing suits large headings; wide spacing suits short labels in capitals.

#### letterspacing-4 … letterspacing-9

HTML:

```html
<p class="letterspacing-4">Company 1 newsletter</p>
<p class="letterspacing-3">Company 1 newsletter</p>
<p class="letterspacing-2">Company 1 newsletter</p>
<p class="letterspacing-1">Company 1 newsletter</p>
<p class="letterspacing-normal">Company 1 newsletter</p>
<p class="letterspacing-8">Company 1 newsletter</p>
<p class="letterspacing-7">Company 1 newsletter</p>
<p class="letterspacing-6">Company 1 newsletter</p>
<p class="letterspacing-5">Company 1 newsletter</p>
<p class="letterspacing-9">Company 1 newsletter</p>
```

### Two common uses

A large heading with slightly tighter letters, and a small label in capitals with wider letters.

#### Heading and label

HTML:

```html
<p class="font-2.5 font-bold letterspacing-2">Spring sale</p>
<p class="font-0.8 font-semibold uppercase letterspacing-9">New arrivals</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`letter-spacing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_text.scss`. See [MDN: letter-spacing](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_text.scss` | Classes documented on the Letter Spacing page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Text Transform](./text-transform.md) · [Line Height](./line-height.md)
