# View Transitions

Source: https://omniacss.eu/docs/view-transitions/ (version 0.19.10)

### View Transitions — what it does

Animate between two states of a page (same-document, via `document.startViewTransition()`) or between pages (cross-document). Give elements a `.vt-name-*` so the browser morphs them, and group them with `.vt-class-*` to share an animation. Animations are disabled automatically for `prefers-reduced-motion`. See [MDN: View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).

**When to use:** A photo that grows from a list into its own page.

**Gotchas:** Every name can be on the page only once at a time. With two equal names the transition is skipped.

### View transition name

Every name must be unique on the page at the moment of the transition. `match-element` lets the browser generate a unique name per element (lists). **What:** the browser takes a snapshot of every named element before and after the DOM change and morphs position, size and content between the two. **When:** reordering a list, opening a card into a detail view, toggling a layout, swapping a theme. **Gotchas:** two elements with the same name make the whole transition fail (it is skipped silently), so use `.vt-name-match-element` for repeated items; named elements get their own stacking context; and the page is non-interactive while the animation runs. More: [MDN: view-transition-name](https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name).

| Class | CSS |
| --- | --- |
| `vt-active:` | :root:active-view-transition … (only while a transition runs, such as `vt-active:pointer-events-none`) |
| `vt-type-[forwards]:` | :root:active-view-transition-type(forwards) … (only for a transition of that type) |
| `.vt-name-none` | view-transition-name: none |
| `.vt-name-auto` | view-transition-name: auto |
| `.vt-name-match-element` | view-transition-name: match-element |
| `.vt-name-hero` | view-transition-name: hero |
| `.vt-name-header` | view-transition-name: header |
| `.vt-name-main` | view-transition-name: main |
| `.vt-name-media` | view-transition-name: media |

**This example needs a few lines of script.** A view transition inside one page always starts from `document.startViewTransition()`: the script makes the change (a class on the card), the OmniaCSS class tells the browser what to morph. The script is in the sample below. Between two pages no script is needed (see [Cross-document opt-in](./index.md#at-rule)).

#### Same-page view transition: vt-name-hero

HTML:

```html
<div class="vt-btns"><button type="button" class="vt-btn" id="vt-move">Move the card</button></div>
<div class="vt-stage">
  <div id="vt-card" class="vt-card vt-name-hero"><b>Product 1</b><span class="vt-small">Small card in the corner.</span><span class="vt-big">Detail view: bigger, other corner, other color.</span></div>
</div>

<script>
  {
    // Same-page view transition: the browser takes a picture before and after the change and morphs between them.
    const card = document.getElementById('vt-card');
    document.getElementById('vt-move').addEventListener('click', () => {
      const change = () => card.classList.toggle('is-big');
      if (document.startViewTransition) document.startViewTransition(change);
      else change(); // older browsers: the change happens at once
    });
  }
</script>

<style>
  /* Decoration of the two states (page CSS); .vt-name-hero gives the card its transition name */
  .vt-stage { display: grid; min-block-size: 15rem; }
  .vt-card { justify-self: start; align-self: start; inline-size: 12rem; background: var(--color-teal-70); }
  .vt-card.is-big { justify-self: end; align-self: end; inline-size: 26rem; background: var(--color-purple-60); }
  .vt-card .vt-big, .vt-card.is-big .vt-small { display: none; }
  .vt-card.is-big .vt-big { display: inline; }
</style>
```

**This example needs a few lines of script.** A view transition inside one page always starts from `document.startViewTransition()`: the script makes the change (the new order of the items), the OmniaCSS class tells the browser what to morph. The script is in the sample below. Between two pages no script is needed (see [Cross-document opt-in](./index.md#at-rule)).

#### Reorder a list: vt-name-match-element

HTML:

```html
<div class="vt-btns"><button type="button" class="vt-btn" id="vt-reverse">Reverse order</button><button type="button" class="vt-btn vt-btn--quiet" id="vt-shuffle">Shuffle</button></div>
<ul id="vt-list" class="vt-list">
  <li class="vt-name-match-element bg-vividblue-90">Order 1<small>Customer 1</small></li>
  <li class="vt-name-match-element bg-teal-70">Order 2<small>Customer 2</small></li>
  <li class="vt-name-match-element bg-orange-95">Order 3<small>Customer 3</small></li>
  <li class="vt-name-match-element bg-purple-60">Order 4<small>Customer 4</small></li>
  <li class="vt-name-match-element bg-forestgreen-60">Order 5<small>Customer 5</small></li>
</ul>

<script>
  {
    // Move the existing items (do not rebuild them), inside a view transition.
    const list = document.getElementById('vt-list');
    const reorder = (order) => {
      const change = () => list.append(...order([...list.children]));
      if (document.startViewTransition) document.startViewTransition(change);
      else change();
    };
    document.getElementById('vt-reverse').addEventListener('click', () => reorder((items) => items.reverse()));
    document.getElementById('vt-shuffle').addEventListener('click', () => reorder((items) => items.sort(() => Math.random() - 0.5)));
  }
</script>
```

This documentation site itself uses cross-document view transitions, without any script: go to another page in the menu and the header and menu stay in place while the content cross-fades. Browsers without the API simply run the change without animation, as the demo buttons here do.

### View transition class

Applies a shared animation to all named elements with the same class. `fade` shortens the cross-fade to 200ms; `slide` slides old content out and new content in. **What:** a class is to view transitions what a CSS class is to elements: one rule such as `::view-transition-old(*.slide)` styles every named element carrying `view-transition-class: slide`. **When:** many named elements (list items, cards) that should share one animation. **Gotcha:** the class only targets the pseudo-elements, it does not make the element unique: it still needs a `view-transition-name`. More: [MDN: view-transition-class](https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-class).

**This example needs a few lines of script.** A view transition inside one page always starts from `document.startViewTransition()`: the script makes the change (the next step in the panel), the OmniaCSS class tells the browser what to morph. The script is in the sample below. Between two pages no script is needed (see [Cross-document opt-in](./index.md#at-rule)).

#### vt-name-media + vt-class-slide: content slides out and in

HTML:

```html
<div class="vt-btns"><button type="button" class="vt-btn" id="vt-next">Next step</button></div>
<div id="vt-panel" class="vt-panel vt-name-media vt-class-slide bg-teal-70"><small>Step 1 of 3</small><b>Cart</b><span>Product 1 and Product 2 are in your cart.</span></div>

<script>
  {
    // Swap the content of the panel inside a view transition; .vt-class-slide slides the old out and the new in.
    const panel = document.getElementById('vt-panel');
    const steps = [
      ['Step 1 of 3', 'Cart', 'Product 1 and Product 2 are in your cart.', 'bg-teal-70'],
      ['Step 2 of 3', 'Address', 'Customer 1, delivery to the office address.', 'bg-slateblue-70'],
      ['Step 3 of 3', 'Payment', 'Pay by card or bank transfer.', 'bg-chocolate-80'],
    ];
    let n = 0;
    document.getElementById('vt-next').addEventListener('click', () => {
      const change = () => {
        n = (n + 1) % steps.length;
        const [step, title, text, color] = steps[n];
        panel.className = 'vt-panel vt-name-media vt-class-slide ' + color;
        panel.querySelector('small').textContent = step;
        panel.querySelector('b').textContent = title;
        panel.querySelector('span').textContent = text;
      };
      if (document.startViewTransition) document.startViewTransition(change);
      else change();
    });
  }
</script>
```

| Class | CSS |
| --- | --- |
| `.vt-class-card` | view-transition-class: card |
| `.vt-class-fade` | view-transition-class: fade (200ms cross-fade) |
| `.vt-class-slide` | view-transition-class: slide (slide out / slide in) |

### Cross-document opt-in

Multi-page sites opt in with the global `@view-transition` at-rule. OmniaCSS does not emit it by default; include the mixin in your own stylesheet. **When:** classic server-rendered sites that want smooth navigation without a client-side router. **Gotchas:** both pages must opt in, be same-origin and load quickly (a slow navigation skips the transition); named elements match across pages by `view-transition-name`. More: [MDN: @view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition).

| Mixin | CSS |
| --- | --- |
| `@include view-transition-navigation` | @view-transition { navigation: auto; } |

### Pseudo-elements

Style the transition itself with these pseudo-elements. `*.slide` targets every group with `view-transition-class: slide`. **What:** during a transition the browser builds a tree (`::view-transition` > group > image-pair > old + new) above the page; each layer can be animated with normal CSS animations. **Gotcha:** old and new are replaced images that already cross-fade by default (`mix-blend-mode: plus-lighter`); set `height: 100%` on them when the size changes and you want the content to stretch. More: [MDN: Using the View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using).

| Pseudo-element | Description |
| --- | --- |
| `::view-transition` | Root of the view transition overlay |
| `::view-transition-group(*)` | Container for a single element's transition |
| `::view-transition-image-pair(*)` | Container for old and new snapshots |
| `::view-transition-old(*)` | Snapshot of the old state |
| `::view-transition-new(*)` | Snapshot of the new state |

### Usage: within one page or between pages

**Within one page** (the examples above) the change happens in script, so one call to `document.startViewTransition()` is needed around it. **Between pages** of a multi-page site no script is needed at all: both pages opt in with `@view-transition`, and elements with the same `.vt-name-*` on both pages morph into each other.

```html
<!-- Within one page: a few lines of script -->
<img id="photo" class="vt-name-hero vt-class-fade" src="photo.jpg" alt="Product 1">
<script>
  document.startViewTransition(() => { photo.src = "photo-2.jpg"; });
</script>

<!-- Between pages: no script, only CSS on both pages -->
<style>
  @view-transition { navigation: auto; }
</style>

/* or the same opt-in from your own SCSS */
@use 'omniacss/scss/utilities/view_transitions' as vt;
@include vt.view-transition-navigation;
```

#### Which link started the navigation: navigation-source:

The `navigation-source:` variant writes `:navigation-source`: it matches the link, button or form that started the current navigation. Give only the clicked card's photo a `view-transition-name`, so a list of many cards can morph the right photo into the detail page without script. Experimental: Chrome 156+; other browsers ignore the rule and use the normal cross-fade.

#### navigation-source: (simulated)

HTML:

```html
<div class="grid grid-cols-1 sm:grid-cols-3 gap-0.5">
  <a href="#navigation-source" class="group oc-card p-0.5 grid gap-0.5"><span class="group-navigation-source:vt-name-hero bg-teal-70 h-4 round-2" role="img" aria-label="Photo of Product 1"></span>Product 1</a>
  <a href="#navigation-source" class="group oc-card p-0.5 grid gap-0.5"><span class="group-navigation-source:vt-name-hero bg-teal-70 h-4 round-2" role="img" aria-label="Photo of Product 2"></span>Product 2</a>
  <a href="#navigation-source" class="group oc-card p-0.5 grid gap-0.5"><span class="group-navigation-source:vt-name-hero bg-teal-70 h-4 round-2" role="img" aria-label="Photo of Product 3"></span>Product 3</a>
</div>
```

With real pages and photos:

```html
<!-- List page: only the photo inside the clicked link gets the name -->
<a href="/products/1" class="group">
  <img src="product-1.jpg" alt="Product 1" class="group-navigation-source:vt-name-hero">
  Product 1
</a>

<!-- The same idea in plain CSS -->
<style>
  @view-transition { navigation: auto; }
  :navigation-source img { view-transition-name: hero; }
</style>
```

#### Element-scoped view transitions

`element.startViewTransition()` runs a transition inside one element instead of the whole document, so two parts of a page can animate at the same time and the rest of the page stays clickable. Nested transitions get `view-transition-scope: all` automatically; `.vt-scope-all` sets it by hand. Chrome 147+. Check first with `'startViewTransition' in Element.prototype`.

#### Element-scoped view transition: list.startViewTransition()

HTML:

```html
<div class="oc-alert oc-alert--info mb-1" role="status" id="vt-scoped-note">
  <p class="oc-alert-description"><b>Not in this browser yet.</b> Your browser has no <code>element.startViewTransition()</code>: the list changes order at once, without animation.</p>
</div>
<button type="button" class="oc-btn oc-btn--secondary mb-1" id="vt-scoped-move">Move the last order to the top</button>
<ul id="vt-scoped-list" class="vt-scope-all grid gap-0.5 list-none p-inline-start-0">
  <li class="vt-name-auto oc-card p-0.5">Order 1 · Customer 1</li>
  <li class="vt-name-auto oc-card p-0.5">Order 2 · Customer 1</li>
  <li class="vt-name-auto oc-card p-0.5">Order 3 · Customer 1</li>
</ul>
<script>
  const list = document.getElementById("vt-scoped-list");
  const scoped = "startViewTransition" in Element.prototype;
  if (scoped) document.getElementById("vt-scoped-note").hidden = true;
  let running = false;
  document.getElementById("vt-scoped-move").addEventListener("click", () => {
    const change = () => list.prepend(list.lastElementChild);
    if (!scoped) return change();
    if (running) return; // one transition at a time: a second one would skip the first
    running = true;
    const transition = list.startViewTransition(change);
    // A skipped transition rejects ready and finished: catch them, the list has changed anyway.
    transition.ready.catch(() => {});
    transition.finished.catch(() => {}).finally(() => { running = false; });
  });
</script>
```

## Browser support

Without support the DOM update happens instantly, without animation — view transitions are a progressive enhancement.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`view-transition-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-name) | ✓ 111 | ✓ 111 | ✓ 144 | ✓ 18 | ✓ 97 | ✓ 111 | ✓ 144 | ✓ 18 | ✓ 22.0 | ✓ 75 |
| [`view-transition-class`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-class) | ✓ 125 | ✓ 125 | ✓ 144 | ✓ 18.2 | ✓ 111 | ✓ 125 | ✓ 144 | ✓ 18.2 | ✓ 27.0 | ✓ 83 |
| [`@view-transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@view-transition) | ✓ 126 | ✓ 126 | ✓ 162 | ✓ 18.2 | ✓ 112 | ✓ 126 | ✓ 162 | ✓ 18.2 | ✓ 28.0 | ✓ 83 |
| [`::view-transition-old()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-old) | ✓ 109 | ✓ 109 | ✓ 144 | ✓ 18 | ✓ 95 | ✓ 109 | ✓ 144 | ✓ 18 | ✓ 21.0 | ✓ 74 |
| [`::view-transition-new()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::view-transition-new) | ✓ 109 | ✓ 109 | ✓ 144 | ✓ 18 | ✓ 95 | ✓ 109 | ✓ 144 | ✓ 18 | ✓ 21.0 | ✓ 74 |
| `:navigation-source` | ✓ 156 | ✓ 156 | ✕ | ✕ | ✓ 140 | ✓ 156 | ✕ | ✕ | ✕ | ✓ 104 |
| [`:active-view-transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active-view-transition) | ✓ 125 | ✓ 125 | ✓ 144 | ✓ 18 | ✓ 111 | ✓ 125 | ✓ 144 | ✓ 18 | ✓ 27.0 | ✓ 83 |
| [`:active-view-transition-type()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active-view-transition-type) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 18.2 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 18.2 | ✓ 27.0 | ✓ 83 |
| [`startViewTransition`](https://developer.mozilla.org/docs/Web/API/Element/startViewTransition) | ✓ 147 | ✓ 147 | ✕ | ✕ | ✓ 131 | ✓ 147 | ✕ | ✕ | ✓ 31.0 | ✓ 98 |
| [`view-transition-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-scope) | ✓ 147 | ✓ 147 | ✕ | ✕ | ✓ 131 | ✓ 147 | ✕ | ✕ | ✓ 31.0 | ✓ 98 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

View transition utilities come from `_view_transitions.scss` in `src/scss/utilities/`. See [MDN: view-transition-name](https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_view_transitions.scss` | .vt-name-*, .vt-class-*, preset pseudo-element animations, mixin view-transition-navigation |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Transitions](../effects/transitions.md) · [Animations](../effects/animations.md) · [Scroll animations](../scroll-animations/index.md)
