# Blend Modes

Source: https://omniacss.eu/docs/effects/blend (version 0.19.10)

Control how an element's content blends with its background using `.mix-blend-{mode}`, and how an element's own background layers blend with `.bg-blend-{mode}`.

### Blend Modes — what it does

`mix-blend-mode` blends an element with whatever is painted _behind_ it (siblings and the parent's background), like layer modes in an image editor.

**When to use:** Duotone images, text knocked out of a photo, glows (`screen`), shadows (`multiply`), highlight effects (`difference`).

**Gotchas:** Blending reaches every ancestor layer up to the nearest stacking context, so wrap the group in `.isolate` to keep it contained; the result depends on both layers, so always check light and dark themes; and blending can hurt text contrast. See [MDN: mix-blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode).

### Class reference

| Class | Blending Effect |
| --- | --- |
| `.mix-blend-normal` | No blending (default) |
| `.mix-blend-multiply` | Multiply: darkens |
| `.mix-blend-screen` | Screen: lightens |
| `.mix-blend-overlay` | Multiply or screen by backdrop |
| `.mix-blend-darken` | Keeps the darkest channel |
| `.mix-blend-lighten` | Keeps the lightest channel |
| `.mix-blend-color-dodge` | Brightens the backdrop |
| `.mix-blend-color-burn` | Darkens the backdrop |
| `.mix-blend-hard-light` | Overlay with roles swapped |
| `.mix-blend-soft-light` | Gentle contrast |
| `.mix-blend-difference` | Absolute difference (inverts) |
| `.mix-blend-exclusion` | Softer difference |
| `.mix-blend-hue` | Hue of top, rest of backdrop |
| `.mix-blend-saturation` | Saturation of top |
| `.mix-blend-color` | Hue + saturation of top |
| `.mix-blend-luminosity` | Luminosity of top |
| `.bg-blend-normal` | background-blend-mode: normal |
| `.bg-blend-multiply` | background-blend-mode: multiply |
| `.bg-blend-screen` | background-blend-mode: screen |
| `.bg-blend-overlay` | background-blend-mode: overlay |
| `.bg-blend-darken` | background-blend-mode: darken |
| `.bg-blend-lighten` | background-blend-mode: lighten |
| `.bg-blend-color-dodge` | background-blend-mode: color-dodge |
| `.bg-blend-color-burn` | background-blend-mode: color-burn |
| `.bg-blend-hard-light` | background-blend-mode: hard-light |
| `.bg-blend-soft-light` | background-blend-mode: soft-light |
| `.bg-blend-difference` | background-blend-mode: difference |
| `.bg-blend-exclusion` | background-blend-mode: exclusion |

### mix-blend-mode: all 16 modes

In every picture the same flat magenta circle lies on top of a flat landscape, a strip of six colors and a grey ramp. Only the blend mode of the circle changes. Look at where the circle crosses the white and the black end of the ramp: that is where the modes differ most.

#### All mix-blend modes side by side

HTML:

```html
<!-- .bld-pic draws the landscape with page CSS (sky, hills, six colors, grey ramp) and is isolated;
     .bld-dot is a flat magenta circle on top. With a photo, put an <img> in .bld-pic instead. -->
<div class="bld-pic isolate"><div class="bld-dot mix-blend-normal"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-multiply"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-screen"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-overlay"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-darken"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-lighten"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-color-dodge"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-color-burn"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-hard-light"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-soft-light"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-difference"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-exclusion"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-hue"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-saturation"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-color"></div></div>
<div class="bld-pic isolate"><div class="bld-dot mix-blend-luminosity"></div></div>

<!-- In a real page: a photo with a colored circle on top -->
<div class="relative isolate">
  <img src="landscape.jpg" alt="Hills under a blue sky">
  <div class="absolute round-full mix-blend-multiply inset-1/5 bg-magenta-90"></div>
</div>
```

### background-blend-mode: layers of one element

**What it does:** `background-blend-mode` blends the background layers of a _single_ element with each other and with its `background-color`, no extra markup needed. **When to use:** tinting an image with a brand color (`multiply`, `overlay`), duotone hero backgrounds, textured patterns. **Gotchas:** it never looks at the content behind the element, that is what `mix-blend-mode` is for; and it needs at least two layers (color + image). See [MDN: background-blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/background-blend-mode).

Each card is one element: an orange `background-color` with an image layer on top (six colors above, a grey ramp below). With `.bg-blend-normal` the image hides the orange completely; every other mode mixes the orange into it. `.bg-blend-multiply` is the classic way to tint a photo.

#### All bg-blend modes side by side

HTML:

```html
<!-- .bld-bg (page CSS): an orange background-color under one image layer
     (six colors on top, a grey ramp below). Only the blend class changes. -->
<div class="bld-bg bg-blend-normal"></div>
<div class="bld-bg bg-blend-multiply"></div>
<div class="bld-bg bg-blend-screen"></div>
<div class="bld-bg bg-blend-overlay"></div>
<div class="bld-bg bg-blend-darken"></div>
<div class="bld-bg bg-blend-lighten"></div>
<div class="bld-bg bg-blend-color-dodge"></div>
<div class="bld-bg bg-blend-color-burn"></div>
<div class="bld-bg bg-blend-hard-light"></div>
<div class="bld-bg bg-blend-soft-light"></div>
<div class="bld-bg bg-blend-difference"></div>
<div class="bld-bg bg-blend-exclusion"></div>

<!-- In a real page: tint a photo with a palette color (the photo itself in your own CSS) -->
<div class="hero-photo bg-orange-60 bg-cover bg-blend-multiply"></div>

/* your CSS */
.hero-photo { background-image: url(photo.jpg); }
```

### Practical: three everyday uses

Left: white text with `.mix-blend-difference` over a half white, half black panel; it turns black on the white half and stays white on the black half, so it is readable on both. Middle: a yellow highlighter on top of text; with `.mix-blend-multiply` the text shows through, without it the marker hides the word. Right: a logo on a black square; `.mix-blend-screen` drops the black, so the logo sits directly on the teal background.

#### mix-blend-difference, multiply and screen in real use

HTML:

```html
<!-- bld-split = page CSS of this demo: background: linear-gradient(to right, white 50%, black 50%) -->
<div class="isolate"><strong class="mix-blend-difference">Contrast</strong></div>
<div class="isolate">
  <p><small>Without blending</small>Pay <span>Invoice 1</span> today.</p>
  <p><small>With multiply</small>Pay <span>Invoice 1<span class="mix-blend-multiply"></span></span> today.</p>
</div>
<div class="isolate">
  <div>Company 1</div>
  <div class="mix-blend-screen">Company 1</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`mix-blend-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode) | ✓ 41 | ✓ 79 | ✓ 32 | ✓ 8 | ✓ 28 | ✓ 41 | ✓ 32 | ✓ 8 | ✓ 4.0 | ✓ 28 |
| [`background-blend-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode) | ✓ 35 | ✓ 79 | ✓ 30 | ✓ 8 | ✓ 22 | ✓ 35 | ✓ 30 | ✓ 8 | ✓ 3.0 | ✓ 22 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_effects_advanced.scss`. See [MDN: mix-blend-mode](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode), [MDN: background-blend-mode](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_effects_advanced.scss` | Classes documented on the Blend Modes page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Filters & Backdrop](./filters.md) · [Transitions](./transitions.md)
