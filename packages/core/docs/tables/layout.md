# Table Layout

Source: https://omniacss.eu/docs/tables/layout (version 0.19.11)

Choose the algorithm used to size table columns: content driven or fixed.

### Table Layout — what it does

With `.table-auto` (default) the browser reads the whole table to size the columns, so widths follow the content but the table can jump while loading. `.table-fixed` uses only the first row and the table width: columns are equal unless you set widths on cells, rendering is faster and predictable, and long content is clipped or wraps inside its column instead of widening it. Fixed layout needs a table width (e.g. `.w-full`). Combine it with `.truncate` for ellipsised cells. See [MDN: table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout).

**When to use:** `fixed` for columns that keep their width, also while the data changes.

**Gotchas:** `fixed` needs a width on the table, and long words can run out of their cell.

| Class | Value |
| --- | --- |
| `.table-auto` | auto |
| `.table-fixed` | fixed |

### Auto versus fixed

The same table twice: a short product name, a note with a long reference code, and a price. Compare the width of the three colored headers.

#### table-auto versus table-fixed

HTML:

```html
<!-- Both tables are 26rem wide in this demo -->
<table class="border-collapse table-auto w-full">
  <thead>
    <tr>
      <th>Product</th>
      <th>Note</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>Ships in 2 days.</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>Made to order for each customer, so it ships in 2 to 3 weeks.</td>
      <td>€8.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td><span>REF-COMPANY1-2026-PRODUCT3-0001</span></td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>

<table class="border-collapse table-fixed w-full">
  <thead>
    <tr>
      <th>Product</th>
      <th>Note</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>Ships in 2 days.</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>Made to order for each customer, so it ships in 2 to 3 weeks.</td>
      <td>€8.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td class="truncate"><span>REF-COMPANY1-2026-PRODUCT3-0001</span></td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>
```

### Set the column widths

With `.table-fixed` the browser reads the widths from the first row only. Put the width classes on the header cells: here 1/4, 1/2 and 1/4 of the table.

#### table-fixed with column widths

HTML:

```html
<table class="border-collapse table-fixed w-full">
  <thead>
    <tr>
      <th class="w-perc-1/4">Product</th>
      <th class="w-perc-1/2">Note</th>
      <th class="w-perc-1/4">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>Ships in 2 days.</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>Made to order for each customer, so it ships in 2 to 3 weeks.</td>
      <td>€8.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td class="truncate"><span>REF-COMPANY1-2026-PRODUCT3-0001</span></td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`table-layout`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout) | ✓ 14 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_table_advanced.scss`. See [MDN: table-layout](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_table_advanced.scss` | Classes documented on the Table Layout page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Border Spacing](./border-spacing.md) · [Caption Side](./caption-side.md)
