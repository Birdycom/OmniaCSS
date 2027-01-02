# Align Content

Source: https://omniacss.eu/docs/alignment/align-content (version 0.19.12)

Distribute the **lines** of a multi-line flex container, the rows of a grid, or the content of a block container along the cross axis.

### Align Content — what it does

**In one sentence:** `align-content` moves whole **lines** (rows) along the **cross axis**: the lines of a wrapping flex row, the rows of a grid, or the content of a plain block, top to bottom.

**When to use:** A flex row that wraps, or a grid, that is taller than its lines.

**Gotchas:** A flex container needs `flex-wrap`: without it there is only one line, and nothing moves.

It packs lines, not single items, inside a container that is taller than its content. So it only shows up when there is more than one line: `.flex.wrap`, a grid with extra height, or (since Chrome 123 / Firefox 125 / Safari 17.4) a plain block container. For a single flex line use [`.align-items-*`](./align-items.md) instead. See [MDN: align-content](https://developer.mozilla.org/en-US/docs/Web/CSS/align-content).

| Class | CSS |
| --- | --- |
| `.align-start` | align-content: start |
| `.align-center` | align-content: center |
| `.align-end` | align-content: end |
| `.align-between` | align-content: space-between |
| `.align-around` | align-content: space-around |
| `.align-evenly` | align-content: space-evenly |
| `.align-stretch` | align-content: stretch |
| `.align-normal` | align-content: normal |
| `.align-baseline` | align-content: baseline |
| `.align-flex-start` | align-content: flex-start |
| `.align-flex-end` | align-content: flex-end |
| `.align-center-safe` | align-content: safe center |
| `.align-center-unsafe` | align-content: unsafe center |

### Every value on a wrapping flexbox

Seven tags wrap into lines inside a box that is 10rem high. Look at the hatched space between and around the lines: each value hands it out differently.

#### align-content values

HTML:

```html
<!-- The tags are your own style; only the align-* class changes -->
<div class="flex wrap gap-0.5 align-start h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-center h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-end h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-between h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-around h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-evenly h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-stretch h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
<div class="flex wrap gap-0.5 align-normal h-10"><div>Design</div><div>Development</div><div>SEO</div><div>Hosting</div><div>Support</div><div>E-mail</div><div>Training</div></div>
```

### Block containers

Newer browsers apply `align-content` to ordinary block containers, so vertical centring no longer needs flex or grid. Add `.align-center` to any element with a height; in older browsers the content simply stays at the top.

#### align-content on a plain block

HTML:

```html
<!-- align-content also works on a plain block (no flex or grid) -->
<div class="align-start h-8"><div>Customer 1 signed up today.</div></div>
<div class="align-center h-8"><div>Customer 1 signed up today.</div></div>
<div class="align-end h-8"><div>Customer 1 signed up today.</div></div>
```

### Real use: a tag box

A filter box with a fixed height and a few tags. Without a class, the wrapped lines are stretched; `.align-start` keeps the tags compact at the top.

#### Tag box with a fixed height

HTML:

```html
<style>
  .al-chip { display: inline-flex; align-items: center; padding: 0.3rem 0.8rem; border: 1.5px solid var(--eg-c1); border-radius: 999px; background: color-mix(in oklch, var(--eg-c1) 10%, var(--oc-card)); color: var(--oc-foreground); font-size: 0.85rem; font-weight: 600; }
</style>
<!-- No align-content class: the lines spread over the height -->
<div class="flex wrap gap-0.5 h-11">
  <span class="al-chip">Design</span>
  <span class="al-chip">Development</span>
  <span class="al-chip">SEO</span>
  <span class="al-chip">Hosting</span>
  <span class="al-chip">Support</span>
  <span class="al-chip">E-mail</span>
</div>

<!-- .align-start: the lines stay together at the top -->
<div class="flex wrap gap-0.5 align-start h-11">
  <span class="al-chip">Design</span>
  <span class="al-chip">Development</span>
  <span class="al-chip">SEO</span>
  <span class="al-chip">Hosting</span>
  <span class="al-chip">Support</span>
  <span class="al-chip">E-mail</span>
</div>
<!-- .chip is your own style (padding, border, radius) -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_alignment.scss`. See [MDN: align-content](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_alignment.scss` | Classes documented on the Align Content page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Justify Self](./justify-self.md) · [Align Items](./align-items.md)
