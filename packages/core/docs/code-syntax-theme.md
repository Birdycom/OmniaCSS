# From VS Code theme to code-syntax CSS

Source: https://omniacss.eu/docs/code-syntax-theme (version 0.19.12)

How the colors of the VS Code theme (Birdycom Omnia Dark) end up in the CSS for code blocks. One shared set of variables serves HTML, CSS, PHP, JS, JSON and Python. The technical reference (files, script, token variables) is on [Code syntax](./code-syntax.md).

### Starting point

The theme `src/json/omniathememain.json` holds `colors` (the editor UI) and `tokenColors` (scope → foreground / fontStyle). The syntax CSS (`oc-code-syntax.css`) colors classes such as `.hl-tag`, `.hl-attr` and `.hl-string`; the docs highlighter (`apps/docs/src/lib/highlight.mjs`) adds those spans during the build. The goal: code blocks on the site in the same colors as in the editor, with one theme CSS file for every language.

### Overview per language (theme → CSS)

One set of CSS custom properties: the conversion script reads the theme JSON and fills `--oc-syntax-*`. That way one file works for HTML, PHP, JS and the rest.

### General token types

| Token type | CSS variable / class | Omnia (example) |
| --- | --- | --- |
| Comment | `--oc-syntax-comment` / `.hl-comment` | `var(--color-purple-2)` |
| String | `--oc-syntax-string` / `.hl-string` | `var(--color-green-2)` |
| Keyword | `--oc-syntax-keyword` / `.hl-keyword` | `var(--color-purple-2)` |
| Variable | `--oc-syntax-variable` / `.hl-variable` | `var(--color-skycyan-30)` |
| Function | `--oc-syntax-function` / `.hl-function` | `var(--color-skycyan-60)` |
| Number | `--oc-syntax-number` / `.hl-number` | `var(--color-peru-40)` |
| Operator | `--oc-syntax-operator` / `.hl-operator` | `var(--color-red-50)` |
| Constant | `--oc-syntax-constant` / `.hl-constant` | `var(--color-skycyan-70)` |
| Storage | `--oc-syntax-storage` / `.hl-storage` | `var(--color-green-2)` |

### HTML

| Token type | CSS variable / class | Color |
| --- | --- | --- |
| Tag | `--oc-syntax-tag` / `.hl-tag` | `var(--color-brown-10)` |
| Attribute | `--oc-syntax-attr` / `.hl-attr` | `var(--color-skycyan-70)` |
| Attribute value | `--oc-syntax-string` / `.hl-string` | `var(--color-green-2)` |
| Comment | `--oc-syntax-comment` / `.hl-comment` | `var(--color-purple-2)` |

### CSS

| Token type | CSS variable / class | Color |
| --- | --- | --- |
| Property | `--oc-syntax-prop` / `.hl-prop` | `var(--color-green-2)` |
| Value | `--oc-syntax-value` / `.hl-value` | `var(--color-teal-10)` |
| Selector .class | `--oc-syntax-cls` / `.cls` | `var(--color-wheat-70)` |
| Selector #id | `--oc-syntax-id` / `.hl-id` | `var(--color-skycyan-70)` |
| Unit | `--oc-syntax-unit` / `.hl-unit` | `var(--color-peru-40)` |

### Editor (all languages)

| Used for | CSS variable | Color |
| --- | --- | --- |
| Code block background | `--oc-syntax-bg` | `var(--color-black-30)` |
| Default text | `--oc-syntax-fg` | `var(--color-silver-60)` |

PHP, JS, JSON and Python use the same general token types above; the theme JSON has the right scope names for each language. The script looks up each scope or name and fills one set of variables.

### Mapping: theme scope → our class (HTML)

For the current HTML highlighter: which theme entry belongs to which CSS class.

| Our class | Used for | Theme source (scope / name) |
| --- | --- | --- |
| `.hl-tag` / `.tag` | HTML tag names | HTML Entity Name Tag |
| `.hl-attr` / `.attr` | HTML attribute names | Entity Other Attribute Name |
| `.hl-string` / `.val` | Attribute value / string | HTML String |
| `.hl-comment` / `.cmt` | Comment | Comment |
| `.hl-prop` / `.prop` | CSS property name | [VSCODE-CUSTOM] Css Property Name |
| `.hl-value` | CSS property value | [VSCODE-CUSTOM] Css Property Value |
| `.cls` | Class in code | [VSCODE-CUSTOM] Css Entity Other Attribute Name Class |
| **pre.code** | Background / text | colors.editor.background / editor.foreground |

### How the CSS is made

A **build script** does it: `oc-code-syntax.css` holds all token classes and the Omnia Dark theme variables in one file. The script reads `src/json/omniathememain.json`, finds the right `tokenColors` or `colors` entry for each token type, and updates the `:root` block in `oc-code-syntax.css`.

The command (`npm run code-syntax-theme`) and where the script lives: [Code syntax → Theme generation](./code-syntax.md#theme-generation).

### Other languages (for example PHP)

The same CSS file serves every code block. For PHP or JS a highlighter must turn the source into HTML with the same classes (`.hl-keyword`, `.hl-string`, `.hl-variable` and so on), for example Prism or Highlight.js with a custom theme, or an extension of `apps/docs/src/lib/highlight.mjs`. The overview per language on this page is the reference for which theme scope belongs to which token type.

### Next step

Files, usage, the theme generation script and the token variables: [Code syntax](./code-syntax.md).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`oklch() (OKLCH color model)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `oc-code-syntax.css`. See [MDN: oklch() (OKLCH color model)](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix).

### SCSS source

| File | Contains |
| --- | --- |
| `public/css/oc-code-syntax.css` | Classes documented on the From VS Code theme to code-syntax CSS page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Code syntax](./code-syntax.md)
