# Selectors & Pseudo-classes

Source: https://omniacss.eu/docs/selectors/ (version 0.19.12)

### Selectors & Pseudo-classes — what it does

In OmniaCSS every pseudo-class and pseudo-element is a **variant**: put it in front of any utility, separated by a colon (`user-invalid:border-red-60`, `focus-visible:outline-2`, `target:block`). Variants combine (`md:hover:…`), work on parents and siblings (`group-*`, `peer-*`, `has-[…]`) and accept any selector in brackets (`[&>li]:…`). `omniacss build` generates them on demand. See [MDN: CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors).

**When to use:** A color on hover, a border on focus, or another style for the first item.

**Gotchas:** A long selector does not win by itself: two variants on one element follow a fixed order, not the order in the class attribute.

### Pseudo-class variants

| Variant | Selector |
| --- | --- |
| `hover:` `focus:` `focus-visible:` `focus-within:` `active:` `visited:` | User action |
| `target:` | :target — the element whose id is in the URL hash |
| `user-valid:` `user-invalid:` | Validity, only after the user interacted |
| `valid:` `invalid:` `required:` `optional:` `in-range:` `out-of-range:` `read-only:` `placeholder-shown:` `autofill:` | Form state |
| `checked:` `indeterminate:` `default:` `disabled:` `enabled:` | Control state |
| `open:` `popover-open:` `inert:` `empty:` | [open], :popover-open, :open, [inert], :empty |
| `modal:` `fullscreen:` `pip:` | :modal, :fullscreen, :picture-in-picture |
| `playing:` `paused:` `seeking:` `buffering:` `stalled:` `muted:` `volume-locked:` | State of an <audio> or <video> (:playing, :paused …), plus a `[data-paused]` fallback |
| `state-[loading]:` | :state(loading), a custom state of a custom element |
| `first:` `last:` `only:` `odd:` `even:` `first-of-type:` `last-of-type:` `only-of-type:` | Structure |
| `nth-3:` `nth-last-2:` `nth-of-type-2:` `nth-[2n+1_of_.is-on]:` | :nth-child(), :nth-last-child(), :nth-of-type(), An+B of S |
| `has-[…]:` `not-[…]:` `in-[…]:` | :has(), :not(), ancestor :where() |
| `group-hover:` `group-has-[…]:` `peer-checked:` `peer-user-invalid:` `group-hover/name:` | State of a parent (.group) or previous sibling (.peer) |
| `aria-expanded:` `aria-[sort=asc]:` `data-[state=open]:` `data-active:` | Attribute selectors |
| `rtl:` `ltr:` `dark:` | :dir(), theme |
| `[&:nth-child(3)]:` `[&>li]:` `*:` `**:` | Arbitrary selector, direct children, all descendants |

### :target — tabs without JavaScript

A link to `#id` makes that element `:target`, and `target:block` shows it. The catch: the browser also scrolls the target to the top of the window. In these tabs the links point to small markers that are fixed at the top of the window, so there is nothing to scroll; each panel follows its marker with `peer-target/name:block`. `:has()` highlights the active tab and shows the first panel when nothing is targeted. When the jump is welcome (a long page with sections), put `target:block` or a highlight right on the section and use `scroll-margin-top` so a sticky header does not cover it.

#### d-none peer-target:block (tabs with :target that do not scroll the page)

HTML:

```html
<span id="se-p1" class="fixed top-0" aria-hidden="true"></span>
<span id="se-p2" class="fixed top-0" aria-hidden="true"></span>
<span id="se-p3" class="fixed top-0" aria-hidden="true"></span>
<nav aria-label="Demo tabs">
  <a href="#se-p1">Overview</a>
  <a href="#se-p2">Details</a>
  <a href="#se-p3">Reviews</a>
</nav>
<div class="d-none peer-target/p1:block">
  <strong>Overview.</strong>
  Product 1 is a light chair for a small office. The address now ends in
  <code>#se-p1</code>
  .
</div>
<div class="d-none peer-target/p2:block">
  <strong>Details.</strong>
  Width 48 cm, height 82 cm, weight 4 kg. Share the address and this tab opens.
</div>
<div class="d-none peer-target/p3:block">
  <strong>Reviews.</strong>
  Customer 1: "Easy to set up." The back button of the browser goes to the previous tab.
</div>
```

### :focus-visible — a focus ring for keyboard users only

`:focus` also matches after a mouse click; `:focus-visible` only when the browser decides a ring helps (keyboard, programmatic focus). Click both buttons, then press Tab.

#### focus: versus focus-visible:

HTML:

```html
<!-- ring on every focus, also after a mouse click -->
<button class="outline-none focus:outline-solid focus:outline-2 focus:outline-orange-50 outline-offset-2">Click me</button>

<!-- ring only when the browser thinks it helps (keyboard) -->
<button class="outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80 outline-offset-2">Click me, then press Tab</button>
```

### :user-valid and :user-invalid — validation that waits for the user

`:invalid` is red before anyone typed. `:user-invalid` waits until the user changed the field and left it (or submitted). The message uses `peer-user-invalid:block`, the form border reacts with `has-[:user-invalid]:`.

#### user-invalid:, user-valid:, peer-user-invalid:, has-[:user-invalid]:

HTML:

```html
<form class="has-[:user-invalid]:border-red-60 has-[:user-valid]:border-green-50" novalidate>
  <label for="se-mail">E-mail (type something, then click outside the field)</label>
  <input id="se-mail" type="email" required placeholder="info@company1.example" class="border-2 border-solid border-mistblue-20 user-invalid:border-red-60 user-valid:border-green-50 outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-vividblue-80">
  <small class="d-none peer-user-invalid:block text-red-60">Please enter a valid e-mail address.</small>
  <small class="d-none peer-user-valid:block text-green-60">Looks good.</small>
</form>
```

### :has() — style the parent

`has-[input:checked]:` styles a card when the radio inside it is selected. The whole card is the label, so it is one click target.

#### has-[input:checked]:border-vividblue-80 has-[input:checked]:bg-vividblue-mix-20

HTML:

```html
<label class="border-2 border-solid border-mistblue-20 has-[input:checked]:border-vividblue-80 has-[input:checked]:bg-vividblue-mix-20">
  <input type="radio" name="plan" checked> <b>Starter</b> Free
</label>
<label class="(same classes)">
  <input type="radio" name="plan"> <b>Pro</b> per month
</label>
<label class="(same classes)">
  <input type="radio" name="plan"> <b>Team</b> per seat
</label>
```

### Media states: a player that follows the audio

`playing:`, `paused:`, `seeking:`, `buffering:`, `stalled:`, `muted:` and `volume-locked:` style an `<audio>` or `<video>` by what it is doing. Combine them with `group-has-`, `has-` or `peer-` to style the player around it. Press play in the native controls below: the badge, the bars and the border follow the audio. The page itself has no player script.

**Native and fallback.** Safari (15.4+) and Firefox (150+) know `:playing`, `:paused` and friends. Chrome and Edge add them in version 158 (November 2026); the support table below may still say no. For older Chrome and Edge, load the small optional script `media-states.js`: it copies the state of every audio and video element to attributes (`data-paused`, `data-playing`, `data-muted`, `data-seeking`, `data-buffering`, `data-stalled`). Every media-state variant writes two separate rules, one for the pseudo-class and one for the attribute, so the classes are the same everywhere. In a browser with native support the script does nothing. `volume-locked:` has no script equivalent and stays native only. This page loads the script, so the demo works in every browser.

#### group-has-playing:, group-has-paused:, group-has-muted: (media player)

HTML:

```html
<!-- optional, for browsers without :paused/:playing (Chrome and Edge before 158) -->
<script src="https://cdn.jsdelivr.net/npm/@birdycom/omniacss/dist/media-states.js" defer></script>
<!-- or in a bundle: import "@birdycom/omniacss/media-states"; -->

<div class="group has-playing:border-green-50">
  <i class="animate-paused group-has-playing:animate-running"></i>
  <i class="animate-paused group-has-playing:animate-running"></i>
  <i class="animate-paused group-has-playing:animate-running"></i>
  <i class="animate-paused group-has-playing:animate-running"></i>
  <b>Episode 1</b>
  <span>Company 1 podcast</span>
  <span class="d-none group-has-paused:inline">Paused</span>
  <span class="d-none group-has-playing:inline text-green-60">Playing</span>
  <span class="se-mp__track" aria-hidden="true"><i class="bg-vividblue-80 group-has-playing:bg-green-50"></i></span>
  <audio class="focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-royalblue-50 focus-visible:outline-offset-1" controls="" preload="metadata" src="/media/oc-demo-chime.wav"></audio>
  <p class="d-none group-has-muted:block">Muted: the speaker button turns the sound back on.</p>
</div>

<script>
  // A wide progress line under the title: the played part of the audio, as --se-pos from 0 to 1
  document.querySelectorAll(".se-mp").forEach((mp) => {
    const audio = mp.querySelector("audio"), track = mp.querySelector(".se-mp__track");
    const show = () => track.style.setProperty("--se-pos", audio.duration ? audio.currentTime / audio.duration : 0);
    ["timeupdate", "seeked", "loadedmetadata", "ended"].forEach((e) => audio.addEventListener(e, show));
  });
</script>

<!-- what paused:d-none becomes: two rules, so Chrome keeps the second -->
.paused\:d-none:paused { display: none; }
.paused\:d-none[data-paused] { display: none; }
```

// A wide progress line under the title: the played part of the audio, as --se-pos from 0 to 1 document.querySelectorAll(".se-mp").forEach((mp) => { const audio = mp.querySelector("audio"), track = mp.querySelector(".se-mp__track"); const show = () => track.style.setProperty("--se-pos", audio.duration ? audio.currentTime / audio.duration : 0); ["timeupdate", "seeked", "loadedmetadata", "ended"].forEach((e) => audio.addEventListener(e, show)); });

### :state(): custom states of your own elements

A custom element can set its own states with `this.attachInternals().states.add("on")`, without attributes in the HTML. `state-[on]:` styles the element in that state, `group-state-[on]:` its children and `has-state-[on]:` a parent. Click the switch (or press Space). Chrome 125, Firefox 126, Safari 17.4.

#### state-[on]:border-green-50, group-state-[on]:inline

HTML:

```html
<se-toggle class="group state-[on]:border-green-50 state-[on]:bg-green-mix-10">
  Notifications <span class="group-state-[on]:d-none">off</span><span class="d-none group-state-[on]:inline text-green-60">on</span>
</se-toggle>
<script>
  customElements.define("se-toggle", class extends HTMLElement {
    #internals = this.attachInternals();
    connectedCallback() {
      this.role = "switch"; this.tabIndex = 0; this.ariaChecked = "false";
      this.addEventListener("click", () => this.toggle());
      this.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); this.toggle(); } });
    }
    toggle() {
      const on = !this.#internals.states.has("on");
      on ? this.#internals.states.add("on") : this.#internals.states.delete("on");
      this.ariaChecked = String(on);
    }
  });
</script>
```

customElements.get("se-toggle") || customElements.define("se-toggle", class extends HTMLElement { #internals = this.attachInternals(); connectedCallback() { if (this.role) return; this.role = "switch"; this.tabIndex = 0; this.ariaChecked = "false"; this.addEventListener("click", () => this.toggle()); this.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); this.toggle(); } }); } toggle() { const on = !this.#internals.states.has("on"); if (on) this.#internals.states.add("on"); else this.#internals.states.delete("on"); this.ariaChecked = String(on); } });

### :modal, :fullscreen and :picture-in-picture

`modal:` matches a dialog opened with `showModal()` (or a `command="show-modal"` button), not one that is simply open. `fullscreen:` matches the element shown full screen, `pip:` a video in picture-in-picture. The same dialog classes look different in both panels.

#### modal:border-vividblue-80, backdrop:bg-black-mix-40

HTML:

```html
<dialog open class="modal:border-vividblue-80">
  <p>Order 1 was saved.</p>
</dialog>
<button type="button" commandfor="se-dialog" command="show-modal">Open as modal</button>
<dialog id="se-dialog" class="modal:border-vividblue-80 backdrop:bg-black-mix-40">
  <p>Order 1 was saved.</p>
  <form method="dialog"><button>Close</button></form>
</dialog>

<!-- a video with its own look full screen and in picture-in-picture -->
<video class="rounded-lg fullscreen:rounded-none pip:opacity-50" controls src="…"></video>
```

### Pseudo-element variants

| Variant | Pseudo-element |
| --- | --- |
| `before:` `after:` | ::before, ::after (set `content` in your CSS) |
| `first-letter:` `first-line:` | ::first-letter, ::first-line |
| `marker:` `placeholder:` `selection:` | ::marker, ::placeholder, ::selection |
| `file:` `backdrop:` `details-content:` | ::file-selector-button, ::backdrop, ::details-content |
| `picker:` `checkmark:` `picker-icon:` | ::picker(select), ::checkmark, ::picker-icon of a customizable select (see [Form controls](../interactivity/forms.md#select-parts)) |

#### first-letter:, selection:, marker:, file:

HTML:

```html
<!-- page CSS for a tight drop cap: p::first-letter { line-height: 0.8; } -->
<p class="first-letter:float-left first-letter:font-3 first-letter:font-extrabold first-letter:text-vividblue-80
          selection:bg-magenta-50 selection:text-white-50">Select some of this text: the selection is magenta. …</p>
<ul class="list-disc marker:text-magenta-50">
  <li>marker:text-magenta-50</li>
  <li>colors only the bullets</li>
</ul>
<input type="file" class="file:bg-vividblue-80 file:text-white-50">
```

### Attribute selectors and combinators

| Selector | Matches / OmniaCSS |
| --- | --- |
| `[attr]`, `[attr="v"]` | Has the attribute / exact value — `data-active:`, `data-[state=open]:` |
| `[attr~="v"]`, `[attr\|="v"]` | Word in a list / v or v-… — `data-[tags~=new]:` |
| `[attr^="v"]`, `[attr$="v"]`, `[attr*="v"]` | Starts with / ends with / contains — `[&[href^=http]]:` |
| `[attr="v" i]` | Case-insensitive |
| `A B`, `A > B` | Descendant, child — `**:`, `*:`, `[&>li]:` |
| `A + B`, `A ~ B` | Next sibling, later sibling — `peer-*:`, `[&+*]:` |
| `:is()`, `:where()`, `:not()` | Grouping; `:where()` has zero specificity (OmniaCSS uses it for variants) |
| `&` (nesting), `!important` | Native CSS nesting; `!bg-red-60` makes a utility important |

```css
/* Native nesting + modern selectors in your own CSS next to the utilities */
.card {
  &:has(img) { padding: 0; }
  & > :is(h2, h3):where(:not(.plain)) { margin-block: 0 0.5rem; }
  & li:nth-child(odd of .is-on) { background: var(--color-mistblue-20); }
  a[href^="http"]:not([href*="omniacss"])::after { content: " ↗"; }
}
```

## Browser support

All selectors on this page work in current browsers, except the media states. `:user-valid`/`:user-invalid` need Chrome 119, Firefox 88, Safari 16.5; `:has()` Chrome 105, Firefox 121, Safari 15.4; `:state()` Chrome 125, Firefox 126, Safari 17.4. The media states (`:playing`, `:paused` …) are native in Safari 15.4, Firefox 150 and Chrome/Edge 158 (too new for the table below); in older Chrome and Edge the optional `media-states.js` fallback makes the same classes work.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:target`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:target) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.3 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`:focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`:user-valid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-valid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`:user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`:has()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`:is()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:is) | ✓ 88 (earlier ◐ 12) | ✓ 88 (earlier ◐ 79) | ✓ 78 (earlier ◐ 4) | ✓ 14 (earlier ◐ 9) | ✓ 74 (earlier ◐ 15) | ✓ 88 (earlier ◐ 18) | ✓ 79 (earlier ◐ 4) | ✓ 14 (earlier ◐ 9) | ✓ 15.0 (earlier ◐ 1.0) | ✓ 63 (earlier ◐ 14) |
| [`:where()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:where) | ✓ 88 | ✓ 88 | ✓ 78 | ✓ 14 | ✓ 74 | ✓ 88 | ✓ 79 | ✓ 14 | ✓ 15.0 | ✓ 63 |
| `of <selector> syntax` | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 9 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 9 | ✓ 22.0 | ✓ 75 |
| [`Nesting selector (&)`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Nesting_selector) | ✓ 120 | ✓ 120 | ✓ 117 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 117 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::file-selector-button`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::file-selector-button) | ✓ 89 (earlier ◐ 1) | ✓ 89 (earlier ◐ 79) | ✓ 82 | ✓ 14.1 (earlier ◐ 3) | ✓ 75 (earlier ◐ 15) | ✓ 89 (earlier ◐ 18) | ✓ 82 | ✓ 14.5 (earlier ◐ 1) | ✓ 15.0 (earlier ◐ 1.0) | ✓ 63 (earlier ◐ 14) |
| [`:playing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:playing) | ✓ 158 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✓ 141 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✕ | ✓ 105 |
| [`:paused`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:paused) | ✓ 158 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✓ 141 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✕ | ✓ 105 |
| [`:muted`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:muted) | ✓ 158 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✓ 141 | ✓ 158 | ✓ 150 | ✓ 15.4 | ✕ | ✓ 105 |
| [`Custom state pseudo-class selector (:state())`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:state) | ✓ 125 | ✓ 125 | ✓ 126 | ✓ 17.4 | ✓ 111 | ✓ 125 | ✓ 126 | ✓ 17.4 | ✓ 27.0 | ✓ 83 |
| [`:modal`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:modal) | ✓ 105 | ✓ 105 | ✓ 103 | ✓ 15.6 | ✓ 91 | ✓ 105 | ✓ 103 | ✓ 15.6 | ✓ 20.0 | ✓ 72 |
| [`:fullscreen`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:fullscreen) | ✓ 71 (earlier ◐ 15) | ✓ 12 | ✓ 64 (earlier ◐ 9) | ✓ 16.4 (earlier ◐ 6) | ✓ 58 (earlier ◐ 15) | ✓ 71 (earlier ◐ 18) | ✓ 64 (earlier ◐ 9) | ◐ 16.4 | ✓ 10.0 (earlier ◐ 1.0) | ✓ 50 (earlier ◐ 14) |
| [`:picture-in-picture`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:picture-in-picture) | ✓ 110 | ✓ 110 | ✓ 153 | ✓ 13.1 | ✓ 96 | ✓ 110 | ✕ | ✓ 13.4 | ✓ 21.0 | ✓ 74 |

Notes:

- :fullscreen, Safari iOS: partial implementation; Only available on iPad, not on iPhone.; Shows an overlay button which can not be disabled. Swiping down exits fullscreen mode, making it unsuitable for some use cases like games.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The variants come from `packages/core/src/variants.mjs` and are generated by `omniacss build`. See [MDN: :user-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid), [MDN: :focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) and [MDN: :target](https://developer.mozilla.org/en-US/docs/Web/CSS/:target).

### Source

| File | Contains |
| --- | --- |
| `packages/core/src/variants.mjs` | pseudo-class, pseudo-element, group/peer, has/not/in, nth, aria/data variants |
| `packages/core/src/media-states.js` | optional fallback for the media-state variants (data-paused, data-playing …) |
| `src/scss/utilities/_state_variants.scss` | hover/focus/active/focus-visible variants in the full build |

### Compiled output

Variants are generated on demand by `omniacss build`; the full `omnia.css` contains the hover/focus/active/focus-visible set.

### Related pages

[Responsive & Dark Mode](../responsive.md) · [Form controls](../interactivity/forms.md) · [At-rules](../at-rules/index.md)
