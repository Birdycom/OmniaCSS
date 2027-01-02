# Editor extension

Source: https://omniacss.eu/docs/editor (version 0.19.11)

OmniaCSS IntelliSense for VS Code and Cursor: autocomplete for every utility, variant and OmniaUI class, the generated CSS on hover, color swatches and linting with quick fixes.

[Install for VS Code](https://marketplace.visualstudio.com/items?itemName=Birdycom.omniacss-intellisense) [Install for Cursor (Open VSX)](https://open-vsx.org/extension/Birdycom/omniacss-intellisense)

## Install

Free, MIT licensed, same version number as `@birdycom/omniacss`. Updates arrive automatically.

- **VS Code:**[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Birdycom.omniacss-intellisense), or search for_OmniaCSS IntelliSense_in the Extensions view (CtrlShiftX).
- **Cursor, VSCodium, Windsurf:**[Open VSX](https://open-vsx.org/extension/Birdycom/omniacss-intellisense), the same search in the Extensions view.
- **Theme:**the extension pairs with[Birdycom Omnia Dark](https://marketplace.visualstudio.com/items?itemName=Birdycom.omnia-theme), Birdycom's dark theme for HTML, Blade, PHP and CSS (optional).
- **From a file:**build the`.vsix`from the[source](https://github.com/Birdycom/OmniaCSS/tree/main/packages/vscode)and install it with**Extensions: Install from VSIX…**

```shell
code --install-extension Birdycom.omniacss-intellisense     # VS Code
cursor --install-extension Birdycom.omniacss-intellisense   # Cursor
```

Nothing is needed in your project: no config file and no install. The extension ships the full OmniaCSS index and works in HTML, Blade, PHP, Vue, Svelte, Astro, JSX/TSX, Markdown, Twig and CSS files.

## Utilities, colors and hover

Suggestions for every utility and variant (`hover:`, `dark:`, `cq-md:`, `group-hover/card:`, `data-[state=open]:`, `paused:`, `picker:`, `state-[on]:`, `style-[--tone:warn]:` …). Color classes show their swatch, also for the RAL colors and their mix steps (`bg-ral3020-mix-20`), and the details panel shows the CSS the class generates.

![bg-ral30 lists the RAL 3000 colors and their mix steps with swatches and the color-mix() CSS](https://omniacss.eu/image/editor/autocomplete.webp)

Inside `var(` you get every Omnia token with its OKLCH value; the color picker snaps a class or token to the nearest Omnia color.

![var(--color-ral lists the RAL tokens with swatches, the OKLCH value and the hex fallback](https://omniacss.eu/image/editor/tokens.webp)

Hover a class to see its CSS exactly as the build writes it, variants included; rem values get a px comment.

![Hovering cq-md:grid-cols-2 shows @container (min-width: 28rem) with the grid-template-columns rule](https://omniacss.eu/image/editor/hover.webp)

## OmniaUI components and blocks

Component classes from [OmniaUI](https://omniaui.eu/ui/components) are in the same list: `oc-btn`, `oc-card`, `oc-tooltip__title`, `oc-block-…`.

![Typing oc-card lists the OmniaUI card classes; the details panel shows the .oc-card rule](https://omniacss.eu/image/editor/components.webp)

- Without anything installed you get the free OmniaUI classes of the version the extension was built with (handy with the CDN links or`@omniacss`in Laravel).
- When`@birdycom/omniaui`,`@birdycom/omniaui-blocks`or`@birdycom/omniaui-pro`is in your project's`node_modules`, the classes and CSS of**that installed version**are used. After`npm install`or an upgrade the list follows within a few seconds.
- OmniaUI Pro classes appear only in projects that have Pro installed.

## Recommended settings

Suggestions inside strings (class attributes) need `editor.quickSuggestions`; otherwise press Ctrl Space.

```json
// .vscode/settings.json
{
  "editor.quickSuggestions": { "strings": "on" },
  "omniacss.classFunctions": ["clsx", "cn", "cx", "cva", "classNames", "classnames", "@class", "myClasses"],
  "omniacss.lint.unknownClass": "ignore"
}
```

- `omniacss.classAttributes`and`omniacss.classFunctions`: where classes are read (`class`,`className`,`:class`,`@class`,`clsx()`,`cn()`… by default; add your own helpers to the list).
- `omniacss.lint.*`: unknown variants and utilities are warnings; plain unknown classes are off by default because projects have their own classes.
- `omniacss.rootFontSize`and`omniacss.showPixelEquivalents`: the px comments in hovers.
- Run**OmniaCSS: Show Output**to see which index and OmniaUI version are loaded.
