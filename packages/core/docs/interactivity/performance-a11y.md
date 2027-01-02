# Performance & accessibility

Source: https://omniacss.eu/docs/interactivity/performance-a11y (version 0.19.12)

### Performance & accessibility — what it does

will-change hints and reading order for keyboard and screen reader users. [All interactivity utilities](./index.md).

**When to use:** An element that is about to move, or items whose order on screen differs from the HTML.

**Gotchas:** `will-change` uses memory; remove it after the animation or use it sparingly.

### Will Change

**In plain words:** `will-change` is a note to the browser: "this element is going to move (or fade) soon". The browser then gets the element ready in advance, so the movement starts without a small hitch. **You never see the class itself**: the page looks exactly the same with or without it.

**Use it** only when a movement visibly stutters at its start, for example a large panel that slides in. **Do not use it** everywhere "to be safe": every element with this note costs memory, and a page full of them gets slower, not faster. More: [MDN: will-change](https://developer.mozilla.org/en-US/docs/Web/CSS/will-change).

| Class | CSS Output |
| --- | --- |
| `.will-change-auto` | will-change: auto |
| `.will-change-scroll` | will-change: scroll-position |
| `.will-change-contents` | will-change: contents |
| `.will-change-transform` | will-change: transform |
| `.will-change-opacity` | will-change: opacity |

A hint for the browser only - nothing changes visually. Use it sparingly, on elements that are about to animate.

#### will-change: move the mouse over both boxes, they grow the same way

HTML:

```html
<div class="transition-transform duration-300 hover:scale-110 bg-vividblue-90 text-white-50 round-2 p-2">Hover me</div>
<div class="transition-transform duration-300 hover:scale-110 will-change-transform bg-vividblue-90 text-white-50 round-2 p-2">Hover me</div>
```

You see no difference, and that is correct. The second box was prepared before your mouse arrived; on a small box like this the gain is too small to notice. The class exists for heavy movements on slow devices.

### Reading Flow

**In plain words:** somebody who does not use a mouse walks through a page with the Tab key: every press goes to the next button or link. The browser follows the order in which the buttons are written in the HTML. With CSS you can _show_ buttons in another order than they are written (for example with `.flex-row-reverse` or `.order-*`). Then Tab jumps back and forth across the screen, which is confusing. `reading-flow` tells the browser: follow the order people _see_.

**Gotcha:** browsers without support keep following the HTML, so write the HTML in a sensible order anyway and see `reading-flow` as an extra. More: [MDN: reading-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/reading-flow).

| Class | CSS |
| --- | --- |
| `.reading-flow-normal` | reading-flow: normal |
| `.reading-flow-flex-visual` | reading-flow: flex-visual |
| `.reading-flow-flex-flow` | reading-flow: flex-flow |
| `.reading-flow-grid-rows` | reading-flow: grid-rows |
| `.reading-flow-grid-columns` | reading-flow: grid-columns |
| `.reading-flow-grid-order` | reading-flow: grid-order |
| `.reading-flow-source-order` | reading-flow: source-order |

**The example:** both rows hold the same three buttons. In the HTML they are written as Save, Cancel, Help, but CSS shows them the other way round. The small number under each button is the place it has for the Tab key. Read the numbers from left to right: in the first row they run 3, 2, 1 (backwards), in the second row 1, 2, 3 (as you read). Try it with the real keyboard: click **Start here** in a row and press Tab three times. The demo uses no JavaScript.

#### reading-flow: Tab follows the order you see (Chrome 137+)

HTML:

```html
<!-- Written as Save, Cancel, Help; shown as Help, Cancel, Save -->
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>reading-flow</code>
  : in both rows Tab follows the HTML order, so the second row also runs backwards. The line under each row shows the order you really get.
</div>
<span>Without the class: <kbd>Tab</kbd> follows the HTML, so it runs backwards</span>
<button class="oc-btn oc-btn--sm oc-btn--outline rf-start" type="button">Start here</button>
<div class="flex flex-row-reverse">
  <button class="oc-btn oc-btn--secondary" type="button">Save</button>
  <small>Tab 1</small>
  <button class="oc-btn oc-btn--secondary" type="button">Cancel</button>
  <small>Tab 2</small>
  <button class="oc-btn oc-btn--secondary" type="button">Help</button>
  <small>Tab 3</small>
</div>
<p>Your Tab order: <output>click Start here, then press Tab</output></p>

<span>With <code>.reading-flow-flex-visual</code>: <kbd>Tab</kbd> follows what you see</span>
<button class="oc-btn oc-btn--sm oc-btn--outline rf-start" type="button">Start here</button>
<div class="flex flex-row-reverse reading-flow-flex-visual">
  <button class="oc-btn oc-btn--secondary" type="button">Save</button>
  <small>Tab 3</small>
  <button class="oc-btn oc-btn--secondary" type="button">Cancel</button>
  <small>Tab 2</small>
  <button class="oc-btn oc-btn--secondary" type="button">Help</button>
  <small>Tab 1</small>
</div>
<p>Your Tab order: <output>click Start here, then press Tab</output></p>
```

In a browser without `reading-flow` (Firefox, Safari) both rows behave like the first one, so the numbers in the second row only hold in Chrome 137+. The grid values (`.reading-flow-grid-rows`, `-grid-columns`, `-grid-order`) work the same way for items that a grid places in another order than the HTML; `.reading-flow-normal` and `.reading-flow-source-order` go back to the HTML order.

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`will-change`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change) | ✓ 36 | ✓ 79 | ✓ 36 | ✓ 9.1 | ✓ 23 | ✓ 36 | ✓ 36 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |
| [`reading-flow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow) | ✓ 137 | ✓ 137 | ✕ | ✕ | ✓ 121 | ✓ 137 | ✕ | ✕ | ✓ 30.0 | ✓ 90 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_interactivity.scss`. See [MDN: will-change](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change), [MDN: reading-flow](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow), [MDN: light-dark()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark), [MDN: color-mix()](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_interactivity.scss` | Classes documented on the Performance & accessibility page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Form controls](./forms.md)

// Reading flow: writes down, per row, the buttons in the order the browser really focused them with Tab, so the // example also tells the truth in a browser without reading-flow. Focus on "Start here" starts a new list. document.querySelectorAll(".rf-row").forEach((row) => { const log = row.querySelector(".rf-log"); if (!log) return; let seen = []; row.addEventListener("focusin", (e) => { if (e.target.classList.contains("rf-start")) { seen = []; log.textContent = "press Tab"; return; } if (!e.target.closest(".rf-buttons")) return; seen.push(e.target.textContent.trim()); log.textContent = seen.join(" → "); }); });
