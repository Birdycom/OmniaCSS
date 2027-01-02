# Corner shape

Source: https://omniacss.eu/docs/borders/corner-shape (version 0.19.11)

**Corner shape** changes how the corners look inside the area defined by `border-radius`. Use it together with a radius utility (e.g. `.round-6`). Options: `round` (default), `scoop`, `bevel`, `notch`, `square`, `squircle`. Handy for distinctive cards or buttons. This is an experimental CSS feature — see [MDN: corner-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape) and check browser support.

### Corner shape — what it does

`corner-shape` changes the _geometry_ of a corner while `border-radius` keeps controlling its _size_: `round` is the classic arc, `scoop` is concave, `bevel` is a straight cut, `notch` is a square cut-out, `square` ignores the radius and `squircle` is the smooth iOS-style curve.

**When to use:** Tickets, badges, buttons and cards with a distinct character, or app-icon style avatars.

**Gotchas:** Without a `border-radius` nothing happens; borders, outlines, shadows and backgrounds all follow the shape (that is the big win over `clip-path`); it is new (Chrome 139+), so browsers without it fall back to round corners and the design must still look fine. See [MDN: corner-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/corner-shape) and the `superellipse()` function for custom curves.

### CSS classes

All classes set `corner-shape`. Use `.corner-round`, `.corner-scoop`, `.corner-bevel`, `.corner-notch`, `.corner-square`, or `.corner-squircle`. Always combine with a radius utility (e.g. `.round-6`) so the shape has a size to work with.

| Class | CSS |
| --- | --- |
| `.corner-round` | corner-shape: round |
| `.corner-scoop` | corner-shape: scoop |
| `.corner-bevel` | corner-shape: bevel |
| `.corner-notch` | corner-shape: notch |
| `.corner-square` | corner-shape: square |
| `.corner-squircle` | corner-shape: squircle |

### The six shapes

Every box has the same 2rem radius (`.round-12`) and a 6px border; only the shape class changes. The border and the background follow the shape. `.corner-square` ignores the radius and gives sharp corners.

#### corner-round, corner-scoop, corner-bevel, corner-notch, corner-square, corner-squircle

HTML:

```html
<div class="round-12 corner-round border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>round</b>
  <small>classic arc (default)</small>
</div>
<div class="round-12 corner-scoop border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>scoop</b>
  <small>curves inward</small>
</div>
<div class="round-12 corner-bevel border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>bevel</b>
  <small>straight cut</small>
</div>
<div class="round-12 corner-notch border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>notch</b>
  <small>square cut-out</small>
</div>
<div class="round-12 corner-square border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>square</b>
  <small>ignores the radius</small>
</div>
<div class="round-12 corner-squircle border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>squircle</b>
  <small>smooth, app-icon curve</small>
</div>
```

### The radius sets the size

`corner-shape` only changes the form of the corner; `border-radius` still sets how big it is. The same bevel and notch with a small (`.round-4`, 8px), medium (`.round-8`, 16px) and large (`.round-12`, 32px) radius.

#### round-4 / round-8 / round-12 with corner-bevel and corner-notch

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>corner-shape</code>
  : every box below keeps its normal round corners.
</div>
<div class="round-4 corner-bevel border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>bevel</b>
  <small>8px</small>
</div>
<div class="round-8 corner-bevel border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>bevel</b>
  <small>16px</small>
</div>
<div class="round-12 corner-bevel border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>bevel</b>
  <small>32px</small>
</div>
<div class="round-4 corner-notch border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>notch</b>
  <small>8px</small>
</div>
<div class="round-8 corner-notch border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>notch</b>
  <small>16px</small>
</div>
<div class="round-12 corner-notch border-3 border-solid border-chocolate-60 bg-chocolate-mix-10">
  <b>notch</b>
  <small>32px</small>
</div>
```

### Per corner and custom curves

Each corner also has its own property (`corner-top-left-shape`, `corner-bottom-right-shape`, …), and `superellipse(n)` gives any curve in between: `0` is a bevel, `1` a round corner and values above 1 get closer to a square. There are no utility classes for these; set them inline or in your own CSS.

#### corner-*-shape and superellipse()

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>corner-shape</code>
  : every box below keeps its normal round corners.
</div>
<div class="round-12 border-3 border-solid border-chocolate-60 bg-chocolate-mix-10 corner-tl-bevel corner-br-scoop">
  <b>bevel + scoop</b>
  <small>two corners changed</small>
</div>
<div class="round-12 border-3 border-solid border-chocolate-60 bg-chocolate-mix-10 corner-superellipse-0.5">
  <b>0.5</b>
  <small>between bevel and round</small>
</div>
<div class="round-12 border-3 border-solid border-chocolate-60 bg-chocolate-mix-10 corner-superellipse-3">
  <b>3</b>
  <small>between round and square</small>
</div>
```

### In practice: ticket, badge, avatar and button

Shapes that used to need an image or `clip-path`: a ticket with scooped corners, a notched badge, a squircle avatar and a beveled button. Borders, shadows and focus outlines follow the shape, which `clip-path` cannot do. Without support they fall back to normal rounded corners and still look fine.

#### corner-scoop ticket, corner-notch badge, corner-squircle avatar, corner-bevel button

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>corner-shape</code>
  : every box below keeps its normal round corners.
</div>
<div class="round-8 corner-scoop border-2 border-dashed border-chocolate-60 bg-chocolate-mix-10">
  <b>ADMIT ONE</b>
  <small>Row 4 · Seat 12</small>
</div>
<span class="round-4 corner-notch border-2 border-solid border-chocolate-60 bg-chocolate-mix-10">NEW</span>
<div class="round-12 corner-squircle">C1</div>
<button type="button" class="round-4 corner-bevel">Buy ticket</button>
```

## Browser support

`corner-shape` is new. Chrome and Edge support it since version 139; check the table below for Firefox and Safari. Browsers without support ignore the property and keep the normal round corners from `border-radius`, so always pick a radius that also looks good on its own.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`corner-shape`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape) | ✓ 139 | ✓ 139 | ◷ Preview | ✓ 27.3 | ✓ 123 | ✓ 139 | ✕ | ✓ 27.3 | ✓ 30.0 | ✓ 91 |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |

Notes:

- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The corner-shape utilities come from `_corner_shape.scss` in `src/scss/utilities/`. Classes: `.corner-round`, `.corner-scoop`, `.corner-bevel`, `.corner-notch`, `.corner-square`, `.corner-squircle`. Works together with `border-radius` (e.g. `.round-6`). Experimental; see the browser support table above and [MDN: corner-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape).

### SCSS source (corner-shape)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_corner_shape.scss` | corner-shape: .corner-round, .corner-scoop, .corner-bevel, .corner-notch, .corner-square, .corner-squircle |
| `src/scss/utilities/_borders_outlines.scss` | border-radius (`$roundsizes`): the radius the corner shape is applied to |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Border-radius](./border-radius.md) · [Border-width](./border-width.md) · [Shapes](../shapes/index.md)
