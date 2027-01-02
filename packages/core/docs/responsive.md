# Responsive, Dark Mode & State Variants

Source: https://omniacss.eu/docs/responsive (version 0.19.12)

Use prefix-based modifiers to apply utilities conditionally. Responsive (sm:/md:/lg:), dark mode (dark:/auto-dark:), states (hover:/focus:/active:) and group hover (group-hover:).

## Breakpoints

OmniaCSS uses three mobile-first breakpoints. Each prefix generates a `min-width` media query.

| Prefix | Min-width | CSS |
| --- | --- | --- |
| `sm:` | 36rem (576px) | `@media (min-width: 36rem)` |
| `md:` | 50rem (800px) | `@media (min-width: 50rem)` |
| `lg:` | 64rem (1024px) | `@media (min-width: 64rem)` |

## Responsive Utilities

The following utility families have responsive variants:

### Display

```html
<!-- Hidden on mobile, flex on medium+ -->
<div class="none md:flex">...</div>

<!-- Block on mobile, grid on large -->
<div class="block lg:grid lg:grid-cols-3">...</div>
```

### Grid columns

```html
<!-- 1 column mobile, 2 medium, 4 large -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
</div>
```

### Width

```html
<!-- Full width on mobile, half on medium, third on large -->
<div class="w-full md:w-1/2 lg:w-1/3">...</div>
```

### Text alignment

```html
<!-- Center on mobile, left on large -->
<p class="text-center lg:text-left">Responsive text</p>
```

### Spacing

```html
<!-- Tight padding on mobile, more on medium+ -->
<div class="p-1 md:p-2 lg:p-4">Content</div>
```

A variant has the same size as the plain class: `p-1`, `sm:p-1`, `md:p-1` and `lg:p-1` are all 1rem.

### All responsive classes

| Category | Example classes |
| --- | --- |
| Display | `sm:hidden`, `md:flex`, `lg:grid`, `sm:inline-block` |
| Flex | `md:flex-row`, `lg:flex-col`, `sm:wrap`, `md:grow` |
| Grid | `md:grid-cols-2`, `lg:grid-cols-4`, `sm:col-span-full` |
| Width | `md:w-1/2`, `lg:w-1/3`, `sm:w-full`, `md:max-w-lg` |
| Height | `sm:h-full`, `md:h-screen`, `lg:h-auto` |
| Text | `sm:text-center`, `md:text-left`, `lg:text-right` |
| Position | `sm:relative`, `md:sticky`, `lg:fixed` |
| Spacing | `md:p-2`, `lg:m-auto`, `sm:px-2`, `md:mt-2` |
| Gap | `sm:gap-1`, `md:gap-2`, `lg:gap-3` |
| Alignment | `md:justify-center`, `lg:align-items-start` |
| Visibility | `sm:visible`, `md:invisible` |
| Overflow | `md:overflow-hidden`, `lg:overflow-auto` |
| Order | `sm:order-first`, `md:order-2`, `lg:order-last` |
| Opacity | `sm:opacity-50`, `md:opacity-100` |

## Demo

Breakpoints follow the browser window. Make the window narrower or wider: the bar shows which breakpoint is active, and the cards change from four columns to two to one. The three small sketches below show every state at once.

#### Resize the window: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

HTML:

```html
<div data-bp="base"><b>base</b>below 36rem</div>
<div data-bp="sm"><b>sm:</b>36rem and up</div>
<div data-bp="md"><b>md:</b>50rem and up</div>
<div data-bp="lg"><b>lg:</b>64rem and up</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  <div class="bg-teal-70"><b>Product 1</b>Card 1 of 4</div>
  <div class="bg-slateblue-70"><b>Product 2</b>Card 2 of 4</div>
  <div class="bg-chocolate-80"><b>Product 3</b>Card 3 of 4</div>
  <div class="bg-purple-60"><b>Product 4</b>Card 4 of 4</div>
</div>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<!-- The breakpoint ruler and the three small drawings only explain the steps; the grid above is all you need -->
```

## Dark Mode

Dark mode works with CSS only: `color-scheme` + `light-dark()` tokens, switched with a radio group and `:has()`. No JavaScript is needed to switch.

### CSS-only switch (recommended)

Every `--oc-*` theme token is `light-dark(light, dark)`. A `.oc-theme-switch` radio group anywhere on the page sets `color-scheme` on `:root` through `:has()`, so the whole page follows instantly (the header switch of this site works that way).

The demo below is deliberately isolated: it uses its own radio `name` and scopes the same `:has()` trick to the demo box (`.oc-theme-scope`) instead of `:root`, so it only themes the box and never fights with the header switch.

.oc-theme-scope { display: grid; gap: 0.75rem; justify-items: start; padding: 1rem; border: 1px solid var(--oc-border); border-radius: 0.75rem; background: var(--oc-background); color: var(--oc-foreground); } .oc-theme-scope:has(input[value="light"]:checked) { color-scheme: light; } .oc-theme-scope:has(input[value="dark"]:checked) { color-scheme: dark; } .oc-theme-scope .oc-theme-pick { display: inline-flex; gap: 2px; padding: 3px; margin: 0; border: 1px solid var(--oc-border); border-radius: 999px; background: var(--oc-muted); } .oc-theme-scope .oc-theme-pick label { position: relative; padding: 6px 14px; border-radius: 999px; font-size: 0.95rem; color: var(--oc-muted-foreground); cursor: pointer; } .oc-theme-scope .oc-theme-pick input { position: absolute; inset: 0; margin: 0; opacity: 0; pointer-events: none; } .oc-theme-scope .oc-theme-pick label:has(input:checked) { background: var(--oc-background); color: var(--oc-foreground); } .oc-theme-scope .oc-theme-pick label:has(input:focus-visible) { outline: 2px solid var(--oc-ring); }

#### Try it: this switch only themes this box

HTML:

```html
          <div class="oc-eg"><div class="oc-eg__panels oc-eg__panels--min-40">
<div class="oc-eg__panel"><code class="oc-eg__name">.oc-theme-scope:has(input:checked)</code><div class="oc-eg__note">Pick Light or Dark in the box: the card, its text, border and button change theme, the rest of the page does not.</div><div class="oc-eg__stage oc-eg__stage--plain p-0.8"><div class="oc-theme-scope rs-scope">
            <fieldset class="oc-theme-pick" aria-label="Color theme (demo box only)">
              <label><input type="radio" name="oc-theme-demo" value="system" checked> System</label>
              <label><input type="radio" name="oc-theme-demo" value="light"> Light</label>
              <label><input type="radio" name="oc-theme-demo" value="dark"> Dark</label>
            </fieldset>
            <div class="rs-card"><b>Product 1</b><span>Card, text, border and button all use --oc-* tokens built with light-dark(). Pick Light or Dark above: only this box changes.</span><button type="button">Add to cart</button></div>
          </div></div></div>
</div></div>
```

```html
<fieldset class="oc-theme-switch" aria-label="Color theme">
  <label><input type="radio" name="oc-theme" value="system" checked> System</label>
  <label><input type="radio" name="oc-theme" value="light"> Light</label>
  <label><input type="radio" name="oc-theme" value="dark"> Dark</label>
</fieldset>

/* components.css */
:root:has(.oc-theme-switch input[value="light"]:checked) { color-scheme: light; }
:root:has(.oc-theme-switch input[value="dark"]:checked)  { color-scheme: dark; }

/* scoped variant (as in the demo above): only the container is themed */
.oc-theme-scope:has(input[value="dark"]:checked) { color-scheme: dark; }

/* your own styles */
.card { background: light-dark(var(--color-white-50), var(--color-duskblue-100)); }
```

**Remembering the choice:** pure CSS cannot persist state between page loads. The docs site adds one optional, tiny progressive-enhancement script that only stores the selected value in `localStorage` and restores it as `data-theme`. The switching itself never depends on it; without the script the page simply starts in "System" again.

### Fixed theme and the `dark:` variants

Set a fixed theme in markup with `<html data-theme="dark">` (or `class="dark"`; `class="light"` and `data-theme="light"` force light). The theme tokens (`oc-theme.css`) set `color-scheme` for both, so every `light-dark()` value follows the class too; do not reset `color-scheme` on `.dark` in your own CSS. The `dark:` utilities apply below a `.dark` ancestor, so they are meant for pages that are dark from the server or from the markup.

```html
<html class="dark">
  <body>
    <div class="dark:bg-gray-900 dark:text-white">
      Dark mode content
    </div>
  </body>
</html>
```

### Auto-detection

Uses `prefers-color-scheme: dark` to follow the OS. No JS needed.

```html
<div class="auto-dark:bg-gray-900 auto-dark:text-white">
  Automatically dark when OS is in dark mode
</div>
```

### Available dark mode classes

The `dark:` classes follow the theme of the whole page, so the box above does not switch them. Use the theme switch at the top of this site to see them change on a page that uses them.

| Category | Example classes |
| --- | --- |
| Background | `dark:bg-gray-900`, `dark:bg-surface`, `dark:bg-transparent` |
| Text | `dark:text-white`, `dark:text-gray-300`, `dark:text-muted` |
| Border | `dark:border-gray-700`, `dark:border-transparent` |
| Shadow | `dark:shadow-none`, `dark:shadow-md`, `dark:shadow-lg` |
| Display | `dark:hidden`, `dark:block` |
| Opacity | `dark:opacity-50`, `dark:opacity-75` |

## State Variants

Apply utilities on hover, focus, active or focus-visible states.

```html
<!-- Hover: scale up and add shadow -->
<div class="hover:scale-105 hover:shadow-lg transition-all duration-150">
  Hover me
</div>

<!-- Focus: add ring -->
<input class="focus:ring-2 focus:outline-none" type="text">

<!-- Active state -->
<button class="hover:bg-gray-100 active:scale-95">Click me</button>
```

### Demo

Hover each tile (on a touch screen: tap it). One class per effect; the transition is set once on the tiles.

#### hover:scale-105 hover:shadow-lg, hover:opacity-50, hover:rotate-3

HTML:

```html
<!-- .rs-tile: size, rounded corners, white text and a 0.2s transition (page CSS) -->
<div class="rs-tile bg-teal-70 hover:scale-105 hover:shadow-lg" tabindex="0">Grows and lifts</div>
<div class="rs-tile bg-slateblue-70 hover:opacity-50" tabindex="0">Fades to half</div>
<div class="rs-tile bg-chocolate-80 hover:rotate-3" tabindex="0">Tilts a little</div>
```

### Group hover

Parent with class `.group` triggers child state changes on hover.

```html
<div class="group">
  <img src="..." class="group-hover:scale-105">
  <p class="group-hover:text-white">Title</p>
</div>
```

### Disabled state

```html
<button class="disabled:opacity-50 disabled:cursor-not-allowed" disabled>
  Disabled button
</button>
```

### All state classes

| Category | Example classes |
| --- | --- |
| Opacity | `hover:opacity-50`, `focus:opacity-100` |
| Shadow | `hover:shadow-lg`, `focus:shadow-xl` |
| Scale | `hover:scale-105`, `active:scale-95` |
| Rotate | `hover:rotate-3`, `hover:rotate-12` |
| Ring | `focus:ring-2`, `focus:ring-4` |
| Border | `hover:border-blue-500`, `focus:border-gray-400` |
| Background | `hover:bg-gray-100`, `hover:bg-transparent` |
| Text | `hover:text-white`, `focus:text-blue-500` |
| Decoration | `hover:underline`, `hover:no-underline` |
| Cursor | `hover:cursor-pointer` |
| Display | `hover:hidden`, `hover:block` |
| Media, dialog, custom element | `paused:opacity-50`, `group-has-playing:animate-running`, `modal:border-vividblue-80`, `state-[on]:bg-green-50` (see [Selectors](./selectors/index.md#media-states)) |
| Style query | `style-[--tone:warn]:bg-orange-50` (see [Container queries](./container-queries/index.md#style-variant)) |

## Combining Variants

You can combine responsive, dark mode and state variants by stacking classes:

```html
<!-- On mobile: block, on medium: flex, on hover: shadow -->
<div class="block md:flex hover:shadow-lg dark:bg-gray-800">
  Combined variants
</div>

<!-- Responsive grid with hover effects -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-1">
  <div class="p-1 hover:scale-105 hover:shadow-lg dark:bg-gray-900">Card</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@media`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`min-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

Notes:

- min-width, Firefox: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox supports applying min-width to table elements.
- min-width, Opera: CSS 2.1 leaves the behavior of min-width with table undefined. Opera supports applying min-width to table elements.
- min-width, Firefox Android: CSS 2.1 leaves the behavior of min-width with table undefined. Firefox for Android supports applying min-width to table elements.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_responsive.scss`, `_dark_mode.scss`. See [MDN: @media](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-scheme](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme), [MDN: min-width](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_responsive.scss` | Classes documented on the Responsive, Dark Mode & State Variants page |
| `src/scss/utilities/_dark_mode.scss` | Classes documented on the Responsive, Dark Mode & State Variants page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Selectors & Pseudo-classes](./selectors/index.md) · [Utilities](./utilities.md)
