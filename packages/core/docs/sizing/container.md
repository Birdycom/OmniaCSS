# Container

Source: https://omniacss.eu/docs/sizing/container (version 0.19.12)

A component for fixing an element's width to the current breakpoint.

### Container — what it does

`.container` centres a block, adds horizontal padding and caps its `max-width` per breakpoint, so page content never gets uncomfortably wide. It sets `width: 100%` first, so on small screens it simply fills the viewport. Nest it only once per page section; for components that react to their own width, use a container-query (`.container-inline-size`) instead, which is a different feature.

**When to use:** The text and cards of a page, centered with space at both sides.

**Gotchas:** It sets `width: 100%` first, so on small screens it simply fills the viewport.

| Breakpoint | Max-Width |
| --- | --- |
| `Default` | 100% (with 1rem padding left and right) |
| `small` (screen from 43rem / 688px) | 41rem (656px) |
| `medium` (screen from 62rem / 992px) | 60rem (960px) |
| `large` (screen from 82rem / 1312px) | 80rem (1280px) |

### The container on four screen widths

The container reacts to the width of the _screen_, not to the box it sits in. So instead of a live box, this diagram draws four screens to one scale. Each grey bar is a screen, the green block is the `.container` on that screen, and the grey space next to it is the free margin that centres it.

#### Container max-width per breakpoint

HTML:

```html
<header class="bg-teal-70">                 <!-- the band runs across the full screen -->
  <div class="container">Logo and menu</div>
</header>
<main class="container">
  <!-- page content: 100% on a phone, at most 41, 60 or 80rem on bigger screens -->
  <div><code>Phone</code><span>Screen 24rem (384px)</span></div>
  <span>100%</span>
  <div><code>Tablet</code><span>Screen 48rem (768px)</span></div>
  <span>41rem (656px)</span>
  <div><code>Laptop</code><span>Screen 64rem (1024px)</span></div>
  <span>60rem (960px)</span>
  <div><code>Desktop</code><span>Screen 96rem (1536px)</span></div>
  <span>80rem (1280px)</span>
  <span></span>
  <ul>
    <li><i class="bg-forestgreen-60"></i>Content area of .container</li>
    <li><i></i>1rem padding</li>
    <li><i class="bg-muted"></i>Rest of the screen</li>
  </ul>
</main>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`container-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_container.scss`. See [MDN: @container](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container), [MDN: container-type](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_container.scss` | Classes documented on the Container page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Min/Max Height](./min-max-height.md) · [Aspect Ratio](./aspect.md)
