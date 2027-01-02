# Caption Side

Source: https://omniacss.eu/docs/tables/caption-side (version 0.19.12)

Choose whether a table caption is shown above or below the table.

### Caption Side — what it does

A `<caption>` gives a table an accessible name and a visible title. By default it sits on top; `.caption-bottom` moves it below, which suits source notes and figure-style captions. The class goes on the _table_ (or the caption itself) and it is the caption, not the table, that is aligned with `text-align`. Prefer a real caption over a heading nearby, because assistive technology announces it together with the table. See [MDN: caption-side](https://developer.mozilla.org/en-US/docs/Web/CSS/caption-side).

**When to use:** Every table with data: the caption tells what the table is about.

**Gotchas:** The caption is always read first by a screen reader, also when it stands below the table.

| Class | Value |
| --- | --- |
| `.caption-top` | top |
| `.caption-bottom` | bottom |

### Caption positions

Both tables have the same HTML with the caption written first. Only the class on the table decides whether the orange caption shows above or below.

#### caption-top and caption-bottom

HTML:

```html
<table class="border-collapse caption-top">
  <caption>Order 1001 for Customer 1</caption>
  <thead>
    <tr>
      <th>Product</th>
      <th>Qty</th>
      <th>Price</th>
    </tr>
  </thead>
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
    <tr>
      <td>Product 3</td>
      <td>12</td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>

<!-- The same table, caption below -->
<table class="border-collapse caption-bottom">
  <caption>Order 1001 for Customer 1</caption>
  <thead>
    <tr>
      <th>Product</th>
      <th>Qty</th>
      <th>Price</th>
    </tr>
  </thead>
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
    <tr>
      <td>Product 3</td>
      <td>12</td>
      <td>€96.00</td>
    </tr>
  </tbody>
</table>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`caption-side`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_table_advanced.scss`. See [MDN: caption-side](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_table_advanced.scss` | Classes documented on the Caption Side page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Table Layout](./layout.md)
