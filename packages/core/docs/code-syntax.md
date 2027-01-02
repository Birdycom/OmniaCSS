# Code syntax

Source: https://omniacss.eu/docs/code-syntax (version 0.19.10)

Technical reference: files, usage, the theme generation script and the token variables. How the colors get from the VS Code theme into the CSS, and the mapping per language, is on [Theme to CSS](./code-syntax-theme.md).

### Files

| File | Contains |
| --- | --- |
| `public/css/oc-code-syntax.css` | Base block (`pre.code`), all token classes (e.g. `.hl-tag`, `.hl-keyword`), `--oc-syntax-*` variables (Omnia Dark). To refresh from theme: `npm run code-syntax-theme`. |

### Usage

Use `<pre class="code"><code>...</code></pre>`. Tags, attributes and strings get spans with `.hl-tag`, `.hl-attr`, `.hl-string`, etc. The docs build highlights code ahead of time (no script in the page); in your own project wrap tokens in the same `.hl-*` spans or render them on the server.

### Example

Every code block on this site, like the one below, is highlighted this way.

```html
<div class="oc-block-hero">
  <span class="oc-block-hero-badge">New</span>
  <h1>Headline</h1>
</div>
```

### Theme generation

To regenerate the Omnia theme CSS from the VS Code theme JSON:

```shell
npm run code-syntax-theme
```

Runs `scripts/build-code-syntax-theme.mjs`: reads `src/json/omniathememain.json`, maps `tokenColors` and `colors.editor.*` to `--oc-syntax-*`, and updates the `:root` block in `oc-code-syntax.css` in place. Mapping per language: [Theme to CSS → overview per language](./code-syntax-theme.md#overview).

### Token variables (overview)

Variables used by `oc-code-syntax.css`. Same set for all languages (HTML, CSS, PHP, JS, JSON, Python).

| Variable | Used for |
| --- | --- |
| `--oc-syntax-bg`, `--oc-syntax-fg` | Code block background and default text |
| `--oc-syntax-tag`, `--oc-syntax-attr`, `--oc-syntax-string`, `--oc-syntax-comment` | HTML |
| `--oc-syntax-prop`, `--oc-syntax-value`, `--oc-syntax-cls`, `--oc-syntax-id`, `--oc-syntax-unit` | CSS |
| `--oc-syntax-keyword`, `--oc-syntax-variable`, `--oc-syntax-function`, `--oc-syntax-number`, `--oc-syntax-operator`, `--oc-syntax-constant`, `--oc-syntax-storage`, `--oc-syntax-key` | PHP, JS, Python, JSON (when highlighters output `.hl-*` classes) |

### UI component

A reusable Code block component page is available under UI Components for demos and copy-paste usage: [Code block (syntax)](https://omniaui.eu/ui/components/code).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`tab-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/tab-size) | ✓ 21 | ✓ 79 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 15 | ✓ 25 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 1.5 | ✓ 14 |
| [`white-space`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

SCSS does not generate these files; they are hand-maintained (base) and generated (theme).

### Related

- [Theme to CSS (how it works, mapping per language)](./code-syntax-theme.md)
- [UI: Code block component](https://omniaui.eu/ui/components/code)
- [UI: Blocks](https://omniaui.eu/ui/blocks)
