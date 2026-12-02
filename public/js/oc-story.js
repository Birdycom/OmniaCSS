// File: public/js/oc-story.js
// Screenshots of version 0.1.0 on the home and /story.html (partials/story-2022.html): the thumbnails open the OmniaUI
// lightbox with command="show-modal" (no script needed); this only shows the clicked shot first and lets prev / next
// scroll without changing the address.
document.addEventListener("command", (e) => {
  const id = e.source?.dataset.ocLightboxSlide;
  if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" }));
}, true);
document.addEventListener("click", (e) => {
  const nav = e.target.closest?.("dialog.oc-lightbox a.oc-lightbox__nav");
  const slide = nav && document.getElementById(decodeURIComponent(nav.hash.slice(1)));
  if (!slide) return;
  e.preventDefault();
  slide.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest", inline: "center" });
});
