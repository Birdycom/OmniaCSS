# Box Sizing

Source: https://omniacss.eu/docs/layout/box-sizing (version 0.19.12)

Control how the total width and height of an element is calculated.

### Box Sizing — what it does

`box-sizing` sets what `width` and `height` measure. `border-box` includes padding and border (a 160px box stays 160px), `content-box` measures only the content (padding and border are added on top).

**When to use:** `.box-border` is the sane default and is applied by the reset; use `.box-content` only when you deliberately want the content size fixed.

**Gotchas:** Mixing both in one layout makes widths hard to predict, and percentage widths plus `content-box` padding overflow their parent. See [MDN: box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing).

| Class | Value |
| --- | --- |
| `.box-border` | border-box |
| `.box-content` | content-box |

### Same width, different total

Both boxes get `width: 14rem`, `padding: 1.25rem` and a `0.5rem` border. The ruler above each box is exactly 14rem: compare the right edge of the box with the end of the ruler.

#### box-border vs box-content

HTML:

```html
<style>
  .bs-ruler { inline-size: 14rem; box-sizing: border-box; border-inline: 2px solid var(--oc-foreground); background: linear-gradient(var(--oc-foreground), var(--oc-foreground)) center / 100% 2px no-repeat; text-align: center; }
  .bs-ruler span { padding-inline: 6px; background: var(--oc-muted); color: var(--oc-foreground); font: 600 0.75rem / 1.4 ui-monospace, monospace; }
</style>
<div class="bs-ruler"><span>14rem</span></div>
<div class="box-border">
  <div>content</div>
</div>
<div class="bs-ruler"><span>14rem</span></div>
<div class="box-content">
  <div>content</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`box-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing) | ✓ 10 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 5.1 (earlier ◐ -webkit- 3) | ✓ 7 | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 29 (earlier ◐ -webkit- 49) | ✓ 6 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 14 (earlier ◐ -webkit- 14) |

Notes:

- box-sizing, Chrome: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Chrome Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Samsung Internet: box-sizing is not respected when the height is calculated from window.getComputedStyle().
- box-sizing, Opera Android: box-sizing is not respected when the height is calculated from window.getComputedStyle().

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_display.scss`. See [MDN: box-sizing](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_display.scss` | Classes documented on the Box Sizing page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Display](./display.md) · [Overflow](./overflow.md)
