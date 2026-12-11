# Padding

Source: https://omniacss.eu/docs/spacing/padding (version 0.18.1)

Utilities for controlling the padding (inner space) of an element.

### Common Utilities

| Class Group | Values |
| --- | --- |
| `.p-{n}` | All four sides. `{n}` is the spacing scale: `0`, `px`, `0.1` … `10` in rem (`p-1` = 1rem = 16px). See [the spacing scale](./index.md#scale). |
| `.pt-{n}` `.pr-{n}` `.pb-{n}` `.pl-{n}` | One side: top, right, bottom, left |
| `.ph-{n}` | Horizontal (left & right) |
| `.pv-{n}` | Vertical (top & bottom) |
| `.p-inline-start-{n}` `.p-inline-end-{n}` | Logical: the start or end of the line, follows the reading direction (`padding-inline-start` / `-end`) |
| `.p-inline-{n}` `.p-block-{n}` | Logical: both inline sides / both block sides |
| `.p-block-start-{n}` `.p-block-end-{n}` | Logical: top / bottom in horizontal writing |
| `.p-safe` | The device safe-area insets (notch, home bar): `env(safe-area-inset-*)` |
| `.p-min` / `.p-max` | `min(1rem, 5vw)` / `max(0.5rem, 2vw)` |

### Padding — what it does

Padding is the space **inside** the border, between the border and the content. This box has `p-3`: the green band is 3rem (48px) wide on every side, and the blue content starts after it.

#### Padding — what it does

HTML:

```html
<div class="p-3">
  <div>content</div>
  <span>padding 3rem</span>
  <span>padding 3rem</span>
  <span>3rem</span>
  <span>3rem</span>
</div>
```

**What it does:** padding is the space _inside_ an element, between its border and its content; the element's background paints through it. **When to use:** buttons, cards, inputs, any container whose content should not touch its edge. **Gotchas:** padding adds to the element's size unless `box-sizing: border-box` is on (OmniaCSS' reset sets it, see Box sizing); padding cannot be negative or `auto`; percentages are relative to the parent's _width_, even for top and bottom. See [MDN: padding](https://developer.mozilla.org/en-US/docs/Web/CSS/padding).

### Padding sizes at a glance

All four boxes are the same size. Only the class changes: the green band gets wider and the blue content gets smaller.

#### p-0, p-1, p-2, p-3 (all sides)

HTML:

```html
<style>
  .sp-content { display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem; border-radius: 4px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
</style>
<div class="p-0">
  <div class="sp-content">content</div>
</div>
<div class="p-1">
  <div class="sp-content">content</div>
</div>
<div class="p-2">
  <div class="sp-content">content</div>
</div>
<div class="p-3">
  <div class="sp-content">content</div>
</div>
```

### One axis, one side

`.ph-*` pads left and right, `.pv-*` pads top and bottom, and `.pt-*`, `.pr-*`, `.pb-*`, `.pl-*` pad one side. Look where the green band is: the other sides have none.

#### pt-2, pr-2, pb-2, pl-2, ph-2, pv-2

HTML:

```html
<style>
  .sp-content { display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem; border-radius: 4px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
</style>
<div class="pt-2">
  <div class="sp-content">content</div>
</div>
<div class="pr-2">
  <div class="sp-content">content</div>
</div>
<div class="pb-2">
  <div class="sp-content">content</div>
</div>
<div class="pl-2">
  <div class="sp-content">content</div>
</div>
<div class="ph-2">
  <div class="sp-content">content</div>
</div>
<div class="pv-2">
  <div class="sp-content">content</div>
</div>
```

### Start and end: logical padding

`.p-inline-start-*` pads the side where a line of text _starts_. In a left-to-right page that is the left; in a right-to-left page (Arabic, Hebrew) it flips to the right by itself. Both boxes below have the same class.

#### p-inline-start-3 in ltr and rtl

HTML:

```html
<style>
  .sp-content { display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem; border-radius: 4px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
</style>
<div class="p-inline-start-3" dir="ltr">
  <div class="sp-content">content</div>
</div>
<div class="p-inline-start-3" dir="rtl">
  <div class="sp-content">content</div>
</div>
```

### In practice: buttons

A button is mostly padding. The same label gets three sizes from `pv-*` and `ph-*` alone. Under each button is the same button with its padding shown in green, so you can see where the label ends and the padding begins.

#### pv / ph on a button

HTML:

```html
<style>
  .sp-btnrow { display: grid; justify-items: center; align-content: center; gap: 1rem; padding-block: 0.5rem; }
</style>
<div class="sp-btnrow">
  <span class="pv-0.5 ph-1">Save</span>
  <span class="pv-0.5 ph-1"><span>Save</span></span>
</div>
<div class="sp-btnrow">
  <span class="pv-0.7 ph-1.5">Save</span>
  <span class="pv-0.7 ph-1.5"><span>Save</span></span>
</div>
<div class="sp-btnrow">
  <span class="pv-1 ph-2">Save</span>
  <span class="pv-1 ph-2"><span>Save</span></span>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`padding`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`padding-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`scale`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`padding-inline-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start) | ✓ 69 (earlier ◐ 2) | ✓ 79 (earlier ◐ 79) | ✓ 41 (earlier ◐ 3) | ✓ 12.1 (earlier ◐ 3) | ✓ 56 (earlier ◐ 15) | ✓ 69 (earlier ◐ 18) | ✓ 41 (earlier ◐ 4) | ✓ 12.2 (earlier ◐ 3) | ✓ 10.0 (earlier ◐ 1.0) | ✓ 48 (earlier ◐ 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.13 (2026-12-10).

## Source & Further Reading

These utilities come from `_spacing_padding.scss`. See [MDN: padding](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding), [MDN: padding-inline](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline), [MDN: scale](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale), [MDN: padding-inline-start](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_spacing_padding.scss` | Classes documented on the Padding page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Margin](./margin.md)
