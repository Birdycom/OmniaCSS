# Entry & Exit Animations

Source: https://omniacss.eu/docs/starting-style/ (version 0.19.11)

### Entry & Exit Animations — what it does

Animate elements when they appear — popovers, dialogs, newly inserted items — and animate to `height: auto`, mostly without JavaScript (only the example that adds rows to the page needs a few lines). `.starting-*` classes set the state _before_ the first render via `@starting-style`; combine them with a transition utility such as `.transition-all .duration-300`. See [MDN: @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style).

**When to use:** A dialog or a new row that fades in when it appears.

**Gotchas:** It only sets the first look. Without a transition on the element nothing moves.

### Starting style

Initial values the element transitions _from_ when it is first rendered or goes from `display: none` to visible. **What:** a normal CSS transition needs a "before" style, but a freshly inserted element has none. `@starting-style` supplies it, so the element animates to its real style on first render. **When:** popovers, dialogs, toasts, list items added from JavaScript, anything that appears. **Gotchas:** you still need a `transition` on the element (for example `.transition-all .duration-300`); these utilities animate the _entry_ only, for the exit you also need `.transition-discrete` and a closed-state style (see the dialog demo). More: [MDN: @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style).

| Class | CSS |
| --- | --- |
| `.starting-opacity-0` | @starting-style { opacity: 0 } |
| `.starting-scale-95` | @starting-style { scale: 0.95 } |
| `.starting-translate-y-2` | @starting-style { translate: 0 0.5rem } |
| `.starting-translate-y-n2` | @starting-style { translate: 0 -0.5rem } |
| `.starting-translate-x-full` | @starting-style { translate: 100% 0 } |

Three popovers, opened and closed with the `popover` attributes only: no script. Each one fades in with `.starting-opacity-0` and moves in a different way. The extra CSS in the sample gives the closed state, so the panel also fades out.

#### popover + starting-opacity-0 + starting-scale-95 / translate-y

HTML:

```html
<button type="button" class="ss-go" popovertarget="pop-scale">Open popover</button>
<div id="pop-scale" popover class="ss-pop ss-pop--scale starting-opacity-0 starting-scale-95 transition-all transition-discrete duration-700">
  <b>Order 1 is saved</b>This panel fades in and grows from 95% to full size. Click outside it or press Esc to close it.
  <button type="button" class="ss-go" popovertarget="pop-scale" popovertargetaction="hide">Close</button>
</div>

<button type="button" class="ss-go" popovertarget="pop-rise">Open popover</button>
<div id="pop-rise" popover class="ss-pop ss-pop--rise starting-opacity-0 starting-translate-y-2 transition-all transition-discrete duration-700">
  <b>Product 1 is in your cart</b>This panel fades in and rises 0.5rem into place. Click outside it or press Esc to close it.
  <button type="button" class="ss-go" popovertarget="pop-rise" popovertargetaction="hide">Close</button>
</div>

<button type="button" class="ss-go" popovertarget="pop-drop">Open popover</button>
<div id="pop-drop" popover class="ss-pop ss-pop--drop starting-opacity-0 starting-translate-y-n2 transition-all transition-discrete duration-700">
  <b>New message from Customer 1</b>This panel fades in and drops 0.5rem into place. Click outside it or press Esc to close it.
  <button type="button" class="ss-go" popovertarget="pop-drop" popovertargetaction="hide">Close</button>
</div>

<style>
  /* The closed state, so the panel also animates out (the .starting-* classes only cover the entry) */
  .ss-pop:not(:popover-open) { opacity: 0; }
  .ss-pop--scale:not(:popover-open) { scale: 0.95; }
  .ss-pop--rise:not(:popover-open) { translate: 0 0.5rem; }
  .ss-pop--drop:not(:popover-open) { translate: 0 -0.5rem; }
</style>
```

The button opens the dialog without script: `commandfor="ss-dialog" command="show-modal"` (command buttons work in Chrome and Edge 135+ and other recent browsers). In an older browser the button does nothing; use a popover there, or one line of script: `dialog.showModal()`. The buttons in the form close it with `method="dialog"`, also without script.

#### Modal dialog: entry and exit animation (@starting-style + allow-discrete)

HTML:

```html
<button type="button" class="ss-go ss-go--red" commandfor="ss-dialog" command="show-modal">Delete Product 1</button>
<dialog id="ss-dialog" class="ss-dialog" aria-labelledby="ss-dialog-title">
  <form method="dialog">
    <h4 id="ss-dialog-title">Delete Product 1?</h4>
    <p>The product is removed from the shop. Orders that already contain it stay as they are.</p>
    <div class="ss-row">
      <button class="ss-go ss-go--quiet" value="cancel">Cancel</button>
      <button class="ss-go ss-go--red" value="delete">Delete</button>
    </div>
  </form>
</dialog>

<style>
  .ss-dialog { opacity: 0; translate: 0 1.5rem;
    transition: opacity 0.6s, translate 0.6s, overlay 0.6s allow-discrete, display 0.6s allow-discrete; }
  .ss-dialog[open] { opacity: 1; translate: 0 0; }
  @starting-style { .ss-dialog[open] { opacity: 0; translate: 0 1.5rem; } }
  .ss-dialog::backdrop { opacity: 0; transition: opacity 0.6s, overlay 0.6s allow-discrete, display 0.6s allow-discrete; }
  .ss-dialog[open]::backdrop { opacity: 1; }
  @starting-style { .ss-dialog[open]::backdrop { opacity: 0; } }
</style>
```

**This example needs a few lines of script**, because adding a row to the page is a script job. The script only adds an `<li>` with the classes; the entry animation itself is CSS. The script is in the sample.

#### starting-opacity-0 + starting-translate-x-full: rows that are added to the DOM

HTML:

```html
<div class="ss-orders">
  <div><button type="button" class="ss-go" id="ss-add">Add order</button></div>
  <ul id="ss-list" class="ss-list" aria-live="polite">
    <!-- rows that are already there need no entry classes -->
    <li class="ss-item"><span>Order 1 · Customer 1</span><small>yesterday</small></li>
    <li class="ss-item"><span>Order 2 · Customer 2</span><small>yesterday</small></li>
  </ul>
</div>

<script>
  {
    // Adding a row to the page needs script. The row only gets classes: the CSS does the animation.
    const list = document.getElementById('ss-list');
    const button = document.getElementById('ss-add');
    button.addEventListener('click', () => {
      const n = list.children.length + 1;
      if (n > 6) { list.replaceChildren(); button.textContent = 'Add order'; return; }
      const row = document.createElement('li');
      row.className = 'ss-item starting-opacity-0 starting-translate-x-full transition-all duration-700';
      row.innerHTML = '<span>Order ' + n + ' · Customer ' + n + '</span><small>just added</small>';
      list.append(row);
      if (n === 6) button.textContent = 'Clear the list';
    });
  }
</script>

<style>
  /* overflow-x: clip hides the row while it is still to the right of the list */
  .ss-list { display: grid; gap: 0.6rem; overflow-x: clip; }
</style>
```

### Transition behavior

`.transition-discrete` allows transitions on discrete properties like `display` and `overlay`, so exit animations can finish before the element is hidden. **What:** normally `display: none` flips instantly, which cuts every exit animation. With `allow-discrete` the flip is delayed until the other transitions have finished (and for the top layer, `overlay` keeps the element there until then). **Gotcha:** list `display` and (for popover, dialog) `overlay` in the `transition` property, because the shorthand `transition: all` does not animate them unless behavior is set. More: [MDN: transition-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior).

| Class | CSS |
| --- | --- |
| `.transition-normal` | transition-behavior: normal |
| `.transition-discrete` | transition-behavior: allow-discrete |

`.transition-discrete` is at work in the popovers above. `.transition-normal` is the default and has no demo of its own: it switches the behaviour back off, and then a popover disappears at once when it closes.

### Interpolate size & details

`.interpolate-size-keywords` lets `height: auto` (and other size keywords) be animated; it is inherited, so set it on a parent or on `:root`. `.details-animate` animates the open/close of a `<details>` element via `::details-content`. **When:** accordions, expanding cards, collapsible sidebars: anything that grows to its content size. **Gotchas:** without the opt-in a transition to or from `auto` jumps. `calc-size(auto, size)` is the per-value alternative: it makes a single declaration animatable without the inherited property, and allows maths on the intrinsic size such as `calc-size(auto, size + 2rem)`. More: [MDN: interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size), [MDN: calc-size()](https://developer.mozilla.org/en-US/docs/Web/CSS/calc-size).

| Class | CSS |
| --- | --- |
| `.interpolate-size-numeric` | interpolate-size: numeric-only |
| `.interpolate-size-keywords` | interpolate-size: allow-keywords |
| `.details-animate` | ::details-content { block-size: 0 → auto } (300ms) |

`.interpolate-size-numeric` is the default and has no demo of its own: set it on a part of the page to switch `.interpolate-size-keywords` off again there (the box then jumps open).

#### interpolate-size-keywords vs calc-size(): animate height to auto (hover or focus the cards)

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>interpolate-size</code>
  or
  <code>calc-size()</code>
  : both cards still open, but they jump open without the slide.
</div>
<div class="interpolate-size-keywords" tabindex="0">
  <strong>interpolate-size</strong>
  <i>Hover or tap to open</i>
  <p>
    The box grows smoothly from a fixed height to
    <code>height: auto</code>
    . The property is inherited, so one class on a parent opts in the whole subtree. Without it the box would jump open.
  </p>
</div>
<strong>calc-size()</strong>
<i>Hover or tap to open</i>
<p>
  Same effect with no opt-in at all: the keyword is wrapped in
  <code>calc-size()</code>
  in the hover rule only. You can also add to it, for example
  <code>calc-size(auto, size + 2rem)</code>
  .
</p>
```

#### details-animate + interpolate-size-keywords

HTML:

```html
<div>
  <b>Not in this browser yet.</b>
  Your browser does not support
  <code>interpolate-size</code>
  : the answers open and close at once, without the slide.
</div>
<!-- name="faq" on every item: opening one closes the others -->
<details class="details-animate interpolate-size-keywords" name="faq">
  <summary>What does Product 1 cost?</summary>
  <div>Product 1 costs 24 euro a month. You can stop at the end of every month.</div>
</details>
<details class="details-animate interpolate-size-keywords" name="faq">
  <summary>When does my order ship?</summary>
  <div>Orders placed before 3 pm leave the warehouse the same day. Delivery takes one or two working days.</div>
</details>
<details class="details-animate interpolate-size-keywords" name="faq">
  <summary>How do I contact Company 1?</summary>
  <div>Send an e-mail to info@company1.example. We answer within one working day.</div>
</details>
```

## Browser support

Without support elements appear instantly (no entry animation) and `<details>` opens without animating — the content always stays usable.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |
| [`transition-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior) | ✓ 117 | ✓ 117 | ◐ 129 | ✓ 17.4 | ✓ 103 | ✓ 117 | ◐ 129 | ✓ 17.4 | ✓ 24.0 | ✓ 78 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ◷ Preview | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`:popover-open`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:popover-open) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |

Notes:

- transition-behavior, Firefox: partial implementation; Transitioning the display property with allow-discrete, a common use case for this property, is not supported. For further details, see subfeatures and bug 1882408.
- transition-behavior, Firefox Android: partial implementation; Transitioning the display property with allow-discrete, a common use case for this property, is not supported. For further details, see subfeatures and bug 1882408.
- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

Entry/exit animation utilities come from `_starting_style.scss` in `src/scss/utilities/`; transition duration and easing from `_motion_transforms.scss`. See [MDN: transition-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior) and [MDN: interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_starting_style.scss` | .starting-*, .transition-discrete, .interpolate-size-*, .details-animate |
| `src/scss/utilities/_motion_transforms.scss` | .transition-*, .duration-*, .ease-* |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Transitions](../effects/transitions.md) · [Anchor positioning](../anchor-positioning/index.md) · [View transitions](../view-transitions/index.md)
