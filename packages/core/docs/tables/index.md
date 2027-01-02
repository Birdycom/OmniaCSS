# Tables

Source: https://omniacss.eu/docs/tables/ (version 0.19.10)

Utilities for controlling the layout and behavior of table elements.

The Tables section covers the CSS that only tables have: table display for divs, the layout algorithm, borders between cells, the gap between cells and the caption. Below is every page of the section with a small live example; click a title to open the page.

[Table Display](./display.md)

Turn divs into a table: `.table`, `.table-row`, `.table-cell`.

div

div

a longer div

div

[Table Layout](./layout.md)

Column widths: `.table-auto` or `.table-fixed`.

| Product | Note |
| --- | --- |
| Product 1 | REF-COMPANY1-0001 |

[Border Collapse](./border-collapse.md)

One shared line (`.border-collapse`) or one per cell.

| Product | Price |
| --- | --- |
| Product 1 | €24.00 |
| Product 2 | €8.50 |

[Border Spacing](./border-spacing.md)

The gap between cells: `.border-spacing-0` to -8.

| Product | Price |
| --- | --- |
| Product 1 | €24.00 |
| Product 2 | €8.50 |

[Caption Side](./caption-side.md)

The caption above (`.caption-top`) or below (`.caption-bottom`) the table.

| Product | Price |
| --- | --- |
| Product 1 | €24.00 |
| Product 2 | €8.50 |

### All together

A plain HTML table with `.border-collapse` (one line between cells), `.table-fixed` with a half-width first column, `.w-full` and `.caption-bottom` (the note under the table). The cell padding and lines come from your own CSS.

#### An order table with four table utilities

HTML:

```html
<div class="inline-size-full">
  <table class="border-collapse table-fixed w-full caption-bottom">
    <caption>Order 1001 for Customer 1. Prices include VAT.</caption>
    <thead>
      <tr><th class="w-perc-1/2">Product</th><th>Qty</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Product 1</td><td>2</td><td>€24.00</td></tr>
      <tr><td>Product 2</td><td>1</td><td>€8.50</td></tr>
      <tr><td>Product 3</td><td>12</td><td>€96.00</td></tr>
    </tbody>
    <tfoot>
      <tr><td>Total</td><td>15</td><td>€128.50</td></tr>
    </tfoot>
  </table>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-collapse`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`table-layout`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout) | ✓ 14 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 10.1 |
| [`border-spacing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-spacing) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`caption-side`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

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
| `_table.scss` | Basic table display utilities |
| `_table_advanced.scss` | Advanced layout and border utilities |
