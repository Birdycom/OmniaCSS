# Layout Flow

Source: https://omniacss.eu/docs/layout/flow (version 0.19.11)

Utilities for controlling Floats, Object Fit, Order, and Multi-column layouts.

### Layout Flow — what it does

Floats take an element out of the normal flow and push it to one side so text wraps around it; multi-column utilities flow content into newspaper-style columns.

**When to use:** Images inside articles and long text that should be read in columns. For page layout use flex or grid instead.

**Gotchas:** Floats do not give the parent height (use `.flow-root`), `.float-start/-end` follow the writing direction while `.float-left/-right` do not, and columns balance their height so very short content can look uneven. See [MDN: float](https://developer.mozilla.org/en-US/docs/Web/CSS/float) and [MDN: columns](https://developer.mozilla.org/en-US/docs/Web/CSS/columns).

### Floats

| Class | Value |
| --- | --- |
| `.float-start` | inline-start |
| `.float-end` | inline-end |
| `.float-left` | left |
| `.float-right` | right |
| `.float-none` | none |

### Multi-Columns

| Class | Value |
| --- | --- |
| `.columns-1` to `.columns-6` | 1 to 6 columns |
| `.columns-auto` | auto |
| `.columns-xs` | 20rem |
| `.columns-sm` | 24rem |
| `.columns-md` | 28rem |

### Floats: start, end, left, right, none

Compare the five float classes with the same box and text. `.float-none` keeps the box in the normal flow above the text.

#### All float values

HTML:

```html
<!-- The same box and text five times; only the float class changes -->
<div class="flow-root">
  <div class="float-start">.float-start</div>
  Floats are handy to put a small picture next to a text. The text wraps around the box and returns to the full width below it.
</div>
<div class="flow-root"><div class="float-end">.float-end</div>Floats are handy to put …</div>
<div class="flow-root"><div class="float-left">.float-left</div>Floats are handy to put …</div>
<div class="flow-root"><div class="float-right">.float-right</div>Floats are handy to put …</div>
<div class="flow-root"><div class="float-none">.float-none</div>Floats are handy to put …</div>
<!-- Box in this demo: 5.5rem × 4rem, 12px space towards the text -->
```

### Columns: 1 to 6, and by minimum width

`.columns-{n}` asks for exactly _n_ columns; `.columns-xs/sm/md` ask for columns of at least 20, 24 or 28rem and let the browser decide how many fit, which is naturally responsive. `.columns-auto` sets the count back to `auto`: without a column width that is one column, so it looks like `.columns-1` and has no example of its own; use it to undo a count at a breakpoint, for example `md:columns-auto`.

The same text with a different number of columns. The vertical line between the columns is a `column-rule`, added here only to make the columns easy to see.

#### columns-1 … columns-6

HTML:

```html
<!-- The same text five times; only the columns class changes -->
<div class="columns-1">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>
<div class="columns-2">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>
<div class="columns-3">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>
<div class="columns-4">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>
<div class="columns-6">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>

<!-- The line between the columns is only for this demo:
     .demo-cols { column-gap: 1.5rem; column-rule: 2px solid var(--oc-border-strong); } -->
```

Here you set the smallest column width, not the number. Make the window narrower: the columns drop one by one when they no longer fit.

#### columns-xs, columns-sm, columns-md (resize the window)

HTML:

```html
<div class="columns-xs">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>  <!-- columns of at least 20rem -->
<div class="columns-sm">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>  <!-- at least 24rem -->
<div class="columns-md">Multi-column layout pours one text into several columns, like a newspaper. The text runs down the first column and continues at the top of the next one. The browser balances the columns so they end at about the same height. Use it for long lists, footers and short articles; for page layout use grid instead.</div>  <!-- at least 28rem -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: flow-root` | ✓ 58 | ✓ 79 | ✓ 53 | ✓ 13 | ✓ 45 | ✓ 58 | ✓ 53 | ✓ 13 | ✓ 7.0 | ✓ 43 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_layout_flow.scss`.

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_layout_flow.scss` | Classes documented on the Layout Flow page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Backgrounds](./backgrounds.md) · [Layout Extras](./extras.md)
