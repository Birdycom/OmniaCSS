# Color-mix (Transparent)

Source: https://omniacss.eu/docs/colors/palettes (version 0.19.10)

### Color-mix (Transparent) — what it does

Support for `color-mix(in oklch, color step%, transparent)` across all families.

**When to use:** Light and dark steps of one brand color, for a background, a border and a hover state.

**Gotchas:** The steps are see-through: on a dark background they turn dark instead of light.

| Class Pattern | Effect / Output |
| --- | --- |
| `.bg-{color}-mix-{step}` | `background-color: color-mix(...)` |
| `.text-{color}-mix-{step}` | `color: color-mix(...)` |
| Steps | 0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 |

### Color-mix classes: background and text

#### bg-red-mix-10 … bg-red-mix-80, text-blue-mix-50

HTML:

```html
<div class="bg-red-mix-10 p-1 round-2 font-semibold grid text-foreground align-end min-block-size-6">red-mix-10</div>
<div class="bg-red-mix-30 p-1 round-2 font-semibold grid text-foreground align-end min-block-size-6">red-mix-30</div>
<div class="bg-red-mix-50 p-1 round-2 font-semibold grid text-foreground align-end min-block-size-6">red-mix-50</div>
<div class="bg-red-mix-80 p-1 round-2 font-semibold grid text-foreground align-end min-block-size-6">red-mix-80</div>

<div class="bg-white-50 p-1 round-2 grid align-end min-block-size-6">
  <span class="text-blue-mix-50 font-2 font-bold">Order 1</span>
</div>
```

### RAL color-mix examples

RAL has one token per color (`--color-ral5015`), so there are no `-mix-{step}` tokens. Mix them directly with `color-mix(in oklch, var(--color-ral5015) 40%, white)`: with white or black to lighten and darken, or with another RAL color for a blend. Each strip goes from 100% of the first color to 0%.

#### RAL color-mix with white, black and other RAL colors

HTML:

```html
<p class="oc-preview__label">RAL 5015 (sky blue) mixed with white: 100% down to 0% RAL</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 3020 (traffic red) mixed with white</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 6018 (yellow green) mixed with black</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 2004 (pure orange) mixed with black</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 5015 (sky blue) mixed with RAL 1003 (signal yellow)</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 3020 (traffic red) mixed with RAL 6018 (yellow green)</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
<p class="oc-preview__label mt-2">RAL 4005 (blue lilac) mixed with RAL 2004 (pure orange)</p>
<span data-p="100%" style="--p: 100%"></span>
<span data-p="90%" style="--p: 90%"></span>
<span data-p="80%" style="--p: 80%"></span>
<span data-p="70%" style="--p: 70%"></span>
<span data-p="60%" style="--p: 60%"></span>
<span data-p="50%" style="--p: 50%"></span>
<span data-p="40%" style="--p: 40%"></span>
<span data-p="30%" style="--p: 30%"></span>
<span data-p="20%" style="--p: 20%"></span>
<span data-p="10%" style="--p: 10%"></span>
<span data-p="0%" style="--p: 0%"></span>
```

CSS:

```css
.swatch { background: color-mix(in oklch, var(--color-ral5015) 40%, var(--color-white-50)); }  /* lighter */
.swatch { background: color-mix(in oklch, var(--color-ral6018) 60%, var(--color-black-50)); }  /* darker */
.swatch { background: color-mix(in oklch, var(--color-ral5015) 50%, var(--color-ral1003)); }   /* blend two RAL colors */
.swatch { background: color-mix(in oklch, var(--color-ral3020) 30%, transparent); }            /* the .bg-ral3020-mix-30 utility */
```

### Interactive Color-mix Palette

Preview of `bg-{color}-mix-{step}` for Omnia, HTML, and RAL. Steps: 0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.

## Default Palette Reference

Live interactive preview from `color-properties.json`. Hover a swatch to see its color model values (keyboard: focus the base swatch).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`background-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_colors_omnia.scss`, `_colors_mix.scss`, `_colors_tokens.scss`. See [MDN: background-color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color), [MDN: color](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_colors_omnia.scss` | Classes documented on the Color-mix (Transparent) page |
| `src/scss/utilities/_colors_mix.scss` | Classes documented on the Color-mix (Transparent) page |
| `src/scss/utilities/_colors_tokens.scss` | Classes documented on the Color-mix (Transparent) page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Color Functions](./functions.md) · [Examples](./examples.md)

(function () { /** Helpers from original colors.html */ function escapeAttr(str) { return String(str).replace(/&/g, "&").replace(/"/g, """).replace(/</g, "<").replace(/>/g, ">"); } // The first card of a RAL family: a row of six real samples spread over the family (flat chips, as high as the // color band of the swatches beside it), then the family, the number of colors and the range of codes. function groupCard(group, keys) { var step = keys.length / 6; var picks = []; for (var i = 0; i < 6 && i < keys.length; i++) { var k = keys[Math.min(keys.length - 1, Math.floor(i * step))]; if (picks.indexOf(k) === -1) picks.push(k); } var chips = picks.map(function (k) { return ''; }).join(""); var first = keys[0].toUpperCase().replace(/^RAL/, "RAL "), last = keys[keys.length - 1].toUpperCase().replace(/^RAL/, "RAL "); return '

' + '

' + '

**' + group.label + '**' + '

' + keys.length + ' colors

' + '

' + first + ' to ' + last + '

' + '

'; } function renderRalGrouped(targetId, ralData) { var target = document.getElementById(targetId); if (!target || !ralData) return; var groups = [ { key: "1", label: "RAL 1xxx - Yellow tones" }, { key: "2", label: "RAL 2xxx - Orange tones" }, { key: "3", label: "RAL 3xxx - Red tones" }, { key: "4", label: "RAL 4xxx - Violet tones" }, { key: "5", label: "RAL 5xxx - Blue tones" }, { key: "6", label: "RAL 6xxx - Green tones" }, { key: "7", label: "RAL 7xxx - Grey tones" }, { key: "8", label: "RAL 8xxx - Brown tones" }, { key: "9", label: "RAL 9xxx - White/Black tones" } ]; var html = groups.map(function (group) { var keys = Object.keys(ralData).filter(function (name) { return /^ral\d{4}$/i.test(name) && name.charAt(3) === group.key; }).sort(); if (keys.length === 0) return ""; var cards = keys.map(function (key) { var color = ralData[key]; var nameEn = color.name_en ? String(color.name_en).replace(/_/g, " ") : "RAL color"; return '' + '

' + '

' + '

' + '**' + key.toUpperCase() + '**' + '

' + nameEn + '

' + '

HEX: ' + (color.hex || "") + '

' + '

OKLCH: ' + (color.oklch || "n/a") + '

' + '

' + '

'; }).join(""); return '

### ' + group.label + ' (' + keys.length + ' colors)

' + '

' + groupCard(group, keys) + cards + '

'; }).join(""); target.innerHTML = html; } // OmniaUI tooltip on every swatch: a title (the color and step) with the values of the rendered color, built on // first hover or focus (public/js/oc-swatch-tooltip.js). Only the base (or 100%) swatch is focusable. function tipAttr(isBase, label) { return " data-shade=\"" + escapeAttr(label) + "\"" + (isBase ? " tabindex=\"0\"" : ""); } var PALETTE_STEPS = [2, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, "base"]; var MIX_STEPS = [0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]; function toClassToken(str) { return String(str).toLowerCase().replace(/[^a-z0-9]+/g, "-"); } function renderScaleGrid(containerId, title, familyData) { var target = document.getElementById(containerId); if (!target || !familyData) return; var keys = Object.keys(familyData); var headerSteps = PALETTE_STEPS.map(function (s) { return "

" + s + "

"; }).join(""); var rows = keys.map(function (colorName) { var token = toClassToken(colorName); var label = colorName.replace(/_/g, " "); var cells = PALETTE_STEPS.map(function (step) { var suffix = step === "base" ? "-100" : "-" + step; var cls = "oc-palette-swatch oc-tooltip"; if (step === "base") cls += " oc-palette-swatch--has-tooltip"; return "

"; }).join(""); return "

" + colorName.replace(/_/g, " ") + "

" + cells + "

"; }).join(""); target.innerHTML = "

#### " + title + "

" + headerSteps + "

" + rows + "

"; } function renderMixGrid(containerId, title, familyData, isRal) { var target = document.getElementById(containerId); if (!target || !familyData) return; var keys = Object.keys(familyData); var headerSteps = MIX_STEPS.map(function (s) { return "

" + s + "

"; }).join(""); var rows = keys.map(function (colorName) { var token = toClassToken(colorName); var label = colorName.replace(/_/g, " "); var cells = MIX_STEPS.map(function (step) { var cls = "oc-palette-swatch oc-tooltip"; if (step === 100) cls += " oc-palette-swatch--has-tooltip"; return "

"; }).join(""); return "

" + colorName.replace(/_/g, " ") + "

" + cells + "

"; }).join(""); target.innerHTML = "

#### " + title + "

" + headerSteps + "

" + rows + "

"; } function setupTabs(tabId, panelPrefix) { var tabList = document.getElementById(tabId); if (!tabList) return; var triggers = tabList.querySelectorAll(".oc-tab"); var panels = [panelPrefix + "-omnia", panelPrefix + "-html", panelPrefix + "-ral"].map(function(id){ return document.getElementById(id); }); triggers.forEach(function (btn, i) { btn.addEventListener("click", function () { triggers.forEach(function (t) { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); }); panels.forEach(function (p) { if(p) p.classList.remove("is-active"); }); btn.classList.add("is-active"); btn.setAttribute("aria-selected", "true"); if (panels[i]) panels[i].classList.add("is-active"); }); }); } fetch("../../data/color-properties.json") .then(function (r) { return r.json(); }) .then(function (data) { renderScaleGrid("oc-docs-omnia-swatches", "Omnia scale palette preview (2–95 + base)", data.omniacolors); renderScaleGrid("oc-docs-html-swatches", "HTML palette (2–95 + base)", data.htmlcolors); renderRalGrouped("oc-docs-ral-swatches", data.ralcolors); renderMixGrid("oc-docs-mix-omnia-swatches", "Omnia color-mix (0–100)", data.omniacolors); renderMixGrid("oc-docs-mix-html-swatches", "HTML color-mix (0–100)", data.htmlcolors); renderMixGrid("oc-docs-mix-ral-swatches", "RAL color-mix (0–100)", data.ralcolors, true); ["oc-docs-omnia-swatches", "oc-docs-html-swatches", "oc-docs-mix-omnia-swatches", "oc-docs-mix-html-swatches", "oc-docs-mix-ral-swatches"] .forEach(function (id) { if (window.ocSwatchTooltip) window.ocSwatchTooltip.attach(document.getElementById(id)); }); setupTabs("oc-docs-palette-tabs", "oc-docs-tab"); setupTabs("oc-docs-mix-tabs", "oc-docs-mix-tab"); }); })();
