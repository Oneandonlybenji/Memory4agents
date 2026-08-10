# Strategy: Astro inventory → Creative-app landing pages

Companion to [`ASTRO_FILES_INDEX.md`](./ASTRO_FILES_INDEX.md). Goal: turn the 420-file Astro
inventory into a usable source for building landing pages in the **creative app**
(`apps/creative-app`), and improve the inventory/structure along the way.

All claims below were verified firsthand against the source (file paths cited), not inferred.

---

## 1. What the index actually shows (the real picture)

The 420 files are **not** 9 peer sites. They are three different kinds of thing:

| Bucket | Where | Count (approx) | Nature |
| --- | --- | --- | --- |
| **Standalone microsites** | `sites/{leadcarvan,bookwithbenji,oneandonlybenji,yourhvacinfo,yoursolarinfo}` | ~82 | Portable, self-contained Astro. Vendor their own CSS/components on purpose (`public/` is the nginx root — must NOT `@import design_system/**`). |
| **Niche templates** | `sites/wa-aas/templates/Template - *` | ~107 | 12 Figma-Make exports (HVAC, Solar, Electrician, …). Only **Solar** is converted to Astro (`astro:true`); the other 11 are still raw Vite+React (`status:"pending"`). Registry: `sites/wa-aas/templates/templates.manifest.json`. |
| **wa-aas product front-end** | `sites/wa-aas/src` | ~8 | Workspace app (imports `@wa-aas/*`), not a portable site. |
| **Stale duplicates** | `apps/customer-success-app/Active/*` | ~148 | Live-but-outdated copies, mid-migration to `sites/`. `sites/` is canonical. leadcarvan was repointed off Active on 2026-06-23. |
| **Accidental stray** | `sites/sites/wa-aas` | 47 | Untracked, created 2026-06-25, botched `cp`. Referenced by nothing. |

**Improvement implication:** the index is more useful as a *catalog of reusable
page/section patterns* than as a flat file list. The standalone sites + niche
templates are the real "landing page" source material; the Active tree and the
`sites/sites` stray are noise that should be removed so the source is unambiguous.

## 2. Current state of landing pages in the creative app (verified)

`apps/creative-app` (Next 16 / React 19) **already has a production-shaped landing-page builder**:

- Route `/creative/landing-pages/builder`, state in
  `features/landing-page-builder/components/builder/BuilderContext.tsx` — a
  multi-page model (`interface Page`, `pages: Page[]`, 25+ element types),
  undo/redo, responsive breakpoints, SEO, `saveProject()` persistence.
- Persistence: browser storage + Postgres (`creative_landing_page_projects`) via
  chat-gateway `/backend/creative/landing-page-projects/{recordKey}`.
- **An Astro→builder import path already exists** but is narrow:
  - `clientSuccessSites/htmlToBuilder.ts` — a zero-dep HTML parser that extracts
    **content only** (navbar, headings, paragraphs, buttons, images, footer) into
    **generic builder defaults**. It explicitly drops the site's CSS ("port the
    content, not the bespoke CSS"). Output is a **flat, single-page** element list.
  - `scripts/sync-client-success-sites.ts` — snapshots **only `dist/index.html`**
    (build output) for **4 hardcoded sites**, into committed `.generated.ts` modules.
  - `clientSuccessSites/registry.ts` surfaces those snapshots to an "Import a site" button.

### The gap (why you can't just "import the inventory")

The existing import is **home-page-only, build-output-dependent, lossy, and hardcoded
to 4 sites** — and it points at the **stale `apps/customer-success-app/Active/*`
tree, not canonical `sites/*`**. So today it yields ~4 rough, unstyled home-page
starting points. It is *not* a path from the 420-file inventory into the builder.
The honest framing: **import = a rough seed; the real work is extending it.**

## 3. Strategy — three tracks

### Track A — Hygiene (makes the source unambiguous; needs your authorization)
Not landing-page work, but it removes ambiguity from every downstream step.
- **`sites/sites/wa-aas`** — untracked accidental copy. Recommend deleting, but it is
  not git-recoverable and I did not create it → **flagged for you to confirm**, not auto-deleted.
- **Active vs `sites/` divergence** — repoint remaining deployments off
  `apps/customer-success-app/Active/*` and retire it (tracked migration, leadcarvan already done).
- **Repoint the sync script** `sync-client-success-sites.ts` from `Active/*` → canonical `sites/*`.

### Track B — Turn the index into a template catalog the builder can use
- Generate a machine-readable manifest from the inventory (site → pages → role),
  reconciled with `templates.manifest.json`, as the **template/section picker** source.
- Extend `htmlToBuilder` from single-page to **multi-page** (it already maps to a
  `pages: Page[]` model — the model supports it; the importer doesn't yet).
- Optionally raise import fidelity (carry section structure / key styles) so imported
  pages are editable *and* on-brand, not just generic defaults.

### Track C — Actually make landing pages in the creative app
Two complementary flows:
1. **Import-an-existing-site → editable project** (closes the loop the repo already started;
   see `data/your-solar-info-project-linkage.ts` for the linkage pattern: builder project
   ↔ live site URL ↔ source root).
2. **New page from a niche template** — seed a builder project from a `Template - *`
   (Solar is the converted reference) so a vertical lander starts on-brand.

## 4. Recommended first step (proof the loop closes)

Per scope discipline: ship the strategy **+ one worked end-to-end example**, not all 11
template conversions. Candidate first targets (pick one):

- **(a)** Repoint + extend the sync to canonical `sites/`, then import one site
  (e.g. `yoursolarinfo`) into an editable creative project — fixes the stale-source
  bug and proves import end-to-end.
- **(b)** Build one **new** landing page in the builder seeded from the Solar niche
  template — proves the "new page from template" flow.
- **(c)** Generate the Track-B template-catalog manifest from the index first — makes
  every later import/build pick from a real list.

## Verified source references
- `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/htmlToBuilder.ts`
- `apps/creative-app/scripts/sync-client-success-sites.ts` (4 sites, `dist/index.html`, points at `Active/*`)
- `apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx` (`Page`, `pages: Page[]`, `saveProject`)
- `apps/creative-app/src/app/data/your-solar-info-project-linkage.ts` (builder↔site linkage)
- `sites/wa-aas/templates/templates.manifest.json` (niche templates; only Solar `astro:true`)
- `.agents/reports/frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md`
