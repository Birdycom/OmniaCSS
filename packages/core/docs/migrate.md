# Migrate

Source: https://omniacss.eu/docs/migrate (version 0.18.1)

Move from Tailwind CSS to OmniaCSS and keep your class names. Switch a Laravel, Vue or React project from Tailwind CSS to OmniaCSS in three steps: your markup stays exactly as it is.

## How it works

A compat layer resolves Tailwind-style class names on demand and emits CSS that only uses OmniaCSS tokens.

- A PostCSS plugin and a Vite plugin scan your Blade, Vue, JSX/TSX and HTML files and emit CSS for the classes they find (variants like`hover:`,`md:`,`dark:`,`group-hover:`, arbitrary values`w-[37px]`, opacity modifiers`bg-red-500/50`, negatives and`!`included).
- Colors map to the**nearest Omnia palette token**(OKLCH):`bg-red-500`becomes`var(--color-red-50)`. No other colors are ever emitted. Semantic names without a definition in your project (`text-primary`,`border-border`,`text-muted-foreground`) use the OmniaCSS theme token of that name, so they follow light and dark mode; a color your project defines always wins.
- The entry`@import "@birdycom/omniacss-migrate"`(what`setup --write`writes, so no Tailwind name is left), or the Tailwind forms`@import "tailwindcss"`and`@tailwind base|components|utilities`, in your CSS are replaced by Omnia core plus the compat output;`@apply`and`@theme`keep working.
- Breakpoints follow OmniaCSS (`sm`36rem,`md`50rem,`lg`64rem); shadows reuse the Omnia shadow values; spacing keeps the familiar 0.25rem step.

## Laravel in 3 steps

### 1. Check coverage and preview the switch

```shell
npx @birdycom/omniacss-migrate scan .      # % of your class occurrences that are supported
npx @birdycom/omniacss-migrate setup .     # dry run: shows every file it would change
```

### 2. Apply it

```shell
npx @birdycom/omniacss-migrate setup . --write
npm uninstall tailwindcss @tailwindcss/vite @tailwindcss/postcss
npm install -D @birdycom/omniacss-migrate
```

Or by hand, in `vite.config.js`:

```css
import omniaMigrate from "@birdycom/omniacss-migrate/vite";
export default defineConfig({
  plugins: [laravel({ input: ["resources/css/app.css", "resources/js/app.js"] }), omniaMigrate()],
});
```

### 3. Build

```shell
npm run dev
```

Your `app.css` does not change. Without Vite, use the PostCSS plugin:

```css
// postcss.config.js
import omniaMigrate from "@birdycom/omniacss-migrate/postcss";
export default { plugins: [omniaMigrate({ content: ["resources/views/**/*.blade.php", "resources/js/**/*.{vue,tsx,jsx,js}"] })] };
```

**Content detection** : without `content` the plugin picks the globs itself. Laravel (`artisan`): `resources/views/**/*.blade.php`, `resources/js/**/*.{js,ts,jsx,tsx,vue,svelte}` and `app/**/*.php`. Laravel for Rust (`Cargo.toml`) and Laravel for Go (`go.mod`), both beta, next to a `resources/` folder: `resources/views/**/*.html` and the same `resources/js` glob. Otherwise `index.html` and `src/**`. When the globs find 0 source files or 0 classes, Vite and PostCSS show a warning.

## Your theme and tailwind.config

`theme.extend.colors`, `fontFamily`, `borderRadius`, `spacing`, `screens`, `darkMode` and `@theme` blocks are read automatically. `setup --write` copies the config theme into your CSS as an `@theme` block, with literal colors mapped to Omnia tokens (use `--keep-brand-colors` to keep them as written).

```css
@theme {
  --color-brand-500: var(--color-vividblue-80);   /* was #3b82f6 */
}
@custom-variant dark (&:where(.dark, .dark *));
```

## Optional: native OmniaCSS class names

Rewrite your markup to real Omnia classes where the CSS is identical. Dry run by default.

```shell
npx @birdycom/omniacss-migrate codemod resources           # report only
npx @birdycom/omniacss-migrate codemod resources --write   # apply
```

Classes without a 1:1 native equivalent are left alone and listed; they keep working through the compat layer. The codemod writes `omniacss-migrate.manifest.json` so a native `p-1` (Omnia, 1rem) is never mixed up with a Tailwind-style `p-1` (0.25rem). Run it over the whole project.

## Coming from Tailwind: the same class in OmniaCSS

The compat layer keeps your Tailwind names working, so you never have to rename. When you write new markup, or run the codemod, these are the native OmniaCSS names. OmniaCSS does not add Tailwind aliases: one name per class.

| Tailwind | OmniaCSS | Note |
| --- | --- | --- |
| `flex`, `grid`, `block`, `inline-flex` | `flex`, `grid`, `block`, `inline-flex` | Same name |
| `hidden` | `none` or `d-none` | display: none |
| `items-center`, `items-start`, `items-end` | `align-items-center`, `align-items-flex-start`, `align-items-flex-end` | OmniaCSS spells out the CSS property |
| `justify-between`, `justify-center`, `justify-end` | `justify-between`, `justify-center`, `justify-flex-end` |  |
| `self-center`, `self-start` | `align-self-center`, `align-self-flex-start` |  |
| `shrink-0`, `grow-0` | `noshrink` (or `flex-shrink-0`), `nogrow` |  |
| `p-4`, `px-4`, `py-2` | `p-1`, `p-inline-1`, `p-block-0.5` | OmniaCSS numbers are rem: divide the Tailwind number by 4 |
| `mt-8`, `mx-auto`, `gap-4`, `gap-6` | `mt-2`, `m-inline-auto`, `gap-1`, `gap-1.5` |  |
| `w-1/2`, `basis-1/2` | `w-perc-1/2`, `basis-perc-1/2` | Fractions carry `perc` |
| `w-full`, `h-screen`, `max-w-md`, `max-w-prose` | `w-full`, `h-screen`, `max-w-md`, `max-w-prose` | Same name |
| `text-sm` | `font-0.8` (0.875rem) | Font size only; Tailwind also sets a line height |
| `leading-tight`, `tracking-wide` | `lineheight-tight`, `letterspacing-8` |  |
| `italic`, `break-words` | `font-italic`, `wrap-break-word` |  |
| `rounded`, `rounded-md`, `rounded-xl`, `rounded-full` | `round-2`, `round-3`, `round-6`, `round-full` |  |
| `rotate-45` | `rotate-prop-45` | The `rotate` property, not `transform` |
| `md:grid-cols-3`, `hover:opacity-100`, `group-hover:opacity-100` | `md:grid-cols-3`, `hover:opacity-100`, `group-hover:opacity-100` | Same prefixes for breakpoints and states |
| `p-1`, `m-2`, `border`, `shadow`, `duration-300`, `col-span-full` … | Same name, other CSS | OmniaCSS has these classes too, with its own values. The compat layer keeps the Tailwind meaning; the codemod leaves them alone |

The codemod finds these pairs by comparing the CSS of both classes, so the list above is what `npx @birdycom/omniacss-migrate codemod` writes. Colors map to the nearest OmniaCSS palette token; see [Colors](./colors/index.md).

## From Bootstrap 3, 4 or 5

Rewrite a Bootstrap site to OmniaCSS utilities and OmniaUI components. Works on HTML, PHP, Blade, Twig and other templates; template code inside class attributes is left untouched. Dry run by default.

```shell
npx @birdycom/omniacss-migrate bootstrap scan .              # report only
npx @birdycom/omniacss-migrate bootstrap codemod . --write   # apply
npx omniacss build -o css/omnia.css                          # OmniaCSS for exactly the classes you use
```

| Bootstrap | Becomes |
| --- | --- |
| Utilities: `mt-3`, `d-md-none`, `justify-content-between`, `text-muted`, `fw-bold`, `w-100` … | The OmniaCSS class with the same CSS, found by its declarations: `mt-1` (both 1rem), `md:d-none`, `justify-between`, `font-bold`, `w-full`. Text and border theme colors (`text-primary`, `text-muted`, `border-danger`) keep their name and use the OmniaCSS theme tokens in the compat stylesheet, so they stay readable in dark mode; background colors (`bg-primary`) map to the nearest Omnia palette token. |
| Components: `btn`, `card`, `alert`, `badge`, `form-control`, `table`, `breadcrumb`, `pagination`, `progress`, `panel` … | OmniaUI: `oc-btn`, `oc-card`, `oc-alert--danger`, `oc-input` (`oc-select` on a select), `oc-table--striped` … |
| Grid: `container`, `row`, `col-md-6`, `offset-*`, `g-3`, `row-cols-*` | Kept, with a generated `bootstrap-compat.css` for exactly the grid classes in use (OmniaCSS breakpoints, a few KB) |
| Utilities without an OmniaCSS twin (`border` 1px, `z-1`, `mt-n1`) | Kept, with their exact CSS in the same compat stylesheet |
| JavaScript components: modal, dropdown, collapse, carousel, navbar, tabs, offcanvas, toast; icon fonts | Reported with the native way: `<dialog>` + `commandfor`, popover, `<details>`, scroll snap with `.scroll-buttons`, OmniaUI tabs |
| The Bootstrap `<link>` | Replaced by `omnia.css`, the OmniaUI CSS and `bootstrap-compat.css`, in the same asset folder |

The report also lists classes your JavaScript toggles (`classList.add('btn-primary')`) that the markup now spells differently, and Bootstrap 3 classes in a Bootstrap 5 site, split into "your own CSS still styles it" and "safe to delete". The version is detected from `package.json`, the `<link>` URL, a local `bootstrap.css` header or the markup; override it with `--bs 3`. With `--breakpoints exact` responsive classes keep Bootstrap's pixel breakpoints (`min-[48rem]:d-none`) instead of the nearest OmniaCSS breakpoint.

## CLI reference

| Command | What it does |
| --- | --- |
| `scan <dir>` | Coverage report: supported share and the list of unsupported classes |
| `setup <project> [--write]` | Plan or apply: package.json, vite/postcss config, CSS theme |
| `codemod <dir> [--write]` | Rewrite to native Omnia class names where 1:1 |
| `build [-c glob] [-o file]` | Write the CSS once, without Vite or PostCSS |
| `css "<class>"` | Print the CSS for one class |
| `bootstrap scan <dir>` | Bootstrap report: what converts, what stays, what needs a hand |
| `bootstrap codemod <dir> [--write]` | Rewrite Bootstrap classes, swap the stylesheet, write `bootstrap-compat.css` |

The same commands are available as `omniacss migrate scan .` in the main CLI.

## Known gaps

- Plugin classes other than`tailwindcss-animate`(typography, forms, Iconify icons) are not generated.
- Custom keyframes in`tailwind.config`are not carried over; add them to your CSS.
- Class names built at runtime from fragments cannot be scanned: use the`safelist`option.
- Breakpoints, shadows and nearest-palette colors differ slightly from the original by design: check the result visually.

## Browser support

Swipe the table sideways to see every browser.

| Feature | Desktop | Mobile |
| --- | --- | --- |
| Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | 1 | 12 | 1 | 1 | 7 | 18 | 4 | 1 | 1.0 | 10.1 |

- Supported
- Partial support
- Coming: in preview / beta
- Behind a flag
- Not supported

Version = first release with support. Hover a cell for notes. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.7 (2026-10-22).
