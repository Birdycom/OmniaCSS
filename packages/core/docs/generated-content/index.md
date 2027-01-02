# Generated Content

Source: https://omniacss.eu/docs/generated-content/ (version 0.19.12)

### Generated Content — what it does

Insert content with `::before`/`::after` and choose the quotation marks used by `<q>` and `open-quote`/`close-quote`. Counters are documented on the [Lists & Counters](../lists/index.md) page. See [MDN: content](https://developer.mozilla.org/en-US/docs/Web/CSS/content).

**When to use:** Quotation marks, a small arrow behind a link, or a counter in front of a title.

**Gotchas:** A screen reader can read generated text or skip it, and nobody can select it. Keep real content in the HTML.

### Content

Content helpers for the pseudo-elements. `.content-attr` prints the value of the `data-oc-content` attribute. **What:** `content` fills `::before` and `::after` with text, an attribute value, a counter or an image. **When:** small decorations, labels taken from `data-*` attributes (tooltips without extra markup), icons from masks. **Gotchas:** generated text is not selectable, may be read by screen readers and cannot be translated by the page, so never put essential information there; a pseudo-element only renders when `content` is set (even `""`). More: [MDN: content](https://developer.mozilla.org/en-US/docs/Web/CSS/content).

| Class | CSS |
| --- | --- |
| `.content-none` | ::before, ::after { content: none } |
| `.content-empty` | ::before, ::after { content: "" } |
| `.content-open-quote` | ::before { content: open-quote } |
| `.content-close-quote` | ::after { content: close-quote } |
| `.content-attr` | ::before { content: attr(data-oc-content) } |

#### content-attr

HTML:

```html
<!-- the text before "Featured", "Just added" and "Sale" comes from the attribute -->
<strong>Product 1</strong>
<span class="content-attr font-semibold p-inline-0.8 p-block-0.3 round-full text-white bg-orange-95 justify-self-start" data-oc-content="★ ">Featured</span>
<strong>Product 2</strong>
<span class="content-attr font-semibold p-inline-0.8 p-block-0.3 round-full text-white bg-vividblue-90 justify-self-start" data-oc-content="New · ">Just added</span>
<strong>Product 3</strong>
<span class="content-attr font-semibold p-inline-0.8 p-block-0.3 round-full text-white bg-red-70 justify-self-start" data-oc-content="−20% · ">Sale</span>
```

### Quotes

Quotation marks for `<q>` and nested quotes (outer pair, inner pair). **What:** `quotes` defines the outer and inner pair that `<q>` and `open-quote` / `close-quote` use. **Gotcha:** the browser picks quotes from the `lang` attribute by default, so set `lang` correctly first and override only when the design demands a house style. More: [MDN: quotes](https://developer.mozilla.org/en-US/docs/Web/CSS/quotes).

| Class | CSS |
| --- | --- |
| `.quotes-none` | quotes: none |
| `.quotes-auto` | quotes: auto |
| `.quotes-english` | quotes: “ ” ‘ ’ |
| `.quotes-french` | quotes: « » ‹ › |
| `.quotes-german` | quotes: „ “ ‚ ‘ |

#### quotes-english, quotes-french, quotes-german

HTML:

```html
<!-- the q element adds the marks; the class picks which ones, also for the nested quote -->
<div class="quotes-english"><q>Customer 1 said: <q>it arrived a day early</q>.</q></div>
<div class="quotes-french"><q>Customer 1 said: <q>it arrived a day early</q>.</q></div>
<div class="quotes-german"><q>Customer 1 said: <q>it arrived a day early</q>.</q></div>
```

Four ways to control quotation marks. The first tile puts marks around a plain `div` (no `<q>`) with the content classes. The other three use a `<q>` element. `.content-empty` has no tile: it gives `::before` and `::after` an empty text so you can style them as shapes, and shows nothing on its own.

#### content-open-quote, content-close-quote, quotes-none, quotes-auto, content-none

HTML:

```html
<div class="quotes-english content-open-quote content-close-quote">The bag is sturdy and it arrived a day early.</div>
<q class="quotes-none">it arrived a day early</q>
<q class="quotes-auto" lang="fr">it arrived a day early</q>
<q class="content-none">it arrived a day early</q>
```

## Browser support

Content and quotes are broadly supported.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`quotes`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes) | ✓ 11 | ✓ 12 | ✓ 1.5 | ✓ 9 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 9 | ✓ 1.0 | ✓ 14 |
| [`attr()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Content and quotes utilities come from `_typography_advanced.scss` in `src/scss/utilities/`. See [MDN: quotes](https://developer.mozilla.org/en-US/docs/Web/CSS/quotes).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_typography_advanced.scss` | .content-*, .quotes-*, .counter-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Lists & Counters](../lists/index.md) · [Typography](../typography/index.md) · [Fragmentation](../fragmentation/index.md)
