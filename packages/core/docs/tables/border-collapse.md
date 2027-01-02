# Border Collapse

Source: https://omniacss.eu/docs/tables/border-collapse (version 0.19.11)

Control whether table borders are collapsed into a single border or detached.

### Border Collapse — what it does

With `.border-collapse` neighbouring cells share one border line, which gives the classic grid look and is what most data tables want. `.border-separate` (the browser default) draws a border around every cell with a gap between them (see Border Spacing) and is the only mode in which `border-radius` works on cells. Gotchas: in collapse mode `border-spacing` is ignored, and conflicting borders are resolved by width, style and then element order. See [MDN: border-collapse](https://developer.mozilla.org/en-US/docs/Web/CSS/border-collapse).

**When to use:** `collapse` for a table with thin lines, `separate` for cells with space or round corners.

**Gotchas:** With `collapse`, `border-spacing` and the rounded corners of the table do nothing.

| Class | Value |
| --- | --- |
| `.border-collapse` | collapse |
| `.border-separate` | separate |

### Collapse versus separate

Three copies of the same order table, each cell with a thick 3px border. Count the lines between two cells: one in the first table, two in the others.

#### border-collapse values

HTML:

```html
<style>
  .tb-data { inline-size: 100%; font-size: 0.875rem; color: var(--oc-foreground); }
  .tb-data th, .tb-data td { padding: 0.5rem 0.75rem; text-align: start; border: 1px solid var(--oc-border-strong); background: var(--oc-card); }
  .tb-data thead th { background: var(--oc-muted); font-weight: 600; }
  .tb-data tfoot td { background: var(--oc-muted); font-weight: 600; }
  .tb-bc th, .tb-bc td { border: 3px solid var(--color-vividblue-80); }
</style>

<!-- One shared line between cells -->
<table class="tb-data tb-bc border-collapse">
  <thead>
    <tr>
      <th>Product</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>€8.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>

<!-- Every cell has its own border, with a 4px gap -->
<table class="tb-data tb-bc border-separate border-spacing-0.2">
  <thead>
    <tr>
      <th>Product</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>€8.50</td>
    </tr>
    <tr>
      <td>Product 3</td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>

<!-- Separate cells can be rounded: .round-4 on every th and td -->
<table class="tb-data tb-bc border-separate border-spacing-0.2">
  <thead>
    <tr>
      <th class="round-4">Product</th>
      <th class="round-4">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="round-4">Product 1</td>
      <td class="round-4">€24.00</td>
    </tr>
    <tr>
      <td class="round-4">Product 2</td>
      <td class="round-4">€8.50</td>
    </tr>
    <tr>
      <td class="round-4">Product 3</td>
      <td class="round-4">€96.00</td>
    </tr>
  </tbody>
</table>

<!-- The 3px blue cell lines are from this demo: th, td { border: 3px solid var(--color-vividblue-80); } -->
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-collapse`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_table_advanced.scss`. See [MDN: border-collapse](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_table_advanced.scss` | Classes documented on the Border Collapse page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Table Display](./display.md) · [Border Spacing](./border-spacing.md)
