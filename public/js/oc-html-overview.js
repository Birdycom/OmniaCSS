// File: public/js/oc-html-overview.js
// /html/index.html: the buttons above the overview show every feature, the ones that work in every browser, or the ones
// that do not yet. The numbers are counted from the table.
const rows = [...document.querySelectorAll("#hx tr[data-support]")];
const chips = [...document.querySelectorAll("[data-hx]")];
const fits = { all: () => true, "all-browsers": (r) => r.dataset.support === "all", some: (r) => r.dataset.support === "some" };
for (const chip of chips) {
  chip.querySelector("i").textContent = rows.filter(fits[chip.dataset.hx]).length;
  chip.addEventListener("click", () => {
    for (const c of chips) c.setAttribute("aria-pressed", String(c === chip));
    for (const row of rows) row.hidden = !fits[chip.dataset.hx](row);
  });
}
