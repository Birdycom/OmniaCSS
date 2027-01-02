# Colors

Source: https://omniacss.eu/docs/colors/ (version 0.19.11)

Full color model and utility strategy: configuration, variable sources, utility generation, and usage examples.

| Type / Class | Style / Output |
| --- | --- |
| `.bg-{color}-{step}` | `background-color: oklch(...)` |
| `.text-{color}-{step}` | `color: oklch(...)` |
| `.hover:bg-{color}-{step}` | `:hover { background-color: ... }` |
| `.bg-{color}-mix-{step}` | `color-mix(in oklch, color step%, transparent)` |
| `var(--color-{color}-{step})` | CSS Variables on `:root` |

The demo further down shows the color classes at work. The hover classes have their example on [Practical Examples](./examples.md), the `-mix-` classes on [Color-mix](./palettes.md).

## All pages in this section

Every page of the Colors module with a small live example. Click a title to open the page.

[Color Settings](./system.md)

Every color has steps from 2 (light) to 95 (dark), in one JSON file.

2040608095

[Color-mix (Transparent)](./palettes.md)

The `-mix-` classes: a color at 10 to 100% strength, the rest see-through.

10305080100

[Practical Examples](./examples.md)

Color classes in real UI: on hover a button jumps to any step you pick.

[Color Functions](./functions.md)

Relative colors, `color-mix()`, `light-dark()` and `-current-` classes.

**Paid** Order 1 was paid on Monday.

## Working with Colors

Using background, text, border, and outline utilities.

### Basic Usage

```html
<div class="bg-red-70 text-white p-2">Red Background</div>
<div class="border-blue-50 outline-blue-50 p-2">Border + Outline</div>
```

### Demo Preview

#### bg-*, text-*, decoration-*, border-*, outline-* and caret-*

HTML:

```html
<div class="bg-red-70 text-white font-semibold">Order 1 is overdue</div>
<span class="underline decoration-red decoration-2 underline-offset-7">Only the line is red, the text keeps its color.</span>
<div class="border-2 border-solid border-blue-50 outline-2 outline-solid outline-blue-50 outline-offset-4">Border inside, outline 4px outside.</div>
<input class="caret-red" type="text" value="Click here and type" aria-label="Caret color sample">
```

### Adjusting Opacity

Combine color utilities with opacity classes.

```html
<div class="bg-blue-50 opacity-100">100%</div>
<div class="bg-blue-50 opacity-40">40%</div>
```

## Referencing in CSS

Using design tokens directly in your stylesheets.

OmniaCSS emits `--color-{name}-{step}` on `:root`. Use these variables for custom components.

```css
.custom-panel {
  background-color: var(--color-blue-50);
  color: var(--color-white);
}
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`oklch() (OKLCH color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`background-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| `Relative Oklch colors` | ✓ 122 | ✓ 122 | ✓ 128 | ✓ 18 | ✓ 108 | ✓ 122 | ✓ 128 | ✓ 18 | ✓ 26.0 | ✓ 81 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_colors_omnia.scss`, `_colors_mix.scss`, `_colors_tokens.scss`. See [MDN: oklch() (OKLCH color model)](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: background-color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color), [MDN: color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_colors_omnia.scss` | Classes documented on the Colors page |
| `src/scss/utilities/_colors_mix.scss` | Classes documented on the Colors page |
| `src/scss/utilities/_colors_tokens.scss` | Classes documented on the Colors page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Color System](./system.md) · [Color Functions](./functions.md) · [Palettes](./palettes.md)
