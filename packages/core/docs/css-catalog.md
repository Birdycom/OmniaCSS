# Full CSS Catalog

Source: https://omniacss.eu/docs/css-catalog (version 0.19.10)

This page maps all currently available CSS modules to the new docs format. Each item links to new docs pages and source SCSS paths.

## Configuration

- [Configuration docs page](./configuration.md)
- _basesettings ->`src/scss/config/omniacss.config.scss`
- _colorsettings ->`src/scss/config/omniacss.config.scss`
- _fontsettings ->`src/scss/config/omniacss.fonts.scss`

## Utilities + Modifiers

- [Utilities docs page](./utilities.md)
- _Functions ->`src/scss/functions/_functions.scss`
- _Variables ->`src/scss/variables/_variables.scss`
- _Color Variables ->`src/scss/variables/_variables_colors_*.scss`
- _Text Variables ->`src/scss/variables/_variables.scss`
- _Fonts Variables ->`src/scss/variables/_variables_typography.scss`
- _Effects Variables ->`src/scss/variables/_variables_effects.scss`
- _Layout Variables ->`src/scss/variables/_variables_layout.scss`
- _Flex and Grid Variables ->`src/scss/variables/_variables_flex_grid.scss`
- _Mixins ->`src/scss/variables/_mixins.scss`
- _Pseudo Classes ->`src/scss/variables/_modifiers.scss`

## Typography

- [Typography docs page](./typography/index.md)
- [Fonts docs page](./typography/fonts.md)
- Modules included: font family, font size, font style, font weight, font variant numeric, letter spacing, line height, line break, list style type, list style position, text align, text decoration line/color/style/thickness, text transform, text underline offset/position, text vertical align, text white-space, word break, word spacing, writing mode.

## Core Families

- Colors:[Colors docs page](./colors/index.md)
- Layout:[Layout docs page](./layout/index.md),[Spacing docs page](./spacing/index.md),[Position docs page](./position/index.md),[Sizing docs page](./sizing/index.md)
- Flexbox & Grid:[Flex/Grid docs page](./flex-grid/index.md)
- Alignment:[Alignment docs page](./alignment/index.md)
- Effects:[Effects docs page](./effects/index.md)(since v0.2.0)
- Tables:[Tables docs page](./tables/index.md)
- Borders:[Borders docs page](./borders/index.md)(since v0.2.0)

## Extended Families

- Interactivity:[cursor, user-select, pointer-events, scroll snap, touch-action, resize, will-change, accent-color, caret, color-scheme, field-sizing, appearance: base-select, reading-flow, scroll-marker-group, overflow-anchor, print-color-adjust](./interactivity/index.md)
- Scrollbars:[scrollbar-width, scrollbar-gutter, scrollbar-color](./scrollbars/index.md)
- Modern Typography:[text-box, text-wrap-style, white-space-collapse, text-spacing-trim, text-autospace, hanging-punctuation, initial-letter, text-emphasis, font-optical-sizing, font-kerning, tab-size](./typography/modern.md)
- Lists & Counters:[list-style-type, list-style-position, list-style-image, counter-reset, counter-increment, counter-set](./lists/index.md)
- Images & Object Fit:[object-fit, object-position, image-rendering, dynamic-range-limit](./images/index.md)
- Columns:[column-count, column-width, column-rule, column-span, column-fill](./columns/index.md)
- Container Queries:[container-type (incl. scroll-state), container-name, @container variants, contain, content-visibility, contain-intrinsic-size](./container-queries/index.md)
- Writing Modes:[writing-mode, direction, text-orientation, unicode-bidi, inset-inline/block, inline-size, block-size](./writing-modes/index.md)
- Shapes & Clipping:[clip-path, shape(), shape-outside, shape-margin](./shapes/index.md)
- Fragmentation:[break-before, break-after, break-inside, orphans, widows, box-decoration-break](./fragmentation/index.md)
- Generated Content:[content, quotes](./generated-content/index.md)
- Sizing keywords:[width/height: stretch](./sizing/width.md)
- Gradients:[linear-gradient, radial-gradient, conic-gradient, repeating gradients, color stops, gradient text](./gradients/index.md)
- Border Sides & Images:[per-side style/color, logical borders, per-corner radius, border-image](./borders/sides-images.md)
- Font Variants & Text Effects:[font-variant-*, font-variation-settings, font-size-adjust, hyphenate-*, -webkit-text-stroke, ruby-*, math-*](./typography/variants.md)
- Animation Properties & Motion Path:[animation longhands, linear()/steps() easing, offset-*, rotate, transform-box](./effects/animation-properties.md)
- Layout Extras:[inset, logical min/max sizes, flex-flow, grid areas, margin-trim, overflow/overscroll/scroll axes, env() safe areas, zoom, all, mask, page](./layout/extras.md)
- SVG:[fill, stroke, dashes, caps, joins, paint-order, vector-effect, text-anchor, baselines, markers, geometry](./svg/index.md)

## Experimental

- Anchor Positioning:[anchor-name, position-anchor, anchor-scope, position-area, position-try-fallbacks, position-visibility, anchor-size()](./anchor-positioning/index.md)
- View Transitions:[view-transition-name, view-transition-class, ::view-transition-*, @view-transition](./view-transitions/index.md)
- Scroll-driven Animations:[animation-timeline, animation-range, scroll(), view(), scroll-timeline, view-timeline, timeline-scope](./scroll-animations/index.md)
- Entry Animations:[@starting-style, transition-behavior, interpolate-size, ::details-content](./starting-style/index.md)
- Newest CSS:[gap decorations, caret-shape, interactivity, interest-delay, scroll targets, reading-order, overlay, text-fit, corner shapes](./experimental-css/index.md)

## Coverage: MDN & W3Schools

Where every CSS module of the [MDN CSS reference](https://developer.mozilla.org/en-US/docs/Web/CSS) and every topic of the [W3Schools CSS tutorial](https://www.w3schools.com/css/default.asp) lives in OmniaCSS. Of the 581 standard, non-deprecated CSS properties in MDN browser-compat-data, OmniaCSS generates utilities for every property that ships in a browser; the only exclusions are listed at the bottom.

### MDN CSS modules

| MDN module | OmniaCSS page |
| --- | --- |
| Anchor positioning | [anchor-positioning](./anchor-positioning/index.md) |
| Animations | [animations](./effects/animations.md), [animation-properties](./effects/animation-properties.md) |
| Backgrounds and borders | [backgrounds](./layout/backgrounds.md), [borders](./borders/index.md), [sides-images](./borders/sides-images.md), [gradients](./gradients/index.md) |
| Basic user interface | [interactivity](./interactivity/index.md) |
| Box alignment | [alignment](./alignment/index.md) |
| Box model / sizing | [spacing](./spacing/index.md), [sizing](./sizing/index.md), [box-sizing](./layout/box-sizing.md) |
| Color adjustment | [interactivity](./interactivity/index.md) (color-scheme, print-color-adjust) |
| Colors | [colors](./colors/index.md) |
| Compositing and blending | [blend](./effects/blend.md) |
| Conditional rules / Media queries | [responsive](./responsive.md), [container-queries](./container-queries/index.md) |
| Containment | [container-queries](./container-queries/index.md) |
| Counter styles / Lists and counters | [lists](./lists/index.md) |
| Display | [display](./layout/display.md), [display](./flex-grid/display.md) |
| Easing functions | [animation-properties](./effects/animation-properties.md) |
| Environment variables | [extras](./layout/extras.md) (safe areas) |
| Filter effects | [filters](./effects/filters.md) |
| Flexible box layout | [flex-grid](./flex-grid/index.md) |
| Fonts | [fonts](./typography/fonts.md), [typography](./typography/index.md), [variants](./typography/variants.md) |
| Fragmentation | [fragmentation](./fragmentation/index.md) |
| Gaps | [gap](./flex-grid/gap.md), [experimental-css](./experimental-css/index.md) (gap decorations) |
| Generated content | [generated-content](./generated-content/index.md) |
| Grid layout | [grid-cols](./flex-grid/grid-cols.md), [extras](./layout/extras.md) (grid areas) |
| Images | [images](./images/index.md), [gradients](./gradients/index.md) |
| Inline layout | [modern](./typography/modern.md) (text-box), [svg](./svg/index.md) (baselines) |
| Logical properties and values | [writing-modes](./writing-modes/index.md), [sides-images](./borders/sides-images.md), [extras](./layout/extras.md) |
| Masking | [blend](./effects/blend.md), [extras](./layout/extras.md) (mask) |
| Motion path | [animation-properties](./effects/animation-properties.md) |
| Multi-column layout | [columns](./columns/index.md) |
| Overflow / Overscroll behavior | [overflow](./layout/overflow.md), [extras](./layout/extras.md) |
| Paged media | [fragmentation](./fragmentation/index.md), [extras](./layout/extras.md) (page) |
| Positioned layout | [position](./position/index.md), [extras](./layout/extras.md) (inset) |
| Ruby layout | [variants](./typography/variants.md) |
| Scroll anchoring / Scroll snap | [interactivity](./interactivity/index.md) |
| Scroll-driven animations | [scroll-animations](./scroll-animations/index.md) |
| Scrollbars styling | [scrollbars](./scrollbars/index.md) |
| Shapes | [shapes](./shapes/index.md) |
| Table | [tables](./tables/index.md) |
| Text / Text decoration | [typography](./typography/index.md), [advanced](./typography/advanced.md), [modern](./typography/modern.md) |
| Transforms | [transforms](./effects/transforms.md), [animation-properties](./effects/animation-properties.md) (rotate) |
| Transitions | [transitions](./effects/transitions.md), [starting-style](./starting-style/index.md) |
| View transitions | [view-transitions](./view-transitions/index.md) |
| Viewport | [extras](./layout/extras.md) (zoom) |
| Will change | [interactivity](./interactivity/index.md) |
| Writing modes | [writing-modes](./writing-modes/index.md) |

### W3Schools CSS topics

| W3Schools topic | OmniaCSS page |
| --- | --- |
| Colors, RGB, HEX, HSL | [colors](./colors/index.md) |
| Backgrounds | [backgrounds](./layout/backgrounds.md) |
| Borders, Border Sides, Rounded | [borders](./borders/index.md), [sides-images](./borders/sides-images.md) |
| Margins, Padding | [spacing](./spacing/index.md) |
| Height / Width, Min / Max, Max-width | [sizing](./sizing/index.md) |
| Box Model, Box Sizing | [box-sizing](./layout/box-sizing.md) |
| Outline | [outline-width](./borders/outline-width.md) |
| Text, Text Decoration, Text Shadow | [typography](./typography/index.md), [shadows](./effects/shadows.md) |
| Fonts, Custom Fonts | [fonts](./typography/fonts.md) |
| Icons | [catalog](https://omniaui.eu/ui/icons/catalog) |
| Links | [button](https://omniaui.eu/ui/components/button) |
| Lists, Counters | [lists](./lists/index.md) |
| Tables | [tables](./tables/index.md) |
| Display, Visibility, Inline-block | [display](./layout/display.md), [layering](./layout/layering.md) |
| Position, Offsets, Z-index | [position](./position/index.md) |
| Overflow | [overflow](./layout/overflow.md) |
| Float, Clear | [flow](./layout/flow.md) |
| Align (center, vertical) | [alignment](./alignment/index.md) |
| Opacity | [opacity](./effects/opacity.md) |
| Navigation bars, Dropdowns | [dropdown](https://omniaui.eu/ui/components/dropdown), [tabs](https://omniaui.eu/ui/components/tabs) |
| Image Gallery / Styling / Centering | [images](./images/index.md), [flex-grid](./flex-grid/index.md) |
| Forms | [forms](https://omniaui.eu/ui/components/forms), [interactivity](./interactivity/index.md) (field-sizing) |
| Website Layout | [extras](./layout/extras.md) (grid areas), [blocks](https://omniaui.eu/ui/blocks) |
| Border Images | [sides-images](./borders/sides-images.md) |
| Gradients (linear, radial, conic) | [gradients](./gradients/index.md) |
| Shadows, Text Effects | [shadows](./effects/shadows.md), [variants](./typography/variants.md) (text stroke) |
| 2D / 3D Transforms | [transforms](./effects/transforms.md) |
| Transitions, Animations | [transitions](./effects/transitions.md), [animations](./effects/animations.md), [animation-properties](./effects/animation-properties.md) |
| Tooltips, Buttons, Pagination | [tooltip](https://omniaui.eu/ui/components/tooltip), [button](https://omniaui.eu/ui/components/button), [pagination](https://omniaui.eu/ui/components/pagination) |
| Image Filters, Image Shapes | [filters](./effects/filters.md), [shapes](./shapes/index.md) |
| object-fit, object-position | [images](./images/index.md) |
| Masking | [extras](./layout/extras.md) (mask), [blend](./effects/blend.md) |
| Multiple Columns | [columns](./columns/index.md) |
| User Interface (resize, outline-offset) | [interactivity](./interactivity/index.md) |
| Media Queries, RWD | [responsive](./responsive.md), [container-queries](./container-queries/index.md) |
| Flexbox, Grid | [flex-grid](./flex-grid/index.md), [alignment](./alignment/index.md) |
| Math Functions (calc, min, max, clamp) | [fluid](./fluid.md) |
| Accessibility | [utilities#accessibility](./utilities.md#accessibility) |

### Intentionally not generated

- **Language features, not utilities:**selectors, combinators, pseudo-classes, specificity,`!important`, cascade layers, nesting,`@scope`, custom properties,`@property`,`@function`,`if()`,`attr()`,`sibling-index()`, units and math functions — use them in your own CSS (see[Fluid values](./fluid.md)for`clamp()`/`min()`/`max()`).
- **Deprecated or non-standard:**`box-*`(old flexbox),`ime-mode`,`color-adjust`,`-webkit-*`proprietary properties without a standard equivalent.
- **Not implemented in any browser yet:**`block-ellipsis`,`max-lines`,`continue`,`white-space-trim`,`wrap-inside`,`hyphenate-limit-lines`,`background-repeat-x/-y`,`path-length`,`link-parameters`.
- **Specs still changing:**`animation-trigger`/`timeline-trigger-*`,`border-shape`,`flow-tolerance`,`frame-sizing`,`scroll-axis-lock`,`window-drag`,`display: grid-lanes`(masonry).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`box-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing) | ✓ 10 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 5.1 (earlier ◐ -webkit- 3) | ✓ 7 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 6 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 14 (earlier ◐ -webkit- 14) |
| [`outline-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

Notes:

- box-sizing, Chrome: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Chrome Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Samsung Internet: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Opera Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- outline-width, Firefox: Before Firefox 88, an outline does not follow the shape of border-radius.
- outline-width, Firefox Android: Before Firefox for Android 88, an outline does not follow the shape of border-radius.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).
