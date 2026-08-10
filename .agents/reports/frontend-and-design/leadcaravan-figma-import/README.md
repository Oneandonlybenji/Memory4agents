# Lead Caravan → Figma "Site - Dev" import

Goal: get the ~74 pre-login pages of the live Lead Caravan site into the Figma file
**Lead Caravan** (`GA0duvVohGBdQ36cKqR9bw`), on the page **"Site - Dev"** (`node 45:860`),
desktop (1440) and mobile (390).

## STATUS: DONE (2026-07-07) — screenshot frames, not editable

All **74 pre-login pages** are placed on **Site - Dev** as a labeled **6-col × 13-row grid**:
148 image frames (desktop + mobile per route) + 74 route title labels = 222 nodes. Every
frame carries a full-page screenshot fill at true page dimensions.

**How it was actually done** (the `generate_figma_design` editable path was NOT available on
this MCP connection):
1. Playwright captured all 74 live pages at 1440 + 390 widths, scroll-reveals forced
   (`capture.mjs` / `capture-lenient.mjs` for the 11 auth/checkout pages that never hit
   `networkidle`). 148 PNGs → `caps/`, dimensions in `caps/frames.json`.
2. `upload_assets(count=148)` → 148 upload URLs; `post-all.mjs` POSTed each PNG with a
   multipart filename = route slug (so each auto-created frame self-labels). Frames land on
   the first page ("Cover") at a default 400×300.
3. `use_figma` (5 frame chunks + 3 title chunks) reparented every frame onto Site-Dev,
   resized to true dimensions, positioned into the grid, renamed `"/route — desktop|mobile"`,
   and added the 74 titles.

**These are screenshot frames** (faithful images), not editable Figma layers. Editable
recreation was not achievable through the exposed tools (`use_figma` can't fetch external
images; `generate_figma_design` absent). See caveat below.

---

### (original planning notes)

## CORRECTION to earlier note: the write path exists and is repo-native

An earlier version of this doc said "nothing can write to Figma except a manually-run
plugin." That is **wrong for this repo's tooling.** Figma's official **html-to-design**
capture is exposed through the **Figma MCP** tool `generate_figma_design`, and the repo
already automates the browser half:

    scripts/tools/figma-capture-url.mjs

This drives a headless Chrome/Edge (CDP), injects Figma's capture script
(`https://mcp.figma.com/mcp/html-to-design/capture.js` → `window.figma.captureForDesign`),
serializes the live DOM, and POSTs it to the MCP capture endpoint. The MCP then materializes
**editable Figma layers** in the destination file/node. So site → Figma editable designs is
**automatable end-to-end from here** — no manual per-page plugin runs.

### Design system components (light + dark) — added 2026-07-07

Beyond the page screenshots, the site's **design system** was built into Site-Dev as real,
editable Figma objects (below the screenshot grid, ~y=68000):

- **Variables** — 2 collections:
  - `Lead Caravan Color` — 16 semantic tokens with **Light + Dark modes** (bg, surface,
    surface-soft/raised, field, foreground, muted, border, primary, primary-strong,
    primary-foreground, primary-soft(+strong), icon-border, danger, success). Values mirror
    `tokens.css` (Dark = black/red `#e50914`, Light = white/blue `#2563eb`). Scopes + WEB code
    syntax (`var(--lead-site-*)`) set on every variable.
  - `Lead Caravan Number` — 10 radius/spacing/size tokens.
- **20 components**, all fills/strokes/radius **bound to the variables** (161 bound paints,
  0 hardcoded). Sources live in the `DS / Masters` frame:
  - Atoms (9): Button/Primary, Button/Secondary, Eyebrow, Tag, Icon tile, Input field,
    Section heading, Card/Plan, Card/Proof.
  - Molecules (11): Nav header, Footer, Card/Tier, Card/Tier Featured, Card/Service, CTA band,
    FAQ item, Onboarding steps, Card/Metric, Card/Pipeline, Card/Checklist.
- **Two theme boards** — `Design System — Dark` and `Design System — Light`, each with the
  Color collection pinned to its mode, showing every component. Flipping the variable mode
  flips the whole set black/red ↔ white/blue.

Method: figma-generate-library workflow (variables before components, one component group per
`use_figma` call, variable bindings, sequential writes, screenshot validation). Core atoms
built first; the larger molecules (nav header, footer, pricing tiers, CTA band, FAQ, hero
visual cards, onboarding steps) added in a second pass. Not every one of the ~200 stylesheet
classes is componentized — the reusable atoms + composed molecules are.

## The one hard dependency
`generate_figma_design` is a **Figma MCP** tool (OAuth-backed). It is NOT available through the
REST personal-access token. So the Figma MCP must be authenticated first:
`/mcp` → "claude.ai Figma" → authorize. (The REST token still works for reads/renders.)

### Fidelity caveat (unchanged)
html-to-design output is **editable but messy** — deeply nested absolutely-positioned frames,
text that won't reflow, images as fills, gradients/SVG approximated. Fast and editable, but not
clean design-system Figma. Truly clean recreation is manual per-page work.

## Per-page flow (desktop + mobile)

1. Mint a capture id (Figma MCP):
   `generate_figma_design({ fileKey: "GA0duvVohGBdQ36cKqR9bw", nodeId: "45:860" })` → `<CAPTURE_ID>`
2. Run the capture, desktop:
   ```
   node scripts/tools/figma-capture-url.mjs \
     --file "https://www.figma.com/design/GA0duvVohGBdQ36cKqR9bw/Lead-Caravan?node-id=45-860" \
     --url  "https://leadcaravan.com/<route>" \
     --capture-id <CAPTURE_ID> \
     --viewport 1440x1200 --full-page --reveal-all --clean-root
   ```
3. Repeat at `--viewport 390x844` for mobile (mint a fresh capture id per frame).

`--reveal-all` forces `[data-reveal]` scroll-animated blocks visible before capture (Home's
service/positioning/proof cards need this). `--clean-root` strips capture-tool chrome.

## Import list
`import-manifest.csv` (route, url, http_status) — 74 in-scope pages (http 200). Excluded on
purpose: `/onboarding` (307, behind login), `/products` (404 on prod), and system routes
(`/404`, `/custom-hostname`, `/auth/callback`, `/checkout_test`, `/site-preview/[shareToken]`).

## Home page status (Figma → site direction)
`sites/leadcarvan/src/pages/index.astro` **already matches** the Figma Home design
(`22:2` desktop / `24:2` mobile): identical section order, copy, hero visual composition, and
exact rendered dimensions (1440×4201, 390×8076). No rebuild needed. Only the Home page is
designed in Figma; the other 73 pages have no Figma counterpart (which is why the capture
flow above — site → Figma — is the relevant automation, not Figma → site).
