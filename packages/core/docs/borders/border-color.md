# Border-color

Source: https://omniacss.eu/docs/borders/border-color (version 0.19.10)

**Border color** sets the colour of the border. Use `.border-transparent` for an invisible border that still reserves space, or `.border-current` to match the element’s text color. The full Omnia and HTML palette is available as `.border-{name}-{step}` (e.g. `.border-dodgerblue-50`); RAL colors as `.border-{name}`. See [Colors](../colors/index.md) for the full palette. Neutrals from `$bordercolors`; palette classes are generated in `_borders_outlines.scss`.

### Border-color — what it does

`border-color` sets the color of the border; the border only shows when it has a style and a width (use `.border-solid` plus a width class). Per side variants exist in the Sides & Images page.

**When to use:** Cards, inputs, dividers, state colors (error, success).

**Gotchas:** Without a style the border is invisible even with a color; the default color is `currentcolor`, so a border inherits the text color; and transparent borders still take space (handy to avoid layout shift between states). The `-mix-*` classes blend the palette color with transparency. See [MDN: border-color](https://developer.mozilla.org/en-US/docs/Web/CSS/border-color).

### CSS classes

All classes set `border-color`. Neutrals: `.border-transparent`, `.border-current`. Palette: `.border-{name}-{step}` (Omnia/HTML) and `.border-{name}` (RAL). Same naming as on the [Colors](../colors/index.md) page.

| Class | CSS |
| --- | --- |
| `.border-transparent` | border-color: transparent |
| `.border-current` | border-color: currentColor |
| `.border-{name}-{step}` | border-color: var(--color-{name}-{step}), e.g. `.border-red-50`, `.border-teal-70` |
| `.border-{name}-mix-{n}` | border-color: the palette color mixed with transparent ({n}% color), e.g. `.border-royalblue-mix-40` |
| `.border-ral{number}` | border-color: var(--color-ral{number}), e.g. `.border-ral9023` |

### Palette colors

Any palette color works as `.border-{name}-{step}`. Eight of them on the same 6px border; the text inside stays in the normal text color. Steps around 50 for bright hues and 80 for light ones (orange, goldenrod, magenta) stay visible on both a light and a dark background.

#### border-crimson-50 … border-magenta-80

HTML:

```html
<div class="border-3 border-solid border-crimson-50"><b>crimson</b><small>50</small></div>
<div class="border-3 border-solid border-darkorange-80"><b>darkorange</b><small>80</small></div>
<div class="border-3 border-solid border-goldenrod-80"><b>goldenrod</b><small>80</small></div>
<div class="border-3 border-solid border-forestgreen-50"><b>forestgreen</b><small>50</small></div>
<div class="border-3 border-solid border-teal-50"><b>teal</b><small>50</small></div>
<div class="border-3 border-solid border-royalblue-50"><b>royalblue</b><small>50</small></div>
<div class="border-3 border-solid border-purple-40"><b>purple</b><small>40</small></div>
<div class="border-3 border-solid border-magenta-80"><b>magenta</b><small>80</small></div>
```

### currentcolor and transparent

`.border-current` takes the text color, so one color class sets the text and the border together, and a `dark:` text color switches both. `.border-transparent` keeps the space of a border without showing it: the plan cards below all have a 2px border, so picking one only changes its color and nothing moves. Click a plan or use the arrow keys.

#### border-current, border-transparent

HTML:

```html
<style>
  .bd-alert { display: flex; flex-direction: column; gap: 0.25rem; padding: 1rem 1.15rem; border-radius: 10px; font-size: 0.9rem; }
  .bd-alert b { font-size: 1rem; }
  .bd-plans { grid-template-columns: minmax(0px, 1fr) !important; }
  .bd-plans { display: grid; grid-template-columns: repeat(3, minmax(0px, 1fr)); gap: 1rem; margin: 0px; border: 0px; padding: 0px; }
  .bd-plans legend { padding: 0px; margin-block-end: 0.75rem; font-size: 0.85rem; font-weight: 600; color: var(--oc-foreground); }
  .bd-plan { position: relative; display: flex; flex-direction: column; gap: 0.25rem; padding: 1rem 1.15rem; border-radius: 12px; cursor: pointer; color: var(--oc-foreground); background: var(--oc-background); }
  .bd-plan input { position: absolute; inset-block-start: 1rem; inset-inline-end: 1rem; accent-color: var(--color-teal-50); }
  .bd-plan b { font-size: 1rem; }
  .bd-plan span { font-size: 0.85rem; color: var(--oc-muted-foreground); }
</style>
<!-- border follows the text color -->
<div class="bd-alert border-2 border-solid border-current text-forestgreen-70 dark:text-forestgreen-30">
  <b>Paid</b>
  Invoice 2026-014 for Customer 1.
</div>
<div class="bd-alert border-2 border-solid border-current text-darkorange-95 dark:text-darkorange-30">
  <b>Due soon</b>
  Invoice 2026-015, due in 3 days.
</div>
<div class="bd-alert border-2 border-solid border-current text-crimson-70 dark:text-crimson-30">
  <b>Overdue</b>
  Invoice 2026-011, 12 days late.
</div>
<!-- same 2px everywhere: selecting only changes the color -->
<fieldset class="bd-plans">
  <legend>Choose a plan</legend>
  <label class="bd-plan border-2 border-solid border-transparent has-[:checked]:border-teal-50">
    <input type="radio" name="bd-plan" value="starter">
    <b>Starter</b>
    <span>1 user</span>
    <span>€ 9 / month</span>
  </label>
  <label class="bd-plan border-2 border-solid border-transparent has-[:checked]:border-teal-50">
    <input type="radio" name="bd-plan" value="team" checked>
    <b>Team</b>
    <span>Up to 10 users</span>
    <span>€ 29 / month</span>
  </label>
  <label class="bd-plan border-2 border-solid border-transparent has-[:checked]:border-teal-50">
    <input type="radio" name="bd-plan" value="business">
    <b>Business</b>
    <span>Unlimited users</span>
    <span>€ 79 / month</span>
  </label>
</fieldset>
```

### See-through borders: -mix-

`.border-{name}-mix-{n}` mixes the color with transparency: `-mix-100` is the full color, `-mix-10` is 10% of it. The background shows through, so a mixed border is softer on any background. Same 6px border, six steps; the lowest steps are meant to be faint.

#### border-royalblue-mix-10 … border-royalblue-mix-100

HTML:

```html
<div class="border-3 border-solid border-royalblue-mix-10"><b>10%</b></div>
<div class="border-3 border-solid border-royalblue-mix-20"><b>20%</b></div>
<div class="border-3 border-solid border-royalblue-mix-40"><b>40%</b></div>
<div class="border-3 border-solid border-royalblue-mix-60"><b>60%</b></div>
<div class="border-3 border-solid border-royalblue-mix-80"><b>80%</b></div>
<div class="border-3 border-solid border-royalblue-mix-100"><b>100%</b></div>
```

### Modern color: light-dark() and color-mix()

Border colors take any CSS color. `light-dark(a, b)` picks one value per color scheme, so one line serves both themes: switch the site theme and the first box changes from a dark to a light purple. `color-mix()` blends a palette color with the text color, so it turns a bit darker on light pages and a bit lighter on dark pages, and relative color syntax (`oklch(from …)`) changes one channel, here the alpha.

#### light-dark(), color-mix(), oklch(from …)

HTML:

```html
<style>
  .bd-sample--purple.bd-sample--purple { border-color: light-dark(var(--color-purple-60), var(--color-purple-20)); }
  .bd-sample--orange-mix.bd-sample--orange-mix { border-color: color-mix(in oklch, var(--color-darkorange-80) 65%, var(--oc-foreground)); }
  .bd-sample--green-alpha.bd-sample--green-alpha { border-color: oklch(from var(--color-forestgreen-50) l c h / 0.6); }
</style>
<div class="border-3 border-solid bd-sample--purple">
  <b>light-dark()</b>
  <small>dark in light mode, light in dark mode</small>
</div>
<div class="border-3 border-solid bd-sample--orange-mix">
  <b>color-mix()</b>
  <small>orange mixed with the text color</small>
</div>
<div class="border-3 border-solid bd-sample--green-alpha">
  <b>oklch(from …)</b>
  <small>same green at 60% alpha</small>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The border-color utilities come from `_borders_outlines.scss`; the `$bordercolors` map and the palette (Omnia, HTML, RAL) are generated there. Classes: `.border-transparent`, `.border-current`, and `.border-{name}-{step}` / `.border-{name}-mix-{step}`. See [Colors](../colors/index.md) for the full palette.

### SCSS source (border-color)

| File | Contains |
| --- | --- |
| `src/scss/utilities/_borders_outlines.scss` | border-color (`$bordercolors` + generated Omnia, HTML and RAL palette) |
| `src/scss/variables/_variables_layout.scss` | `$bordercolors` |

### Compiled output

Run `npm run build` to compile the SCSS; all classes on this page end up in `public/css/omnia_main.css`.

### Related pages

[Colors](../colors/index.md) · [Border-width](./border-width.md) · [Border-style](./border-style.md)
