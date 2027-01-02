# Alignment

Source: https://omniacss.eu/docs/alignment/ (version 0.19.11)

Complete reference for positioning items along the main and cross axes.

OmniaCSS has a class for every CSS alignment property, for both flexbox and grid. They decide where items go when the container has more room than they need. The names follow one rule: **`justify-*` works along the main (inline) axis, `align-*` along the cross (block) axis, and `place-*` sets both at once.**

### Which axis is which

In a flex row the main axis runs left to right; `.flex-col` turns it top to bottom. A grid has no main axis: `justify-*` is always horizontal and `align-*` always vertical.

#### Which axis is which

HTML:

```html
<div class="flex gap-0.5 justify-center align-items-center h-9"><div>1</div><div>2</div><div>3</div></div>  <!-- row -->
<div class="flex flex-col gap-0.5 justify-center align-items-center h-9"><div>1</div><div>2</div><div>3</div></div>  <!-- column: axes swap -->
<div class="grid grid-cols-3 gap-0.5 place-items-center h-9"><div>1</div><div>2</div><div>3</div></div>
<div>main · justify-content</div>
<div>cross · align-items</div>
<div>1</div>
<div>2</div>
<div>3</div>
<div>cross · align-items</div>
<div>main · justify-content</div>
<div>1</div>
<div>2</div>
<div>3</div>
<div>inline · justify-*</div>
<div>block · align-*</div>
<div>1</div>
<div>2</div>
<div>3</div>
```

### Cheat sheet

`*-content` moves the whole group (or the lines and tracks), `*-items` sets the position of every item, `*-self` overrides it for one item.

| Property | What moves | Flex row | Grid |
| --- | --- | --- | --- |
| [`justify-content`](./justify-content.md) | the group of items, or the column tracks | left to right | left to right |
| [`align-content`](./align-content.md) | whole lines, or the row tracks | top to bottom (only with `.wrap`) | top to bottom |
| [`align-items`](./align-items.md) | every item | top to bottom | top to bottom in its cell |
| [`justify-items`](./justify-items.md) | every item | ignored | left to right in its cell |
| [`align-self`](./align-self.md) | one item | top to bottom | top to bottom in its cell |
| [`justify-self`](./justify-self.md) | one item | ignored (use `.ml-auto`) | left to right in its cell |
| [`place-content`](./place-content.md), [`place-items`](./place-items.md), [`place-self`](./place-self.md) | shorthand: align + justify in one class | place-content: both axes; place-items and place-self: only top to bottom | both axes |

### Justify (main / inline axis)

- [Justify Content](./justify-content.md)
- [Justify Items](./justify-items.md)
- [Justify Self](./justify-self.md)

### Align (cross / block axis)

- [Align Content](./align-content.md)
- [Align Items](./align-items.md)
- [Align Self](./align-self.md)

### Place (both axes)

- [Place Content](./place-content.md)
- [Place Items](./place-items.md)
- [Place Self](./place-self.md)

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`justify-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`align-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`place-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 11 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 11 | ✓ 7.0 | ✓ 43 |
| [`align-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`align-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`justify-items`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items) | ✓ 52 | ✓ 12 | ✓ 20 | ✓ 9 | ✓ 12.1 | ✓ 52 | ✓ 20 | ✓ 9 | ✓ 6.0 | ✓ 12.1 |
| [`justify-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self) | ✓ 57 | ✓ 16 | ✓ 45 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 45 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`place-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 9 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 9 | ✓ 7.0 | ✓ 43 |
| [`place-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self) | ✓ 59 | ✓ 79 | ✓ 45 | ✓ 11 | ✓ 46 | ✓ 59 | ✓ 45 | ✓ 11 | ✓ 7.0 | ✓ 43 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Technical details and SCSS source information.

| File | Contains |
| --- | --- |
| `_alignment.scss` | Utility loops for all alignment properties |
| `_variables_flex_grid.scss` | Setting maps ($justifycontent, $alignitems, etc.) |
