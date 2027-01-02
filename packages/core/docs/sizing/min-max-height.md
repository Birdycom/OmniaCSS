# Min/Max Height

Source: https://omniacss.eu/docs/sizing/min-max-height (version 0.19.12)

Set a floor or a ceiling for the height of an element.

### Min/Max Height — what it does

`min-height` reserves space (cards that should align, full-height pages) while still letting content grow; `max-height` caps the box and, together with `overflow-auto`, creates a scroll area. Avoid fixed heights for text: they overflow when users enlarge fonts. `.min-h-screen` is `100vh`; on mobile prefer `.min-h-dvh`. A percentage `max-height` needs a parent with a definite height. See [MDN: min-height](https://developer.mozilla.org/en-US/docs/Web/CSS/min-height) and [MDN: max-height](https://developer.mozilla.org/en-US/docs/Web/CSS/max-height).

**When to use:** A card with a minimum height, or a list that scrolls after a certain height.

**Gotchas:** Content runs out of a `max-height` unless you add `.overflow-auto`.

### Common Utilities

The numbered classes use the padding scale (since 0.19.1, before: quarter steps): `.min-h-{n}` and `.max-h-{n}` are `n` rem, so `.min-h-8` is 8rem (128px) and `.max-h-12` is 12rem (192px).

| Class | Value |
| --- | --- |
| `.min-h-0` | 0px |
| `.min-h-full` | 100% |
| `.min-h-screen` | 100vh |
| `.min-h-dvh` | 100dvh |
| `.max-h-full` | 100% |
| `.max-h-screen` | 100vh |
| `.max-h-dvh` | 100dvh |
| `.min-h-8` / `.max-h-8` | 8rem (128px) |
| `.max-h-6` | 6rem (96px) |
| `.min-h-1 … .min-h-24`, `.max-h-1 … .max-h-24` | 1rem … 24rem (n × 0.25rem) |
| `.max-h-none` | none |

### Feel the limits

This box has `.min-h-8` and `.max-h-12`. Drag its bottom-right corner up and down: it stops at the first dashed line (8rem) and at the second one (12rem), however far you pull.

#### Drag the box between its min and max height

HTML:

```html
<!-- Drag the bottom edge: the box stops at 8rem and at 12rem -->
<style>
  .sz-fill { box-sizing: border-box; display: grid; place-items: center; padding: 0.3rem 0.5rem; border-radius: 4px; background: var(--sz-c); color: var(--color-white-50); font-size: 0.75rem; font-weight: 600; line-height: 1.3; text-align: center; }
</style>
<span>min-h-8 = 8rem</span>
<span>max-h-12 = 12rem</span>
<div class="min-h-8 max-h-12 overflow-auto resize-y sz-fill align-start inline-size-cap-22 block-size-10 max-inline-full">
  Drag the bottom-right corner
  <br>
  <span>Height between 8rem and 12rem</span>
</div>
```

### Constraint Demos

The dashed line in each tile is 8rem from the top. A min-height is a floor: short content still reaches the line, long content grows past it. A max-height is a ceiling: the box stops at the line and the rest scrolls or is cut off.

#### min-height and max-height with short and long content

HTML:

```html
<style>
  .sz-fill { box-sizing: border-box; display: grid; place-items: center; padding: 0.3rem 0.5rem; border-radius: 4px; background: var(--sz-c); color: var(--color-white-50); font-size: 0.75rem; font-weight: 600; line-height: 1.3; text-align: center; }
</style>
<span>8rem</span>
<div class="min-h-8 sz-fill">Short content</div>
<span>8rem</span>
<div class="min-h-8 sz-fill">Long content. Customer 1 ordered Product 1 and Product 2 on Monday. The order was delivered on Thursday. Customer 1 paid the invoice the same week and asked for Product 3. This text needs more than 8rem, so the box grows past the line.</div>
<span>8rem</span>
<div class="max-h-8 overflow-auto sz-fill" tabindex="0">Scroll me. Customer 1 ordered Product 1 and Product 2 on Monday. The order was packed on Tuesday, sent on Wednesday and delivered on Thursday. The invoice was paid within thirty days. The box stops at 8rem and the rest of this text scrolls inside it.</div>
<span>8rem</span>
<div class="max-h-8 overflow-hidden sz-fill">Clipped. Customer 1 ordered Product 1 and Product 2 on Monday. The order was packed on Tuesday, sent on Wednesday and delivered on Thursday. The invoice was paid within thirty days. The box stops at 8rem and the rest of this text is cut off.</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`min-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height) | ✓ 1 | ✓ 12 | ✓ 3 | ✓ 1.3 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`max-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.3 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

Notes:

- min-height, Firefox: CSS 2.1 leaves the behavior of min-height with table undefined. Firefox supports applying min-height to table elements.
- min-height, Opera: CSS 2.1 leaves the behavior of min-height with table undefined. Opera supports applying min-height to table elements.
- min-height, Firefox Android: CSS 2.1 leaves the behavior of min-height with table undefined. Firefox for Android supports applying min-height to table elements.
- max-height, Firefox: CSS 2.1 leaves the behavior of max-height with table undefined. Firefox supports applying max-height to table elements.
- max-height, Opera: CSS 2.1 leaves the behavior of max-height with table undefined. Opera supports applying max-height to table elements.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_sizing.scss`. See [MDN: min-height](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height), [MDN: max-height](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing.scss` | Classes documented on the Min/Max Height page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Min/Max Width](./min-max-width.md) · [Container](./container.md)
