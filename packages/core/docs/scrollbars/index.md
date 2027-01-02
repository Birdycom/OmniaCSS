# Scrollbars

Source: https://omniacss.eu/docs/scrollbars/ (version 0.19.12)

### Scrollbars — what it does

Style scrollbars with standard CSS: make them thin or hidden, reserve space so layouts do not shift, and set thumb and track colors. See [MDN: scrollbar-color](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-color).

**When to use:** A thin scrollbar in a side menu, or space kept free so the page does not jump.

**Gotchas:** A hidden scrollbar still scrolls, but people no longer see that there is more. Show it in another way.

### Scrollbar width

`.scrollbar-none` hides the scrollbar while the element stays scrollable — keep a visible scroll hint for accessibility. **What:** `scrollbar-width` chooses between the default, a thin (compact) or no scrollbar. **When:** `thin` for dense panels, code blocks and sidebars; `none` for carousels and tab strips that have their own affordance. **Gotchas:** the value is a hint, browsers decide the exact size; hiding the scrollbar removes the only visual cue that content continues, so keep keyboard access (`tabindex="0"`) and a visible hint. More: [MDN: scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-width).

| Class | CSS |
| --- | --- |
| `.scrollbar-auto` | scrollbar-width: auto |
| `.scrollbar-thin` | scrollbar-width: thin |
| `.scrollbar-none` | scrollbar-width: none |

### Scrollbar gutter

Reserve space for the scrollbar so content does not jump when it appears (e.g. opening a modal). **What:** `stable` always keeps the gutter, `both-edges` mirrors it on the opposite side so centred content stays centred. **When:** containers whose content length changes (filtered lists, accordions, tabs), and `<html>` for pages that toggle a modal. **Gotcha:** overlay scrollbars (macOS default, mobile) have no gutter, so you only see the effect with classic scrollbars. More: [MDN: scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter).

Each column has the same class on two boxes: a short list that fits and a long list that scrolls. Look at the right edge of the grey rows. With `auto` the rows get narrower as soon as a scrollbar appears; with `stable` they have the same width in both boxes; `both` also keeps the same space on the left. (On a system with overlay scrollbars, such as macOS by default or a phone, there is no gutter and all three look alike.)

#### scrollbar-gutter: auto, stable and both, with and without overflow

HTML:

```html
<!-- each column: a short list that fits (no bar) above a long list that scrolls -->
<div class="scrollbar-auto scrollbar-gutter-auto">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
  </ul>
</div>
<div class="scrollbar-auto scrollbar-gutter-auto" tabindex="0" aria-label="scrollbar-gutter-auto long list">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
  </ul>
</div>

<div class="scrollbar-auto scrollbar-gutter-stable">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
  </ul>
</div>
<div class="scrollbar-auto scrollbar-gutter-stable" tabindex="0" aria-label="scrollbar-gutter-stable long list">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
  </ul>
</div>

<div class="scrollbar-auto scrollbar-gutter-both">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
  </ul>
</div>
<div class="scrollbar-auto scrollbar-gutter-both" tabindex="0" aria-label="scrollbar-gutter-both long list">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
  </ul>
</div>
<!-- .scrollbar-auto gives a full-width bar, so the gutter is easy to see -->
```

| Class | CSS |
| --- | --- |
| `.scrollbar-gutter-auto` | scrollbar-gutter: auto |
| `.scrollbar-gutter-stable` | scrollbar-gutter: stable |
| `.scrollbar-gutter-both` | scrollbar-gutter: stable both-edges |

### Scrollbar color

`.scrollbar-color` applies the thumb and track colors set by the `.scrollbar-thumb-*` and `.scrollbar-track-*` classes (custom properties `--oc-scrollbar-thumb` / `--oc-scrollbar-track`). **What:** `scrollbar-color` takes two colors (thumb, then track) and is the standards-based way to theme scrollbars; it is inherited, so one class on a parent colors every scroller inside. **Gotchas:** setting a color switches the scrollbar from the native look to a flat, custom one; there is no hover state or rounding to control; keep enough contrast between thumb and track (at least 3:1) so it stays findable. More: [MDN: scrollbar-color](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-color).

| Class | CSS |
| --- | --- |
| `.scrollbar-color` | scrollbar-color: var(--oc-scrollbar-thumb, currentcolor) var(--oc-scrollbar-track, transparent) |
| `.scrollbar-color-auto` | scrollbar-color: auto |
| `.scrollbar-thumb-current` | --oc-scrollbar-thumb: currentcolor |
| `.scrollbar-thumb-gray` | --oc-scrollbar-thumb: var(--color-gray-50) |
| `.scrollbar-thumb-blue` | --oc-scrollbar-thumb: var(--color-vividblue-80) |
| `.scrollbar-thumb-cyan` | --oc-scrollbar-thumb: var(--color-skycyan-80) |
| `.scrollbar-thumb-purple` | --oc-scrollbar-thumb: var(--color-purple-20) |
| `.scrollbar-track-transparent` | --oc-scrollbar-track: transparent |
| `.scrollbar-track-gray` | --oc-scrollbar-track: light-dark(var(--color-silver-2), var(--color-black-20)) |

Four boxes with the same list of fourteen messages; each one really scrolls. Compare the bars on the right: normal, thin, thin with a blue thumb on a grey track, and none at all (it still scrolls with the wheel, touch or keyboard). Browsers without support show their normal scrollbar in all four.

#### scrollbar-auto, scrollbar-thin, thin + color, scrollbar-none

HTML:

```html
<div class="scrollbar-auto" tabindex="0" aria-label=".scrollbar-auto example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-thin" tabindex="0" aria-label=".scrollbar-thin example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-thin scrollbar-color scrollbar-thumb-blue scrollbar-track-gray" tabindex="0" aria-label=".scrollbar-thin + color example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-none" tabindex="0" aria-label=".scrollbar-none example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-none" tabindex="0" aria-label="Filters">
  <span>All</span>
  <span>Unread</span>
  <span>Orders</span>
  <span>Invoices</span>
  <span>Reviews</span>
  <span>Deliveries</span>
  <span>Products</span>
  <span>Customers</span>
  <span>Reports</span>
  <span>Meetings</span>
  <span>Archived</span>
  <span>Starred</span>
  <span>Drafts</span>
  <span>Sent</span>
  <span>Spam</span>
  <span>Trash</span>
  <span>Company 1</span>
  <span>Company 2</span>
  <span>This week</span>
  <span>Last week</span>
</div>
```

## OmniaCSS scrollbar

`.scrollbar-omnia` gives a thin scrollbar with an Omnia-blue thumb on a transparent track, in light and dark mode. `scrollbar-color` is inherited, so one class on `<html>` themes every scroll area — this documentation site does exactly that. Inside it, `.scrollbar-none`, `.scrollbar-auto` and the color classes still win.

| Class | CSS |
| --- | --- |
| `.scrollbar-omnia` | scrollbar-width: thin (also on every descendant); --oc-scrollbar-thumb: vividblue-95 (light) / vividblue-60 (dark) at 45% opacity, full on hover; --oc-scrollbar-track: transparent; scrollbar-color: thumb track |
| `.scrollbar-thumb-blue` | --oc-scrollbar-thumb: var(--color-vividblue-80) |
| `.scrollbar-thumb-cyan` | --oc-scrollbar-thumb: var(--color-skycyan-80) |
| `.scrollbar-thumb-purple` | --oc-scrollbar-thumb: var(--color-purple-20) |

The same list three times. The browser default bar, the `.scrollbar-omnia` bar (thin, a soft blue thumb that gets stronger when you hover the box) and a custom purple thumb. Hover and scroll each box.

#### Default vs .scrollbar-omnia vs custom thumb

HTML:

```html
<div class="scrollbar-auto scrollbar-color-auto" tabindex="0" aria-label="browser default example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-omnia" tabindex="0" aria-label=".scrollbar-omnia example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
<div class="scrollbar-thin scrollbar-color scrollbar-thumb-purple scrollbar-track-transparent" tabindex="0" aria-label=".scrollbar-thumb-purple example">
  <ul>
    <li><span>Invoice 1 is paid</span><small>9:00</small></li>
    <li><span>New order from Customer 1</span><small>10:07</small></li>
    <li><span>Product 1 is back in stock</span><small>11:14</small></li>
    <li><span>Meeting moved to Tuesday</span><small>12:21</small></li>
    <li><span>Customer 2 left a review</span><small>13:28</small></li>
    <li><span>Invoice 2 is overdue</span><small>14:35</small></li>
    <li><span>Product 2 price updated</span><small>15:42</small></li>
    <li><span>New order from Customer 3</span><small>16:49</small></li>
    <li><span>Weekly report is ready</span><small>9:56</small></li>
    <li><span>Customer 4 asked a question</span><small>10:03</small></li>
    <li><span>Product 3 is sold out</span><small>11:10</small></li>
    <li><span>Delivery 12 has left</span><small>12:17</small></li>
    <li><span>Invoice 3 is paid</span><small>13:24</small></li>
    <li><span>New order from Customer 5</span><small>14:31</small></li>
  </ul>
</div>
```

## Browser support

Unsupported scrollbar properties are ignored and the platform's default scrollbar is shown.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scrollbar-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 25.0 | ✓ 81 |
| [`scrollbar-gutter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter) | ✓ 94 | ✓ 94 | ✓ 97 | ✓ 18.2 | ✓ 80 | ✓ 94 | ✓ 97 | ✓ 18.2 | ✓ 17.0 | ✓ 66 |
| [`scrollbar-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 25.0 | ✓ 81 |

Notes:

- scrollbar-color, Safari: Requires macOS 26 or later.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Scrollbar utilities come from `_scrollbar.scss` in `src/scss/utilities/`. See [MDN: scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter) and [MDN: scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-width).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_scrollbar.scss` | .scrollbar-*, .scrollbar-gutter-*, .scrollbar-color, .scrollbar-thumb-*, .scrollbar-track-* |
| `src/scss/utilities/_overflow.scss` | .overflow-*, .overscroll-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overflow](../layout/overflow.md) · [Interactivity](../interactivity/index.md) · [Scroll animations](../scroll-animations/index.md)
