# OmniaCSS

Modern CSS as utility classes and color tokens, generated for exactly what your project uses.

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/@birdycom/omniacss.svg?label=npm&color=blue)](https://www.npmjs.com/package/@birdycom/omniacss)
[![(CSS) Build and Test](https://img.shields.io/github/actions/workflow/status/Birdycom/OmniaCSS/ci.yml?branch=main&label=%28CSS%29%20Build%20and%20Test&logo=github)](https://github.com/Birdycom/OmniaCSS/actions/workflows/ci.yml)
[![(npm) Release](https://img.shields.io/github/actions/workflow/status/Birdycom/OmniaCSS/release.yml?label=%28npm%29%20Release&logo=github)](https://github.com/Birdycom/OmniaCSS/actions/workflows/release.yml)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Birdycom/OmniaCSS/pulls)

**Docs:** https://omniacss.eu · **Components and blocks:** [OmniaUI](https://github.com/Birdycom/OmniaUI) (https://omniaui.eu)
· **Editor:** [OmniaCSS IntelliSense](packages/vscode) for VS Code and Cursor ([docs](https://omniacss.eu/docs/editor))
· **AI assistants:** [OmniaCSS MCP server](packages/mcp) for Claude, Cursor, Copilot and others

> Since October 2026 the components and blocks live in [OmniaUI](https://github.com/Birdycom/OmniaUI)
> (`@birdycom/omniaui`, `@birdycom/omniaui-blocks`, React, Vue and Blade wrappers). This repository holds the CSS
> part: utilities, tokens, SCSS, the on-demand engine, the CLI (`init` / `build` / `migrate` / `tokens`),
> `@birdycom/omniacss-migrate` and the CSS docs. Both repositories share the **same version number**.

**Version:** `0.19.12` — the same value in `package.json`, every `@birdycom/omniacss*` package and the OmniaUI repository (`MAJOR.MINOR.PATCH`).

## Why OmniaCSS

- **The newest CSS as classes** — anchor positioning, container queries, view transitions, scroll-driven animations,
  `@starting-style`, `light-dark()`, gap decorations, `text-box`, `shape()` … Every docs page shows browser support
  (desktop and mobile) per feature, from MDN browser-compat-data.
- **On demand** — the CLI or the PostCSS plugin scans your project and ships only the classes (and color tokens and
  web fonts) you actually use: from a 12 MB full build down to a few KB.
- **Components in OmniaUI** — CSS-first components and blocks (modal, dropdown, tabs … without JavaScript) live in
  [OmniaUI](https://github.com/Birdycom/OmniaUI) and use these utilities and tokens.
- **Light and dark mode without JavaScript** — every token is `light-dark(light, dark)`; by default the page follows
  the operating system, and `<html data-theme="light|dark">` or the theme switch overrides it.
- **Cascade layers** — the output sits in `@layer omnia`, so your own CSS always wins without `!important`.

## Showcase

A short tour: the homepage playground (click a class chip and the preview and its CSS change), the docs overview,
a docs page with a live anchor-positioning tooltip, the color palette with its values on hover, the OmniaUI
components and blocks, and the switch to the dark theme.

![Tour of omniacss.eu: homepage playground, docs, anchor positioning, color palette tooltip, components, blocks and dark mode](docs/readme/omniacss-tour.gif)

| | |
|---|---|
| ![OmniaCSS homepage with the class playground](docs/readme/omniacss-home.png) | ![OmniaCSS homepage in dark mode](docs/readme/omniacss-home-dark.png) |
| Homepage: type or click classes in the playground and see the CSS they produce | The homepage in dark mode |
| ![Docs overview with the Install, Colors, Modern CSS and Creative CSS entry points](docs/readme/omniacss-docs.png) | ![Glass docs page in dark mode with a live backdrop-filter demo](docs/readme/omniacss-docs-dark.png) |
| Docs overview: every CSS family with its pages | A docs page in dark mode: `.glass` and backdrop filters with a live demo |
| ![Color palette with a tooltip showing HEX, RGB, HSL, OKLCH and OKLAB](docs/readme/omniacss-palettes.png) | ![Release notes for v0.17.0](docs/readme/omniacss-release-notes.png) |
| Color palette: hover a swatch for HEX, RGB, HSL, OKLCH and OKLAB | Release notes: what is new, improved and fixed per version |

Components and blocks are shown in the [OmniaUI README](https://github.com/Birdycom/OmniaUI#showcase).

## Install in a project

Requires Node.js 22 or newer.

### 1. CLI (any project: HTML, Laravel, PHP, static sites)

```bash
npm install -D @birdycom/omniacss-cli
npx omniacss init                 # creates omnia.config.json (detects Laravel, Astro, Nuxt, Vite)
npx omniacss build --watch        # development
npx omniacss build --minify       # production
```

```html
<link rel="stylesheet" href="/css/omnia.css">
```

`omnia.config.json` ([schema](https://omniacss.eu/schema/omnia.config.json)):

```json
{
  "$schema": "https://omniacss.eu/schema/omnia.config.json",
  "content": ["resources/views/**/*.blade.php", "resources/js/**/*.{js,ts,vue,tsx}", "omnia/**/*.html"],
  "output": "public/css/omnia.css",
  "layer": "omnia",
  "minify": false
}
```

### 2. PostCSS plugin (Vite, Laravel Vite, Next.js, Astro, webpack)

```bash
npm install -D @birdycom/omniacss
```

```js
// postcss.config.js
import omniacss from "@birdycom/omniacss/postcss";

export default {
  plugins: [omniacss({ content: ["resources/views/**/*.blade.php", "resources/js/**/*.{vue,tsx}"] })],
};
```

```css
/* resources/css/app.css */
@omnia;

.my-own-class { /* your own CSS wins over @layer omnia */ }
```

With OmniaUI installed, `@omniaui;` (before `@omnia;`) brings in the components, blocks and Pro blocks the content uses, pruned the same way, in `@layer omniaui`.

Vite rebuilds automatically when a content file changes.

### 3. Full build (prototypes)

```bash
npm install @birdycom/omniacss @birdycom/omniaui
```

```js
import "@birdycom/omniacss";   // every utility (large: use option 1 or 2 in production)
import "@birdycom/omniaui";    // components (OmniaUI, separate package)
```

SCSS sources: `@birdycom/omniacss/scss/*`.

### Coming from Tailwind CSS or Bootstrap?

```bash
npx omniacss migrate scan            # Tailwind CSS: what can be converted, keeping your class names
npx omniacss migrate bootstrap scan  # Bootstrap 3, 4 or 5
```

See the [migration guide](https://omniacss.eu/docs/migrate.html).

## Components and blocks

These moved to OmniaUI. Copy them into your project with the `omniaui` CLI:

```bash
npm install -D @birdycom/omniaui
npx omniaui add modal
npx omniaui add pricing --kind block
```

`omniacss build` includes the OmniaUI CSS automatically when `@birdycom/omniaui` is installed (turn it off with `--no-components`).

## Light and dark mode

```html
<html>                      <!-- follows the operating system -->
<html data-theme="dark">    <!-- always dark -->

<!-- Switch, works with CSS (:has) — no script needed -->
<fieldset class="oc-theme-switch" aria-label="Theme">
  <label><input type="radio" name="oc-theme" value="system" checked> System</label>
  <label><input type="radio" name="oc-theme" value="light"> Light</label>
  <label><input type="radio" name="oc-theme" value="dark"> Dark</label>
</fieldset>
```

Utilities with the `dark:` prefix keep working (`.dark` or `data-theme="dark"`).

## Packages

| Package | Contents |
|---------|----------|
| `@birdycom/omniacss` | Utilities (`dist/omnia.css`), color tokens, SCSS sources, on-demand engine (`/engine`), PostCSS plugin (`/postcss`) |
| `@birdycom/omniacss-cli` | `omniacss init / build / migrate / tokens` (bin `omniacss`) |
| `@birdycom/omniacss-migrate` | Tailwind CSS → OmniaCSS: PostCSS/Vite plugin, scan, setup, codemod |
| `@birdycom/omniacss-mcp` | [MCP server](packages/mcp) for AI assistants: check classes, OmniaUI components with their HTML, variants, tokens and docs, convert Tailwind classes |

Components, blocks and framework wrappers: see [OmniaUI](https://github.com/Birdycom/OmniaUI).

## Working on OmniaCSS

```bash
npm install
npm run build        # SCSS → CSS → packages → browser data → docs site in public/
npm run docs:dev     # docs with live reload (Astro)
npm run docs:build   # rebuild only the docs site
npm run docs:check   # checks the /docs pages (browser support and sources)
npm run sync:omniaui # refresh the OmniaUI CSS in public/css from ../omniaUI (after a build there)
```

Structure:

```
src/scss/                 utilities (SCSS source)
packages/core             engine + PostCSS plugin + build output
packages/cli              bin/omniacss.mjs
packages/migrate          Tailwind → OmniaCSS migration
packages/vscode           OmniaCSS IntelliSense for VS Code and Cursor
apps/docs                 Astro docs site
  src/content/            the pages (plain HTML with <oc-demo>, <oc-code>, <oc-compat>)
  src/layouts, src/lib    layout, build-time highlighter, navigation, browser tables
public/                   built site (local: https://omniacss.test with Laravel Herd)
public/css/oc-components.css, oc-blocks.css, oc-code-syntax.css
                          vendored OmniaUI CSS for the docs shell and demos (npm run sync:omniaui)
docs/release-history.json version history
```

Writing a docs page (`apps/docs/src/content/...html`):

```html
<oc-demo title="Clip path">
  <div class="clip-circle size-24 bg-dodgerblue-90"></div>
</oc-demo>                                   <!-- the code is generated from the demo -->

<oc-code lang="css">.my-rule { color: red; }</oc-code>

<oc-compat features="css.properties.clip-path css.types.basic-shape.shape"></oc-compat>
```

At build time, demos, highlighted code blocks (line numbers and the Omnia theme), browser tables, sidebars and
"On this page" are rendered as static HTML. The site loads no JavaScript except one line that remembers the theme.

## Versioning and releases

Semantic versioning (`MAJOR.MINOR.PATCH`):

| Change | Command |
|--------|---------|
| Bug fix, polish | `npm run release -- patch "description"` |
| New utilities or docs page | `npm run release -- minor "description"` |
| Breaking change | `npm run release -- major "description"` |

The command updates every `package.json`, this README and `docs/release-history.json`.
Commit subject: `<type>: [vX.Y.Z] - <short description>`. OmniaUI follows the same version number.

Publishing: push a tag (`git tag v0.11.1 && git push origin v0.11.1`). The release workflow builds, tests and
publishes to npm with Trusted Publishing. Publish OmniaCSS before OmniaUI, which depends on it.

## Recent changes

Newest first.

| Version | Date | Changes |
|--------|-------|-----|
| `0.19.12` | 2027-01-02 | Blood guide complete and tested with Blood 0.0.30 |
| `0.19.11` | 2027-01-02 | Blood, Rust and Go guides: component scripts start, and Blood blocks get a namespace that follows their folder |
| `0.19.10` | 2027-01-02 | The example stays in view above the code of every tab, and the page slides to the code under a tall example |
| `0.19.9` | 2026-12-31 | Blood: the MCP server gives every free OmniaUI component and block as Blood code (experimental) |
| `0.19.8` | 2026-12-31 | Blood: OmniaCSS finds classes in .blood files and the VS Code extension completes them |
| `0.19.7` | 2026-12-27 | Patch: lange tooltiptekst breekt af, tijd- en weekveld even hoog, omlijnde rode knop |
| `0.19.6` | 2026-12-25 | Nieuwe vormgeving van de documentatiesite, nieuwe CSS (gradiëntrand, ankerposities, spellinglijn, vt-active:) en HTML-nieuws, vijf fouten in de docs hersteld |
| `0.19.5` | 2026-12-23 | Patch: sm/md/lg-ruimtes op de gewone maat, papiertint papyrus, beveiligingsupdates |
| `0.19.4` | 2026-12-22 | Patch: webicons zoeken en werkbalk op de nieuwe maatschaal |
| `0.19.3` | 2026-12-20 | Patch: Combobox- en Command-lijst geen tabstop, filled-form select hover |
| `0.19.2` | 2026-12-20 | Patch: radial, ChartLine fade/isolate, Combobox callbacks, brede tooltip, projectFiles |
| `0.19.1` | 2026-12-17 | Patch: veiliger links, VS Code props, eigen waarden en één maatschaal (migrate quarter-scale) |
| `0.19.0` | 2026-12-13 | Agent-ready docs and components, CSS Wrapped 2026, HTML page, soft and glass buttons |
| `0.18.1` | 2026-12-07 | No demo content without props in the remaining blocks; command palette, controlled dialog, safe links and muted-contrast fixes |
| `0.18.0` | 2026-12-06 | Overlays inside dialogs, CSS variants for media, states, dialogs and container styles, text-contrast and theme color utilities, rich text editor, sortable list, QR codes, blocks without demo content, React and Vue for every Pro block |
| `0.17.3` | 2026-11-24 | Contact-form volgt --oc-block-gap, lange woorden in display-titels, break-words |
| `0.17.2` | 2026-11-23 | Header-combobox, dropdown radio, DataTable bulkActions, Button asChild |
| `0.17.1` | 2026-11-23 | Release notes pagina, vaste header en footer, knoptokens, status-badges, DataTable onReorder, gsm-fixes |
| `0.17.0` | 2026-11-23 | Nieuwe homepage en Our story, module-kleur, ledger, compound-componenten, liquid glass, wrappers voor React, Vue, Blade en Livewire, tooltip op het kleurenpalet, vele QA-fixes |
| `0.16.2` | 2026-11-17 | Tooltip blijft niet staan na een klik en verdwijnt bij een open menu, webicons-scan zonder valse melding, top-progress-gloed in Firefox, Pro-megamenu blijft in het venster |
| `0.16.1` | 2026-11-17 | Webicon (iconen op naam zonder iconify-runtime) en de OmniaUI-fixes van 0.16.1 in de editor-extensie en de MCP |
| `0.16.0` | 2026-11-17 | Nieuwe utilities (border-conic-spin, shadow-neon, text-shadow-3d, glass, animate-typing/wave/float, clip-circle, mask-ring, ease-overshoot); hover-varianten voor scale/rotate/translate tellen niet meer dubbel; border-image-stripes hersteld; docs: alle voorbeelden in een vaste opmaak met volledige code, getest in Chrome, Firefox en Opera |
| `0.15.1` | 2026-11-10 | Lucida Console en Noto blijven, maar het npm-pakket gebruikt het geïnstalleerde lettertype (local()) in plaats van /fonts/: geen 404 meer in apps; build controleert elke url() in de dist |
| `0.15.0` | 2026-11-10 | Thema-schakelaar met iconen; juridische pagina's naar birdycom.be; geïmporteerde React/Vue-componenten automatisch gescand (wrappers); fly-in-opties en scroll-voortgangsbalk; dropdown en tooltip in glas |
| `0.14.4` | 2026-11-06 | Pijlen en vinkjes uit CSS tonen weer goed (escapes in content, ook na --minify); vergeten .test:before-regel verwijderd |
| `0.14.3` | 2026-11-05 | omniacss build: utilities in the last cascade layer, so a utility on a component always wins |
| `0.14.2` | 2026-11-04 | Pro components (mega menu, data table Pro and more) counted and labelled from one source; modals close on a click outside; severity card, step list and glossary fixes |
| `0.14.1` | 2026-11-04 | Tint card, document layout with table of contents, step list, glossary, styled language list; animations on the GPU |
| `0.14.0` | 2026-11-03 | Reading, callout, static menu, group, accordion status, neon, backgrounds, particle field and graph; Pro network graph |
| `0.13.0` | 2026-11-03 | Site building blocks without own CSS: opt-in base.css, [hidden] always hides, subtle text and display font tokens, phone numbers never wrap |
| `0.12.6` | 2026-11-02 | Winkel- en productblocks, nieuwe componenten (ribbon, lazy loading, rating, gallery …), header/footer-varianten, liquid glass, sneller scrollen |
| `0.12.5` | 2026-11-01 | Webicons in alle componenten, starterkits-pagina, Filament licht-modus |
| `0.12.4` | 2026-10-30 | Price card lifetime option and security notices |
| `0.12.3` | 2026-10-30 | Status dot, glass en title bar; @omniaui in de PostCSS-plugin; copy-js; kleinere build; hover-rand van de cards |
| `0.12.2` | 2026-10-30 | Watermark, live frame en link row; Pro-blocks device mockups en ecosystem map; iconify-icon met icon-toolbar; eigen CSS-tokens behouden; extensie-fix |
| `0.12.1` | 2026-10-29 | MCP met OmniaUI-componenten en -blocks; migrate-fixes (setup-versie, scroll-m/p, Vite-waarschuwing, eigen @import); extensie stil in Tailwind-projecten |
| `0.12.0` | 2026-10-28 | Tooltip met anchor positioning, titel en plaatsing; Pro-blocks infinite carousel en pricing plans; carousel-lus; schone URL's; favicons en SEO; lightbox- en kleurfixes |
| `0.11.2` | 2026-10-28 | mobiel site-header-menu, leesbare accenttekst in dark mode, minify behoudt scroll-animaties |
| `0.11.1` | 2026-10-28 | docs layout, browser support and demo fixes |
| `0.11.0` | 2026-10-24 | Search the docs with Ctrl K |
| `0.10.0` | 2026-10-23 | Convert Bootstrap sites to OmniaCSS |
| `0.9.0` | 2026-10-23 | CSS functions, units and selectors |
| `0.8.4` | 2026-10-23 | Base colors in the docs as -100 |
| `0.8.3` | 2026-10-23 | IntelliSense README images as product shots |
| `0.8.2` | 2026-10-23 | Color utilities show their CSS in completions |
| `0.8.1` | 2026-10-23 | Same version as OmniaUI: lockfile for Linux CI |
| `0.8.0` | 2026-10-18 | OmniaCSS IntelliSense for VS Code |
| `0.7.0` | 2026-10-16 | Same version as OmniaUI: list table and field chrome |
| `0.6.0` | 2026-10-15 | OmniaCSS and OmniaUI split: components, blocks, wrappers and Laravel moved to OmniaUI; npm scope @birdycom |
| `0.5.0` | 2026-10-14 | New components and app blocks, docs page check, TOC and spacing fixes |
| `0.4.0` | 2026-10-13 | npm packages; on-demand build (12 MB → a few KB); PostCSS plugin (`@omnia;`); light-dark() theming without JavaScript; CSS-first modal, dropdown, accordion, tabs, theme switch and counter; docs as an Astro static site; semver release workflow |
| `0.3.0` | 2026-03-27 | Modern CSS utilities (anchor positioning, container queries, view transitions, scroll animations, gradients, logical properties, SVG); MDN coverage audit; browser support tables from MDN browser-compat-data |
| `0.2.0` | 2026-04-09 | Component primitives and blocks, icon catalog, standardized docs layout |
| `0.1.0` | 2026-03-20 | Baseline: SCSS utility framework with Omnia, HTML and RAL colors (OKLCH), spacing, sizing, typography, flex/grid and documentation |

## License

MIT — Serge Cools (Birdycom).
