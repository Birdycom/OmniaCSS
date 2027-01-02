# Sizing

Source: https://omniacss.eu/docs/sizing/ (version 0.19.12)

Utilities for controlling the width, height, and box constraints of elements.

The Sizing module provides a comprehensive set of utilities for defining dimensions using rem-based scales, percentages, viewport units, and content-fit keywords. Below is every page of this section with a small live example. Click a title to open the page.

Hatched = empty space in the parent

[Width](./width.md)

`.w-perc-1/4`, `.w-perc-1/2` and `.w-full`: a share of the parent width.

1/4

1/2

full

[Height](./height.md)

`.h-2` and `.h-4` are 2rem and 4rem; `.h-full` fills the parent height.

h-2

h-4

h-full

[Icon Size](./size-icon.md)

`.size-1.5`, `.size-2.5` and `.size-4` set width and height at once: a square.

6

10

16

[Min/Max Width](./min-max-width.md)

`.min-w-6` keeps the second OK at least 6rem wide.

OK

OK

[Min/Max Height](./min-max-height.md)

`.min-h-6` makes the second box at least 6rem high.

Short

Short

[Aspect Ratio](./aspect.md)

Both `.w-6`, different shape: `.aspect-16` is 16 : 9, `.aspect-1` is a square.

16 : 9

1 : 1

[Container](./container.md)

`.container` centres the content and caps its width.

.container

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`container-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| `height: fit-content` | ✓ 46 | ✓ 79 | ✓ 94 (earlier ◐ -moz- 41) | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 33 | ✓ 46 | ✓ 94 (earlier ◐ -moz- 41) | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 5.0 | ✓ 33 |
| [`min-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height) | ✓ 1 | ✓ 12 | ✓ 3 | ✓ 1.3 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`max-height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.3 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`min-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`max-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`width: fit-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content) | ✓ 46 (earlier ◐ -webkit- 22) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 94 (earlier ◐ -moz- 3) | ✓ 11 (earlier ◐ -webkit- 7) | ✓ 33 (earlier ◐ -webkit- 15) | ✓ 46 (earlier ◐ -webkit- 25) | ✓ 94 (earlier ◐ -moz- 4) | ✓ 11 (earlier ◐ -webkit- 7) | ✓ 5.0 (earlier ◐ -webkit- 1.5) | ✓ 33 (earlier ◐ -webkit- 14) |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

Notes:

- min-height, Firefox: CSS 2.1 leaves the behavior of min-height with table undefined. Firefox supports applying min-height to table elements.
- min-height, Opera: CSS 2.1 leaves the behavior of min-height with table undefined. Opera supports applying min-height to table elements.
- min-height, Firefox Android: CSS 2.1 leaves the behavior of min-height with table undefined. Firefox for Android supports applying min-height to table elements.
- max-height, Firefox: CSS 2.1 leaves the behavior of max-height with table undefined. Firefox supports applying max-height to table elements.
- max-height, Opera: CSS 2.1 leaves the behavior of max-height with table undefined. Opera supports applying max-height to table elements.
- min-width, Firefox: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox supports applying min-width to table elements.
- min-width, Opera: CSS 2.1 leaves the behavior of min-width with table undefined. Opera supports applying min-width to table elements.
- min-width, Firefox Android: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox for Android supports applying min-width to table elements.
- max-width, Firefox: CSS 2.1 leaves the behavior of max-width with table undefined. Firefox supports applying max-width to table elements.
- max-width, Opera: CSS 2.1 leaves the behavior of max-width with table undefined. Opera supports applying max-width to table elements.
- max-width, Firefox Android: CSS 2.1 leaves the behavior of max-width with table undefined. Firefox for Android supports applying max-width to table elements.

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
| `_sizing.scss` | Width, height, and fixed square sizes |
| `_aspect.scss` | Aspect ratio utilities |
| `_container.scss` | Responsive container constraints |
