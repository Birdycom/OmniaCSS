// File: public/js/oc-docs-tool.js
// The interactive drawing at the top of a docs page (lib/docs-parts.mjs): a button sets a class on the drawing; the value,
// the measured size and the CSS of that class follow. The classes and their CSS come from the page itself (JSON).
// Map: start -> helpers -> marks -> draw -> buttons, copy
for (const root of document.querySelectorAll("[data-oc-docs-tool]")) {
  const { join, mark, css } = JSON.parse(root.querySelector("[data-dt-data]").textContent);
  const target = root.querySelector("[data-dt-target]");
  const $ = (name) => root.querySelector(`[data-dt-${name}]`);
  const groups = [...root.querySelectorAll(".ocp-chips")];
  let on = [];

  const picked = () => {
    const values = groups.map((g) => g.querySelector('[aria-pressed="true"]').dataset.value);
    return (join ? [values.join("-")] : values).filter(Boolean);
  };
  const part = (className, textContent) => Object.assign(document.createElement("span"), { className, textContent });
  // "2rem" -> " = 32px"; only for one plain rem value.
  const pixels = (value) => { const n = value.match(/^(-?[\d.]+)rem$/); return n && Number(n[1]) ? `${Number(n[1]) * 16}px` : ""; };
  const short = (value) => (value === "0rem" ? "0" : value);

  // Padding and margin: every side that has the value shows it, in the band when it fits, else next to it.
  function marks(rules) {
    const sides = Object.fromEntries(rules.flatMap(([prop, value]) => { const side = prop.match(/-(top|right|bottom|left)$/)?.[1]; return (side ? [side] : ["top", "right", "bottom", "left"]).map((s) => [s, value]); }));
    for (const el of root.querySelectorAll("[data-dt-mark]")) {
      const side = el.dataset.dtMark, value = sides[side] ?? "0", n = parseFloat(value), upright = side === "left" || side === "right";
      el.hidden = !n;
      el.classList.toggle("is-out", n < (upright ? 3 : 1.5));
      el.style.setProperty("--m", value);
      el.firstElementChild.textContent = value;
    }
  }

  function draw() {
    target.classList.remove(...on);
    on = picked();
    target.classList.add(...on);
    const rules = on.flatMap((name) => css[name]);
    if (mark) marks(rules);
    // A long value (a shadow, a gradient) only stands in the code.
    $("value").hidden = rules.some(([, value]) => value.length > 60);
    $("value").replaceChildren(...(rules.length ? rules.flatMap(([prop, value], i) => [`${i ? " · " : ""}${prop}: `, part("dt-n", short(value)), pixels(value) ? ` (${pixels(value)})` : ""]) : ["no class"]));
    $("code").replaceChildren(...(on.length ? on.flatMap((name, i) => [
      part("dt-c", `${i ? "\n\n" : ""}.${name.replace(/[./]/g, "\\$&")}`), " {\n",
      ...css[name].flatMap(([prop, value]) => [`  ${prop}: `, part("dt-n", short(value)), `;${pixels(value) ? ` /* ${pixels(value)} */` : ""}\n`]), "}",
    ]) : ["/* no class: the default of the browser */"]));
    $("copy").disabled = !on.length;
  }

  if ($("size")) new ResizeObserver(() => { $("size").textContent = `measured here: ${Math.round(target.offsetWidth ?? target.getBoundingClientRect().width)} × ${Math.round(target.offsetHeight ?? target.getBoundingClientRect().height)} px`; }).observe(target, { box: "border-box" });

  root.addEventListener("click", async (e) => {
    const chip = e.target.closest("[data-dt-group]");
    if (chip) {
      for (const c of chip.parentElement.children) c.setAttribute("aria-pressed", String(c === chip));
      draw();
      return;
    }
    const copy = e.target.closest("[data-dt-copy]");
    if (!copy) return;
    try { await navigator.clipboard.writeText(on.join(" ")); copy.textContent = "Copied"; } catch { copy.textContent = "Select it"; }
    setTimeout(() => { copy.textContent = "Copy class"; }, 1500);
  });
  draw();
}
