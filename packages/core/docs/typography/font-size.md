# Font Size

Source: https://omniacss.eu/docs/typography/font-size (version 0.19.12)

Utilities for setting the font size of an element using rem-based mapping.

### Font Size — what it does

The number is the size in rem: `.font-2` is 2rem, twice the normal text size.

**When to use:** Titles, labels and small print.

**Gotchas:** Below 0.8rem text becomes hard to read. Do not use a size to make something look like a heading: use the heading element.

| Class | Value | px (at a 16px root) |
| --- | --- | --- |
| `.font-0.6` | 0.625rem | 10px |
| `.font-0.7` | 0.75rem | 12px |
| `.font-0.8` | 0.875rem | 14px |
| `.font-1` | 1rem | 16px |
| `.font-1.1` | 1.125rem | 18px |
| `.font-1.2` | 1.25rem | 20px |
| `.font-1.5` | 1.5rem | 24px |
| `.font-1.7` | 1.75rem | 28px |
| `.font-1.8` | 1.875rem | 30px |
| `.font-2` | 2rem | 32px |
| `.font-2.5` | 2.5rem | 40px |
| `.font-3` | 3rem | 48px |
| `.font-4` | 4rem | 64px |
| `.font-5` | 5rem | 80px |
| `.font-6` | 6rem | 96px |
| `.font-7` | 7rem | 112px |
| `.font-8` | 8rem | 128px |

In HTML you write the class without the backslash: `class="font-1.5"`. The backslash (`.font-1\.5`) is only needed in a CSS selector.

### The scale

The same words at eight sizes, from a small caption to a large display heading. The label shows the class and the size in pixels.

#### font-0.7 … font-4

HTML:

```html
<style>
  .ty-lbl { justify-self: start; padding: 0px; background: none; font-size: 0.82rem; color: var(--oc-muted-foreground); overflow-wrap: anywhere; }
</style>
<code class="ty-lbl">.font-0.7 · 12px</code>
<p class="font-0.7">Order 1</p>
<code class="ty-lbl">.font-0.8 · 14px</code>
<p class="font-0.8">Order 1</p>
<code class="ty-lbl">.font-1 · 16px</code>
<p class="font-1">Order 1</p>
<code class="ty-lbl">.font-1.2 · 20px</code>
<p class="font-1.2">Order 1</p>
<code class="ty-lbl">.font-1.5 · 24px</code>
<p class="font-1.5">Order 1</p>
<code class="ty-lbl">.font-2 · 32px</code>
<p class="font-2">Order 1</p>
<code class="ty-lbl">.font-3 · 48px</code>
<p class="font-3">Order 1</p>
<code class="ty-lbl">.font-4 · 64px</code>
<p class="font-4">Order 1</p>
```

### Sizes in a real block

A heading, a text and a caption: three sizes that work well together.

#### Heading, body and caption

HTML:

```html
<style>
  .ty-note { margin: 0.35rem 0px 0px; font-size: 0.8rem; line-height: 1.45; color: var(--oc-muted-foreground); }
</style>
<p class="font-2 font-bold">Spring sale at Company 1</p>
<p class="font-1.1 max-inline-size-2xl">All products are 20% off until the end of the month. Orders ship within 24 hours.</p>
<p class="font-0.8 ty-note">Posted by Customer 1 · 3 min read</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_fonts.scss`. See [MDN: font-size](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_fonts.scss` | Classes documented on the Font Size page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Loading Fonts](./fonts.md) · [Font Weight](./font-weight.md)
