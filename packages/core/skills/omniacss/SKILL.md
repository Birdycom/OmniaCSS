---
name: omniacss
description: Style interfaces with OmniaCSS utility classes and theme tokens (modern CSS: layers, light-dark(), container queries). Use when writing or changing markup or CSS in a project that has @birdycom/omniacss installed.
---

# OmniaCSS

OmniaCSS is a utility-first CSS framework with its own class names and theme tokens.
It is not Tailwind: names and scales differ, so never guess Tailwind class names —
always use the classes from the OmniaCSS docs.

## Docs

- `node_modules/@birdycom/omniacss/llms.txt` — offline docs of this exact version.
- `node_modules/@birdycom/omniacss/docs/<topic>/<page>.md` — per-topic docs.
- Live: `https://omniacss.eu/llms.txt`.

## Workflow

1. Read the docs page of the feature you need before writing markup.
2. Use the documented classes; check `llms.txt` when unsure a class exists.
3. Run `npx omniacss build` — it writes only the CSS for the classes you use.
4. Components come from OmniaUI: `npx omniaui add <name>` (skill: `omniaui`).

## Rules

- Colors come from the theme tokens, never hard-coded hex values.
- No `style="…"` attributes: use a class or a data variable instead.
- Icons: only Omnia webicons.
- Demo data stays neutral: Company 1, Customer 1, info@company1.example.
