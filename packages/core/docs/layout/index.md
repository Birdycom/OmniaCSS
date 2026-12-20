# Layout

Source: https://omniacss.eu/docs/layout/ (version 0.19.2)

Core utilities for controlling document flow, element display, and layering.

The Layout section covers how boxes are displayed, how they flow, how they stack and what happens when content does not fit. Below is every page of the section with a small live example of what it does; click a title to open the page.

[Display](./display.md)

`.block`, `.inline-block`, `.none`, `.contents`, `.flow-root`.

Text .inline-block stays in the line of text..block takes its own line

[Box Sizing](./box-sizing.md)

Padding in the width or not: `.box-border`, `.box-content`.

.box-border: 9rem

.box-content: wider

[Document Flow](./flow.md)

Floats and columns: `.float-start`, `.columns-2`.

The text flows around the green box, which floats to the start.

[Layering](./layering.md)

Which box paints on top: `.z-0` to `.z-50` and `.isolate`.

.z-30

.z-20

.z-10

[Overflow](./overflow.md)

Content that does not fit: `.overflow-hidden`, `.overflow-y-auto`.

Order 1 · Customer 1  
Order 2 · Customer 2  
Order 3 · Customer 3  
Order 4 · Customer 4  
Order 5 · Customer 5  
Order 6 · Customer 6

[Backgrounds](./backgrounds.md)

Background images: repeat, position, size, clip, origin.

[Layout Extras](./extras.md)

Inset, logical sizes, grid areas, zoom, masks and more.

.absolute .inset-0.5

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`table-layout`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout) | ✓ 14 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 10.1 |
| [`background`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`background-clip`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip) | ✓ 1 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 (earlier ◐ -webkit- 15) | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 11 (earlier ◐ -webkit- 14) |
| [`box-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing) | ✓ 10 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 5.1 (earlier ◐ -webkit- 3) | ✓ 7 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 6 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 14 (earlier ◐ -webkit- 14) |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`min-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 7.0 | ✓ 43 |
| `display: flow-root` | ✓ 58 | ✓ 79 | ✓ 53 | ✓ 13 | ✓ 45 | ✓ 58 | ✓ 53 | ✓ 13 | ✓ 7.0 | ✓ 43 |
| [`visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`isolation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation) | ✓ 41 | ✓ 79 | ✓ 36 | ✓ 8 | ✓ 28 | ✓ 41 | ✓ 36 | ✓ 8 | ✓ 4.0 | ✓ 28 |
| [`overflow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`overflow-clip-margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin) | ◐ 90 | ◐ 90 | ✓ 102 | ✕ | ◐ 76 | ◐ 90 | ✓ 102 | ✕ | ◐ 15.0 | ◐ 64 |

Notes:

- box-sizing, Chrome: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Chrome Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Samsung Internet: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Opera Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- overflow, Firefox: After Firefox 3.6, the overflow property is correctly applied to table group elements (<thead>, <tbody>, <tfoot>).
- overflow-clip-margin, Chrome: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Edge: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Chrome Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Samsung Internet: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.
- overflow-clip-margin, Opera Android: partial implementation; Only works when both axes are using overflow: clip. See bug 40235584.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.13 (2026-12-10).

## Source & Further Reading

Technical details and SCSS source information.

| File | Contains |
| --- | --- |
| `_display.scss` | Display and box-sizing |
| `_overflow.scss` | Overflow controls |
| `_layering.scss` | Z-index and layering |
| `_layout_flow.scss` | Flow, floats, and columns |
| `_backgrounds.scss` | Background properties |
