# Spacing

Source: https://omniacss.eu/docs/spacing/ (version 0.19.10)

Core utilities for controlling the inner and outer space of elements.

The Spacing module provides a consistent scale for padding and margin, allowing you to control document hierarchy and element breathing room.

The pages of this section, each with a small live example. Click a title to open the page. Gap, the space between the items of a flex or grid container, has its own page under Flex & Grid.

paddingmargingap (empty space)content

[Padding](./padding.md)

`.p-1`: 1rem of space inside the border, around the content.

content

[Margin](./margin.md)

`.m-1`: 1rem of space outside the element, around its border.

content

[Gap](../flex-grid/gap.md)

`.gap-1` on the parent: 1rem between the items, none at the edges.

1

2

3

4

### Padding and margin on one element

The blue box is the content. The green band around it is its **padding** (inside the border). The orange band outside the border is its **margin**. Both use the same scale, so `p-2` and `m-2` are both 2rem.

#### m-2 and p-2 on the same element

HTML:

```html
<div class="m-2 p-2">
  <div>content</div>
  <span>padding 2rem</span>
  <span>padding 2rem</span>
</div>
<span>margin 2rem</span>
<span>margin 2rem</span>
```

### The spacing scale

Padding, margin and gap share one rem scale: the number is the size in rem, so `p-1`, `m-1` and `gap-1` are all **1rem (16px)**. Each bar below is exactly as long as its value.

**Watch out with the decimals:** the digit after the dot is a short name for a quarter or eighth step, not a decimal. `0.2` is 0.25rem, `0.7` is 0.75rem, `1.2` is 1.25rem and `1.7` is 1.75rem. Only `.5` means a half.

#### Spacing scale: class suffix, value and real length

HTML:

```html
<ul>
  <li><code>px</code><span>1px</span><span class="pl-px"></span></li>
  <li><code>0.1</code><span>0.125rem · 2px</span><span class="pl-0.1"></span></li>
  <li><code>0.2</code><span>0.25rem · 4px</span><span class="pl-0.2"></span></li>
  <li><code>0.3</code><span>0.375rem · 6px</span><span class="pl-0.3"></span></li>
  <li><code>0.5</code><span>0.5rem · 8px</span><span class="pl-0.5"></span></li>
  <li><code>0.6</code><span>0.625rem · 10px</span><span class="pl-0.6"></span></li>
  <li><code>0.7</code><span>0.75rem · 12px</span><span class="pl-0.7"></span></li>
  <li><code>0.8</code><span>0.875rem · 14px</span><span class="pl-0.8"></span></li>
  <li><code>1</code><span>1rem · 16px</span><span class="pl-1"></span></li>
  <li><code>1.2</code><span>1.25rem · 20px</span><span class="pl-1.2"></span></li>
  <li><code>1.5</code><span>1.5rem · 24px</span><span class="pl-1.5"></span></li>
  <li><code>1.7</code><span>1.75rem · 28px</span><span class="pl-1.7"></span></li>
  <li><code>2</code><span>2rem · 32px</span><span class="pl-2"></span></li>
  <li><code>2.5</code><span>2.5rem · 40px</span><span class="pl-2.5"></span></li>
  <li><code>3</code><span>3rem · 48px</span><span class="pl-3"></span></li>
  <li><code>4</code><span>4rem · 64px</span><span class="pl-4"></span></li>
  <li><code>5</code><span>5rem · 80px</span><span class="pl-5"></span></li>
  <li><code>6</code><span>6rem · 96px</span><span class="pl-6"></span></li>
  <li><code>8</code><span>8rem · 128px</span><span class="pl-8"></span></li>
  <li><code>10</code><span>10rem · 160px</span><span class="pl-10"></span></li>
</ul>
<div class="p-0.2">0.25rem padding</div>
<div class="p-1">1rem padding</div>
<div class="mt-1.5">1.5rem margin on top</div>
<div class="flex gap-0.7">0.75rem between the items</div>
```

Between the steps shown here there are more: every whole number from 1 to 9 also has `.2`, `.5` and `.7` (for example `p-6.5` = 6.5rem), and the scale stops at `10` (10rem, 160px). There is also `0` for none.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`padding`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`margin-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`padding-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |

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
| `_spacing_padding.scss` | Padding scale and directional variants |
| `_spacing_margin.scss` | Margin scale and directional variants |
