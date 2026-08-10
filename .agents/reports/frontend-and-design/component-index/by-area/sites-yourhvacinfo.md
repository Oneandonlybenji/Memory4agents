# Component index — `sites/yourhvacinfo`

_1 source files across 1 bucket(s); 1 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0116 -->

#### sites/yourhvacinfo/src/pages

### [...route]
- **Path:** `sites/yourhvacinfo/src/pages/[...route].astro`
- **Kind:** astro
- **Purpose:** Catch-all static-path route that renders pre-built page HTML; `getStaticPaths` maps every collected site page (from `collectPages()` in `../lib/site.mjs`) to a route param and injects its raw HTML string via `set:html`.
- **Props:** `{ html: string }` (passed via Astro `props` from `getStaticPaths`)
- **Variants/State:** — (one route per collected page; root page resolves to `undefined` param i.e. `/`)
- **Uses:** `collectPages` from `../lib/site.mjs`
