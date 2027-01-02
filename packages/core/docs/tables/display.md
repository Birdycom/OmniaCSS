# Table Display

Source: https://omniacss.eu/docs/tables/display (version 0.19.11)

Give any element the layout behaviour of a table, row or cell.

### Table Display — what it does

The `display: table-*` values apply the table layout algorithm to ordinary elements. That is rarely needed for data (use real `<table>` markup so screen readers get the semantics), but it is useful for equal-height columns, vertical centring or when a design needs auto-sized columns that grid and flex do not give. Cells of one "row" stay the same height and columns align across rows automatically. Elements with `.table-cell` need a `.table-row` (or `.table`) ancestor; missing wrappers are generated anonymously. See [MDN: display](https://developer.mozilla.org/en-US/docs/Web/CSS/display).

**When to use:** Elements that are not a table but do need columns of equal height.

**Gotchas:** Use real `<table>` markup for data so screen readers get the semantics.

| Class | Value |
| --- | --- |
| `.table` | table |
| `.table-row` | table-row |
| `.table-cell` | table-cell |
| `.inline-table` | inline-table |
| `.table-caption` | table-caption |
| `.table-column` | table-column |
| `.table-column-group` | table-column-group |
| `.table-header-group` | table-header-group |
| `.table-footer-group` | table-footer-group |
| `.table-row-group` | table-row-group |

### A table built from divs

The same four rows of divs, three times. Only the display changes. Look at the Qty and Price columns: only the table display keeps them in one straight line, because the table sizes each column from its widest cell.

#### Same divs: block, flex and table

HTML:

```html
<!-- No class: every div is a block, each cell on its own line -->
<div>
  <div>
    <div>Product</div>
    <div>Qty</div>
    <div>Price</div>
  </div>
  <div>
    <div>Product 1</div>
    <div>2</div>
    <div>€24.00</div>
  </div>
  <div>
    <div>Product 2 with a longer name</div>
    <div>1</div>
    <div>€8.50</div>
  </div>
  <div>
    <div>Product 3</div>
    <div>12</div>
    <div>€96.00</div>
  </div>
</div>

<!-- .flex on each row: every row sizes its own cells -->
<div>
  <div class="flex">
    <div>Product</div>
    <div>Qty</div>
    <div>Price</div>
  </div>
  <div class="flex">
    <div>Product 1</div>
    <div>2</div>
    <div>€24.00</div>
  </div>
  <div class="flex">
    <div>Product 2 with a longer name</div>
    <div>1</div>
    <div>€8.50</div>
  </div>
  <div class="flex">
    <div>Product 3</div>
    <div>12</div>
    <div>€96.00</div>
  </div>
</div>

<!-- .table, .table-row, .table-cell: the columns line up -->
<div class="table border-collapse w-full">
  <div class="table-row">
    <div class="table-cell">Product</div>
    <div class="table-cell">Qty</div>
    <div class="table-cell">Price</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product 1</div>
    <div class="table-cell">2</div>
    <div class="table-cell">€24.00</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product 2 with a longer name</div>
    <div class="table-cell">1</div>
    <div class="table-cell">€8.50</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product 3</div>
    <div class="table-cell">12</div>
    <div class="table-cell">€96.00</div>
  </div>
</div>

<!-- Your own CSS draws the cell lines, for example:
     .table-cell { padding: 0.5rem 0.75rem; border: 1px solid; } -->
```

### Caption, header and footer groups

In both tables the total row is written _before_ the header in the HTML. With `.table-footer-group` and `.table-header-group` the browser still draws the header at the top and the total at the bottom. `.table-caption` puts a title above the table.

#### table-caption, table-header-group and table-footer-group

HTML:

```html
<!-- Plain row groups: rows show in HTML order, so the total comes first -->
<div class="table border-collapse w-full">
  <div class="table-caption">Order 1001 · Customer 1</div>
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Total</div>
      <div class="table-cell">15</div>
      <div class="table-cell">€128.50</div>
    </div>
  </div>
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Product</div>
      <div class="table-cell">Qty</div>
      <div class="table-cell">Price</div>
    </div>
  </div>
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Product 1</div>
      <div class="table-cell">2</div>
      <div class="table-cell">€24.00</div>
    </div>
    <div class="table-row">
      <div class="table-cell">Product 2 with a longer name</div>
      <div class="table-cell">1</div>
      <div class="table-cell">€8.50</div>
    </div>
    <div class="table-row">
      <div class="table-cell">Product 3</div>
      <div class="table-cell">12</div>
      <div class="table-cell">€96.00</div>
    </div>
  </div>
</div>

<!-- Same HTML order with header and footer groups: header on top, total at the bottom -->
<div class="table border-collapse w-full">
  <div class="table-caption">Order 1001 · Customer 1</div>
  <div class="table-footer-group">
    <div class="table-row">
      <div class="table-cell">Total</div>
      <div class="table-cell">15</div>
      <div class="table-cell">€128.50</div>
    </div>
  </div>
  <div class="table-header-group">
    <div class="table-row">
      <div class="table-cell">Product</div>
      <div class="table-cell">Qty</div>
      <div class="table-cell">Price</div>
    </div>
  </div>
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Product 1</div>
      <div class="table-cell">2</div>
      <div class="table-cell">€24.00</div>
    </div>
    <div class="table-row">
      <div class="table-cell">Product 2 with a longer name</div>
      <div class="table-cell">1</div>
      <div class="table-cell">€8.50</div>
    </div>
    <div class="table-row">
      <div class="table-cell">Product 3</div>
      <div class="table-cell">12</div>
      <div class="table-cell">€96.00</div>
    </div>
  </div>
</div>
```

### Equal-height columns

Cells in one row are always the same height. The middle text is the longest, and the other two columns grow with it. `.table-fixed` makes the three columns equally wide, and `.border-separate .border-spacing-0.5` puts a gap between them.

#### Equal-height columns with table-cell

HTML:

```html
<div class="table table-fixed w-full border-separate border-spacing-0.5">
  <div class="table-cell">
    <strong>1. Order</strong>
    <p>Customer 1 picks Product 1.</p>
  </div>
  <div class="table-cell">
    <strong>2. Pay</strong>
    <p>Pay by card or bank transfer. The invoice is sent by email, and a copy stays in your account under Orders.</p>
  </div>
  <div class="table-cell">
    <strong>3. Delivery</strong>
    <p>The parcel leaves within two working days.</p>
  </div>
</div>
```

### Inline table

`.table` behaves like a block, `.inline-table` like an inline element. Read the two sentences: the small two-cell table is the same in both.

`.table-column-group` and `.table-column` stand for `<colgroup>` and `<col>`: empty divs that let you set a background or a width for a whole column at once.

#### table-column-group, table-column

HTML:

```html
<div class="table border-collapse w-full">
  <div class="table-column-group">
    <div class="table-column"></div>
    <div class="table-column bg-teal-70"></div>
    <div class="table-column"></div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product</div><div class="table-cell">Qty</div><div class="table-cell">Price</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product 1</div><div class="table-cell">2</div><div class="table-cell">€24.00</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Product 2</div><div class="table-cell">1</div><div class="table-cell">€8.50</div>
  </div>
</div>
<!-- A column only takes a background or a width; the cells must be see-through for the color to show -->
```

#### table versus inline-table

HTML:

```html
<!-- .table: a block, the sentence breaks around it -->
<p>
  Order 1001 for Customer 1 comes to
  <span class="table">
    <span class="table-cell">Qty 15</span>
    <span class="table-cell">€128.50</span>
  </span>
  including VAT.
</p>

<!-- .inline-table: it sits in the line like a word -->
<p>
  Order 1001 for Customer 1 comes to
  <span class="inline-table">
    <span class="table-cell">Qty 15</span>
    <span class="table-cell">€128.50</span>
  </span>
  including VAT.
</p>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_table.scss`. See [MDN: display](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_table.scss` | Classes documented on the Table Display page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Border Collapse](./border-collapse.md)
