# Layout Module: Header + Footer

Source: https://omniacss.eu/docs/layout-module (version 0.19.12)

This module gives one shared header and footer for all pages. It keeps style and behavior the same on home and docs.

### Files

- `public/css/oc-layout-module.css`(shared styles)
- `apps/docs/src/layouts/ContentPage.astro`(header, sidebars and footer rendered at build time — no script)

### Required HTML

```html
<link rel="stylesheet" href="../css/oc-layout-module.css">
<body
  data-ocm-mode="docs"
  data-ocm-root="../../"
  data-ocm-active="docs-new"
  data-ocm-brand-version="v0.1.5"
  data-ocm-footer-text="OmniaCSS - Inhouse design system documentation">
  <div data-ocm-header-slot></div>
  ...
  <div data-ocm-footer-slot></div>
  <!-- header/footer are rendered by the docs build -->
```

### Body data settings

- `data-ocm-mode`:`home`or`docs`. Docs mode uses fixed header.
- `data-ocm-root`: relative base path for nav links (example:`../../`).
- `data-ocm-active`: active nav id (`home`,`colors`,`docs-new`, ...).
- `data-ocm-brand-version`: brand suffix text after dot (default`v1`).
- `data-ocm-footer-text`: custom footer label.

### CSS variables you can use

- `--ocm-header-height`: header height (default`60px`)
- `--ocm-footer-height`: footer height (default`36px`)
- `--ocm-header-border`: border color for header/footer lines
- `--ocm-header-bg`: header background color
- `--ocm-footer-bg`: footer background color
- `--ocm-text`,`--ocm-text-soft`,`--ocm-accent`,`--ocm-font`

### The page skeleton

Header and footer keep their fixed heights; the content area gets the rest, and the sidebar and content scroll inside it.

#### --ocm-header-height (60px) + content + --ocm-footer-height (36px)

CSS:

```css
.content {
  height: calc(100vh - var(--ocm-header-height) - var(--ocm-footer-height));
  overflow: auto;   /* scroll here, not on body */
}
```

HTML:

```html
<!-- The preview is a drawing of the page; the real structure is: -->
<div class="bg-vividblue-90"><b>Header</b><span>--ocm-header-height: 60px</span></div>
<b>Sidebar</b>
<span>Scrolls on its own.</span>
<div>
  <b>Content</b>
  <span>Height: <span>calc(100vh - var(--ocm-header-height) - var(--ocm-footer-height))</span></span>
  <span>Long pages scroll here, not on body, so header and footer stay in place.</span>
</div>
<div class="bg-slateblue-70"><span>Footer</span><span>--ocm-footer-height: 36px</span></div>
```

### Notes

- For docs layout, use your content wrapper height with`calc(100vh - var(--ocm-header-height) - var(--ocm-footer-height))`.
- Keep sidebar/content scroll inside the layout, not on`body`.
- Use one module to avoid style drift between pages.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@view-transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@view-transition) | ✓ 126 | ✓ 126 | ✓ 162 | ✓ 18.2 | ✓ 112 | ✓ 126 | ✓ 162 | ✓ 18.2 | ✓ 28.0 | ✓ 83 |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `oc-layout-module.css`. See [MDN: @view-transition](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@view-transition), [MDN: position](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark).

### SCSS source

| File | Contains |
| --- | --- |
| `public/css/oc-layout-module.css` | Classes documented on the Layout Module: Header + Footer page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Docs home](./index.md)
