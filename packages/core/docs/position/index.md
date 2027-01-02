# Position

Source: https://omniacss.eu/docs/position/ (version 0.19.10)

Utilities for controlling the placement and stacking order of elements.

The Position section places a box outside the normal flow: how it is positioned, how far from the edges, and which box paints on top. Below is every page of the section with a small live example; click a title to open the page.

[Position Types](./types.md)

A badge is `.absolute` inside a `.relative` card.

New**Product 1**The badge takes no space in the card.

[Inset](./inset.md)

How far a positioned box sits from the edges: `.top-0`, `.inset-x-0`, `.inset-1` …

.inset-x-0 .top-0

.bottom-0.5 .right-0.5

[Z-Index](./z-index.md)

Which box paints on top, from `.z-0` to `.z-50`, and why a z-index cannot escape its parent.

.z-30

.z-20

.z-10

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`z-index`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Technical details and SCSS source information.

| File | Contains |
| --- | --- |
| `_position.scss` | Position types and spatial insets |
| `_layering.scss` | Z-index and stacking context |
| `_layout_flow.scss` | Order and logical insets |
