# SVG

Source: https://omniacss.eu/docs/svg/ (version 0.19.10)

### SVG — what it does

Style inline SVG with utilities: fill and stroke color, opacity and rules, dash patterns, line caps and joins, `paint-order`, non-scaling strokes, SVG text alignment and marker/stop/filter colors. See [MDN: Fill and stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fill_stroke).

**When to use:** An icon in the color of the text, or a line that draws itself.

**Gotchas:** It only works on SVG inside the HTML. A file in an `<img>` keeps its own colors.

### Fill & stroke

`fill` paints the inside of a shape, `stroke` its outline. Use `.fill-current` / `.stroke-current` so icons follow the text color of the parent: one class and the icon adapts to light, dark and hover states. `.stroke-n` sets the stroke width in user units (it scales with the viewBox), `.fill-rule-evenodd` punches holes where a path overlaps itself, and the opacity classes make the paint translucent. Gotcha: an SVG without a `fill` is black, and `fill-none` is needed for line icons. See [MDN: fill](https://developer.mozilla.org/en-US/docs/Web/CSS/fill) and [MDN: stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/stroke).

| Class | CSS |
| --- | --- |
| `.fill-{none\|current\|black\|white\|blue-500\|red-500\|green-500}` | fill |
| `.stroke-{none\|current\|black\|white\|blue-500\|red-500\|green-500}` | stroke |
| `.stroke-{0\|1\|2\|3\|4\|8}` | stroke-width |
| `.fill-rule-{nonzero\|evenodd} / .clip-rule-*` | fill-rule / clip-rule |
| `.fill-opacity-{0\|50\|100} / .stroke-opacity-*` | fill-opacity / stroke-opacity |

Six copies of the same five-pointed star. The color comes from the text color of the parent, through `.fill-current` and `.stroke-current`. Compare the two fill rules: `evenodd` leaves the centre empty.

#### Fill, stroke and fill-rule on a star

HTML:

```html
<!-- .fill-current -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-current"/></svg>
<!-- .fill-none .stroke-current .stroke-2 -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-none stroke-current stroke-2"/></svg>
<!-- .fill-opacity-50 .stroke-4 -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-current fill-opacity-50 stroke-current stroke-4 stroke-join-round"/></svg>
<!-- .fill-rule-nonzero -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-current fill-rule-nonzero"/></svg>
<!-- .fill-rule-evenodd -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-current fill-rule-evenodd"/></svg>
<!-- .fill-current (orange text) -->
<svg viewBox="0 0 100 100" class="w-11 text-orange-95"><polygon points="50,6 80,94 4,38 96,38 20,94" class="fill-current"/></svg>
```

One line icon drawn with each `.stroke-*` width. The width is in viewBox units (here 48 wide), so it grows when the icon is shown larger.

#### Stroke widths on the same icon

HTML:

```html
<!-- .stroke-1 -->
<svg viewBox="0 0 48 48" class="w-11 text-vividblue-90"><rect x="8" y="8" width="32" height="32" rx="6" class="fill-none stroke-current stroke-1 stroke-join-round"/><polyline points="16,25 22,31 33,18" class="fill-none stroke-current stroke-1 stroke-cap-round stroke-join-round"/></svg>
<!-- .stroke-2 -->
<svg viewBox="0 0 48 48" class="w-11 text-vividblue-90"><rect x="8" y="8" width="32" height="32" rx="6" class="fill-none stroke-current stroke-2 stroke-join-round"/><polyline points="16,25 22,31 33,18" class="fill-none stroke-current stroke-2 stroke-cap-round stroke-join-round"/></svg>
<!-- .stroke-3 -->
<svg viewBox="0 0 48 48" class="w-11 text-vividblue-90"><rect x="8" y="8" width="32" height="32" rx="6" class="fill-none stroke-current stroke-3 stroke-join-round"/><polyline points="16,25 22,31 33,18" class="fill-none stroke-current stroke-3 stroke-cap-round stroke-join-round"/></svg>
<!-- .stroke-4 -->
<svg viewBox="0 0 48 48" class="w-11 text-vividblue-90"><rect x="8" y="8" width="32" height="32" rx="6" class="fill-none stroke-current stroke-4 stroke-join-round"/><polyline points="16,25 22,31 33,18" class="fill-none stroke-current stroke-4 stroke-cap-round stroke-join-round"/></svg>
<!-- .stroke-8 -->
<svg viewBox="0 0 48 48" class="w-11 text-vividblue-90"><rect x="8" y="8" width="32" height="32" rx="6" class="fill-none stroke-current stroke-8 stroke-join-round"/><polyline points="16,25 22,31 33,18" class="fill-none stroke-current stroke-8 stroke-cap-round stroke-join-round"/></svg>
```

### Dashes, caps & joins

`stroke-dasharray` turns a solid stroke into dashes (lengths are in user units), `stroke-dashoffset` shifts the pattern, which animates nicely for line-drawing effects. Caps shape the ends of open lines and dashes: `butt` ends exactly at the point, `round` and `square` extend by half the stroke width (the thin guides mark the true end points). Joins shape the corners of paths; with `miter` a sharp angle is converted to a bevel once it exceeds `stroke-miterlimit`. See [MDN: stroke-dasharray](https://developer.mozilla.org/en-US/docs/Web/CSS/stroke-dasharray) and [MDN: stroke-linejoin](https://developer.mozilla.org/en-US/docs/Web/CSS/stroke-linejoin).

| Class | CSS |
| --- | --- |
| `.stroke-dash-{none\|2\|4\|8\|dot}` | stroke-dasharray |
| `.stroke-dashoffset-{0\|4\|8}` | stroke-dashoffset |
| `.stroke-cap-{butt\|round\|square}` | stroke-linecap |
| `.stroke-join-{miter\|round\|bevel}` | stroke-linejoin |
| `.stroke-miterlimit-{4\|10}` | stroke-miterlimit |

One long line per dash class, all with the same width. The numbers are lengths in viewBox units: `.stroke-dash-2` is 2 on, 2 off. Compare the last two lines: same dashes, but the bottom one is shifted by `.stroke-dashoffset-4`.

#### Dash patterns and offset

HTML:

```html
<!-- .stroke-dash-2 -->
<svg viewBox="0 0 200 8" class="w-full text-vividblue-90"><line x1="2" y1="4" x2="198" y2="4" class="stroke-current stroke-3 stroke-dash-2"/></svg>
<!-- .stroke-dash-4 -->
<svg viewBox="0 0 200 8" class="w-full text-vividblue-90"><line x1="2" y1="4" x2="198" y2="4" class="stroke-current stroke-3 stroke-dash-4"/></svg>
<!-- .stroke-dash-dot .stroke-cap-round -->
<svg viewBox="0 0 200 8" class="w-full text-vividblue-90"><line x1="2" y1="4" x2="198" y2="4" class="stroke-current stroke-3 stroke-dash-dot stroke-cap-round"/></svg>
<!-- .stroke-dash-8 -->
<svg viewBox="0 0 200 8" class="w-full text-vividblue-90"><line x1="2" y1="4" x2="198" y2="4" class="stroke-current stroke-3 stroke-dash-8"/></svg>
<!-- .stroke-dash-8 .stroke-dashoffset-4 -->
<svg viewBox="0 0 200 8" class="w-full text-vividblue-90"><line x1="2" y1="4" x2="198" y2="4" class="stroke-current stroke-3 stroke-dash-8 stroke-dashoffset-4"/></svg>
```

Three thick lines with the same start and end point. The thin vertical guides mark those points: `butt` stops exactly there, `round` and `square` stick out by half the stroke width.

#### Line caps

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- .stroke-cap-butt -->
<svg viewBox="0 0 100 60" class="w-11 text-vividblue-90"><line x1="25" y1="8" x2="25" y2="52" class="sv-guide"/><line x1="75" y1="8" x2="75" y2="52" class="sv-guide"/><line x1="25" y1="30" x2="75" y2="30" class="stroke-current stroke-cap-butt stroke-14"/></svg>
<!-- .stroke-cap-round -->
<svg viewBox="0 0 100 60" class="w-11 text-vividblue-90"><line x1="25" y1="8" x2="25" y2="52" class="sv-guide"/><line x1="75" y1="8" x2="75" y2="52" class="sv-guide"/><line x1="25" y1="30" x2="75" y2="30" class="stroke-current stroke-cap-round stroke-14"/></svg>
<!-- .stroke-cap-square -->
<svg viewBox="0 0 100 60" class="w-11 text-vividblue-90"><line x1="25" y1="8" x2="25" y2="52" class="sv-guide"/><line x1="75" y1="8" x2="75" y2="52" class="sv-guide"/><line x1="25" y1="30" x2="75" y2="30" class="stroke-current stroke-cap-square stroke-14"/></svg>
```

Top row: the three join styles on the same corner. Bottom row: a much sharper corner. A miter join there would make a very long point, so the browser cuts it off (bevel) unless the miter limit is high enough.

#### Line joins and miter limit

HTML:

```html
<!-- .stroke-join-miter -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="20,82 50,22 80,82" class="fill-none stroke-current stroke-join-miter stroke-12"/></svg>
<!-- .stroke-join-round -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="20,82 50,22 80,82" class="fill-none stroke-current stroke-join-round stroke-12"/></svg>
<!-- .stroke-join-bevel -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="20,82 50,22 80,82" class="fill-none stroke-current stroke-join-bevel stroke-12"/></svg>
<!-- .stroke-join-round -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="6,62 70,50 6,38" class="fill-none stroke-current stroke-join-round stroke-8"/></svg>
<!-- .stroke-join-miter .stroke-miterlimit-4 -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="6,62 70,50 6,38" class="fill-none stroke-current stroke-join-miter stroke-miterlimit-4 stroke-8"/></svg>
<!-- .stroke-join-miter .stroke-miterlimit-10 -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90"><polyline points="6,62 70,50 6,38" class="fill-none stroke-current stroke-join-miter stroke-miterlimit-10 stroke-8"/></svg>
```

Three real uses. A dotted route (tiny dashes with round caps), a moving dashed line made by animating `stroke-dashoffset`, and a loading spinner: one long dash on a circle that rotates. The animations stop when your system asks for reduced motion.

#### Dashes and caps in practice, with an animated dash offset

HTML:

```html
<style>
  .moving { stroke-dasharray: 18 8; animation: march 1s linear infinite; }
  @keyframes march { to { stroke-dashoffset: -26; } }  /* 18 + 8 = one full pattern */
  .spinner { stroke-dasharray: 90 50; transform-box: fill-box; transform-origin: center; animation: spin 1s linear infinite; }
  @keyframes spin { to { rotate: 1turn; } }
  @media (prefers-reduced-motion: reduce) { .moving, .spinner { animation: none; } }
</style>

<!-- a dotted route: zero-length dashes with round caps -->
<svg viewBox="0 0 120 60" class="w-11 text-vividblue-90">
  <path class="fill-none stroke-current stroke-cap-round" d="M10 30 Q 35 5 60 30 T 110 30" stroke-width="6" stroke-dasharray="0 12"/>
  <circle cx="10" cy="30" r="5" class="fill-current"/><circle cx="110" cy="30" r="5" class="fill-current"/>
</svg>

<!-- moving dashes -->
<svg viewBox="0 0 120 60" class="w-11 text-orange-95">
  <path class="fill-none stroke-current moving" d="M10 30 Q 35 5 60 30 T 110 30" stroke-width="6"/>
</svg>

<!-- a spinner: a grey track and one long dash that rotates -->
<svg viewBox="-30 0 120 60" class="w-11 text-teal-70">
  <circle cx="30" cy="30" r="22" class="fill-none" stroke="currentColor" stroke-opacity="0.15" stroke-width="6"/>
  <circle cx="30" cy="30" r="22" class="fill-none stroke-current stroke-cap-round spinner" stroke-width="6"/>
</svg>
```

### Paint order, vector effect & rendering

`paint-order` sets the order in which fill, stroke and markers are drawn. The default paints the stroke on top and eats into thin letters; `.paint-order-stroke` draws the stroke first so only the outside half remains visible (clean outlined text, also available for HTML text through `-webkit-text-stroke` combos). `.vector-effect-non-scaling` keeps the stroke width in screen pixels when the SVG is scaled, which keeps chart gridlines hairline thin. `shape-rendering` trades anti-aliasing for crisp edges. See [MDN: paint-order](https://developer.mozilla.org/en-US/docs/Web/CSS/paint-order) and [MDN: vector-effect](https://developer.mozilla.org/en-US/docs/Web/CSS/vector-effect).

| Class | CSS |
| --- | --- |
| `.paint-order-{normal\|stroke}` | paint-order |
| `.vector-effect-{none\|non-scaling}` | vector-effect |
| `.shape-rendering-{auto\|crisp\|geometric}` | shape-rendering |
| `.color-interpolation-{srgb\|linear}` | color-interpolation |
| `.color-interpolation-filters-{srgb\|linear}` | color-interpolation-filters |

Both words have a thick dark outline. With the default order the stroke is painted on top of the fill and eats half of each letter. `.paint-order-stroke` paints the stroke first, so the letters keep their full shape.

#### paint-order on thick outlined text

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- .paint-order-normal -->
<svg viewBox="0 0 200 100" class="w-11 text-vividblue-90"><text x="100" y="72" class="sv-outline stroke-8 stroke-join-round paint-order-normal">Sale</text></svg>
<!-- .paint-order-stroke -->
<svg viewBox="0 0 200 100" class="w-11 text-vividblue-90"><text x="100" y="72" class="sv-outline stroke-8 stroke-join-round paint-order-stroke">Sale</text></svg>
```

Both squares have `stroke-width: 1` in a viewBox that is only 10 units wide, shown about 11rem large. Without vector-effect that 1 unit becomes a fat 17px border. `.vector-effect-non-scaling` keeps it at 1 screen pixel, like the hairlines in a chart.

#### vector-effect on a scaled viewBox (stroke-width 1 in a 10-unit box)

HTML:

```html
<!-- .vector-effect-none -->
<svg viewBox="0 0 10 10" class="w-11 text-vividblue-90"><rect x="1.5" y="1.5" width="7" height="7" class="fill-none stroke-current vector-effect-none stroke-1"/><path d="M1.5 3.25H8.5M1.5 5H8.5M1.5 6.75H8.5" class="fill-none stroke-current vector-effect-none stroke-1 stroke-opacity-50"/></svg>
<!-- .vector-effect-non-scaling -->
<svg viewBox="0 0 10 10" class="w-11 text-vividblue-90"><rect x="1.5" y="1.5" width="7" height="7" class="fill-none stroke-current vector-effect-non-scaling stroke-1"/><path d="M1.5 3.25H8.5M1.5 5H8.5M1.5 6.75H8.5" class="fill-none stroke-current vector-effect-non-scaling stroke-1 stroke-opacity-50"/></svg>
```

A fan of thin lines and a circle, drawn at real pixel size (no scaling). Look closely at the slanted lines: `crisp` switches off anti-aliasing, so edges are sharp but show small steps. `auto` and `geometric` look smooth.

#### shape-rendering

HTML:

```html
<!-- .shape-rendering-auto -->
<svg viewBox="0 0 176 120" class="w-11 text-vividblue-90"><g class="shape-rendering-auto"><path d="M8 112L168 12M8 112L168 40M8 112L168 68M8 112L168 96" class="fill-none stroke-current stroke-1.5"/><circle cx="130" cy="88" r="24" class="fill-none stroke-current stroke-1.5"/></g></svg>
<!-- .shape-rendering-crisp -->
<svg viewBox="0 0 176 120" class="w-11 text-vividblue-90"><g class="shape-rendering-crisp"><path d="M8 112L168 12M8 112L168 40M8 112L168 68M8 112L168 96" class="fill-none stroke-current stroke-1.5"/><circle cx="130" cy="88" r="24" class="fill-none stroke-current stroke-1.5"/></g></svg>
<!-- .shape-rendering-geometric -->
<svg viewBox="0 0 176 120" class="w-11 text-vividblue-90"><g class="shape-rendering-geometric"><path d="M8 112L168 12M8 112L168 40M8 112L168 68M8 112L168 96" class="fill-none stroke-current stroke-1.5"/><circle cx="130" cy="88" r="24" class="fill-none stroke-current stroke-1.5"/></g></svg>
```

### SVG text, markers & stops

SVG text is positioned by an x/y anchor point. `text-anchor` says which side of the text sits on x (`start`, `middle`, `end`); `dominant-baseline` says which baseline sits on y, so `.dominant-baseline-central` + `.text-anchor-middle` centres a label on a point. `baseline-shift` raises or lowers a span (sub/superscripts). Gotcha: Safari treats `alignment-baseline` differently on `<text>`, prefer `dominant-baseline` for the whole element. See [MDN: text-anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/text-anchor) and [MDN: dominant-baseline](https://developer.mozilla.org/en-US/docs/Web/CSS/dominant-baseline).

| Class | CSS |
| --- | --- |
| `.text-anchor-{start\|middle\|end}` | text-anchor |
| `.dominant-baseline-{auto\|middle\|central\|hanging}` | dominant-baseline |
| `.alignment-baseline-{middle\|central}` | alignment-baseline |
| `.baseline-shift-{sub\|super}` | baseline-shift |
| `.baseline-source-{first\|last}` | baseline-source |
| `.marker-none / .marker-{start\|mid\|end}-none` | marker |
| `.stop-color-current / .stop-opacity-{0\|100}` | stop-color / stop-opacity |
| `.flood-color-current / .flood-opacity-50 / .lighting-color-current` | flood-color / flood-opacity / lighting-color |

Each word is placed at x = 100, the dashed guide. `text-anchor` decides which part of the word sits on that point: its start, its middle or its end.

#### text-anchor (the guide is x = 100)

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- .text-anchor-start -->
<svg viewBox="0 0 200 80" class="w-11 text-vividblue-90"><line x1="100" y1="4" x2="100" y2="76" class="sv-guide sv-guide--dash"/><circle cx="100" cy="48" r="4" class="sv-dot"/><text x="100" y="48" class="sv-label text-anchor-start fill-current">Label</text></svg>
<!-- .text-anchor-middle -->
<svg viewBox="0 0 200 80" class="w-11 text-vividblue-90"><line x1="100" y1="4" x2="100" y2="76" class="sv-guide sv-guide--dash"/><circle cx="100" cy="48" r="4" class="sv-dot"/><text x="100" y="48" class="sv-label text-anchor-middle fill-current">Label</text></svg>
<!-- .text-anchor-end -->
<svg viewBox="0 0 200 80" class="w-11 text-vividblue-90"><line x1="100" y1="4" x2="100" y2="76" class="sv-guide sv-guide--dash"/><circle cx="100" cy="48" r="4" class="sv-dot"/><text x="100" y="48" class="sv-label text-anchor-end fill-current">Label</text></svg>
```

Each word sits at y = 40, the dashed guide. `dominant-baseline` picks which line of the text touches that point. `central` is the one to use for centring a label.

#### dominant-baseline (the guide is y = 40)

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- .dominant-baseline-auto -->
<svg viewBox="0 0 160 80" class="w-11 text-vividblue-90"><line x1="4" y1="40" x2="156" y2="40" class="sv-guide sv-guide--dash"/><text x="12" y="40" class="sv-label dominant-baseline-auto fill-current">Agx</text></svg>
<!-- .dominant-baseline-middle -->
<svg viewBox="0 0 160 80" class="w-11 text-vividblue-90"><line x1="4" y1="40" x2="156" y2="40" class="sv-guide sv-guide--dash"/><text x="12" y="40" class="sv-label dominant-baseline-middle fill-current">Agx</text></svg>
<!-- .dominant-baseline-central -->
<svg viewBox="0 0 160 80" class="w-11 text-vividblue-90"><line x1="4" y1="40" x2="156" y2="40" class="sv-guide sv-guide--dash"/><text x="12" y="40" class="sv-label dominant-baseline-central fill-current">Agx</text></svg>
<!-- .dominant-baseline-hanging -->
<svg viewBox="0 0 160 80" class="w-11 text-vividblue-90"><line x1="4" y1="40" x2="156" y2="40" class="sv-guide sv-guide--dash"/><text x="12" y="40" class="sv-label dominant-baseline-hanging fill-current">Agx</text></svg>
```

A `<tspan>` with `.baseline-shift-sub` drops below the line, `.baseline-shift-super` rises above it.

#### baseline-shift for chemistry and maths

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- .baseline-shift-sub -->
<svg viewBox="0 0 200 90" class="w-11 text-vividblue-90"><line x1="4" y1="58" x2="196" y2="58" class="sv-guide sv-guide--dash"/><text x="100" y="58" class="sv-big text-anchor-middle fill-current">H<tspan class="baseline-shift-sub" font-size="28">2</tspan>O</text></svg>
<!-- .baseline-shift-super -->
<svg viewBox="0 0 200 90" class="w-11 text-vividblue-90"><line x1="4" y1="58" x2="196" y2="58" class="sv-guide sv-guide--dash"/><text x="100" y="58" class="sv-big text-anchor-middle fill-current">12 m<tspan class="baseline-shift-super" font-size="28">2</tspan></text></svg>
```

Two classes centre any label on a point, whatever its length. Each badge puts its text at x = 50, y = 50, the centre of the circle.

#### text-anchor-middle + dominant-baseline-central on a badge

HTML:

```html
<!-- sv-guide, sv-dot, sv-label, sv-big, sv-badge, sv-outline = page CSS of this demo (guide lines, font size, colors) -->
<!-- SVG -->
<svg viewBox="0 0 100 100" class="w-11 text-vividblue-90" ><circle class="cx-50 cy-50 r-50 fill-current"/><text x="50" y="50" class="text-anchor-middle dominant-baseline-central sv-badge" font-size="26">SVG</text></svg>
<!-- CSS -->
<svg viewBox="0 0 100 100" class="w-11 text-teal-70"><circle class="cx-50 cy-50 r-50 fill-current"/><text x="50" y="50" class="text-anchor-middle dominant-baseline-central sv-badge" font-size="26">CSS</text></svg>
<!-- 42 -->
<svg viewBox="0 0 100 100" class="w-11 text-purple-60"><circle class="cx-50 cy-50 r-50 fill-current"/><text x="50" y="50" class="text-anchor-middle dominant-baseline-central sv-badge" font-size="34">42</text></svg>
<!-- 1.2k -->
<svg viewBox="0 0 100 100" class="w-11 text-red-70"><circle class="cx-50 cy-50 r-50 fill-current"/><text x="50" y="50" class="text-anchor-middle dominant-baseline-central sv-badge" font-size="24">1.2k</text></svg>
```

## Browser support

SVG presentation properties are broadly supported; `shape-rendering` and `alignment-baseline` differ slightly between engines.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`fill`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill) | ✓ 1 | ✓ ≤ 15 | ✓ 3 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`stroke-dasharray`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray) | ✓ 1 | ✓ ≤ 15 | ✓ 1.5 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`stroke-linecap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap) | ✓ 1 | ✓ ≤ 15 | ✓ 1.5 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`paint-order`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order) | ✓ 123 | ✓ 123 | ✓ 60 | ✓ 11 | ✓ 109 | ✓ 123 | ✓ 60 | ✓ 11 | ✓ 27.0 | ✓ 82 |
| [`vector-effect`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vector-effect) | ✓ 6 | ✓ 79 | ✓ 15 | ✓ 5.1 | ✓ 15 | ✓ 18 | ✓ 15 | ✓ 5 | ✓ 1.0 | ✓ 14 |
| [`text-anchor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-anchor) | ✓ 1 | ✓ ≤ 14 | ✓ 3 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`dominant-baseline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dominant-baseline) | ✓ 1 | ✓ 79 | ✓ 1 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`r`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/r) | ✓ 43 | ✓ 79 | ✓ 69 | ✓ 9 | ✓ 30 | ✓ 43 | ✓ 79 | ✓ 9 | ✓ 4.0 | ✓ 30 |
| [`shape-rendering`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-rendering) | ✓ 1 | ✓ 79 | ✓ 3 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`baseline-shift`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift) | ✓ 1 | ✓ 79 | ✓ 149 | ✓ 4 | ✓ 15 | ✓ 18 | ✓ 149 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

SVG utilities come from `_svg.scss`; geometry properties (`cx`, `r`, …) from `_layout_extras.scss`. See [MDN: paint-order](https://developer.mozilla.org/en-US/docs/Web/CSS/paint-order).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_svg.scss` | fill, stroke, rules, opacity, dashes, caps, joins, paint-order, vector-effect, rendering, text anchoring, markers, stops |
| `src/scss/utilities/_layout_extras.scss` | .cx-*, .cy-*, .x-*, .y-*, .r-*, .rx-*, .ry-*, .d-none |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Utilities](../utilities.md) · [Shapes & Clipping](../shapes/index.md) · [Gradients](../gradients/index.md)
