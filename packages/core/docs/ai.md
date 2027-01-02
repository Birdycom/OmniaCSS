# AI assistants (MCP)

Source: https://omniacss.eu/docs/ai (version 0.19.11)

The OmniaCSS MCP server lets Claude, Cursor, VS Code Copilot, Windsurf and other AI assistants check OmniaCSS classes before they write them. Without it they guess from Tailwind, and many names and values differ.

[@birdycom/omniacss-mcp on npm](https://www.npmjs.com/package/@birdycom/omniacss-mcp) [Source](https://github.com/Birdycom/OmniaCSS/tree/main/packages/mcp)

## Why an MCP server

The [Model Context Protocol](https://modelcontextprotocol.io/) lets an assistant call tools while it works. This server gives it the real OmniaCSS class index.

- **No guessed classes.**The assistant looks up each class it is unsure of and gets the exact CSS, or the closest correct name for a typo (`felx`→`flex`,`hovr:`→`hover:`).
- **The OmniaCSS scale, not Tailwind's.**In OmniaCSS`p-1`is`1rem`and`p-4`is`4rem`. The server shows the value of every class.
- **Real OmniaUI components.**Instead of writing a modal or a pricing section from scratch, the assistant takes the reference markup of the[OmniaUI](https://omniaui.eu/)component or block, and the command that adds it as HTML, React, Vue or Blade.
- **Read-only and local.**The server runs on your computer and never changes a file. Only`read_docs`goes on the network, and only to omniacss.eu and omniaui.eu;`read_docs_md`reads offline from the docs bundled with the server.
- **The same index as the editor.**The class index is the one the[editor extension](./editor.md)uses. When your project has its own OmniaUI packages installed, those versions are used. OmniaUI Pro blocks are listed by name; their markup appears only when`@birdycom/omniaui-pro`is installed.

## Install

Free, MIT licensed, same version number as `@birdycom/omniacss`. Needs Node.js 22 or newer; `npx` downloads it, so there is nothing to install first.

### Claude Code

```shell
claude mcp add omniacss -- npx -y @birdycom/omniacss-mcp
```

### Cursor, Claude Desktop, Windsurf

Add the server to `.cursor/mcp.json` (Cursor), `claude_desktop_config.json` (Claude Desktop) or `~/.codeium/windsurf/mcp_config.json` (Windsurf):

```json
{
  "mcpServers": {
    "omniacss": { "command": "npx", "args": ["-y", "@birdycom/omniacss-mcp"] }
  }
}
```

### VS Code (Copilot)

```json
// .vscode/mcp.json
{
  "servers": {
    "omniacss": { "type": "stdio", "command": "npx", "args": ["-y", "@birdycom/omniacss-mcp"] }
  }
}
```

Start the server in your project folder (most clients do that by default), so the OmniaUI packages installed there are found. To keep it on your OmniaCSS version, add the version to the name: `@birdycom/omniacss-mcp@0.12`.

## Skill and offline docs

Also without MCP, a coding agent in your editor can work from the docs of the exact version you installed.

### npx omniacss agents

Installs the OmniaCSS skill in `.agents/skills/omniacss` and writes a short OmniaCSS block in `AGENTS.md`, between markers: the rest of that file and other instruction files stay untouched. Run it again after an update to refresh both.

```shell
npx omniacss agents                          # skill + AGENTS.md block
npx omniacss agents --skills-dir .cursor/skills   # also copy the skill to another folder
npx omniacss agents --dry-run                # show what would change
npx omniacss agents --remove                 # remove the skill and the block
```

### Docs inside the package

`@birdycom/omniacss` ships `llms.txt` and a Markdown page per docs page in `docs/`, so `node_modules/@birdycom/omniacss/llms.txt` always matches the version in your lockfile. Every page on this site also has a Markdown twin at the same address with `.md`, and the MCP tools `get_component_api` and `read_docs_md` return the same content.

## Tools

The assistant picks these itself. The server also sends a short guide on connecting, so the assistant knows the OmniaCSS rules before its first call.

| Tool | What it does |
| --- | --- |
| `getting_started` | Install (CDN, npm with PostCSS or Vite, CLI), dark mode and the rules for writing OmniaCSS markup |
| `lookup_classes` | Checks classes, variants included (`md:hover:…`), and OmniaUI `oc-*` classes. Returns the exact CSS, or the closest correct name |
| `search_utilities` | Finds classes by name or by CSS: `anchor`, `grid cols`, `position-area` |
| `list_variants` | Lists every variant prefix, or shows the selector or at-rule that one variant produces |
| `color_tokens` | Lists the theme tokens (`--oc-primary` …) with their light and dark colors, and the palette colors with their hex value |
| `convert_tailwind` | Gives the native OmniaCSS class for a Tailwind class (`bg-blue-500` → `bg-vividblue-80`), or the CSS that [the migrate plugin](./migrate.md) generates for it |
| `list_components` | Finds OmniaUI components (modal, tabs …) and blocks (pricing, hero, dashboard …) by name or description |
| `get_component` | The reference HTML of one component or block, the packages it needs, and `npx omniaui add` for HTML, React, Vue, Blade or Blood. With `format: "blood"` it returns the example as Blood code |
| `get_component_api` | The props, events, v-model and slots of one OmniaUI component for React, Vue and Blade, from the API of this version. Blade also lists the views of the component folder as parts, each with its own props (`x-oc::toast.container` with `popover`). Takes the docs name or a code name (`OcAccordionItem`, `x-oc::accordion`, `x-oc::toast.container`); `framework` for one flavour |
| `search_docs`, `read_docs` | Find pages and sections of the OmniaCSS and OmniaUI docs, and read one as text with its code examples |
| `read_docs_md` | Reads one OmniaCSS, OmniaUI or blocks docs page as Markdown from the docs bundled with the server (this version, offline). Without a path it lists the pages; paths outside the docs are refused |

### Blood examples (experimental)

`get_component` with `format: "blood"` returns a component or block as Blood code, together with the command that prepares its icons. Blood is pre-alpha and can change with every release. See [OmniaUI in Blood](https://omniaui.eu/ui/frameworks-blood), and [report a problem on GitHub](https://github.com/Birdycom/OmniaUI/issues).

## In practice

Ask for a component and tell the assistant to use the tools:

```text
Build a pricing card with OmniaCSS, two columns from cq-md up.
Check every class with the omniacss tools before you use it.
```

This is what `lookup_classes` returns for one class:

```json
{
  "token": "cq-md:grid-cols-2",
  "known": true,
  "kind": "utility",
  "css": "@container (min-width: 28rem) {\n  .cq-md\\:grid-cols-2 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}"
}
```

Moving a Tailwind project? Let the assistant run `convert_tailwind` on the classes, or use [@birdycom/omniacss-migrate](./migrate.md) for the whole project.

## In your own code

The same lookups without MCP, for scripts and build checks.

```js
import { load } from "@birdycom/omniacss-mcp/knowledge";

const kb = await load();
kb.lookup(["p-1", "md:flx"]);
// [{ token: "p-1", known: true, css: ".p-1 { padding: 1rem; … }" },
//  { token: "md:flx", known: false, hint: 'Unknown utility "flx", did you mean "md:flex"?' }]
```
