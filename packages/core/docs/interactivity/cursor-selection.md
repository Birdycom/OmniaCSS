# Cursor, selection & pointer

Source: https://omniacss.eu/docs/interactivity/cursor-selection (version 0.19.12)

### Cursor, selection & pointer — what it does

How the pointer looks and what the user can select or click. [All interactivity utilities](./index.md).

**When to use:** A row you can drag, a code that is selected with one click, or an icon that lets clicks through.

**Gotchas:** Real buttons and links already have the right cursor; do not override them.

### Cursor

**What:** the mouse pointer shape while hovering an element. **When:** `pointer` for custom clickable elements, `not-allowed` for disabled actions, `grab`/`grabbing` for draggable items, `wait` and `progress` during loading. **Gotchas:** real buttons and links already get the right cursor, so add it only to non-semantic elements (and prefer making them real buttons); the cursor is invisible on touch devices. More: [MDN: cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/cursor).

| Class | CSS Output |
| --- | --- |
| `.cursor-auto` | cursor: auto |
| `.cursor-default` | cursor: default |
| `.cursor-pointer` | cursor: pointer |
| `.cursor-wait` | cursor: wait |
| `.cursor-text` | cursor: text |
| `.cursor-move` | cursor: move |
| `.cursor-help` | cursor: help |
| `.cursor-not-allowed` | cursor: not-allowed |
| `.cursor-grab` | cursor: grab |
| `.cursor-grabbing` | cursor: grabbing |
| `.cursor-crosshair` | cursor: crosshair |

#### Move the mouse over each card: the pointer changes

HTML:

```html
<div class="cursor-pointer">Point here</div>
<div class="cursor-help">Point here</div>
<div class="cursor-wait">Point here</div>
<div class="cursor-text">Point here</div>
<div class="cursor-move">Point here</div>
<div class="cursor-not-allowed">Point here</div>
<div class="cursor-grab">Point here</div>
<div class="cursor-crosshair">Point here</div>
```

### User Select

**What:** whether text can be selected. **When:** `none` on UI chrome such as button labels or drag handles, `all` on values users copy in one click (API keys, IDs). **Gotcha:** do not disable selection on real content; it hurts accessibility and copy and paste. More: [MDN: user-select](https://developer.mozilla.org/en-US/docs/Web/CSS/user-select).

| Class | CSS Output |
| --- | --- |
| `.select-none` | user-select: none |
| `.select-text` | user-select: text |
| `.select-all` | user-select: all |
| `.select-auto` | user-select: auto |

#### Try to select the text in each box

HTML:

```html
<div class="select-none">Drag over this sentence: nothing gets selected.</div>
<div class="select-all">Click once on this sentence: the whole box is selected.</div>
<div class="select-none">
  <span class="select-text cursor-text">Drag to select a part of this sentence; double-click selects one word.</span> This part is in the parent with select-none.
</div>
<div class="select-auto">Drag over this sentence: you can select any part of it.</div>
```

### Pointer Events

**What:** whether an element is a target of mouse and touch events. **When:** `none` lets clicks fall through decorative overlays, gradients and disabled-looking items to what is beneath. **Gotcha:** it does not remove an element from keyboard navigation: a link with `pointer-events: none` can still be tabbed to and activated, so also use `inert` or `aria-disabled` semantics. More: [MDN: pointer-events](https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events).

| Class | CSS Output |
| --- | --- |
| `.pointer-events-none` | pointer-events: none |
| `.pointer-events-auto` | pointer-events: auto |

#### pointer-events-none: the element ignores the mouse

HTML:

```html
<style>
  .cs-check { display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.7rem 1rem; border: 2px solid var(--oc-border); border-radius: 10px; background: var(--oc-card); color: var(--oc-foreground); font-weight: 600; cursor: pointer; }
  .cs-check input { inline-size: 1.2rem; block-size: 1.2rem; accent-color: var(--color-teal-70); }
  .cs-check:has(:checked) { border-color: var(--color-teal-70); }
</style>

<label class="cs-check"><input type="checkbox"> Mark as read</label>

<label class="cs-check pointer-events-none"><input type="checkbox"> Mark as read</label>

<div class="pointer-events-none">
  <label class="cs-check"><input type="checkbox"> Archive</label>                         <!-- ignores the mouse -->
  <label class="cs-check pointer-events-auto"><input type="checkbox"> Mark as read</label>  <!-- clickable again -->
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`cursor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.2 | ✓ 7 | ✓ 18 | ✓ 95 | ✓ 13.4 | ✓ 1.0 | ✓ 14 |
| [`user-select`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select) | ✓ 54 (earlier ◐ -webkit- 1) | ✓ 79 (earlier ◐ -webkit- 12) | ✓ 69 (earlier ◐ -webkit- 49) | ✓ 27.3 (earlier ◐ -webkit- 3) | ✓ 41 (earlier ◐ -webkit- 15) | ✓ 54 (earlier ◐ -webkit- 18) | ✓ 79 (earlier ◐ -webkit- 49) | ✓ 27.3 (earlier ◐ -webkit- 3) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 41 (earlier ◐ -webkit- 14) |
| [`pointer-events`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 4 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |

Notes:

- cursor, Firefox: Starting in Firefox 67, the maximum size allowed for custom cursors is 32x32 pixels due to cursors being misused by certain malicious sites.
- cursor, Safari iOS: This property is only supported on iPads with an external pointing device.; Unsupported values use the default pointer as a fallback.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_interactivity.scss`. See [MDN: cursor](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor), [MDN: user-select](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select), [MDN: pointer-events](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | Classes documented on the Cursor, selection & pointer page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Scrolling & touch](./scrolling.md)
