# Color Settings

Source: https://omniacss.eu/docs/colors/system (version 0.19.11)

### Color Settings — what it does

Global configuration for the color engine.

**When to use:** Your own brand colors instead of the standard ones, in every component at once.

**Gotchas:** One change reaches every token made from it, so look at the light and the dark theme afterwards.

Main setting: `$DEFAULT-COLOR-TYPE-VALUE`. Supported types: `hex`, `hsl`, `rgb`, `oklch`, `oklab`.

```css
// src/scss/config/omniacss.config.scss
$DEFAULT-COLOR-TYPE-VALUE: oklch !default;
```

## Color Variables & Sources

Where our colors come from.

### Omnia Colors

Internal brand/system palette.

src/scss/json/omnia-colors.json

### HTML Colors

Named web colors list.

src/scss/json/html-colors.json

### RAL Colors

Classic RAL numeric families.

src/scss/json/ral-colors.json

### Property Export

Exported data for tooltips.

public/data/color-properties.json

## Omnia Colors Reference

Live interactive cards for the Omnia base colors (`var(--color-{name}-100)`).

## HTML Colors Reference

Live interactive cards for the named HTML colors (`var(--color-{name}-100)`).

## RAL Classic Reference

Live interactive cards for the RAL color family, grouped by numeric family.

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

These utilities come from `_colors_omnia.scss`, `_colors_mix.scss`, `_colors_tokens.scss`. See [MDN: oklch() (OKLCH color model)](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_colors_omnia.scss` | Classes documented on the Color Settings page |
| `src/scss/utilities/_colors_mix.scss` | Classes documented on the Color Settings page |
| `src/scss/utilities/_colors_tokens.scss` | Classes documented on the Color Settings page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Color Functions](./functions.md)

(function () { function swatchCard(token, label, color) { return '' + '

' + '

' + '

' + '**' + label + '**' + (color.name_en ? '

' + String(color.name_en).replace(/_/g, " ") + '

' : '') + '

HEX: ' + (color.hex || "") + '

' + '

OKLCH: ' + (color.oklch || "n/a") + '

' + '

' + '

'; } function renderFlat(targetId, data) { var target = document.getElementById(targetId); if (!target || !data) return; var keys = Object.keys(data); target.innerHTML = '

' + keys.map(function (key) { return swatchCard(key.toLowerCase() + "-100", key.replace(/_/g, " "), data[key]); }).join("") + '

'; } // The first card of a RAL family: a row of six real samples spread over the family (flat chips, as high as the // color band of the swatches beside it), then the family, the number of colors and the range of codes. function groupCard(group, keys) { var step = keys.length / 6; var picks = []; for (var i = 0; i < 6 && i < keys.length; i++) { var k = keys[Math.min(keys.length - 1, Math.floor(i * step))]; if (picks.indexOf(k) === -1) picks.push(k); } var chips = picks.map(function (k) { return ''; }).join(""); var first = keys[0].toUpperCase().replace(/^RAL/, "RAL "), last = keys[keys.length - 1].toUpperCase().replace(/^RAL/, "RAL "); return '

' + '

' + '

**' + group.label + '**' + '

' + keys.length + ' colors

' + '

' + first + ' to ' + last + '

' + '

'; } function renderRalGrouped(targetId, ralData) { var target = document.getElementById(targetId); if (!target || !ralData) return; var groups = [ { key: "1", label: "RAL 1xxx - Yellow tones" }, { key: "2", label: "RAL 2xxx - Orange tones" }, { key: "3", label: "RAL 3xxx - Red tones" }, { key: "4", label: "RAL 4xxx - Violet tones" }, { key: "5", label: "RAL 5xxx - Blue tones" }, { key: "6", label: "RAL 6xxx - Green tones" }, { key: "7", label: "RAL 7xxx - Grey tones" }, { key: "8", label: "RAL 8xxx - Brown tones" }, { key: "9", label: "RAL 9xxx - White/Black tones" } ]; var html = groups.map(function (group) { var keys = Object.keys(ralData).filter(function (name) { return /^ral\d{4}$/i.test(name) && name.charAt(3) === group.key; }).sort(); if (keys.length === 0) return ""; var cards = keys.map(function (key) { var color = ralData[key]; return swatchCard(key.toLowerCase(), key.toUpperCase(), color.name_en ? color : Object.assign({}, color, { name_en: "RAL color" })); }).join(""); return '

### ' + group.label + ' (' + keys.length + ' colors)

' + '

' + groupCard(group, keys) + cards + '

'; }).join(""); target.innerHTML = html; } fetch("../../data/color-properties.json") .then(function (r) { return r.json(); }) .then(function (data) { renderFlat("oc-docs-omnia-cards-container", data.omniacolors); renderFlat("oc-docs-html-cards-container", data.htmlcolors); renderRalGrouped("oc-docs-ral-cards-container", data.ralcolors); }); })();
