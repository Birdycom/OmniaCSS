# Outline & focus ring

Source: https://omniacss.eu/docs/borders/outline-focus-ring (version 0.19.11)

An **outline** is a line drawn around an element _outside_ its border, without taking up layout space. It is the standard way to show keyboard focus. Combine the `.outline-*` width, style, color and offset utilities into a visible focus ring. See [MDN: outline](https://developer.mozilla.org/en-US/docs/Web/CSS/outline).

### Outline & focus ring — what it does

A focus ring tells keyboard and switch users which element is active. It is made of four independent parts: a width (`.outline-2`, 4px), a style (`.outline-solid`), a color (`.outline-royalblue-50` or any Omnia color) and a gap (`.outline-offset-1`, 2px).

**When to use:** On every interactive element, shown only for keyboard focus with `:focus-visible`.

**Gotchas:** Never remove the outline (`outline: none`) without a visible replacement; a 3:1 contrast against the surrounding background is the WCAG minimum for the indicator; the outline follows `border-radius` in current browsers but not in older ones; and because it takes no space, neighbouring elements may overlap it. Add the `focus-visible:` variant to each class so the ring only shows for keyboard focus.

### Anatomy of a focus ring

| Part | Classes |
| --- | --- |
| Width | `.outline-none`, `.outline-1` … `.outline-12` |
| Style | `.outline-solid`, `.outline-dashed`, `.outline-dotted`, `.outline-double` … |
| Color | `.outline-{palette}-{step}`, `.outline-current`, `.outline-transparent` |
| Offset | `.outline-offset-none`, `.outline-offset-1` … `.outline-offset-12` |
| Forced-colors safe | `.outline-hidden` (2px transparent outline: invisible normally, visible in Windows high contrast mode) |

### Try it with the keyboard

Click in the empty space above the left panel, then press Tab a few times (Shift+Tab goes back). In the left panel a blue ring shows where you are. In the right panel the ring is removed with `.outline-none`: the focus is still there, but you cannot see it. Never ship the right panel.

#### focus-visible ring vs outline-none

HTML:

```html
<!-- good: a clear ring for keyboard users -->
<h4><span class="bg-forestgreen-60"></span>With a focus ring</h4>
<button type="button" class="round-4 focus-visible:outline-2 focus-visible:outline-solid
               focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Save</button>
<button type="button" class="round-4 focus-visible:outline-2 focus-visible:outline-solid
               focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Cancel</button>
<a class="focus-visible:outline-2 focus-visible:outline-solid
          focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" tabindex="0">Read the terms</a>
<input class="focus-visible:outline-2 focus-visible:outline-solid
              focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" type="search" placeholder="Search customers" aria-label="Search customers">
<span>You always see where you are.</span>

<!-- bad: focus is invisible -->
<h4><span class="bg-crimson-70"></span>Ring removed</h4>
<button type="button" class="round-4 outline-none">Save</button>
<button type="button" class="round-4 outline-none">Cancel</button>
<a class="outline-none" tabindex="0">Read the terms</a>
<input class="outline-none" type="search" placeholder="Search customers" aria-label="Search customers">
<span>After the first Tab you lose track.</span>
```

### focus vs focus-visible

`focus:` shows the ring whenever the element has focus, also after a mouse click. `focus-visible:` lets the browser decide: a ring for the keyboard, none for a mouse click on a button (text inputs always get one, because you type in them). Click both buttons with the mouse, then Tab to them. Safari on macOS does not focus buttons on click at all, so there neither shows a ring after a click.

#### focus:outline-2 vs focus-visible:outline-2

HTML:

```html
<h4>focus:</h4>
<button type="button" class="round-4 focus:outline-2 focus:outline-solid focus:outline-royalblue-50 focus:outline-offset-1">Click me</button>
<span>Ring after a click and after Tab</span>
<h4>focus-visible:</h4>
<button type="button" class="round-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Click me</button>
<span>Ring after Tab only</span>
```

### Ring recipes

Six common rings, always on here so you can compare them. Every ring is built from the four parts in the table above: width, style, color and offset. The inset ring uses a negative offset (inline), which keeps it inside elements that sit against a clipping edge.

#### ring recipes

HTML:

```html
<style>
  .fr-btn--offset-5.fr-btn--offset-5 { outline-offset: -5px; }
</style>
<button type="button" class="round-4 outline-1 outline-solid outline-royalblue-50 outline-offset-1">Default</button>
<button type="button" class="round-4 outline-2 outline-solid outline-royalblue-50 outline-offset-2">Offset</button>
<button type="button" class="round-4 outline-2 outline-solid outline-royalblue-50 outline-offset-none">Hugging</button>
<button type="button" class="round-4 outline-2 outline-solid outline-white-50 fr-btn--offset-5">Inset</button>
<button type="button" class="round-4 outline-2 outline-dashed outline-royalblue-50 outline-offset-2">Dashed</button>
<button type="button" class="round-4 outline-3 outline-double outline-royalblue-50 outline-offset-1">Double</button>
```

### A ring that follows the shape

Outlines follow `border-radius`, so the same classes hug a pill, a circle and a card. With `corner-shape` (Chrome and Edge 139+) the ring follows a bevel too. These four are real controls: Tab to them to see the ring.

#### focus-visible ring on round-full, round-8 and corner-bevel

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>corner-shape</code>
  : the last button keeps round corners, so its ring is round too.
</div>

<button type="button" class="round-full focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Subscribe</button>

<button type="button" class="round-full focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" aria-label="Add">+</button>

<a class="round-8 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" tabindex="0">
  <b>Invoice 014</b>
  <span>Customer 1</span>
</a>

<button type="button" class="round-6 corner-bevel focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1">Bevel</button>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`outline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline) | ✓ 94 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 80 | ✓ 94 | ✓ 88 | ✓ 16.4 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The outline utilities come from `_borders_outlines.scss`. See [MDN: outline](https://developer.mozilla.org/en-US/docs/Web/CSS/outline) and [MDN: :focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | outline-width, outline-style, outline-color, outline-offset utilities and their focus variants |
| `src/scss/variables/_variables_layout.scss` | Maps `$outlinesizes`, `$outlineoffsets`, `$outlinestyles`, `$outlinecolors` |

### Compiled output

Run `npm run build` to compile the SCSS; all outline classes end up in `public/css/omnia_main.css`.

### Related pages

[Outline-width](./outline-width.md) · [Outline-style](./outline-style.md) · [Outline-color](./outline-color.md) · [Outline-offset](./outline-offset.md)
