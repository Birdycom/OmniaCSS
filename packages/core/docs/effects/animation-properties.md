# Animation Properties & Motion Path

Source: https://omniacss.eu/docs/effects/animation-properties (version 0.19.12)

### Animation Properties & Motion Path — what it does

Control every part of an animation separately (duration, delay, iterations, direction, fill mode, play state, composition), use modern easing with `linear()` and `steps()`, move elements along a path with `offset-*`, and rotate with the individual `rotate` property. The ready-made animations (`.animate-spin`, …) are on the [Animations](./animations.md) page. See [MDN: animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation).

**When to use:** Start an animation later, repeat it three times, or pause it on hover.

**Gotchas:** Without `forwards` the element jumps back to its first look when the animation ends.

### Animation longhands

Combine them with an animation name: `.animate-name-*` for the four built-in keyframes, or your own `animation-name`. The races below use a keyframes rule of their own that moves a dot from the start to the end of its track; every other part of the animation comes from the utility classes. Press Run above a race to start it. When the race is over the dots stay at the finish for a second, then every dot goes back to the start and Run is ready again (a few lines of script, in the sample). **Reduced motion:** OmniaCSS then shortens every animation to 0.01ms and one cycle, so the dots jump straight to the finish.

| Class | CSS |
| --- | --- |
| `.animate-duration-{75\|150\|300\|500\|700\|1000\|2000}` | animation-duration: {n}ms |
| `.animate-delay-{0\|75\|150\|300\|500\|1000}` | animation-delay: {n}ms |
| `.animate-delay-stagger` | animation-delay: (sibling-index() - 1) × var(--oc-stagger, 60ms) |
| `.animate-repeat-{1\|2\|3\|infinite}` | animation-iteration-count |
| `.animate-direction-{normal\|reverse\|alternate\|alternate-reverse}` | animation-direction |
| `.animate-fill-{none\|forwards\|backwards\|both}` | animation-fill-mode |
| `.animate-running` · `.animate-paused` | animation-play-state |
| `.animate-compose-{replace\|add\|accumulate}` | animation-composition |
| `.animate-name-{none\|spin\|pulse\|bounce\|ping}` | animation-name: none / oc-spin / oc-pulse / oc-bounce / oc-ping |

Duration: all dots start together and run the same distance, to the dark line in each lane (the finish). `.animate-fill-forwards` keeps each dot at the finish when it arrives.

#### animate-duration race

HTML:

```html
<!-- .ap-run, .fx-track, .ap-track, .ap-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="ap-run">
  <button type="button" class="oc-btn oc-btn--sm ap-go">Run</button>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-300 animate-ease-in-out animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-500 animate-ease-in-out animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-2000 animate-ease-in-out animate-fill-forwards"></span></div></div>
</div>

<style>
  .ap-track { container-type: inline-size; }
  /* Your own keyframes: move the dot to the finish line at 85% of its track (room for an overshoot) */
  @keyframes ap-slide { to { translate: calc((100cqi - 100%) * 0.85) 0; } }
  .ap-run.is-running .ap-dot { animation-name: ap-slide; }
</style>

<script>
  // Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the
  // classes; dots that repeat forever do not count) the class goes again: every dot back at the start.
  document.querySelectorAll(".ap-run").forEach((race) => {
    const btn = race.querySelector(".ap-go");
    const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1);
    btn.addEventListener("click", () => {
      if (race.classList.contains("is-running")) return;
      race.classList.add("is-running");
      btn.textContent = "Running";
      btn.setAttribute("aria-disabled", "true");
      let end = 0;
      race.querySelectorAll(".ap-dot").forEach((dot) => {
        const cs = getComputedStyle(dot);
        if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount));
      });
      setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000);
    });
  });
</script>
```

Delay: the same one-second run, started later and later. Use `.animate-delay-stagger` to get this from the order of the siblings alone.

#### animate-delay race

HTML:

```html
<!-- .ap-run, .fx-track, .ap-track, .ap-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="ap-run">
  <button type="button" class="oc-btn oc-btn--sm ap-go">Run</button>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-out animate-fill-forwards animate-delay-0"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-out animate-fill-forwards animate-delay-150"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-out animate-fill-forwards animate-delay-300"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-out animate-fill-forwards animate-delay-500"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-out animate-fill-forwards animate-delay-1000"></span></div></div>
</div>

<style>
  .ap-track { container-type: inline-size; }
  /* Your own keyframes: move the dot to the finish line at 85% of its track (room for an overshoot) */
  @keyframes ap-slide { to { translate: calc((100cqi - 100%) * 0.85) 0; } }
  .ap-run.is-running .ap-dot { animation-name: ap-slide; }
</style>

<script>
  // Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the
  // classes; dots that repeat forever do not count) the class goes again: every dot back at the start.
  document.querySelectorAll(".ap-run").forEach((race) => {
    const btn = race.querySelector(".ap-go");
    const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1);
    btn.addEventListener("click", () => {
      if (race.classList.contains("is-running")) return;
      race.classList.add("is-running");
      btn.textContent = "Running";
      btn.setAttribute("aria-disabled", "true");
      let end = 0;
      race.querySelectorAll(".ap-dot").forEach((dot) => {
        const cs = getComputedStyle(dot);
        if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount));
      });
      setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000);
    });
  });
</script>
```

Repeat and direction: each lane runs one second per cycle. `.animate-repeat-2` and `-3` start over from the left; `alternate` runs there and back; `reverse` runs from right to left.

#### animate-repeat and animate-direction

HTML:

```html
<!-- .ap-run, .fx-track, .ap-track, .ap-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="ap-run">
  <button type="button" class="oc-btn oc-btn--sm ap-go">Run</button>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-fill-forwards animate-repeat-1"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-fill-forwards animate-repeat-3"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-fill-forwards animate-repeat-2 animate-direction-reverse"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-repeat-infinite animate-direction-alternate"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-duration-1000 animate-ease-in-out animate-repeat-infinite animate-direction-alternate-reverse"></span></div></div>
</div>

<style>
  .ap-track { container-type: inline-size; }
  /* Your own keyframes: move the dot to the finish line at 85% of its track (room for an overshoot) */
  @keyframes ap-slide { to { translate: calc((100cqi - 100%) * 0.85) 0; } }
  .ap-run.is-running .ap-dot { animation-name: ap-slide; }
</style>

<script>
  // Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the
  // classes; dots that repeat forever do not count) the class goes again: every dot back at the start.
  document.querySelectorAll(".ap-run").forEach((race) => {
    const btn = race.querySelector(".ap-go");
    const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1);
    btn.addEventListener("click", () => {
      if (race.classList.contains("is-running")) return;
      race.classList.add("is-running");
      btn.textContent = "Running";
      btn.setAttribute("aria-disabled", "true");
      let end = 0;
      race.querySelectorAll(".ap-dot").forEach((dot) => {
        const cs = getComputedStyle(dot);
        if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount));
      });
      setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000);
    });
  });
</script>
```

Fill mode decides where an element is _before_ its animation starts (during the delay) and _after_ it ends. Every dot sits at the left of its track; its keyframes start at the dashed ring and end at the finish. Each lane waits 1 s (`.animate-delay-1000`) and then runs 2 s. Press Run and watch steps 1 and 3: `backwards` and `both` jump to the ring during the wait; `forwards` and `both` stay at the finish afterwards; `none` does neither.

#### animate-fill-none / forwards / backwards / both

HTML:

```html
<!-- .ap-run, .fx-track, .ap-track, .ap-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="ap-run">
  <button type="button" class="oc-btn oc-btn--sm ap-go">Run</button>
  <span class="ap-phase" aria-hidden="true"><span>1. Delay 1 s</span><span>2. Running 2 s</span><span>3. Finished</span></span>
  <span><span class="ap-ring" aria-hidden="true"></span>Dashed ring = first keyframe (from)</span>
  <div class="fx-track"><div class="ap-track ap-track--fill"><span class="ap-dot ap-dot--fill animate-duration-2000 animate-delay-1000 animate-ease-in-out animate-fill-none"></span></div></div>
  <div class="fx-track"><div class="ap-track ap-track--fill"><span class="ap-dot ap-dot--fill animate-duration-2000 animate-delay-1000 animate-ease-in-out animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track ap-track--fill"><span class="ap-dot ap-dot--fill animate-duration-2000 animate-delay-1000 animate-ease-in-out animate-fill-backwards"></span></div></div>
  <div class="fx-track"><div class="ap-track ap-track--fill"><span class="ap-dot ap-dot--fill animate-duration-2000 animate-delay-1000 animate-ease-in-out animate-fill-both"></span></div></div>
</div>

<style>
  .ap-track { container-type: inline-size; }
  .ap-track--fill { position: relative; }
  /* The keyframes start at 35% of the track (the dashed ring) and end at the finish line at 85%. The dot itself sits at the left. */
  @keyframes ap-fill { from { translate: calc((100cqi - 100%) * 0.35) 0; } to { translate: calc((100cqi - 100%) * 0.85) 0; } }
  .ap-run.is-running .ap-dot--fill { animation-name: ap-fill; }
  .ap-track--fill::before, .ap-ring { content: ""; box-sizing: border-box; block-size: 28px; aspect-ratio: 1; border-radius: 50%; border: 2px dashed var(--oc-foreground); }
  .ap-track--fill::before { position: absolute; inset-block-start: 0; inset-inline-start: calc((100cqi - 28px) * 0.35); }
  .ap-ring { display: inline-block; block-size: 1.1rem; }
  /* The three steps light up in time with the race */
  .ap-phase { display: flex; flex-wrap: wrap; gap: 6px; }
  .ap-phase > span { padding: 3px 10px; border: 1px solid var(--oc-border-strong); border-radius: 999px; }
  @keyframes ap-lit { from, to { background: var(--oc-primary); color: var(--oc-primary-foreground); border-color: var(--oc-primary); } }
  .ap-run.is-running .ap-phase > span:nth-child(1) { animation: ap-lit 1s linear; }
  .ap-run.is-running .ap-phase > span:nth-child(2) { animation: ap-lit 2s linear 1s; }
  .ap-run.is-running .ap-phase > span:nth-child(3) { animation: ap-lit 0.2s linear 3s forwards; }
</style>

<script>
  // Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the
  // classes; dots that repeat forever do not count) the class goes again: every dot back at the start.
  document.querySelectorAll(".ap-run").forEach((race) => {
    const btn = race.querySelector(".ap-go");
    const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1);
    btn.addEventListener("click", () => {
      if (race.classList.contains("is-running")) return;
      race.classList.add("is-running");
      btn.textContent = "Running";
      btn.setAttribute("aria-disabled", "true");
      let end = 0;
      race.querySelectorAll(".ap-dot").forEach((dot) => {
        const cs = getComputedStyle(dot);
        if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount));
      });
      setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000);
    });
  });
</script>
```

The built-in `oc-spin` keyframes with different longhands. The last tile has `.animate-paused`, so it stands still.

#### animate-name-spin with longhands

HTML:

```html
<div class="animate-name-spin animate-duration-2000 animate-repeat-infinite animate-ease-linear">A</div>
<div class="animate-name-spin animate-duration-1000 animate-repeat-infinite animate-direction-alternate">A</div>
<div class="animate-name-spin animate-duration-2000 animate-repeat-infinite animate-ease-steps-4">A</div>
<div class="animate-name-spin animate-duration-1000 animate-repeat-infinite animate-paused">A</div>
```

Play state in practice: a news ticker that stops while you hover it or focus it with Tab, so it can be read. The ticker runs with `.animate-duration-…` longhands and `animation-play-state: paused` on hover and focus (what `.animate-paused` does). With reduced motion it does not move at all.

#### Pause on hover and focus

HTML:

```html
<div class="ticker" tabindex="0" aria-label="Latest updates, hover or focus to pause">
  <ul class="animate-repeat-infinite animate-ease-linear animate-duration-20000">
    <li>Invoice 1 was paid by Customer 1</li>
    <li>Product 1 is back in stock</li>
    <li>Company 1 added 3 new users</li>
    <li>Order 12 has shipped</li>
    <!-- the same four items again, so the loop has no gap -->
    <li aria-hidden="true">Invoice 1 was paid by Customer 1</li>
    <li aria-hidden="true">Product 1 is back in stock</li>
    <li aria-hidden="true">Company 1 added 3 new users</li>
    <li aria-hidden="true">Order 12 has shipped</li>
  </ul>
</div>

<style>
  @keyframes ticker { to { translate: -50% 0; } }
  .ticker { overflow: hidden; }
  .ticker ul { display: flex; inline-size: max-content; animation-name: ticker; }
  .ticker li { padding-inline: 28px; white-space: nowrap; }
  .ticker:is(:hover, :focus-visible) ul { animation-play-state: paused; }
</style>
```

Composition: both balls have `.translate-x-3` (moved 3rem right; the dashed circle marks that spot) and run keyframes that only say "halfway, be 2.5rem up". With `.animate-compose-replace` the keyframe value replaces the 3rem, so the ball also drifts back to the left; with `.animate-compose-add` the hop is added on top and the ball stays above its spot.

#### animate-compose-replace vs animate-compose-add

HTML:

```html
<div class="ap-hopper translate-x-3 animate-duration-1000 animate-repeat-infinite animate-ease-in-out animate-compose-replace"></div>
<div class="ap-hopper translate-x-3 animate-duration-1000 animate-repeat-infinite animate-ease-in-out animate-compose-add"></div>

<style>
  .ap-hopper { inline-size: 3rem; aspect-ratio: 1 / 1; border-radius: 50%; background: light-dark(var(--color-indigo-60), var(--color-mediumpurple-10)); animation-name: ap-hop; }
</style>
```

### Easing functions

`linear()` approximates springs and bounces with many points; `steps()` jumps between frames. `.animate-ease-*` for animations, `.ease-*` for transitions.

| Class | CSS |
| --- | --- |
| `.animate-ease-{linear\|in\|out\|in-out}` | animation-timing-function: linear / ease-in / ease-out / ease-in-out |
| `.animate-ease-steps-4` | animation-timing-function: steps(4, end) |
| `.animate-ease-spring` | animation-timing-function: linear(… spring curve …) |
| `.ease-spring / .ease-bounce` | transition-timing-function: linear(…) |
| `.ease-steps-4 / .ease-step-start / .ease-step-end` | transition-timing-function: steps() |

Same run of 2 seconds, different curve. `.animate-ease-spring` overshoots the finish and settles back; `.animate-ease-steps-4` jumps in four steps.

#### animate-ease race

HTML:

```html
<!-- .ap-run, .fx-track, .ap-track, .ap-dot: the lanes and dots from page CSS (decoration only); the OmniaCSS classes carry the effect -->
<div class="ap-run">
  <button type="button" class="oc-btn oc-btn--sm ap-go">Run</button>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-linear animate-duration-2000 animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-in animate-duration-2000 animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-out animate-duration-2000 animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-in-out animate-duration-2000 animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-spring animate-duration-2000 animate-fill-forwards"></span></div></div>
  <div class="fx-track"><div class="ap-track"><span class="ap-dot animate-ease-steps-4 animate-duration-2000 animate-fill-forwards"></span></div></div>
</div>

<style>
  .ap-track { container-type: inline-size; }
  /* Your own keyframes: move the dot to the finish line at 85% of its track (room for an overshoot) */
  @keyframes ap-slide { to { translate: calc((100cqi - 100%) * 0.85) 0; } }
  .ap-run.is-running .ap-dot { animation-name: ap-slide; }
</style>

<script>
  // Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the
  // classes; dots that repeat forever do not count) the class goes again: every dot back at the start.
  document.querySelectorAll(".ap-run").forEach((race) => {
    const btn = race.querySelector(".ap-go");
    const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1);
    btn.addEventListener("click", () => {
      if (race.classList.contains("is-running")) return;
      race.classList.add("is-running");
      btn.textContent = "Running";
      btn.setAttribute("aria-disabled", "true");
      let end = 0;
      race.querySelectorAll(".ap-dot").forEach((dot) => {
        const cs = getComputedStyle(dot);
        if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount));
      });
      setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000);
    });
  });
</script>
```

### Motion path

Move an element along a path (`offset-path`) and set its position on that path (`offset-distance`). `.animate-follow-path` animates the distance from 0% to 100% and back.

| Class | CSS |
| --- | --- |
| `.offset-path-none` | offset-path: none |
| `.offset-path-circle` | offset-path: circle(40% at 50% 50%) |
| `.offset-path-ellipse` | offset-path: ellipse(45% 35% at 50% 50%) |
| `.offset-path-inset` | offset-path: inset(10% round 1rem) |
| `.offset-path-wave` | offset-path: path("M 0 40 C 40 0, 80 80, 120 40 S 200 0, 240 40") (240 × 80px) |
| `.offset-path-ray` | offset-path: ray(45deg closest-side) |
| `.offset-distance-{0\|25\|50\|75\|100}` | offset-distance: {n}% |
| `.offset-rotate-{auto\|reverse\|0}` | offset-rotate: auto / reverse / 0deg |
| `.offset-anchor-{center\|auto}` | offset-anchor |
| `.offset-position-{normal\|center}` | offset-position |
| `.offset-none` | offset: none |
| `.animate-follow-path` | animation: oc-follow-path 3s ease-in-out infinite alternate (offset-distance 0% → 100%) |

The orange arrow follows each dashed path. `.offset-rotate-auto` turns it along the direction of travel. The wave path has a fixed size of 240 × 80 pixels; the circle, ellipse and inset shapes scale with their box.

#### offset-path + animate-follow-path

HTML:

```html
<!-- The wave path is 240 x 80 px; the other shapes scale with their box -->
<div class="relative block-size-5 inline-size-15">
  <svg viewBox="0 0 240 80" aria-hidden="true"><path d="M 0 40 C 40 0, 80 80, 120 40 S 200 0, 240 40" fill="none" stroke="currentColor"/></svg> <!-- the wave as a guide line (optional) -->
  <span class="arrow absolute top-0 left-0 offset-path-wave offset-rotate-auto offset-anchor-center animate-follow-path"></span>
</div>
<div class="relative h-8.7 w-12.5">
  <span class="arrow absolute top-0 left-0 offset-path-circle offset-rotate-auto offset-anchor-center animate-follow-path"></span>
</div>
<div class="relative h-8.7 w-12.5">
  <span class="arrow absolute top-0 left-0 offset-path-ellipse offset-rotate-auto offset-anchor-center animate-follow-path"></span>
</div>
<div class="relative h-8.7 w-12.5">
  <span class="arrow absolute top-0 left-0 offset-path-inset offset-rotate-auto offset-anchor-center animate-follow-path"></span>
</div>

<style>
  /* The arrow shape (decoration only) */
  .arrow { inline-size: 26px; block-size: 18px; background: var(--color-orange-95); clip-path: polygon(0 0, 100% 50%, 0 100%, 25% 50%); }
</style>
```

### Rotate property & transform-box

The individual `rotate` property works independently of `transform`, so it does not overwrite translate/scale utilities. `transform-box` sets the reference box for `transform-origin` (useful in SVG).

| Class | CSS |
| --- | --- |
| `.rotate-prop-{0\|45\|90\|180\|n45\|n90}` | rotate: {n}deg (n = negative) |
| `.rotate-prop-x-180 / .rotate-prop-y-180` | rotate: x 180deg \| y 180deg |
| `.transform-box-{content\|border\|fill\|stroke\|view}` | transform-box: content-box / border-box / fill-box / stroke-box / view-box |

The dashed outline is the box before rotation. The letter shows the turn: with `.rotate-prop-x-180` it is flipped upside down, with `.rotate-prop-y-180` mirrored.

#### rotate-prop-45, n90, x-180, y-180

HTML:

```html
<div class="rotate-prop-45">R</div>
<div class="rotate-prop-n90">R</div>
<div class="rotate-prop-x-180">R</div>
<div class="rotate-prop-y-180">R</div>
```

### Timeline longhands

Longhands of the scroll-driven animation shorthands on the [Scroll animations](../scroll-animations/index.md) page.

| Class | CSS |
| --- | --- |
| `.animate-range-start-{entry\|contain}` | animation-range-start |
| `.animate-range-end-{exit\|contain}` | animation-range-end |
| `.scroll-timeline-axis-{block\|inline}` | scroll-timeline-axis |
| `.scroll-timeline-name-oc` | scroll-timeline-name: --oc-timeline |
| `.view-timeline-axis-{block\|inline}` | view-timeline-axis |
| `.view-timeline-name-oc` | view-timeline-name: --oc-timeline |
| `.view-timeline-inset-{auto\|10}` | view-timeline-inset |

## Browser support

Animation longhands and the rotate property are broadly supported; `linear()` easing and `animation-composition` need a recent browser, older ones fall back to linear timing.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`animation-duration`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-duration) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`animation-composition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-composition) | ✓ 112 | ✓ 112 | ✓ 115 | ✓ 16 | ✓ 98 | ✓ 112 | ✓ 115 | ✓ 16 | ✓ 23.0 | ✓ 75 |
| [`linear()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/linear) | ✓ 113 | ✓ 113 | ✓ 112 | ✓ 17.2 | ✓ 99 | ✓ 113 | ✓ 112 | ✓ 17.2 | ✓ 23.0 | ✓ 76 |
| [`offset-path`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path) | ✓ 55 (earlier ◐ 46) | ✓ 79 (earlier ◐ 79) | ✓ 72 | ✓ 15.4 | ✓ 45 (earlier ◐ 32) | ✓ 55 (earlier ◐ 46) | ✓ 79 | ✓ 15.4 | ✓ 6.0 (earlier ◐ 5.0) | ✓ 43 (earlier ◐ 32) |
| [`offset-distance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-distance) | ✓ 55 (earlier ◐ 46) | ✓ 79 (earlier ◐ 79) | ✓ 72 | ✓ 16 | ✓ 42 (earlier ◐ 33) | ✓ 55 (earlier ◐ 46) | ✓ 79 | ✓ 16 | ✓ 6.0 (earlier ◐ 5.0) | ✓ 42 (earlier ◐ 33) |
| [`offset-rotate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate) | ✓ 56 (earlier ◐ 55) | ✓ 79 (earlier ◐ 79) | ✓ 72 | ✓ 16 | ✓ 43 (earlier ◐ 42) | ✓ 56 (earlier ◐ 55) | ✓ 79 | ✓ 16 | ✓ 6.0 (earlier ◐ 6.0) | ✓ 43 (earlier ◐ 42) |
| [`rotate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`transform-box`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box) | ✓ 64 | ✓ 79 | ✓ 55 | ✓ 11 | ✓ 51 | ✓ 64 | ✓ 55 | ✓ 11 | ✓ 9.0 | ✓ 47 |
| [`animation-range-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-start) | ✓ 115 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 101 | ✓ 115 | ✓ 159 | ✓ 26 | ✓ 23.0 | ✓ 77 |

Notes:

- offset-path, Samsung Internet: path() is the only value type supported.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_animation_properties.scss`; transitions, presets and transforms from `_motion_transforms.scss`. See [MDN: offset-path](https://developer.mozilla.org/en-US/docs/Web/CSS/offset-path) and [MDN: linear()](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_animation_properties.scss` | animation longhands, easing, motion path, rotate property, transform-box, timeline longhands |
| `src/scss/utilities/_motion_transforms.scss` | transition-*, .animate-spin/ping/pulse/bounce, transforms |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Animations](./animations.md) · [Transitions](./transitions.md) · [Scroll animations](../scroll-animations/index.md)

// Run adds .is-running; a second after the last dot has arrived (delay + duration × repeats, read from the // classes; dots that repeat forever do not count) the class goes again: every dot back at the start. document.querySelectorAll(".ap-run").forEach((race) => { const btn = race.querySelector(".ap-go"); const sec = (v) => parseFloat(v) * (v.endsWith("ms") ? 0.001 : 1); btn.addEventListener("click", () => { if (race.classList.contains("is-running")) return; race.classList.add("is-running"); btn.textContent = "Running"; btn.setAttribute("aria-disabled", "true"); let end = 0; race.querySelectorAll(".ap-dot").forEach((dot) => { const cs = getComputedStyle(dot); if (cs.animationIterationCount !== "infinite") end = Math.max(end, sec(cs.animationDelay) + sec(cs.animationDuration) * parseFloat(cs.animationIterationCount)); }); setTimeout(() => { race.classList.remove("is-running"); btn.textContent = "Run"; btn.removeAttribute("aria-disabled"); }, end * 1000 + 1000); }); });
