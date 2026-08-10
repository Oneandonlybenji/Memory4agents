# Component index — `sites/yoursolarinfo`

_1 source files across 1 bucket(s); 1 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0117 -->

#### sites/yoursolarinfo/src/pages

### [...route]
- **Path:** `sites/yoursolarinfo/src/pages/[...route].astro`
- **Kind:** page-level
- **Purpose:** Catch-all Astro route that statically generates every site page from `collectPages()`, rendering each page's precomputed raw HTML string via `set:html`.
- **Props:** `none` (Astro page; consumes `Astro.props.html` set per static path)
- **Variants/State:** One static path per collected page; route param derived by trimming leading/trailing slashes.
- **Uses:** `collectPages` from `../lib/site.mjs`
