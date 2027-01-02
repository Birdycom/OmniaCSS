# Variables (Custom Properties)

Source: https://omniacss.eu/docs/variables/ (version 0.19.10)

### Variables (Custom Properties) — what it does

Custom properties (`--name: value`, read with `var(--name, fallback)`) inherit through the DOM, can be changed per element, per state or per media query, and are live: change one and everything that uses it updates. All OmniaCSS colors are variables (`--color-{name}-{step}`), the theme is built on `--oc-*` tokens, and several utilities read a variable you can override (`--oc-stagger`, `--oc-fan`). See [MDN: Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties).

**When to use:** One value you use in many places, such as a brand color or the space in a card.

**Gotchas:** A variable that does not exist makes the whole declaration invalid. Give a fallback: `var(--name, 1rem)`.

### OmniaCSS variables

| Variable | Meaning |
| --- | --- |
| `--color-{name}-{2…95\|100}` | Omnia, HTML palette tone (OKLCH); `-100` is the base color |
| `--color-{name}-mix-{0…100}` | The color mixed with transparent (alpha steps) |
| `--color-ral{nnnn}` | RAL Classic colors |
| `--oc-foreground`, `--oc-background`, `--oc-card`, `--oc-muted`, `--oc-border`, `--oc-primary` … | Theme tokens: `light-dark()` of Omnia colors |
| `--oc-stagger` | Step for `.delay-stagger` (default 60ms) |
| `--oc-fan` | Angle for `.fan` (default 6deg) |

### Scope, inheritance and fallback

A variable set on an element applies to that element and all its descendants. `var(--x, fallback)` uses the fallback when `--x` is not set. The same card component below gets three looks from one inline variable.

#### One component, three values of --va-accent

HTML:

```html
<div class="va-card">
  <strong>Default</strong><span>No variable: fallback colors.</span><button type="button">Action</button>
</div>
<div class="va-card" style="--va-accent: var(--color-vividblue-90)">
  <strong>Blue</strong><span>--va-accent set inline.</span><button type="button">Action</button>
</div>
<div class="va-card" style="--va-accent: var(--color-magenta-90)">
  <strong>Magenta</strong><span>Same component, another value.</span><button type="button">Action</button>
</div>
```

CSS:

```css
.va-card        { display: grid; gap: 0.5rem; padding: 1rem; border: 2px solid var(--va-accent, var(--oc-border)); border-top-width: 8px; border-radius: 12px; }
.va-card button { background: var(--va-accent, var(--color-gray-80)); color: var(--color-white-50); }
```

### Theming with :has() and one variable

The radio buttons set `--va-brand` on the whole panel through `:has()`. The background, button and bar all derive from it with `color-mix()`. No JavaScript.

#### Pick a brand color

HTML:

```html
<div class="va-theme">
  <div class="va-swatches" role="radiogroup" aria-label="Brand color">
    <label style="--sw: var(--color-vividblue-90)"><input type="radio" name="va-brand" value="blue" checked aria-label="Blue"></label>
    <label style="--sw: var(--color-magenta-90)"><input type="radio" name="va-brand" value="magenta" aria-label="Magenta"></label>
    <label style="--sw: var(--color-forestgreen-60)"><input type="radio" name="va-brand" value="green" aria-label="Green"></label>
    <label style="--sw: var(--color-orange-95)"><input type="radio" name="va-brand" value="orange" aria-label="Orange"></label>
  </div>
  <strong>Company 1</strong>
  <p>Pick a color above: the panel tint, the bar, the chip and the button all follow one variable.</p>
  <div class="va-bar"></div>
  <div class="va-actions"><button type="button" class="va-btn">Brand button</button><span class="va-chip">Tint from color-mix()</span></div>
</div>
```

CSS:

```css
.va-theme { --va-brand: var(--color-vividblue-90);
            background: color-mix(in oklch, var(--va-brand) 10%, var(--oc-card)); }
.va-theme:has(input[value="magenta"]:checked) { --va-brand: var(--color-magenta-90); }
.va-theme:has(input[value="green"]:checked)   { --va-brand: var(--color-forestgreen-60); }
.va-theme:has(input[value="orange"]:checked)  { --va-brand: var(--color-orange-95); }
.va-swatches label { inline-size: 2.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--sw); }
.va-swatches input { appearance: none; inline-size: 0.6rem; aspect-ratio: 1; border-radius: 50%; }
.va-swatches input:checked { background: var(--color-white-50); }
.va-btn, .va-bar { background: var(--va-brand); }
.va-chip { background: color-mix(in oklch, var(--va-brand) 15%, var(--oc-card)); }
```

### @property: typed variables you can animate

An unregistered variable is just text and jumps from value to value. Register it with `@property` and the browser can interpolate it: an integer becomes a counter, a color becomes a gradient you can transition.

#### Hover: an integer counts up, a gradient color fades

HTML:

```html
<div class="va-count-wrap"><span class="va-counter"></span><small>hover me</small></div>
<div class="va-grad">hover me</div>
```

CSS:

```css
@property --va-num { syntax: "<integer>"; inherits: false; initial-value: 0; }
.va-counter { counter-reset: va var(--va-num); transition: --va-num 2s ease-out; }
.va-counter::after { content: counter(va) "+"; }
.va-count-wrap:hover .va-counter { --va-num: 2500; }

@property --va-from { syntax: "<color>"; inherits: false; initial-value: transparent; }
.va-grad { --va-from: var(--color-vividblue-90);
           background: linear-gradient(135deg, var(--va-from), var(--color-magenta-90));
           transition: --va-from 0.6s; }
.va-grad:hover { --va-from: var(--color-orange-95); }
```

### Variables in OmniaCSS utilities

Utilities that read a variable can be tuned without new classes: set it inline, on a parent, or in a state.

#### --oc-fan inline, .stagger-250

HTML:

```html
<div class="va-hand" style="--oc-fan: 12deg">
  <div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div><div class="fan"></div>
</div>

<ul class="group stagger-250">
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Invoice 1</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Invoice 2</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Invoice 3</li>
  <li class="group-hover:bg-teal-70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 delay-stagger">Invoice 4</li>
</ul>

<!-- The same works for your own variables, read by a style query: -->
<div style="--status: danger"> … </div>   <!-- @container style(--status: danger) { … } -->
```

CSS:

```css
/* Card look of the hand (page CSS; .fan and its rotation come from OmniaCSS) */
.va-hand { display: flex; justify-content: center; }
.va-hand > div { inline-size: 3.25rem; aspect-ratio: 5 / 7; margin-inline: -0.6rem; border-radius: 10px; }
```

### Advanced: the space toggle

A variable set to a single space is valid but empty; set to `initial` it is "guaranteed invalid", so `var()` falls back. That makes an on/off switch inside a single value.

#### --va-on: ; (on) versus --va-on: initial (off)

HTML:

```html
<span class="va-toggle">On: green background</span>
<span class="va-toggle is-off">Off: no background</span>
```

CSS:

```css
.va-toggle        { --va-on: ; background: var(--va-on) var(--color-forestgreen-60);
                    color: var(--va-on) var(--color-white-50); }
.va-toggle.is-off { --va-on: initial; }   /* var() invalid → background falls back to its initial value */
```

## Browser support

Custom properties and `var()` work everywhere. `@property` is in all current browsers; style queries on variables are new in Firefox.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`custom-property`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--*) | ✓ 49 | ✓ 15 | ✓ 31 | ✓ 9.1 | ✓ 36 | ✓ 49 | ✓ 31 | ✓ 9.3 | ✓ 5.0 | ✓ 36 |
| [`var()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var) | ✓ 49 | ✓ 15 | ✓ 31 | ✓ 9.1 | ✓ 36 | ✓ 49 | ✓ 31 | ✓ 9.3 | ✓ 5.0 | ✓ 36 |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| `@container style_queries_for_custom_properties` | ✓ 111 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 97 | ✓ 111 | ✓ 151 | ✓ 18 | ✓ 22.0 | ✓ 75 |
| [`:has()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |

Notes:

- @container style_queries_for_custom_properties, Safari: The document element cannot be a container. See bug 271040.
- @container style_queries_for_custom_properties, Safari iOS: The document element cannot be a container. See bug 271040.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The color tokens come from `_colors_tokens.scss` (compiled to `oc-colors.css`). See [MDN: var()](https://developer.mozilla.org/en-US/docs/Web/CSS/var) and [MDN: @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_colors_tokens.scss` | --color-* tokens (tone + mix) |
| `src/scss/utilities/_css_functions.scss` | utilities that read --oc-stagger / --oc-fan |

### Compiled output

Run `npm run build`; the tokens end up in `public/css/oc-colors.css`.

### Related pages

[At-rules](../at-rules/index.md) · [CSS Functions](../functions/index.md) · [Color functions](../colors/functions.md)
