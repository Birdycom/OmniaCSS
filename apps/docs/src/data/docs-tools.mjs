// File: apps/docs/src/data/docs-tools.mjs
// The interactive drawing at the top of the docs pages about one value (lib/docs-parts.mjs builds it, js/oc-docs-tool.js runs it).
//   groups  the rows of buttons: [label, [[button text, class], …]]; "" = no class
//   join    two groups that form one class: side "p" + size "2" = p-2
//   stage   the drawing; the element with data-dt-target gets the classes
//   what    the sentence under the heading, for pages whose text has none
//   mark    "pad" | "mar": every side carries its value, inside the hatched band or next to it when the band is too narrow
//   start   the buttons that are on at first (default: the first of each group)
// The build stops when a class does not exist (docs-parts.mjs).
// Map: helpers -> stages -> TOOLS per folder

const same = (prefix, names) => names.split(" ").map((n) => [n, `${prefix}${n}`]);
const plain = (names) => same("", names);
const items = (...texts) => texts.map((t, i) => `<div class="dt-item dt-item--${i + 1}">${t}</div>`).join("");
const area = (classes, inner, extra = "") => `<div class="dt-area ${extra} ${classes}" data-dt-target>${inner}</div>`;
const text = "<p class=\"dt-text\" data-dt-target>Every page starts with a grid and a good line of text.</p>";
const paragraph = "<p class=\"dt-text dt-text--long\" data-dt-target>Good text is easy to read. The lines are not too long, the space between them is calm, and the eye finds the next line without searching.</p>";
const box = "<div class=\"dt-el dt-el--box\" data-dt-target>element</div>";
const three = items("1", "2", "3");
const sizes = items("small", "a larger<br>item", "item");
const STEPS = "0 0.5 1 1.5 2 3 4";

export const TOOLS = {
  // Spacing
  "spacing/padding": {
    join: true, mark: "pad", start: ["p", "2"],
    groups: [["Side", [["all · p", "p"], ["left + right · ph", "ph"], ["top + bottom · pv", "pv"], ["top · pt", "pt"], ["right · pr", "pr"], ["bottom · pb", "pb"], ["left · pl", "pl"]]], ["Size", plain(STEPS)]],
    legend: [["pad", "padding (inside the border)"], ["el", "content"]],
    stage: "<div class=\"dt-pad\" data-dt-target><div class=\"dt-el\">content</div></div>",
  },
  "spacing/margin": {
    join: true, mark: "mar", start: ["m", "2"],
    groups: [["Side", [["all · m", "m"], ["left + right · mh", "mh"], ["top + bottom · mv", "mv"], ["top · mt", "mt"], ["right · mr", "mr"], ["bottom · mb", "mb"], ["left · ml", "ml"]]], ["Size", plain(STEPS)]],
    legend: [["mar", "margin (outside the element)"], ["el", "the element"]],
    stage: "<div class=\"dt-mar\"><div class=\"dt-el\" data-dt-target>element</div></div>",
  },
  // Alignment
  "alignment/align-items": { groups: [["Value", same("align-items-", "start center end stretch baseline")]], legend: [["gap", "empty space"], ["el", "items"]], stage: area("flex gap-0.5", sizes) },
  "alignment/align-content": { groups: [["Value", same("align-", "start center end between around evenly stretch")]], legend: [["gap", "empty space"], ["el", "items"]], stage: area("flex flex-wrap gap-0.5", items("1", "2", "3", "4", "5"), "dt-area--wide-items dt-area--tall") },
  "alignment/align-self": { groups: [["Value", same("align-self-", "auto start center end stretch baseline")]], legend: [["gap", "empty space"], ["el", "item 2 has the class"]], stage: `<div class="dt-area flex gap-0.5 align-items-start">${items("1")}<div class="dt-item dt-item--on" data-dt-target>2</div>${items("3")}</div>` },
  "alignment/justify-content": { groups: [["Value", same("justify-", "start center end between around evenly")]], legend: [["gap", "empty space"], ["el", "items"]], stage: area("flex gap-0.5 align-items-center", three) },
  "alignment/justify-items": { groups: [["Value", same("justify-items-", "start center end stretch")]], legend: [["gap", "the cells of the grid"], ["el", "items"]], stage: area("grid grid-cols-3 gap-0.5 align-items-center", three, "dt-area--cells") },
  "alignment/justify-self": { groups: [["Value", same("justify-self-", "auto start center end stretch")]], legend: [["gap", "the cells of the grid"], ["el", "item 2 has the class"]], stage: `<div class="dt-area dt-area--cells grid grid-cols-3 gap-0.5 align-items-center justify-items-center">${items("1")}<div class="dt-item dt-item--on" data-dt-target>2</div>${items("3")}</div>` },
  "alignment/place-content": { groups: [["Value", same("place-", "start center end between around evenly")]], legend: [["gap", "empty space"], ["el", "items"]], stage: area("grid grid-cols-auto gap-0.5", items("1", "2", "3", "4"), "dt-area--two dt-area--tall") },
  "alignment/place-items": { groups: [["Value", same("place-items-", "start center end stretch")]], legend: [["gap", "the cells of the grid"], ["el", "items"]], stage: area("grid grid-cols-3 gap-0.5", three, "dt-area--cells") },
  "alignment/place-self": { groups: [["Value", same("place-self-", "auto start center end stretch")]], legend: [["gap", "the cells of the grid"], ["el", "item 2 has the class"]], stage: `<div class="dt-area dt-area--cells grid grid-cols-3 gap-0.5 place-items-center">${items("1")}<div class="dt-item dt-item--on" data-dt-target>2</div>${items("3")}</div>` },
  // Flex and grid
  "flex-grid/gap": { join: true, start: ["gap", "1"], groups: [["Side", [["both · gap", "gap"], ["columns · gap-x", "gap-x"], ["rows · gap-y", "gap-y"]]], ["Size", plain(STEPS)]], legend: [["gap", "gap (between the items)"], ["el", "items"]], stage: area("grid grid-cols-3", items("1", "2", "3", "4", "5", "6"), "dt-area--fit") },
  "flex-grid/direction": { groups: [["Direction", plain("flex-row flex-row-reverse flex-col flex-col-reverse")]], legend: [["gap", "empty space"], ["el", "items"]], stage: area("flex gap-0.5", three) },
  "flex-grid/wrap": { groups: [["Wrap", plain("flex-nowrap flex-wrap flex-wrap-reverse")]], legend: [["gap", "empty space"], ["el", "items of 7rem"]], stage: area("flex gap-0.5", items("1", "2", "3", "4", "5"), "dt-area--wide-items") },
  "flex-grid/grow-shrink": { groups: [["Item 2", [["no class", ""], ["flex-grow", "flex-grow"], ["flex-grow-0", "flex-grow-0"], ["flex-shrink-0", "flex-shrink-0"]]]], start: ["flex-grow"], legend: [["gap", "empty space"], ["el", "item 2 has the class"]], stage: `<div class="dt-area flex gap-0.5 align-items-center">${items("1")}<div class="dt-item dt-item--on" data-dt-target>2</div>${items("3")}</div>` },
  "flex-grid/basis": { groups: [["Item 2", same("basis-", "auto 0 4 6 8 10 full")]], start: ["basis-8"], legend: [["gap", "empty space"], ["el", "item 2 has the class"]], stage: `<div class="dt-area flex gap-0.5 align-items-center">${items("1")}<div class="dt-item dt-item--on" data-dt-target>2</div>${items("3")}</div>` },
  "flex-grid/grid-cols": { groups: [["Columns", same("grid-cols-", "1 2 3 4 5 6")]], start: ["grid-cols-3"], legend: [["el", "items"]], stage: area("grid gap-0.5", items("1", "2", "3", "4", "5", "6"), "dt-area--fit") },
  "flex-grid/grid-rows": { what: "<code>.grid-rows-{n}</code> divides the grid into that many rows of equal height. Together with <code>.grid-flow-col</code> the items fill the grid column by column.", groups: [["Rows", same("grid-rows-", "1 2 3 4")]], start: ["grid-rows-2"], legend: [["el", "items, filled column by column"]], stage: area("grid grid-flow-col gap-0.5", items("1", "2", "3", "4", "5", "6"), "dt-area--fit") },
  "flex-grid/grid-col-span": { groups: [["Item 1", same("col-span-", "1 2 3 4 full")]], start: ["col-span-2"], legend: [["gap", "empty cells"], ["el", "item 1 has the class"]], stage: `<div class="dt-area dt-area--fit grid grid-cols-4 gap-0.5"><div class="dt-item dt-item--on" data-dt-target>1</div>${items("2", "3", "4", "5")}</div>` },
  "flex-grid/grid-flow": { groups: [["Flow", same("grid-flow-", "row col dense")]], legend: [["gap", "empty cells"], ["el", "items"]], stage: area("grid grid-cols-3 grid-rows-3 gap-0.5", `<div class="dt-item">1</div><div class="dt-item col-span-3">2</div>${items("3", "4", "5")}`, "dt-area--fit") },
  // Sizing
  "sizing/width": { measure: true, groups: [["Width", same("w-", "auto fit min 5 10 perc-1/2 full")]], start: ["w-10"], legend: [["gap", "the container"], ["el", "the element"]], stage: "<div class=\"dt-area dt-area--block\"><div class=\"dt-el\" data-dt-target>the element</div></div>" },
  "sizing/height": { measure: true, groups: [["Height", same("h-", "auto 2 4 6 8 perc-1/2 full")]], start: ["h-6"], legend: [["gap", "the container, 12rem high"], ["el", "the element"]], stage: "<div class=\"dt-area dt-area--block\"><div class=\"dt-el\" data-dt-target>the element</div></div>" },
  "sizing/min-max-width": { measure: true, groups: [["Width", [["no class", ""], ["min-w-10", "min-w-10"], ["min-w-full", "min-w-full"], ["max-w-fit", "max-w-fit"], ["max-w-3xs", "max-w-3xs"], ["max-w-xs", "max-w-xs"], ["max-w-full", "max-w-full"]]]], start: ["max-w-3xs"], legend: [["gap", "the container"], ["el", "the element"]], stage: "<div class=\"dt-area dt-area--block\"><div class=\"dt-el\" data-dt-target>A line of text that is long enough to wrap when the element is not allowed to become wider.</div></div>" },
  "sizing/min-max-height": { measure: true, groups: [["Height", [["no class", ""], ["min-h-6", "min-h-6"], ["min-h-8", "min-h-8"], ["min-h-full", "min-h-full"], ["max-h-4", "max-h-4"], ["max-h-8", "max-h-8"]]]], start: ["min-h-8"], legend: [["gap", "the container, 12rem high"], ["el", "the element"]], stage: "<div class=\"dt-area dt-area--block\"><div class=\"dt-el overflow-hidden\" data-dt-target>the element</div></div>" },
  "sizing/size-icon": { measure: true, groups: [["Size", same("size-", "1 1.5 2 3 4 5 6")]], start: ["size-3"], stage: "<svg class=\"dt-icon\" data-dt-target viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z\"/></svg>" },
  "sizing/aspect": { measure: true, groups: [["Ratio", same("aspect-", "1 2 3 4 16 21")]], start: ["aspect-16"], stage: "<div class=\"dt-el dt-el--ratio\" data-dt-target>element</div>" },
  // Borders and outlines
  "borders/border-width": { groups: [["Width", plain("border border-1 border-2 border-3 border-4 border-6 border-8")]], start: ["border-2"], stage: "<div class=\"dt-el dt-el--line border-solid\" data-dt-target>element</div>" },
  "borders/border-style": { groups: [["Style", same("border-", "solid dashed dotted double groove ridge none")]], stage: "<div class=\"dt-el dt-el--line border-3\" data-dt-target>element</div>" },
  "borders/border-radius": { groups: [["Radius", same("round-", "none 2 4 6 8 10 12 full")]], start: ["round-6"], stage: box },
  "borders/corner-shape": { groups: [["Shape", same("corner-", "round scoop bevel notch square squircle")]], start: ["corner-bevel"], stage: "<div class=\"dt-el dt-el--box round-12\" data-dt-target>element</div>" },
  "borders/outline-width": { groups: [["Width", same("outline-", "1 2 3 4 6 8")]], start: ["outline-2"], stage: "<div class=\"dt-el dt-el--line outline-solid\" data-dt-target>element</div>" },
  "borders/outline-style": { groups: [["Style", same("outline-", "solid dashed dotted double groove ridge")]], stage: "<div class=\"dt-el dt-el--line outline-3\" data-dt-target>element</div>" },
  "borders/outline-offset": { groups: [["Offset", same("outline-offset-", "none 1 2 4 6 8 10")]], start: ["outline-offset-4"], stage: "<div class=\"dt-el dt-el--line outline-solid outline-1\" data-dt-target>element</div>" },
  // Effects
  "effects/opacity": { groups: [["Opacity", same("opacity-", "0 10 25 50 75 90 100")]], start: ["opacity-50"], stage: `<div class="dt-check">${box}</div>` },
  "effects/shadows": { what: "A shadow lifts an element from the page. The larger the class, the higher the element seems to float.", groups: [["Shadow", plain("shadow-none shadow-sm shadow shadow-md shadow-lg shadow-xl shadow-2xl")]], start: ["shadow-lg"], stage: "<div class=\"dt-el dt-el--card\" data-dt-target>element</div>" },
  "effects/filters": { groups: [["Blur", plain("blur-none blur-sm blur blur-md blur-lg")]], start: ["blur-sm"], stage: box },
  "effects/blend": { groups: [["Mode", same("mix-blend-", "normal multiply screen overlay darken lighten difference")]], start: ["mix-blend-multiply"], stage: "<div class=\"dt-blend\"><div class=\"dt-blend__top\" data-dt-target></div></div>" },
  "effects/transforms": { groups: [["Scale", [["none", ""], ...same("scale-", "50 75 110 125")]], ["Rotate", [["none", ""], ...same("rotate-", "45 90 180")]]], start: ["scale-75", ""], stage: `<div class="dt-ghost">${box}</div>` },
  // Position and flow
  "position/inset": { what: "<code>inset</code> is the distance between a positioned element and the edges of its container. Pick one side, or all four at once.", groups: [["Inset", [["inset-0", "inset-0"], ["inset-1", "inset-1"], ["inset-2", "inset-2"], ["top-1", "top-1"], ["right-1", "right-1"], ["bottom-1", "bottom-1"], ["left-1", "left-1"]]]], start: ["inset-1"], legend: [["gap", "the relative container"], ["el", "the absolute element"]], stage: "<div class=\"dt-area dt-area--block relative\"><div class=\"dt-el absolute\" data-dt-target>element</div></div>" },
  "position/types": { what: "<code>position</code> decides whether an element stays in the flow of the page, and what <code>top</code>, <code>right</code>, <code>bottom</code> and <code>left</code> measure from.", groups: [["Position", plain("static relative absolute")]], legend: [["gap", "the relative container"], ["el", "item 2 has the class, with top-1 and left-1"]], stage: `<div class="dt-area dt-area--block relative">${items("1")}<div class="dt-item dt-item--on top-1 left-1" data-dt-target>2</div>${items("3")}</div>` },
  "position/z-index": { what: "<code>z-index</code> decides which of two overlapping elements is on top: the higher number wins.", groups: [["Box 1", same("z-", "auto 0 10 20 30")]], legend: [["el", "box 1 has the class, box 2 has z-10"]], stage: "<div class=\"dt-stack\"><div class=\"dt-item dt-item--on\" data-dt-target>1</div><div class=\"dt-item z-10\">2</div></div>" },
  "layout/overflow": { groups: [["Overflow", same("overflow-", "visible hidden clip auto scroll")]], start: ["overflow-hidden"], legend: [["el", "the box"]], stage: "<div class=\"dt-over\" data-dt-target tabindex=\"0\"><p>This text is longer than its box. The class decides what happens to the part that does not fit: it can stay visible, be cut off, or scroll inside the box.</p></div>" },
  "layout/box-sizing": { measure: true, groups: [["Sizing", plain("box-border box-content")]], legend: [["pad", "padding 1.5rem"], ["el", "content"]], stage: "<div class=\"dt-pad p-1.5 w-10\" data-dt-target><div class=\"dt-el\">content</div></div>" },
  "columns/index": { groups: [["Columns", same("cols-", "1 2 3 4")]], start: ["cols-2"], stage: "<p class=\"dt-text dt-text--long dt-text--wide\" data-dt-target>The browser divides one text over the columns and keeps them equally tall. You write a single paragraph: it flows from the bottom of a column to the top of the next one, the way a newspaper does. On a small screen, use fewer columns so that every line stays long enough to read.</p>" },
  "images/index": { what: "<code>object-fit</code> decides how an image fills a box with another shape: keep all of it, cut it off, or stretch it.", groups: [["Fit", same("object-", "contain cover fill none scale-down")]], start: ["object-cover"], legend: [["gap", "the box of the image"]], stage: "<img class=\"dt-image\" data-dt-target src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 160' preserveAspectRatio='none'%3E%3Cpath fill='%23bfe3f7' d='M0 0h320v160H0z'/%3E%3Ccircle cx='235' cy='45' r='24' fill='%23f6b73c'/%3E%3Cpath fill='%234c9a5b' d='M0 160V110l80-50 90 60 60-35 90 55v20z'/%3E%3C/svg%3E\" width=\"320\" height=\"160\" alt=\"Drawing of a sun above two hills\">" },
  "writing-modes/index": { what: "The writing mode sets the direction of the lines: from left to right, or from top to bottom as in Japanese or on a narrow label.", groups: [["Direction", same("write-", "horizontal vertical-rl vertical-lr sideways-rl sideways-lr")]], start: ["write-vertical-rl"], stage: "<p class=\"dt-text dt-text--box\" data-dt-target>Text can run in every direction.</p>" },
  "shapes/index": { groups: [["Shape", same("clip-", "none circle ellipse polygon-triangle polygon-diamond polygon-hexagon")]], start: ["clip-polygon-hexagon"], stage: `<div class="dt-ghost">${box}</div>` },
  "gradients/index": { groups: [["Direction", same("bg-linear-to-", "t tr r br b bl l tl")]], start: ["bg-linear-to-r"], stage: "<div class=\"dt-el dt-el--box from-indigo to-skycyan\" data-dt-target>element</div>" },
  // Tables and lists
  "tables/border-spacing": { groups: [["Spacing", same("border-spacing-", "0 0.2 0.5 1 2")]], start: ["border-spacing-0.5"], legend: [["gap", "space between the cells"], ["el", "cells"]], stage: "<table class=\"dt-table border-separate\" data-dt-target><tbody><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></tbody></table>" },
  "tables/border-collapse": { groups: [["Borders", plain("border-collapse border-separate")]], stage: "<table class=\"dt-table dt-table--lines\" data-dt-target><tbody><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></tbody></table>" },
  "tables/caption-side": { groups: [["Caption", plain("caption-top caption-bottom")]], stage: "<table class=\"dt-table dt-table--lines border-collapse\"><caption data-dt-target>The caption</caption><tbody><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></tbody></table>" },
  "tables/layout": { groups: [["Layout", plain("table-auto table-fixed")]], stage: "<table class=\"dt-table dt-table--lines dt-table--full border-collapse\" data-dt-target><tbody><tr><td>A cell with much more text than the others</td><td>2</td><td>3</td></tr></tbody></table>" },
  "lists/index": { what: "The class sets the marker in front of every item: a dot, a square, a number, a letter, or nothing.", groups: [["Marker", same("list-", "none disc circle square decimal l-alpha u-roman")]], start: ["list-decimal"], stage: "<ul class=\"dt-list\" data-dt-target><li>First item</li><li>Second item</li><li>Third item</li></ul>" },
  // Typography
  "typography/font-size": { what: "The number is the size in rem: <code>.font-2</code> is 2rem, twice the normal text size.", groups: [["Size", same("font-", "0.8 1 1.2 1.5 2 3 4")]], start: ["font-2"], stage: "<p class=\"dt-text\" data-dt-target>Good text</p>" },
  "typography/font-weight": { what: "The weight is how thick the letters are, from 100 (thin) to 900 (black). Normal text is 400, bold is 700.", groups: [["Weight", same("font-", "thin light normal medium semibold bold black")]], start: ["font-bold"], stage: text },
  "typography/font-style": { what: "Sets text upright or slanted. <code>italic</code> uses the drawn italic letters of the font; <code>oblique</code> slants the normal ones.", groups: [["Style", same("font-", "normal italic oblique")]], start: ["font-italic"], stage: text },
  "typography/letter-spacing": { what: "Adds or removes space between all letters. The value is in <code>em</code>, so it grows with the text.", groups: [["Spacing", same("letterspacing-", "4 2 normal 8 7 5 9")]], start: ["letterspacing-5"], stage: text },
  "typography/line-height": { what: "The height of one line of text, and so the space between the lines. A number without a unit is a multiple of the font size.", groups: [["Height", same("lineheight-", "none tight snug normal relaxed loose")]], start: ["lineheight-relaxed"], stage: paragraph },
  "typography/text-align": { what: "Places the lines of a text inside its box: left, centered, right, or stretched to both edges.", groups: [["Align", same("text-", "left center right justify")]], start: ["text-center"], stage: paragraph },
  "typography/text-decoration": { what: "Draws a line under, over or through the text. A second class sets the style of that line.", groups: [["Line", plain("underline overline line-through")], ["Style", [["solid", ""], ...same("decoration-", "dashed dotted wavy double")]]], stage: text },
  "typography/text-transform": { what: "Changes how the letters are shown, in capitals or small letters. The text in the HTML stays the same.", groups: [["Case", plain("normal-case uppercase lowercase capitalize")]], start: ["uppercase"], stage: text },
};
