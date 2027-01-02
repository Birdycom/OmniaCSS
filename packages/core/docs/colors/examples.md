# Practical Examples

Source: https://omniacss.eu/docs/colors/examples (version 0.19.11)

Common utility combinations and real-world scenarios.

### Basic Combinations

#### Omnia scale, HTML color and RAL base color

HTML:

```html
<!-- Omnia scale -->
<div class="bg-red-70 text-white">
  Omnia scale
  <span><span>.bg-red-70</span><span>.text-white</span></span>
</div>

<!-- HTML color name, with a darker tone on hover -->
<div class="bg-cornflowerblue text-ral9005 hover:bg-cornflowerblue-90 hover:text-white transition-colors duration-200">
  HTML color (hover me)
  <span><span>.bg-cornflowerblue</span><span>.hover:bg-cornflowerblue-90</span></span>
</div>

<!-- RAL base color -->
<div class="bg-ral1003 text-ral9005">
  RAL base color
  <span><span>.bg-ral1003</span><span>.text-ral9005</span></span>
</div>
```

### Hover States

#### Hover the buttons: each one turns clearly darker

HTML:

```html
<button type="button" class="oc-btn oc-btn--lg bg-royalblue-60 hover:bg-royalblue-95 text-white transition-colors duration-200">Save changes</button>
<button type="button" class="oc-btn oc-btn--lg bg-green-60 hover:bg-green-95 text-white transition-colors duration-200">Publish</button>
<button type="button" class="oc-btn oc-btn--lg bg-red-70 hover:bg-red-95 text-white transition-colors duration-200">Delete</button>
```

### Responsive Overrides

Color utilities have no responsive prefix of their own; combine the color classes with the responsive display utilities (`md:hidden`, `none md:block`) to switch colors per breakpoint.

#### Resize the window: blue below 50rem, green from 50rem up

HTML:

```html
<div class="w-full">
  <div class="md:hidden">
    <div class="bg-vividblue-90">Below 50rem: blue</div>
  </div>
  <div class="none md:block">
    <div class="bg-green-70">50rem and wider: green</div>
  </div>
  <i class="bg-vividblue-90"></i>
  <div><b>Below 50rem</b>Phones and narrow windows <span class="md:hidden">now</span></div>
  <i class="bg-green-70"></i>
  <div><b>50rem and wider</b>Tablets and desktops <span class="none md:inline">now</span></div>
</div>
```

[Open the palette reference](./palettes.md#default-palette-reference)

## Customizing Theme

Extending and overriding the default palette.

Modify color sources in `src/scss/json/` and rebuild the framework.

#### Live: re-theme a component by overriding tokens on a wrapper

HTML:

```html
<!-- .ce-card: a card of your own that only reads theme tokens; the wrapper class sets the tokens (CSS tab) -->
<div class="ce-card">
  <b>Product 1</b>
  <span>Uses the Omnia theme tokens as they are.</span>
  <button type="button">Add to cart</button>
</div>
<div class="ce-card ce-promo">
  <b>Product 2</b>
  <span>Same markup. The wrapper sets four tokens.</span>
  <button type="button">Add to cart</button>
</div>
<div class="ce-card ce-calm">
  <b>Product 3</b>
  <span>Same markup, a teal set of tokens.</span>
  <button type="button">Add to cart</button>
</div>
```

CSS:

```css
/* The card only uses theme tokens */
.ce-card { display: grid; gap: 0.6rem; padding: 1.25rem; border: 2px solid var(--oc-border); border-radius: 12px;
           background: var(--oc-card); color: var(--oc-foreground); }
.ce-card button { justify-self: start; padding: 0.6rem 1.1rem; border: 0; border-radius: 8px;
                  background: var(--oc-primary); color: var(--oc-primary-foreground); }

/* Override the tokens on the wrapper: the same card changes color */
.ce-promo {
  --oc-card: light-dark(color-mix(in oklch, var(--color-orange-60) 14%, var(--color-white-50)),
                        color-mix(in oklch, var(--color-orange-60) 16%, var(--color-black-50)));
  --oc-border: var(--color-orange-60);
  --oc-primary: var(--color-orange-95);
  --oc-primary-foreground: var(--color-white-50);
}
.ce-calm {
  --oc-card: light-dark(color-mix(in oklch, var(--color-teal-70) 10%, var(--color-white-50)),
                        color-mix(in oklch, var(--color-teal-70) 22%, var(--color-black-50)));
  --oc-border: var(--color-teal-70);
  --oc-primary: var(--color-teal-70);
  --oc-primary-foreground: var(--color-white-50);
}
/* For a permanent change: edit src/scss/json/omnia-colors.json and run npm run build */
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`oklch() (OKLCH color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_colors_omnia.scss`, `_colors_mix.scss`, `_colors_tokens.scss`. See [MDN: oklch() (OKLCH color model)](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_colors_omnia.scss` | Classes documented on the Practical Examples page |
| `src/scss/utilities/_colors_mix.scss` | Classes documented on the Practical Examples page |
| `src/scss/utilities/_colors_tokens.scss` | Classes documented on the Practical Examples page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Palettes](./palettes.md)
