# Borders Utilities

Source: https://omniacss.eu/docs/borders/ (version 0.19.12)

This page documents all OmniaCSS utilities for **borders**, **border-radius**, **outlines**, and **corner shape**. Use the left sidebar to jump to a section. In each section you get a short explanation, the available CSS classes with their output, and live demos. Combine classes (e.g. `.border-2` + `.border-solid` + `.border-dodgerblue-50` + `.round-4`) to style boxes, cards, buttons, and focus rings. Border and outline colors use the same palette as [Colors](../colors/index.md).

## Sections

Every page of this section with a small live example of what it does. Click a title to open the page.

[Border-radius](./border-radius.md)

Round corners: `.round-none` … `.round-12`, `.round-full`.

`.round-none`

`.round-6`

`.round-12`

[Border-width](./border-width.md)

How thick: `.border` … `.border-12`, per side and dividers.

`.border`

`.border-2`

`.border-6`

[Border-style](./border-style.md)

The line: `.border-solid`, `.border-dashed`, `.border-dotted`, `.border-double` …

`.border-dashed`

`.border-dotted`

`.border-double`

[Border-color](./border-color.md)

Every palette color, plus `.border-current` and `.border-transparent`.

`.border-crimson-50`

`.border-teal-50`

`.border-purple-40`

[Outline-width](./outline-width.md)

A line outside the box that takes no space: `.outline-1` … `.outline-12`.

`.outline-1`

`.outline-3`

`.outline-6`

[Outline-style](./outline-style.md)

The outline line: `.outline-solid`, `.outline-dashed`, `.outline-dotted` …

`.outline-solid`

`.outline-dashed`

`.outline-dotted`

[Outline-color](./outline-color.md)

Every palette color for the outline, plus `.outline-current`.

`.outline-red-60`

`.outline-teal-50`

`.outline-indigo-40`

[Outline-offset](./outline-offset.md)

The gap between the box and its outline: `.outline-offset-none` … `.outline-offset-8`.

`.outline-offset-none`

`.outline-offset-2`

`.outline-offset-4`

[Focus Ring](./outline-focus-ring.md)

A clear ring for keyboard users with `focus-visible:outline-*`. Press Tab to reach the button.

[Border Sides & Images](./sides-images.md)

One side at a time, logical sides, single corners and border images.

`.border-t-dashed`

`.border-image-*`

[Corner Shape](./corner-shape.md)

Other corner shapes for a radius: `.corner-scoop`, `.corner-bevel`, `.corner-notch` … (newest browsers).

`.corner-scoop`

`.corner-bevel`

`.corner-notch`

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |
| [`border-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`outline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline) | ✓ 94 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 80 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 1.0 | ✓ 10.1 |
| [`corner-shape`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape) | ✓ 139 | ✓ 139 | ◷ Preview | ✓ 27.3 | ✓ 123 | ✓ 139 | ✕ | ✓ 27.3 | ✓ 30.0 | ✓ 91 |
| [`border-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`border-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 10.1 |
| [`border-bottom-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`outline-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`outline-offset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset) | ✓ 1 | ✓ 15 | ✓ 1.5 | ✓ 1.2 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`outline-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-style) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`outline-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`border-top-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-style) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`border-inline-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start) | ✓ 69 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |

Notes:

- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-style, Firefox: Before Firefox 50, border styles of rounded corners were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-style, Firefox Android: Before Firefox for Android 50, border styles of rounded corners were always rendered as if border-style was solid. This has been fixed in Firefox for Android 50.
- outline-offset, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-offset, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.
- outline-style, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-style, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.
- border-top-style, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-top-style was solid. This has been fixed in Firefox 50.
- border-top-style, Firefox Android: Before Firefox for Android 50, border styles of rounded corners (with border-radius) were always rendered as if border-top-style was solid. This has been fixed in Firefox for Android 50.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

All utilities in this section are generated from `src/scss/utilities/_borders_outlines.scss` and `src/scss/utilities/_corner_shape.scss`. Variable maps live in `src/scss/variables/_variables_layout.scss`: `$roundsizes`, `$bordersizes`, `$dividersizes`, `$borderstyles`, `$bordercolors`, `$outlinesizes`, `$outlineoffsets`, `$outlinestyles`, `$outlinecolors`. Border and outline palette colors are generated in `_borders_outlines.scss` from the same color maps as [Colors](../colors/index.md). Each subpage has a page-specific Source & Further reading block at the bottom.

### SCSS source files

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | border-radius, border-width, divider, border-style, border-color, outline-width, outline-offset, outline-style, outline-color (uses maps from `_variables_layout.scss` and color palette). |
| `src/scss/utilities/_corner_shape.scss` | corner-shape: `.corner-round`, `.corner-scoop`, `.corner-bevel`, `.corner-notch`, `.corner-square`, `.corner-squircle`. Experimental; combine with `border-radius` (e.g. `.round-6`). |
| `src/scss/variables/_variables_layout.scss` | Maps: `$roundsizes`, `$bordersizes`, `$dividersizes`, `$borderstyles`, `$bordercolors`, `$outlinesizes`, `$outlineoffsets`, `$outlinestyles`, `$outlinecolors`. Palette border/outline colors are generated in `_borders_outlines.scss`. |

### Compiled output

Run `npm run build` to compile SCSS; all border, outline and corner-shape classes end up in `public/css/omnia_main.css` (via `omnia_main.scss` → `@use 'utilities/_borders_outlines.scss'` and `@use 'utilities/_corner_shape.scss'`).

### Related pages

[Colors](../colors/index.md) · [Flex & Grid](../flex-grid/index.md) · [Typography](../typography/index.md) · [Effects](../effects/index.md) · [Responsive](../responsive.md)
