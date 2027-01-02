# Border Spacing

Source: https://omniacss.eu/docs/tables/border-spacing (version 0.19.10)

Set the distance between the borders of adjacent cells in a separated-borders table.

### Border Spacing — what it does

`border-spacing` adds space _between_ cells (and between the cells and the table edge), like a gap for tables. It only works with `.border-separate`: collapsed tables ignore it. It is inherited, so set it on the table. The scale is the padding scale in rem (since 0.19.1, before: quarters), so `.border-spacing-0.2` is a quarter of a rem as listed below. For a spacing between rows only, use two values in custom CSS (`border-spacing: 0 0.5rem`) to make "card rows". See [MDN: border-spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/border-spacing).

**When to use:** Cells that stand apart, such as a calendar or a seat plan.

**Gotchas:** It only works with `.border-separate`, and it also adds space around the outside.

| Class | Value |
| --- | --- |
| `.border-spacing-0` | 0px |
| `.border-spacing-0.2` | 0.25rem (4px) |
| `.border-spacing-0.5` | 0.5rem (8px) |
| `.border-spacing-1` | 1rem (16px) |
| `.border-spacing-2` | 2rem (32px) |

### Spacing scale

The same two-row table five times, each value on its own line. The teal you see between the cells is the table background: that is the border spacing. At `.border-spacing-0` there is no teal at all.

#### border-spacing values

HTML:

```html
<style>
  .tb-data { inline-size: 100%; font-size: 0.875rem; color: var(--oc-foreground); }
  .tb-data th, .tb-data td { padding: 0.5rem 0.75rem; text-align: start; border: 1px solid var(--oc-border-strong); background: var(--oc-card); }
  .tb-data thead th { background: var(--oc-muted); font-weight: 600; }
  .tb-data tfoot td { background: var(--oc-muted); font-weight: 600; }
  .tb-gap { background: var(--color-teal-70); border-radius: 6px; }
  .tb-gap td { border: 1px solid var(--oc-border-strong); }
  .tb-gap thead th { background: var(--oc-muted); }
</style>
<table class="tb-data tb-gap border-separate border-spacing-0">
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€8.50</td>
    </tr>
  </tbody>
</table>
<table class="tb-data tb-gap border-separate border-spacing-0.2">
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€8.50</td>
    </tr>
  </tbody>
</table>
<table class="tb-data tb-gap border-separate border-spacing-0.5">
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€8.50</td>
    </tr>
  </tbody>
</table>
<table class="tb-data tb-gap border-separate border-spacing-1">
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€8.50</td>
    </tr>
  </tbody>
</table>
<table class="tb-data tb-gap border-separate border-spacing-2">
  <tbody>
    <tr>
      <td>Product 1</td>
      <td>2</td>
      <td>€24.00</td>
    </tr>
    <tr>
      <td>Product 2</td>
      <td>1</td>
      <td>€8.50</td>
    </tr>
  </tbody>
</table>

<!-- In this demo the table background shows in the gap:
     table { background: var(--color-teal-70); }
     td { background: var(--oc-card); border: 1px solid; } -->
```

### Card rows

With two values, `border-spacing: 0 0.5rem`, the cells touch side by side but every row gets space above and below. Each row then reads as a separate card.

#### Space between rows only

HTML:

```html
<style>
  .tb-cardrows-area { inline-size: 100%; box-sizing: border-box; padding: 0.75rem; border-radius: 10px; background: var(--oc-muted); }
  .tb-cardrows { inline-size: 100%; font-size: 0.875rem; color: var(--oc-foreground); }
  .tb-cardrows th { padding: 0px 0.9rem 0.1rem; font-size: 0.75rem; font-weight: 600; text-align: start; color: var(--oc-muted-foreground); }
  .tb-cardrows td { padding: 0.7rem 0.9rem; background: var(--oc-card); border-block: 1px solid var(--oc-border-strong); }
  .tb-cardrows td:first-child { border-inline-start: 4px solid var(--color-vividblue-80); border-radius: 8px 0px 0px 8px; font-weight: 600; }
  .tb-cardrows td:last-child { border-inline-end: 1px solid var(--oc-border-strong); border-radius: 0px 8px 8px 0px; }
</style>
<div class="tb-cardrows-area">
  <table class="tb-cardrows border-separate border-spacing-y-0.5">
    <thead>
      <tr>
        <th>Order</th>
        <th>Customer</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Order 1001</td>
        <td>Customer 1</td>
        <td>€128.50</td>
      </tr>
      <tr>
        <td>Order 1002</td>
        <td>Customer 2</td>
        <td>€42.00</td>
      </tr>
      <tr>
        <td>Order 1003</td>
        <td>Customer 3</td>
        <td>€310.75</td>
      </tr>
    </tbody>
  </table>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-spacing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-spacing) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_table_advanced.scss`. See [MDN: border-spacing](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-spacing).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_table_advanced.scss` | Classes documented on the Border Spacing page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Border Collapse](./border-collapse.md) · [Table Layout](./layout.md)
