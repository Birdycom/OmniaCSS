# Icon & Square Size

Source: https://omniacss.eu/docs/sizing/size-icon (version 0.19.10)

Set width and height at the same time with `.size-{n}`.

### Icon & Square Size — what it does

`.size-n` sets `width` and `height` to the same value, ideal for icons, avatars and square buttons. The number is the padding scale in rem (since 0.19.1, before: quarter rems): `.size-2` is 2rem (32px). Pair it with `.flex-shrink-0` so the box is not squeezed in a flex row, and with `.round-full` for circles. If you need a ratio rather than a fixed size, use `.aspect-1` with a width instead. See [MDN: width](https://developer.mozilla.org/en-US/docs/Web/CSS/width) and [MDN: height](https://developer.mozilla.org/en-US/docs/Web/CSS/height).

**When to use:** Icons, avatars and square buttons.

**Gotchas:** In a full flex row an icon can be squeezed. Add `.flex-shrink-0`.

| Class | Value |
| --- | --- |
| `.size-0.5` | 0.5rem (8px) |
| `.size-1` | 1rem (16px) |
| `.size-1.5` | 1.5rem (24px) |
| `.size-2` | 2rem (32px) |
| `.size-2.5` | 2.5rem (40px) |
| `.size-3` | 3rem (48px) |
| `.size-4` | 4rem (64px) |
| `.size-5` | 5rem (80px) |
| `.size-6` | 6rem (96px) |

### Square sizes side by side

The same square at every size, all on one baseline. A thin line is drawn every 1rem (16px) and a darker line at 4rem, so `.size-4` reaches exactly the darker line.

#### size-0.5 to size-6 on one baseline

HTML:

```html
<div class="flex align-items-end gap-1">
  <div class="size-0.5"></div>
  <div><code>.size-0.5</code><span>0.5rem</span><span>8px</span></div>
  <div class="size-1"></div>
  <div><code>.size-1</code><span>1rem</span><span>16px</span></div>
  <div class="size-1.5"></div>
  <div><code>.size-1.5</code><span>1.5rem</span><span>24px</span></div>
  <div class="size-2"></div>
  <div><code>.size-2</code><span>2rem</span><span>32px</span></div>
  <div class="size-2.5"></div>
  <div><code>.size-2.5</code><span>2.5rem</span><span>40px</span></div>
  <div class="size-3"></div>
  <div><code>.size-3</code><span>3rem</span><span>48px</span></div>
  <div class="size-4"></div>
  <div><code>.size-4</code><span>4rem</span><span>64px</span></div>
  <div class="size-5"></div>
  <div><code>.size-5</code><span>5rem</span><span>80px</span></div>
  <div class="size-6"></div>
  <div><code>.size-6</code><span>6rem</span><span>96px</span></div>
</div>
```

### Typical uses

A customer list uses three square sizes: a `.size-2.5` round avatar, a `.size-0.5` status dot and a `.size-2` icon button. Because they have a fixed size, every row lines up, also when a name is long.

#### Avatar, status dot and icon button in a list

HTML:

```html
<span class="size-2.5 round-full flex-shrink-0">C1</span>
<strong>Customer 1</strong>
<span>info@company1.example</span>
<span><span class="size-0.5 round-full"></span>Online</span>
<span class="size-2 flex-shrink-0" aria-hidden="true">+</span>
<span class="size-2.5 round-full flex-shrink-0">C2</span>
<strong>Customer 2 with a much longer company name</strong>
<span>sales@company2.example</span>
<span><span class="size-0.5 round-full"></span>Online</span>
<span class="size-2 flex-shrink-0" aria-hidden="true">+</span>
<span class="size-2.5 round-full flex-shrink-0">C3</span>
<strong>Customer 3</strong>
<span>info@company3.example</span>
<span><span class="size-0.5 round-full"></span>Away</span>
<span class="size-2 flex-shrink-0" aria-hidden="true">+</span>
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`height`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| `dvh / dvw (dynamic viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `svh / svw (small viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |
| `lvh / lvw (large viewport units)` | ✓ 108 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 94 | ✓ 108 | ✓ 101 | ✓ 15.4 | ✓ 21.0 | ✓ 73 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17).

## Source & Further Reading

These utilities come from `_sizing.scss`. See [MDN: width](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width), [MDN: height](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height).

### SCSS source

| File | Contains |
| --- | --- |
| `src/scss/utilities/_sizing.scss` | Classes documented on the Icon & Square Size page |

### Compiled output

Run `npm run build` to compile the SCSS; all classes end up in `public/css/omnia_main.css`.

### Related pages

[Overview](./index.md) · [Height](./height.md) · [Min/Max Width](./min-max-width.md)
