// File: apps/docs/test/no-style-attr.test.mjs
// Map: list of docs pages and partials that are free of style attributes -> fail on any style attribute in them, in
// the preview and in every code tab (literal or escaped: &lt;div style="…"&gt;)
// 0.18.0: layout and look come from OmniaCSS utilities or docs / component modifier classes, never from style="…".
// Allowed: a style attribute whose declarations are all data custom properties, and e-mail markup. The rule is the one
// of OmniaUI: style-data.mjs here is a copy of ../omniaUI/packages/ui/test/style-data.mjs (scripts/sync-omniaui.mjs
// refreshes it). Add a page here once it is cleaned up.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDataStyle, forbiddenStyles, DATA_PROPS, TOKEN_EXAMPLES } from "./style-data.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

export const STYLE_FREE = [
  "apps/docs/src/content/404.html",
  "apps/docs/src/content/docs/ai.html",
  "apps/docs/src/content/docs/code-syntax.html",
  "apps/docs/src/content/docs/css-catalog.html",
  "apps/docs/src/content/docs/editor.html",
  "apps/docs/src/content/docs/index.html",
  "apps/docs/src/content/docs/layout-module.html",
  "apps/docs/src/content/docs/migrate.html",
  "apps/docs/src/content/docs/scroll-snap/index.html",
  "apps/docs/src/content/docs/typography/font-usage.html",
  "apps/docs/src/content/docs/view-transitions/index.html",
  "apps/docs/src/content/legal/cookies.html",
  "apps/docs/src/content/legal/privacy.html",
  "apps/docs/src/content/legal/terms.html",
  "apps/docs/src/content/pages/colors.html",
  "apps/docs/src/content/pages/sizing.html",
  "apps/docs/src/content/pages/spacing.html",
  "apps/docs/src/content/release-notes.html",
  "apps/docs/src/content/story.html",
  "apps/docs/src/content/docs/alignment/align-content.html",
  "apps/docs/src/content/docs/alignment/align-items.html",
  "apps/docs/src/content/docs/alignment/align-self.html",
  "apps/docs/src/content/docs/alignment/index.html",
  "apps/docs/src/content/docs/alignment/justify-content.html",
  "apps/docs/src/content/docs/alignment/justify-items.html",
  "apps/docs/src/content/docs/alignment/justify-self.html",
  "apps/docs/src/content/docs/alignment/place-content.html",
  "apps/docs/src/content/docs/alignment/place-items.html",
  "apps/docs/src/content/docs/alignment/place-self.html",
  "apps/docs/src/content/docs/at-rules/index.html",
  "apps/docs/src/content/docs/borders/border-color.html",
  "apps/docs/src/content/docs/borders/border-radius.html",
  "apps/docs/src/content/docs/borders/border-style.html",
  "apps/docs/src/content/docs/borders/border-width.html",
  "apps/docs/src/content/docs/borders/corner-shape.html",
  "apps/docs/src/content/docs/borders/index.html",
  "apps/docs/src/content/docs/borders/outline-color.html",
  "apps/docs/src/content/docs/borders/outline-focus-ring.html",
  "apps/docs/src/content/docs/borders/outline-offset.html",
  "apps/docs/src/content/docs/borders/outline-style.html",
  "apps/docs/src/content/docs/borders/outline-width.html",
  "apps/docs/src/content/docs/borders/sides-images.html",
  "apps/docs/src/content/docs/code-syntax-theme.html",
  "apps/docs/src/content/docs/colors/examples.html",
  "apps/docs/src/content/docs/colors/index.html",
  "apps/docs/src/content/docs/columns/index.html",
  "apps/docs/src/content/docs/configuration.html",
  "apps/docs/src/content/docs/creative/index.html",
  "apps/docs/src/content/docs/effects/animation-properties.html",
  "apps/docs/src/content/docs/effects/animations.html",
  "apps/docs/src/content/docs/effects/index.html",
  "apps/docs/src/content/docs/effects/shadows.html",
  "apps/docs/src/content/docs/effects/transforms.html",
  "apps/docs/src/content/docs/effects/transitions.html",
  "apps/docs/src/content/docs/experimental-css/index.html",
  "apps/docs/src/content/docs/flex-grid/basis.html",
  "apps/docs/src/content/docs/flex-grid/direction.html",
  "apps/docs/src/content/docs/flex-grid/display.html",
  "apps/docs/src/content/docs/flex-grid/gap.html",
  "apps/docs/src/content/docs/flex-grid/grid-col-span.html",
  "apps/docs/src/content/docs/flex-grid/grid-cols.html",
  "apps/docs/src/content/docs/flex-grid/grid-flow.html",
  "apps/docs/src/content/docs/flex-grid/grid-rows.html",
  "apps/docs/src/content/docs/flex-grid/grow-shrink.html",
  "apps/docs/src/content/docs/flex-grid/index.html",
  "apps/docs/src/content/docs/flex-grid/wrap.html",
  "apps/docs/src/content/docs/fluid.html",
  "apps/docs/src/content/docs/fragmentation/index.html",
  "apps/docs/src/content/docs/generated-content/index.html",
  "apps/docs/src/content/docs/images/index.html",
  "apps/docs/src/content/docs/interactivity/cursor-selection.html",
  "apps/docs/src/content/docs/interactivity/forms.html",
  "apps/docs/src/content/docs/interactivity/index.html",
  "apps/docs/src/content/docs/interactivity/performance-a11y.html",
  "apps/docs/src/content/docs/interactivity/scrolling.html",
  "apps/docs/src/content/docs/layout/box-sizing.html",
  "apps/docs/src/content/docs/layout/display.html",
  "apps/docs/src/content/docs/layout/flow.html",
  "apps/docs/src/content/docs/layout/index.html",
  "apps/docs/src/content/docs/layout/overflow.html",
  "apps/docs/src/content/docs/lists/index.html",
  "apps/docs/src/content/docs/pagination/index.html",
  "apps/docs/src/content/docs/position/index.html",
  "apps/docs/src/content/docs/position/inset.html",
  "apps/docs/src/content/docs/position/types.html",
  "apps/docs/src/content/docs/position/z-index.html",
  "apps/docs/src/content/docs/scroll-animations/index.html",
  "apps/docs/src/content/docs/scrollbars/index.html",
  "apps/docs/src/content/docs/selectors/index.html",
  "apps/docs/src/content/docs/sizing/aspect.html",
  "apps/docs/src/content/docs/sizing/container.html",
  "apps/docs/src/content/docs/sizing/height.html",
  "apps/docs/src/content/docs/sizing/index.html",
  "apps/docs/src/content/docs/sizing/min-max-height.html",
  "apps/docs/src/content/docs/sizing/min-max-width.html",
  "apps/docs/src/content/docs/sizing/size-icon.html",
  "apps/docs/src/content/docs/sizing/width.html",
  "apps/docs/src/content/docs/spacing/index.html",
  "apps/docs/src/content/docs/spacing/margin.html",
  "apps/docs/src/content/docs/spacing/padding.html",
  "apps/docs/src/content/docs/starting-style/index.html",
  "apps/docs/src/content/docs/tables/border-collapse.html",
  "apps/docs/src/content/docs/tables/border-spacing.html",
  "apps/docs/src/content/docs/tables/caption-side.html",
  "apps/docs/src/content/docs/tables/display.html",
  "apps/docs/src/content/docs/tables/index.html",
  "apps/docs/src/content/docs/tables/layout.html",
  "apps/docs/src/content/docs/typography/advanced.html",
  "apps/docs/src/content/docs/typography/font-families.html",
  "apps/docs/src/content/docs/typography/font-family.html",
  "apps/docs/src/content/docs/typography/font-size.html",
  "apps/docs/src/content/docs/typography/font-style.html",
  "apps/docs/src/content/docs/typography/font-weight.html",
  "apps/docs/src/content/docs/typography/fonts.html",
  "apps/docs/src/content/docs/typography/index.html",
  "apps/docs/src/content/docs/typography/letter-spacing.html",
  "apps/docs/src/content/docs/typography/line-height.html",
  "apps/docs/src/content/docs/typography/text-align.html",
  "apps/docs/src/content/docs/typography/text-decoration.html",
  "apps/docs/src/content/docs/typography/text-transform.html",
  "apps/docs/src/content/docs/typography/variants.html",
  "apps/docs/src/content/docs/units/index.html",
  "apps/docs/src/content/docs/utilities.html",
  "apps/docs/src/content/docs/writing-modes/index.html",
  "apps/docs/src/content/index.html",
  "apps/docs/src/content/pages/position.html",
  "apps/docs/src/partials/story-2022.html",
  "apps/docs/src/partials/story-steps.html",
  "apps/docs/src/content/docs/svg/index.html",
  "apps/docs/src/content/docs/functions/index.html",
  "apps/docs/src/content/docs/anchor-positioning/index.html",
  "apps/docs/src/content/docs/colors/functions.html",
  "apps/docs/src/content/docs/colors/palettes.html",
  "apps/docs/src/content/docs/colors/system.html",
  "apps/docs/src/content/docs/container-queries/index.html",
  "apps/docs/src/content/docs/effects/blend.html",
  "apps/docs/src/content/docs/effects/filters.html",
  "apps/docs/src/content/docs/effects/opacity.html",
  "apps/docs/src/content/docs/gradients/index.html",
  "apps/docs/src/content/docs/layout/backgrounds.html",
  "apps/docs/src/content/docs/layout/extras.html",
  "apps/docs/src/content/docs/layout/layering.html",
  "apps/docs/src/content/docs/responsive.html",
  "apps/docs/src/content/docs/shapes/index.html",
  "apps/docs/src/content/docs/typography/modern.html",
  "apps/docs/src/content/docs/variables/index.html",
];

test("the shared rule is loaded: data custom properties may stay, layout may not", () => {
  assert.equal(isDataStyle('<i style="--oc-bar: 40%">', 3), true);
  assert.equal(isDataStyle('<i style="gap: 1rem">', 3), false);
  assert.ok(DATA_PROPS.has("--x") && !DATA_PROPS.has("--oc-card-gap"));
});

test("token examples of the docs: the listed count matches the code tabs, and nothing else in those files is exempt", () => {
  const own = TOKEN_EXAMPLES.filter((x) => x.file.startsWith("apps/docs/"));
  assert.ok(own.length > 0, "the docs have token examples");
  for (const x of own) assert.doesNotThrow(() => forbiddenStyles(x.file, fs.readFileSync(path.join(root, x.file), "utf8")), x.file);
});

for (const file of STYLE_FREE) {
  test(`no style attribute in ${file}`, () => {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing; update STYLE_FREE`);
    const hits = forbiddenStyles(file, fs.readFileSync(path.join(root, file), "utf8"));
    assert.deepEqual(hits, [], `style attributes found (use OmniaCSS utilities or a modifier class; only data custom properties may stay):\n${hits.join("\n")}`);
  });
}
