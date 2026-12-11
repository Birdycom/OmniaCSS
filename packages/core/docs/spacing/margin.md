# Margin

Source: https://omniacss.eu/docs/spacing/margin (version 0.18.1)

Utilities for controlling the margin (outer space) of an element.

### Common Utilities

| Class Group | Values |
| --- | --- |
| `.m-{n}` | All four sides. `{n}` is the spacing scale: `0`, `px`, `0.1` … `10` in rem (`m-1` = 1rem = 16px). See [the spacing scale](./index.md#scale). |
| `.mt-{n}` `.mr-{n}` `.mb-{n}` `.ml-{n}` | One side: top, right, bottom, left |
| `.mh-{n}` | Horizontal (left & right) |
| `.mv-{n}` | Vertical (top & bottom) |
| `.m-auto` `.mh-auto` `.mv-auto` | Auto margins: center a block, or take up the free space |
| `.mt-auto` `.mr-auto` `.mb-auto` `.ml-auto` | Auto on one side: push the element away (to the bottom, left, top, right) |
| `.m-inline-{n}` `.m-inline-start-{n}` `.m-inline-end-{n}` | Logical: follows the reading direction (`margin-inline-*`), also with `-auto` |
| `.m-block-{n}` `.m-block-start-{n}` `.m-block-end-{n}` | Logical: top / bottom in horizontal writing (`margin-block-*`) |
| `.-m-{n}` / `.-mt-{n}` … `.-mv-{n}` | margin: -n (the positive step, negative), n = 0.1, 0.2, 0.3, 0.5, 1, 1.5, 2, 3, 4, 5 |

### Margin — what it does

Margin is the space **outside** the element. It pushes the element away from its container and its neighbours, and it never gets the element's background. The blue element has `m-3`: the orange band between it and the dashed container is 3rem (48px) on every side.

#### Margin — what it does

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="sp-mel m-3">element</div>
<span>margin 3rem</span>
<span>margin 3rem</span>
<span>3rem</span>
<span>3rem</span>
```

**What it does:** margin sets the space _outside_ an element's border. It pushes neighbours away and never gets the element's background. **When to use:** spacing between siblings, centering a block with `.mh-auto`, nudging a single element. For spacing between many children, `gap` on a flex or grid parent is usually cleaner. **Gotchas:** vertical margins of adjacent blocks _collapse_ (the larger one wins instead of adding up), margins of a first/last child can leak through a parent without padding or border, and `auto` only centers when the element has a width. See [MDN: margin](https://developer.mozilla.org/en-US/docs/Web/CSS/margin) and [margin collapsing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing).

### Margin sizes at a glance

Every container is the same size. The orange band grows with the class and leaves less room for the blue element.

#### m-0, m-1, m-2, m-3 (all sides)

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="sp-mel m-0">element</div>
<div class="sp-mel m-1">element</div>
<div class="sp-mel m-2">element</div>
<div class="sp-mel m-3">element</div>
```

### One axis, one side

`.mh-*` adds margin left and right, `.mv-*` top and bottom, and `.mt-*`, `.mr-*`, `.mb-*`, `.ml-*` one side. The orange band shows on which side the element is pushed away.

#### mt-2, mr-2, mb-2, ml-2, mh-2, mv-2

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="sp-mel mt-2">element</div>
<div class="sp-mel mr-2">element</div>
<div class="sp-mel mb-2">element</div>
<div class="sp-mel ml-2">element</div>
<div class="sp-mel mh-2">element</div>
<div class="sp-mel mv-2">element</div>
```

### Auto margins: center and push

`auto` takes all the free space. Two equal auto margins center an element; one auto margin pushes it to the other side. The orange area is exactly the auto margin. A block needs a width smaller than its container, otherwise there is nothing to share.

#### mh-auto, ml-auto and m-auto

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="sp-mel mh-auto inline-size-64">centered</div>
<div class="sp-mel">Company 1</div>
<div class="sp-mel ml-auto">Sign in</div>
<div class="sp-mel m-auto">centered both ways</div>
```

### Negative margins

`.-mt-1` pulls an element 1rem up over the one before it. Every positive step has a negative twin: `.-m-`, `.-mt-`, `.-mr-`, `.-mb-`, `.-ml-`, `.-mh-` and `.-mv-` for 0.1 … 5.

#### -mt-1, -ml-1

HTML:

```html
<div class="align-self-start">
  <div class="sp-mel">first</div>
  <div class="sp-mel -mt-1">second · -mt-1</div>
</div>

<div class="flex flex-col align-self-start">
  <div class="sp-mel">first</div>
  <div class="sp-mel -ml-1">second · -ml-1</div>
</div>
```

### Space between stacked items

A margin on each item spaces a list, but the last item keeps its margin too. `gap` on the parent puts space _only between_ the items, which is usually what you want. Gap has its own utilities on the [Gap page](../flex-grid/gap.md).

#### mb-1 on each item vs gap-1 on the parent

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="align-self-start">
  <div class="sp-mel mb-1">Item 1</div>
  <div class="sp-mel mb-1">Item 2</div>
  <div class="sp-mel mb-1">Item 3</div>
</div>
<div class="gap-1 align-self-start">
  <div class="sp-mel">Item 1</div>
  <div class="sp-mel">Item 2</div>
  <div class="sp-mel">Item 3</div>
</div>
```

### Gotcha: vertical margins collapse

The first box has `mb-2` (2rem) and the second has `mt-1` (1rem). In normal block flow the two margins merge and the larger one wins: the gap is 2rem, not 3rem. In a flex or grid parent margins never collapse, so there they add up to 3rem.

#### mb-2 + mt-1: 2rem in block flow, 3rem in flex

HTML:

```html
<style>
  .sp-mel { position: relative; display: grid; place-items: center; min-block-size: 3.5rem; padding: 0.5rem 1rem; border-radius: 8px; background: var(--sp-el); color: var(--sp-el-fg); font-size: 1rem; font-weight: 700; text-align: center; }
  .sp-mel[data-gap]::after { padding: 0.15rem 0.45rem; border-radius: 5px; background: var(--oc-card); color: var(--oc-foreground); font: 700 0.8rem/1.2 var(--oc-font-mono); white-space: nowrap; box-shadow: 0 0 0 1px var(--oc-border); }
  .sp-mel[data-gap]::after { content: attr(data-gap); position: absolute; inset-inline: 0px; inset-block-start: calc(100% + var(--sp-g) / 2); translate: 0px -50%; justify-self: center; inline-size: max-content; margin-inline: auto; }
</style>
<div class="align-self-start">
  <div class="sp-mel mb-2" data-gap="2rem" style="--sp-g: 2rem">first · mb-2</div>
  <div class="sp-mel mt-1">second · mt-1</div>
</div>

<div class="flex flex-col align-self-start">
  <div class="sp-mel mb-2" data-gap="3rem" style="--sp-g: 3rem">first · mb-2</div>
  <div class="sp-mel mt-1">second · mt-1</div>
</div>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`margin`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`margin-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`scale`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.13 (2026-12-10).

## Source & Further Reading

These utilities come from `_spacing_margin.scss`. See [MDN: margin](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin), [MDN: margin-inline](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline), [MDN: scale](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_spacing_margin.scss` | Classes documented on the Margin page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Padding](./padding.md)
