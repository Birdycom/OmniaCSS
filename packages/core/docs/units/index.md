# CSS Units

Source: https://omniacss.eu/docs/units/ (version 0.19.11)

### CSS Units — what it does

Lengths can be absolute (`px`, `cm`), relative to the font (`em`, `rem`, `ch`, `cap`, `ic`, `lh`, `rlh`), to the viewport (`vw`, `svh`, `lvh`, `dvh`) or to a container (`cqi`, `cqb`). OmniaCSS uses `rem` for its scale (`.size-1` = 1rem) and has dedicated utilities for line-height and viewport units. See [MDN: Values and units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units).

**When to use:** Text that grows with the setting of the user, or a panel as high as the screen of a phone.

**Gotchas:** On a phone `100vh` is higher than the visible part while the address bar shows. Use `dvh` or `svh`.

### All length units

| Unit | Relative to |
| --- | --- |
| `px`, `cm`, `mm`, `Q`, `in`, `pt`, `pc` | Absolute (1in = 96px = 2.54cm) |
| `em` / `rem` | Font size of the element / of the root |
| `lh` / `rlh` | Line height of the element / of the root |
| `ch` / `rch` | Width of the "0" glyph (element / root) |
| `ex` / `rex` | x-height |
| `cap` / `rcap` | Height of capital letters |
| `ic` / `ric` | Width of the CJK water ideograph "水" (full-width character) |
| `vw`, `vh`, `vi`, `vb`, `vmin`, `vmax` | 1% of the viewport (inline/block = writing-mode aware) |
| `svh` / `lvh` / `dvh` (and `sv*`, `lv*`, `dv*`) | Small (browser bars shown), large (bars hidden), dynamic (follows the bars) |
| `cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax` | 1% of the nearest size container |
| `%`, `fr` | Parent size, free space in a grid |
| `deg`, `rad`, `grad`, `turn` · `s`, `ms` · `dpi`, `dppx`, `x` | Angles · time · resolution |

### rem, em and %: what does the width follow?

Three boxes with a different font size, each with the same three bars: `width: 8rem`, `width: 8em` and `width: 50%`. The grid lines in the track are 2rem apart. The rem bar never changes (8 × the root font size, 16px). The em bar grows with the font size of its box. The % bar is always half of the track.

#### 8rem, 8em and 50% in boxes with a different font size

HTML:

```html
<div class="font-0.8">
  <code>8rem</code>
  <span class="block inline-size-8 max-inline-full"><span>128px</span></span>
  <code>8em</code>
  <span class="block max-inline-full"><span>112px</span></span>
  <code>50%</code>
  <span class="block w-perc-1/2"><span>half</span></span>
</div>
<div class="font-1.2">
  <code>8rem</code>
  <span class="block inline-size-8 max-inline-full"><span>128px</span></span>
  <code>8em</code>
  <span class="block max-inline-full"><span>160px</span></span>
  <code>50%</code>
  <span class="block w-perc-1/2"><span>half</span></span>
</div>
<div class="font-1.7">
  <code>8rem</code>
  <span class="block inline-size-8 max-inline-full"><span>128px</span></span>
  <code>8em</code>
  <span class="block max-inline-full"><span>224px</span></span>
  <code>50%</code>
  <span class="block w-perc-1/2"><span>half</span></span>
</div>
```

### The lh unit: size things in lines of text

`1lh` is the computed line height of the element. An icon of `1lh` always lines up with the first line, a box of `3lh` shows exactly three lines, and a background of `1lh` stripes follows the text, whatever the font size.

| Class | CSS |
| --- | --- |
| `.size-lh`, `.w-lh`, `.h-lh` | width/height: 1lh |
| `.h-{2\|3\|4\|5\|6\|8\|10}lh` | height: {n}lh |
| `.min-h-{n}lh`, `.max-h-{n}lh` | min-height / max-height: {n}lh |
| `.block-size-{n}lh` | block-size: {n}lh |
| `.size-rlh`, `.h-rlh`, `.max-h-rlh` … | Same with rlh (root line height) |

The same check icon and sentence at two font sizes. The icon has `.size-lh`, so it is one line high in both and stays level with the first line when the text wraps.

#### Icon of .size-lh next to a wrapping line

HTML:

```html
<!-- .un-line: display: flex; gap: 0.5em; align-items: start; line-height: 1.5 -->
<div class="un-line font-1">
  <svg class="size-lh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
  <span>Your order has been sent. You will get an email from info@company1.example when it arrives.</span>
</div>
<div class="un-line font-1.5">
  <svg class="size-lh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
  <span>Your order has been sent. You will get an email when it arrives.</span>
</div>
```

Both boxes have `.max-h-3lh`: they show exactly three lines and scroll the rest, at a small and at a large font size. Scroll inside a box to read on.

#### Show three lines, scroll the rest: .max-h-3lh

HTML:

```html
<div class="max-h-3lh overflow-auto font-0.95" tabindex="0">
  Customer 1 called about the late delivery of Product 1. The parcel left the warehouse on Monday. The carrier says it will arrive on Thursday. We offered free shipping on the next order. Customer 1 accepted and thanked the team for the quick reply.
</div>
<div class="max-h-3lh overflow-auto font-1.35" tabindex="0">
  Customer 1 called about the late delivery of Product 1. The parcel left the warehouse on Monday. The carrier says it will arrive on Thursday. We offered free shipping on the next order. Customer 1 accepted and thanked the team for the quick reply.
</div>
```

The ruled lines are a background of `1lh` stripes, so they always sit under the text. Type a few lines: thanks to `.field-sizing-content` the box grows with you (in browsers that support it).

#### Notebook lines with 1lh stripes + field-sizing-content

CSS:

```css
.notebook {
  line-height: 1.75;
  min-block-size: 4lh;
  background: var(--oc-card) repeating-linear-gradient(transparent 0 calc(1lh - 1px),
              var(--color-mistblue-20) calc(1lh - 1px) 1lh) local;
}
/* field-sizing-content (the class) lets the textarea grow with its text */
```

HTML:

```html
<textarea class="notebook field-sizing-content" aria-label="Notes">Call Customer 1 about the new prices.
Order more of Product 1 before Friday.
Book the meeting room for Tuesday.</textarea>
```

### cap, ch and ic

`1cap` matches the height of capital letters (icons next to headings), `ch` counts characters (a readable line length of 45–75ch), `ic` does the same for CJK text.

First: a `1cap` square in front of headings of three sizes. It always has exactly the height of the capital letters. Then: two paragraphs with a ruler above them, one limited to `30ch` and one to `45ch` (about 30 and 45 characters per line).

#### A 1cap square next to capitals, and ch measures

HTML:

```html
<div class="font-1.2"><span></span>INVOICES</div>
<div class="font-2"><span></span>INVOICES</div>
<div class="font-3"><span></span>INVOICES</div>
<div class="w-30ch"><span>30ch</span></div>
<div class="max-w-30ch">Short lines like these suit narrow cards and side notes.</div>
<div class="m-block-start-1 w-45ch"><span>45ch</span></div>
<div class="max-w-45ch">About 45 to 75 characters per line is the comfortable range for reading longer text.</div>
```

CSS:

```css
.heading      { display: flex; align-items: baseline; gap: 0.3em; font-weight: 700; }
.heading-mark { inline-size: 1cap; block-size: 1cap; background: var(--color-magenta-90); }
.note        { max-inline-size: 30ch; }
.article     { max-inline-size: 45ch; }
.cjk         { max-inline-size: 30ic; }
```

### Viewport units: svh, lvh and dvh

On mobile the browser bars come and go. `100svh` fits with the bars shown, `100lvh` with them hidden, `100dvh` follows them live (and may cause layout shifts while scrolling). Pick `svh` for hero sections that must fit, `dvh` for full-screen apps.

| Class | CSS |
| --- | --- |
| `.h-screen` / `.h-svh` / `.h-lvh` / `.h-dvh` | height: 100vh / 100svh / 100lvh / 100dvh |
| `.min-h-svh`, `.min-h-lvh`, `.min-h-dvh` | min-height |
| `.max-h-svh`, `.max-h-lvh`, `.max-h-dvh` | max-height |
| `.w-svw`, `.w-lvw`, `.w-dvw`, `.min-w-dvw`, `.max-w-dvw` | width |
| `.h-screen-safe` | height: calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom)) |

Three sketches of a phone. The dark bands are the browser bars (address bar on top, toolbar below); the teal block is an element with a height of 100 of each unit. Watch the right phone: `dvh` grows and shrinks as the bars slide away and come back.

#### What 100svh, 100lvh and 100dvh cover (dark bands = browser bars)

HTML:

```html
<!-- The phones above are drawings: in a real page these classes measure the browser window -->
<style>
  .un-phone { position: relative; inline-size: 8.5rem; block-size: 15rem; border: 3px solid var(--oc-foreground); border-radius: 18px; overflow: hidden; background: var(--oc-muted); }
  .un-phone::before, .un-phone::after { content: ""; position: absolute; inset-inline: 0px; background: var(--color-stormblue-100); z-index: 2; opacity: 0.85; }
  .un-phone::before { inset-block-start: 0px; block-size: 2rem; }
  .un-phone::after { inset-block-end: 0px; block-size: 1.75rem; }
  .un-phone i { position: absolute; inset-inline: 0.5rem; display: grid; place-items: center; border-radius: 8px; background: var(--color-teal-70); color: var(--color-white-10); font-style: normal; font-weight: 700; font-size: 0.85rem; z-index: 1; }
</style>
<div class="un-phone"><i>100svh</i></div>
<div class="un-phone"><i>100lvh</i></div>
<div class="un-phone"><i>100dvh</i></div>

<section class="h-svh">Fits between the bars</section>
<section class="h-lvh">As tall as the screen without bars</section>
<div class="h-dvh">Full-screen app shell that follows the bars</div>

<section class="min-h-svh grid place-items-center">Hero that always fits</section>
```

The width classes (`.w-svw`, `.w-dvw` …) and `.h-screen-safe` have no live example: inside a preview box they would only stretch to the browser window, and the safe-area insets are 0 on a desktop screen.

### Container units: cqi and cqb

Inside a size container (`.cq-inline`), `1cqi` is 1% of its inline size. Type scales with the card, not with the screen. Drag the corner.

#### font-size: clamp(1rem, 7cqi, 2.75rem) (drag the corner)

HTML:

```html
<div class="card cq-inline">                         <!-- cq-inline = container-type: inline-size -->
  <h4>Spring sale at Company 1</h4>
  <div>The heading and this text follow the width of this box, not the width of the screen. Make the box narrow and the heading shrinks, down to 1rem.</div>
</div>
```

CSS:

```css
.card     { resize: horizontal; overflow: hidden; min-inline-size: 12rem; max-inline-size: 100%; }
.card h4  { font-size: clamp(1rem, 7cqi, 2.75rem); }
.card div { font-size: clamp(0.8rem, 2.8cqi, 1.05rem); }
```

## Browser support

`lh`, `rlh`, `cap`, `ic`, the small/large/dynamic viewport units and container units work in all current browsers.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `lh unit` | ✓ 109 | ✓ 109 | ✓ 120 | ✓ 16.4 | ✓ 95 | ✓ 109 | ✓ 120 | ✓ 16.4 | ✓ 21.0 | ✓ 74 |
| `rlh unit` | ✓ 111 | ✓ 111 | ✓ 120 | ✓ 16.4 | ✓ 97 | ✓ 111 | ✓ 120 | ✓ 16.4 | ✓ 22.0 | ✓ 75 |
| `cap unit` | ✓ 118 | ✓ 118 | ✓ 97 | ✓ 17.2 | ✓ 104 | ✓ 118 | ✓ 97 | ✓ 17.2 | ✓ 25.0 | ✓ 79 |
| `ic unit` | ✓ 106 | ✓ 106 | ✓ 97 | ✓ 15.4 | ✓ 92 | ✓ 106 | ✓ 97 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| `ch unit` | ✓ 27 | ✓ 12 | ✓ 1 | ✓ 7 | ✓ 15 | ✓ 27 | ✓ 4 | ✓ 7 | ✓ 1.5 | ✓ 15 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `Container query length units cqw, cqh, cqi, cqb, cqmin, cqmax` | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |

Notes:

- ch unit, Firefox: From Firefox 1 to Firefox 3, ch was the width of the M character.; From Firefox 1 to Firefox 3, ch did not work with border-width and outline-width CSS properties.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

The line-height and viewport utilities come from `_sizing_logical.scss` and `_sizing.scss`. See [MDN: <length>](https://developer.mozilla.org/en-US/docs/Web/CSS/length).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing_logical.scss` | lh/rlh sizes, multi-line heights, svh/lvh/svw/lvw |
| `src/scss/utilities/_sizing.scss` | .h-screen, .h-dvh, .w-dvw, min/max heights |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Sizing](../sizing/index.md) · [CSS Functions](../functions/index.md) · [Container queries](../container-queries/index.md)
