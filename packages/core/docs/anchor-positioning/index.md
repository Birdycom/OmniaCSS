# Anchor Positioning

Source: https://omniacss.eu/docs/anchor-positioning/ (version 0.19.10)

### Anchor Positioning — what it does

Position an element relative to another element (the _anchor_) without JavaScript — ideal for tooltips, menus and popovers. Put `.anchor-{name}` on the trigger and `.anchored-{name}` plus an `.anchor-area-*` class on an `.absolute` or `.fixed` element. Available names: `oc`, `trigger`, `menu`, `tooltip`. See [MDN: CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning).

**When to use:** A tooltip, menu or hint that has to stay next to a button, without JavaScript.

**Gotchas:** The anchored element needs `.absolute` or `.fixed`, and both the trigger and the anchored element need matching names.

### Anchor name & position anchor

Register an anchor and attach a positioned element to it. **What:** `anchor-name` gives an element a dashed-ident name; `position-anchor` tells an absolutely or fixed positioned element which name to follow. **When:** tooltips, dropdowns, popovers, callouts, labels that must stay glued to another element without JavaScript. **Gotcha:** anchor names are global to the document, and when several elements share a name the _last one in tree order_ wins, so a second tooltip on the page silently attaches to the wrong trigger. Put `.anchor-scope-all` on every repeated component (or on every demo) so each instance only sees its own anchor. More: [MDN: anchor-name](https://developer.mozilla.org/en-US/docs/Web/CSS/anchor-name), [MDN: anchor-scope](https://developer.mozilla.org/en-US/docs/Web/CSS/anchor-scope).

| Class | CSS |
| --- | --- |
| `.anchor-oc` | anchor-name: --oc |
| `.anchor-trigger` | anchor-name: --trigger |
| `.anchor-menu` | anchor-name: --menu |
| `.anchor-tooltip` | anchor-name: --tooltip |
| `.anchor-none` | anchor-name: none |
| `.anchored-oc` | position-anchor: --oc |
| `.anchored-trigger` | position-anchor: --trigger |
| `.anchored-menu` | position-anchor: --menu |
| `.anchored-tooltip` | position-anchor: --tooltip |
| `.anchored-auto` | position-anchor: auto |
| `.anchor-scope-all` | anchor-scope: all |
| `.anchor-scope-none` | anchor-scope: none |

Below, three buttons share the anchor name `--tooltip`. Each button sits in its own `.anchor-scope-all` wrapper, so each tooltip finds its own button and not the last one on the page. Hover a button or move to it with the Tab key: its tooltip fades in right above it. No JavaScript: `.peer` on the button and `peer-hover:` / `peer-focus-visible:` on the tooltip.

#### Three tooltips, one anchor name, kept apart by anchor-scope-all

HTML:

```html
<!-- .peer on the button, peer-hover: / peer-focus-visible: on the tooltip that follows it -->
<div class="relative flex gap-4 pt-3">
  <span class="anchor-scope-all">
    <button type="button" class="oc-btn anchor-tooltip peer" aria-describedby="ap-tip-1">Save</button>
    <span id="ap-tip-1" role="tooltip" class="absolute anchored-tooltip anchor-area-top opacity-0 pointer-events-none transition-opacity duration-200 peer-hover:opacity-100 peer-focus-visible:opacity-100">Save the draft</span>
  </span>
  <span class="anchor-scope-all">
    <button type="button" class="oc-btn oc-btn--outline anchor-tooltip peer" aria-describedby="ap-tip-2">Share</button>
    <span id="ap-tip-2" role="tooltip" class="absolute anchored-tooltip anchor-area-top opacity-0 pointer-events-none transition-opacity duration-200 peer-hover:opacity-100 peer-focus-visible:opacity-100">Copy a link</span>
  </span>
  <span class="anchor-scope-all">
    <button type="button" class="oc-btn oc-btn--outline anchor-tooltip peer" aria-describedby="ap-tip-3">Delete</button>
    <span id="ap-tip-3" role="tooltip" class="absolute anchored-tooltip anchor-area-top opacity-0 pointer-events-none transition-opacity duration-200 peer-hover:opacity-100 peer-focus-visible:opacity-100">Move to the bin</span>
  </span>
  <!-- without anchor-scope-all every tooltip would sit above the last button (Delete) -->
</div>
```

### Position area

Places the element in one of the nine cells of the grid around the anchor (top-left, top, top-right, left, center, ...). **When:** the easiest way to say "above / below / next to the anchor" with one declaration; the element is also limited to that cell, so it never exceeds the available room. **Gotcha:** the grid is built from the containing block (the nearest positioned ancestor), so give that ancestor `.relative`. Insets other than `auto` still apply inside the chosen cell (the popover UA style sets `inset: 0`, reset it with `inset: auto`). Logical values (`block-start`, `inline-end`) follow the writing direction. More: [MDN: position-area](https://developer.mozilla.org/en-US/docs/Web/CSS/position-area).

| Class | CSS |
| --- | --- |
| `.anchor-area-top` | position-area: top |
| `.anchor-area-bottom` | position-area: bottom |
| `.anchor-area-left` | position-area: left |
| `.anchor-area-right` | position-area: right |
| `.anchor-area-center` | position-area: center |
| `.anchor-area-top-left` | position-area: top left |
| `.anchor-area-top-right` | position-area: top right |
| `.anchor-area-bottom-left` | position-area: bottom left |
| `.anchor-area-bottom-right` | position-area: bottom right |
| `.anchor-area-top-span-right` | position-area: top span-right |
| `.anchor-area-bottom-span-right` | position-area: bottom span-right |
| `.anchor-area-block-start` | position-area: block-start |
| `.anchor-area-block-end` | position-area: block-end |
| `.anchor-area-inline-start` | position-area: inline-start |
| `.anchor-area-inline-end` | position-area: inline-end |
| `.anchor-area-top-span-left` | position-area: top span-left |
| `.anchor-area-bottom-span-left` | position-area: bottom span-left |
| `.anchor-area-top-span-all` | position-area: top span-all |
| `.anchor-area-bottom-span-all` | position-area: bottom span-all |
| `.anchor-area-left-span-top` | position-area: left span-top |
| `.anchor-area-left-span-bottom` | position-area: left span-bottom |
| `.anchor-area-right-span-top` | position-area: right span-top |
| `.anchor-area-right-span-bottom` | position-area: right span-bottom |

The grey box is the anchor. Every colored label around it is one `.anchor-area-*` class (the label shows the part after `anchor-area-`). Side cells in teal, corner cells in purple. `.anchor-area-center` would sit on top of the anchor itself.

#### Eight position-area cells around one anchor (no JavaScript)

HTML:

```html
<div class="relative anchor-scope-all">
  <div class="anchor-oc">.anchor-oc<small>the anchor</small></div>
  <span class="absolute anchored-oc anchor-area-top-left">top-left</span>
  <span class="absolute anchored-oc anchor-area-top">top</span>
  <span class="absolute anchored-oc anchor-area-top-right">top-right</span>
  <span class="absolute anchored-oc anchor-area-left">left</span>
  <span class="absolute anchored-oc anchor-area-right">right</span>
  <span class="absolute anchored-oc anchor-area-bottom-left">bottom-left</span>
  <span class="absolute anchored-oc anchor-area-bottom">bottom</span>
  <span class="absolute anchored-oc anchor-area-bottom-right">bottom-right</span>
</div>
```

### anchor() insets

When the nine cells of `position-area` are not precise enough, use `anchor()` inside `top`, `left`, `inset-*` and friends: `top: anchor(bottom)` means "my top edge sits at the anchor's bottom edge". **When:** arrows, offsets, centering on an edge, lining up two specific edges. **Gotcha:** `anchor()` only works on absolutely or fixed positioned elements and only inside inset properties; use `anchor-size()` for sizes. Where anchor positioning is missing the declaration is invalid and the element keeps its static position. More: [MDN: anchor()](https://developer.mozilla.org/en-US/docs/Web/CSS/anchor).

Three common jobs for `anchor()`: a count badge on the corner of a button, a note centred under a field, and a label that lines up with the top edge of its anchor.

#### anchor() in practice: corner badge, centred note, edge label

HTML:

```html
<!-- corner badge: centre of the badge on the top-right corner -->
<button type="button" class="oc-btn oc-btn--outline anchor-oc">Inbox</button>
<span class="absolute anchored-oc ap-pos--corner">3</span>

<!-- note: top edge on the anchor's bottom edge, centred
     ap-pos--below (page CSS): top: anchor(bottom); left: anchor(center); translate: -50% 0; margin-top: 10px -->
<input class="oc-input anchor-oc" value="Customer 1" aria-label="Name">
<span class="absolute anchored-oc ap-pos--below">Name is required</span>

<!-- label: right edge on the anchor's left edge, top edges aligned
     ap-pos--before (page CSS): top: anchor(top); right: anchor(left); margin-right: 10px -->
<div class="anchor-oc">Card</div>
<span class="absolute anchored-oc ap-pos--before">Step 1</span>

<!-- each pair sits in its own .relative.anchor-scope-all wrapper -->
```

### Position try & visibility

Fallback positions when the element would overflow its containing block, and when to hide it. **What:** `position-try-fallbacks` lists alternatives (`flip-block`, `flip-inline` or your own `@position-try` rule) that the browser tries in order until one fits. **When:** tooltips and menus close to a screen or container edge. **Gotcha:** "fits" is measured against the containing block of the positioned element (for a fixed or popover element that is the viewport). `position-visibility` hides the element when its anchor scrolls out of view. More: [MDN: position-try-fallbacks](https://developer.mozilla.org/en-US/docs/Web/CSS/position-try-fallbacks).

| Class | CSS |
| --- | --- |
| `.anchor-try-none` | position-try-fallbacks: none |
| `.anchor-try-flip-block` | position-try-fallbacks: flip-block |
| `.anchor-try-flip-inline` | position-try-fallbacks: flip-inline |
| `.anchor-try-flip-both` | position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline |
| `.anchor-try-flip-x` | position-try-fallbacks: flip-x |
| `.anchor-try-flip-y` | position-try-fallbacks: flip-y |
| `.anchor-try-flip-start` | position-try-fallbacks: flip-start |
| `.anchor-try-order-normal` | position-try-order: normal |
| `.anchor-try-order-most-width` | position-try-order: most-width |
| `.anchor-try-order-most-height` | position-try-order: most-height |
| `.anchor-visibility-always` | position-visibility: always |
| `.anchor-visibility-anchor-visible` | position-visibility: anchor-visible (falls back to anchors-visible) |
| `.anchor-visibility-anchors-visible` | Older name, same rule as .anchor-visibility-anchor-visible |
| `.anchor-visibility-no-overflow` | position-visibility: no-overflow |

The bordered box is the containing block. All three tooltips carry `.anchor-try-flip-block`. The first one has room and stays where it asked to be; the second would stick out of the box, so the browser flips it to the other side. In the third box you decide: drag its bottom-right corner up and watch the tooltip jump above the button as soon as it no longer fits below. (Once flipped, the browser keeps the new side while it still fits, so it does not jump back and forth.)

#### anchor-try-flip-block: the tooltip flips when there is no room

HTML:

```html
<!-- 1. room above: stays on top -->
<div class="relative anchor-scope-all grid place-items-center h-11">
  <button type="button" class="oc-btn anchor-tooltip">Room above</button>
  <span class="absolute anchored-tooltip anchor-area-top anchor-try-flip-block">Tooltip on top</span>
</div>

<!-- 2. no room above the button inside the box: the browser flips it below -->
<div class="relative anchor-scope-all h-11">
  <button type="button" class="oc-btn anchor-tooltip m-0.7">Button at the top</button>
  <span class="absolute anchored-tooltip anchor-area-top anchor-try-flip-block">Flipped below</span>
</div>

<!-- 3. a box you can resize: drag it shorter and the tooltip flips above -->
<div class="relative anchor-scope-all resize-y overflow-hidden h-10 min-h-6">
  <button type="button" class="oc-btn anchor-tooltip absolute ap-tooltip--demo">Button</button>
  <span class="absolute anchored-tooltip anchor-area-bottom anchor-try-flip-block">Asked for bottom</span>
</div>
```

### Popover + anchor

A `popover` lives in the top layer, so it escapes `overflow: hidden` and z-index battles, but it is also positioned against the viewport. Anchor positioning is the missing half: it glues the popover to its trigger. **Two ways:** name the trigger with `.anchor-*` and attach with `.anchored-*`, or skip the names entirely: a popover opened through `popovertarget` has the invoking button as _implicit anchor_ (`position-anchor: auto`). **Gotchas:** the UA style gives popovers `inset: 0; margin: auto`, so reset with `inset: auto` and set your own margin; browsers without anchor positioning centre the popover in the viewport, which is still usable. Fallbacks (`.anchor-try-flip-*`) on a popover are evaluated against the viewport when it opens; inside an inner scroll container (like this documentation page) they can flip unexpectedly, so test them in your own layout. More: [MDN: Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using).

Click the button. The dashed outline marks the spot: the popover opens exactly there, below the button and stretching to the right. Click anywhere else or press Escape to close it.

#### Popover with a named anchor (click the button)

HTML:

```html
<button type="button" class="oc-btn anchor-tooltip" popovertarget="oc-anchor-pop-named">Show contact card</button>
<div class="absolute anchored-tooltip anchor-area-bottom-span-right" aria-hidden="true">The popover opens here</div>
<div id="oc-anchor-pop-named" popover="" class="anchored-tooltip anchor-area-bottom-span-right">
  <strong>Company 1</strong>
  <span>info@company1.example</span>
  <span>Placed with .anchor-tooltip on the button and .anchored-tooltip on the popover.</span>
</div>
```

Here the button has no anchor name at all. Because it opens the popover with `popovertarget`, it becomes the implicit anchor, and `.anchored-auto` follows it. Click it: the popover appears in the dashed spot on the right.

#### Popover with the implicit anchor (no anchor-name at all)

HTML:

```html
<button type="button" class="oc-btn" popovertarget="oc-anchor-pop-implicit">Show details</button>
<!-- position-anchor: auto = the button that opened the popover -->
<div aria-hidden="true">The popover opens here</div>
<div id="oc-anchor-pop-implicit" popover="" class="anchored-auto anchor-area-right anchor-try-flip-inline">
  <strong>Product 1</strong>
  <span>In stock: 24 pieces</span>
  <span>Placed with .anchored-auto: the button that opened it is the anchor.</span>
</div>
```

### Anchor size

Size the positioned element after its anchor, e.g. a dropdown menu as wide as its button. **When:** select-like menus, comboboxes, autocomplete lists. **Gotcha:** `anchor-size()` works in sizing properties (`width`, `min-width`, `max-block-size`, margins and insets); if the menu content can be wider, use `.min-w-anchor` instead of `.w-anchor`. More: [MDN: anchor-size()](https://developer.mozilla.org/en-US/docs/Web/CSS/anchor-size).

Three buttons of different widths, each with its menu open. With `.w-anchor` the menu takes the exact width of its button, narrow or wide. With `.min-w-anchor` the menu is at least as wide as the button, and grows when an item is longer.

#### w-anchor and min-w-anchor: menus sized by their button

HTML:

```html
<!-- each button + menu pair sits in its own .relative.anchor-scope-all wrapper -->
<button type="button" class="oc-btn anchor-menu inline-size-7">Account</button>
<div class="absolute anchored-menu anchor-area-bottom-span-right w-anchor">
  <div>Profile</div>
  <div>Settings</div>
  <div>Sign out</div>
</div>

<!-- the same menu under a full-width button is just as wide -->
<button type="button" class="oc-btn anchor-menu inline-size-full">Account</button>
<div class="absolute anchored-menu anchor-area-bottom-span-right w-anchor">
  <div>Profile</div>
  <div>Settings</div>
  <div>Sign out</div>
</div>

<!-- at least as wide as the button, wider when the content needs it -->
<button type="button" class="oc-btn anchor-menu inline-size-6">Sort</button>
<div class="absolute anchored-menu anchor-area-bottom-span-right min-w-anchor">
  <div>Newest first</div>
  <div>Price, low to high</div>
  <div>Name</div>
</div>
```

| Class | CSS |
| --- | --- |
| `.w-anchor` | width: anchor-size(width) |
| `.min-w-anchor` | min-width: anchor-size(width) |

### Functions & at-rules

For custom positions write your own CSS with these functions.

| Syntax | Description |
| --- | --- |
| `anchor()` | Returns the position of an anchor edge, e.g. `top: anchor(bottom)` |
| `anchor-size()` | Returns the size of the anchor element |
| `@position-try` | Defines a named custom fallback position |

### Usage example

```css
/* Custom fallback with @position-try */
@position-try --below-left {
  position-area: bottom span-left;
}

.my-popover {
  position: fixed;
  position-anchor: --menu;
  position-area: bottom span-right;
  position-try-fallbacks: --below-left, flip-block;
}
```

## Browser support

Without anchor positioning the element keeps its normal absolute/fixed position, so place a sensible fallback position on it.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`anchor-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`position-anchor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-anchor) | ✓ 151 | ✓ 151 | ✓ 151 | ✓ 27 | ✓ 135 | ✓ 151 | ✓ 151 | ✓ 27 | ◐ 31.0 | ✓ 101 |
| [`anchor-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope) | ✓ 131 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 116 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 29.0 | ✓ 87 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`position-try-fallbacks`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks) | ✓ 128 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 114 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 85 |
| [`position-try-order`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-order) | ✓ 125 | ✓ 125 | ✓ 148 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 148 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`position-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-visibility) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26.2 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26.2 | ✓ 27.0 | ✓ 83 |
| [`anchor-size()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/anchor-size) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`@position-try`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@position-try) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |

Notes:

- position-anchor, Samsung Internet: partial implementation; The initial value is none instead of normal (see bug 501399489).
- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Anchor positioning utilities come from `_anchor_positioning.scss` in `src/scss/utilities/`. See [MDN: position-area](https://developer.mozilla.org/en-US/docs/Web/CSS/position-area) and [MDN: position-try-fallbacks](https://developer.mozilla.org/en-US/docs/Web/CSS/position-try-fallbacks).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_anchor_positioning.scss` | anchor-name, position-anchor, anchor-scope, position-area, position-try-*, position-visibility, anchor-size() |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Position types](../position/types.md) · [Entry animations](../starting-style/index.md) · [Tooltip component](https://omniaui.eu/ui/components/tooltip)
