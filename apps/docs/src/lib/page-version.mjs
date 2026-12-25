// File: apps/docs/src/lib/page-version.mjs (same logic as OmniaUI scripts/lib/page-version.mjs)
// Which release brought a docs page, and which pages are new: shared by the sidebar (build-nav.mjs) and the
// overview galleries (build-galleries.mjs), so both mark the same pages.
// Map: introduced version (meta "since", else section header / title / first demo badge) -> versions named on the page
//      -> newest version named on any page (new = brought by it, updated = an older page with a part brought by it)

/** "0.12.6": "since" in the oc-page meta (line 1), else the version badge in the Demo header, else the badge in the
 *  page title (h1), else the badge of the first demo title (demo-1); "" when none has one.
 *  A badge further down (a new variant of an older component) does not make the page new. An older page whose first
 *  demo got a badge (new code tabs, a new prop) sets "since" to the release that brought it, so it stays "updated". */
export function introducedIn(src) {
  const meta = src.match(/^<!--oc-page .*?"since"\s*:\s*"(\d+\.\d+\.\d+)"/);
  if (meta) return meta[1];
  const m = src.match(/oc-section-header__badge-version oc-badge-version">v(\d+\.\d+\.\d+)</)
    || src.match(/class="oc-hero-title">[^<]*<span class="oc-badge-version">v(\d+\.\d+\.\d+)</)
    || src.match(/id="demo-1">[^<]*<span class="oc-badge-version">v(\d+\.\d+\.\d+)</);
  return m ? m[1] : "";
}

/** Every version a badge on the page names ("0.12.6" for a new demo of an older component), and "updated" in the meta
 *  (line 1): a page that changed without a new class or demo. */
export function versionsOn(src) {
  const updated = src.match(/^<!--oc-page .*?"updated"\s*:\s*"(\d+\.\d+\.\d+)"/);
  return [...src.matchAll(/oc-badge-version">v(\d+\.\d+\.\d+)</g)].map((m) => m[1]).concat(updated ? updated[1] : []);
}

/** "new" when the newest release brought the page, "updated" when it added something to an older page, else "". */
export function freshness(src, newest) {
  if (!newest) return "";
  if (introducedIn(src) === newest) return "new";
  return versionsOn(src).includes(newest) ? "updated" : "";
}

const parts = (v) => v.split(".").map(Number);
/** Compare two "x.y.z" versions (sort order). */
export const byVersion = (a, b) => { const [x, y] = [parts(a), parts(b)]; return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };

/** The newest version in the list ("" for none): pages brought by it are "new", so the badge moves on by itself. */
export const newestVersion = (versions) => versions.filter(Boolean).sort(byVersion).at(-1) || "";

/** The newest version any page names, also in a badge further down: a release that only adds demos to older pages
 *  (0.15.0) still becomes the newest, so those pages show "updated" instead of the previous release staying "new". */
export const newestOnPages = (sources) => newestVersion(sources.flatMap(versionsOn));
