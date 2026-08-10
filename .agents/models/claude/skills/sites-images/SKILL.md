---
name: sites-images
description: >-
  Use to audit, optimize, and place provided raster photos in /sites with alt
  text, dimensions, licensing, and correct asset-slot wiring.
when_to_use: When asked to add, fill, populate, or swap real photographic/raster images on a standalone site under /sites, or to audit a site for empty/placeholder image slots and wire provided images into them. For drawing vector/SVG/icon/diagram/OG assets or animation, use sites-graphics.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(node *), Bash(npx *), Bash(ls *), Bash(rg *)
paths: "sites/**"
verified: 2026-06-23
---

# Populating images into the `/sites` standalone sites

This skill is for **filling image slots with provided raster photos** — the job
`sites-graphics` explicitly punts on ("Photographic heroes … cannot be drawn;
source a licensed photo or leave a labelled placeholder"). Here the image already
exists (the user supplies it); the work is **audit → place → optimize → wire →
alt → attribute → verify**.

Stay in your lane — defer to the siblings:

| For… | Use |
| --- | --- |
| Drawing SVG logos/icons/diagrams, OG images, canvas/CSS animation | **`sites-graphics`** |
| Which tokens/colors an asset uses, theme-awareness | **`sites-design-system`** |
| Caption / headline wording quality | **`copywriting`** |
| `og:image` / JSON-LD `image` meta wiring | **`sites-structured-data`** |

## The one rule — provided rasters live in `public/assets/sourced/`, edited in `public/`

> Photographic/raster images go in **`sites/<site>/public/assets/sourced/`** and are
> referenced by absolute **`/assets/sourced/<kebab-name>.<ext>`** paths. `public/` is the
> entire web root; the build copies `public/` → `dist/`. **Author in `public/`, never `dist/`.**

**Why `/assets/sourced/` specifically (registry sites):** `yoursolarinfo`'s render
gate `isRealAsset()` (`src/lib/site.mjs`) whitelists only `https?://` URLs, paths
containing `/assets/sourced/`, and three named hero/logo files. An image dropped
anywhere else (e.g. `/assets/images/`) makes `mediaSlot()` return `""` — the slot
**silently doesn't render**, no error, no broken-image icon. Put owned rasters in
`/assets/sourced/` even when they aren't "sourced" from a third party.

## First: which architecture is this site?

The six sites split two ways — the audit and verify steps differ. Check before you start:

| Architecture | Sites | How images are declared |
| --- | --- | --- |
| **Slot registry** | `yoursolarinfo` | `site-config.ts` (`requiredAssetSlotIds` + `sourcedAssetOverrides`), rendered via `src/lib/site.mjs` slot helpers, validated by `check-website-finish.mjs` |
| **Inline `<img>`** | `bookwithbenji`, `oneandonlybenji`, `leadcarvan`, `wa-aas` | hardcoded `<img src="/assets/…">` in `.astro` pages/layouts + `socialImage` in site-config |
| **No images yet** | `yourhvacinfo`, `_starter-template` | text/CSS only; adding the first image = inline path |

`rg -l 'requiredAssetSlotIds' sites/<site>` — if it hits, it's a registry site; else inline.

## Step 1 — Audit: find the empty / placeholder slots

**Registry site (`yoursolarinfo`).** A slot is *empty* when it's required but has no
real asset — it renders nothing because of the `isRealAsset()` gate. Find the gap as a
set difference between the required IDs and the real-image overrides:

```bash
cd sites/yoursolarinfo
# every required slot id
rg -o '"[a-z0-9.-]+"' -r '$0' site-config.ts   # inside requiredAssetSlotIds block
# the ones that already have a real /assets/sourced/ image
rg -n '"\S+":\s*\{' site-config.ts             # keys inside sourcedAssetOverrides
```

Required-but-not-in-`sourcedAssetOverrides` (and not a `videoSlotIds`/`lottieSlotIds`
slot) → falls through to a `/assets/diagrams/*.svg` stencil → `isRealAsset` is false →
**skipped on the page.** Those are your fillable photo slots. (Stencil SVGs, lottie
stubs, and placeholder explainer videos are deliberately *not* shipped — don't treat
their presence as "filled.")

**Inline site.** Audit = referenced-but-missing files plus placeholder markers:

```bash
cd sites/<site>
rg -o '/assets/[A-Za-z0-9/_-]+\.(png|jpe?g|webp|avif)' -r '$0' src | sort -u \
  | while read p; do [ -f "public$p" ] || echo "MISSING: $p"; done
rg -ni 'placeholder|TODO.*image|coming soon' src
```

A `<img>` whose file is absent from `public/` is an empty slot; so is a hardcoded path
still pointing at a stencil or a "placeholder" marker.

## Step 2 — Place the provided file

1. Name it descriptively in kebab-case: `sites/<site>/public/assets/sourced/<subject>-<context>.jpg`.
2. Put it in `public/assets/sourced/` (see the one rule — required for registry sites to render).
3. Never edit `dist/`.

## Step 3 — Optimize before wiring

No image-optimizer is a declared dependency, **but `sharp` is installed transitively in
every site's `node_modules`** and `svgo` is on the local `.bin`. Note: `sharp` is a
library with no CLI — **`npx sharp` fails** ("could not determine executable"). Run a
short node script from the site dir instead:

```bash
cd sites/<site>            # so require('sharp') resolves
node -e '
const sharp = require("sharp");
const src = "public/assets/sourced/IN.jpg";
(async () => {
  const img = sharp(src).resize({ width: 1600, withoutEnlargement: true });
  await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile("public/assets/sourced/OUT.jpg");
  await img.clone().webp({ quality: 78 }).toFile("public/assets/sourced/OUT.webp");
  const { width, height } = await sharp("public/assets/sourced/OUT.jpg").metadata();
  console.log("intrinsic", width, height);   // record these for width/height attrs
})();'
```

- **Size to display.** Heroes ≤ ~1600–2000px wide; inline/support images ≤ ~1000px. Don't ship a 4000px phone photo.
- **Format.** Provide a modern format (webp/avif) and a raster fallback; prefer webp for photos. (Cloudflare Pages also negotiates formats at the edge, but ship a sane source.)
- **Weight.** Aim well under a few hundred KB for support images; a hero can be larger but keep it lean.
- **Record the intrinsic `width`/`height`** the script prints — you need them in Step 4 to prevent layout shift (CLS).
- For any SVG you do touch, optimize with `npx svgo <file>` (or `./node_modules/.bin/svgo`).

## Step 4 — Wire it in

**Registry site** — add an entry to `sourcedAssetOverrides` in `site-config.ts` keyed by
the slot ID from Step 1. `src` **must** start with `/assets/sourced/` or `isRealAsset`
drops it. All of `alt`, `width`, `height`, `sourceUrl`, `credit`, `license` are required
(the validator enforces them — Step 6):

```ts
"home.path.installer-partner": {
  type: "image",
  src: "/assets/sourced/roofers-installing-panels.webp",
  alt: "Two installers fastening photovoltaic panels to a residential roof on a clear day.",
  width: 1600,
  height: 1006,                       // the intrinsic values Step 3 printed
  caption: "On-site PV installation.",
  sourceUrl: "https://<real-owner-or-canonical-url>",
  credit: "<owner / photographer>",
  license: "<license or ownership statement>",
},
```

Also mirror the change into `site-config.mjs` if the site ships both (yoursolarinfo does).

**Inline site** — reference the file with explicit dimensions, lazy-load below the fold,
and real alt text:

```html
<img src="/assets/sourced/team-photo.webp" alt="The booking team at the studio reception desk."
     width="1200" height="800" loading="lazy" decoding="async" />
```

If the image is the social/OG preview, update `socialImage` / `ogImage` in the site-config
or layout (absolute URL) and let `sites-structured-data` handle the JSON-LD `image`.

## Step 5 — Alt text + caption

- **Meaningful image → descriptive `alt`.** One specific sentence, **≥ 20 characters**
  (the registry validator rejects shorter). Describe what's shown, not "image of".
- **Purely decorative → `alt=""`** and `aria-hidden="true"` on inline sites. Note: the
  registry path has no decorative tier — every registry image is meaningful by
  construction (it requires ≥20-char alt), so don't route a purely decorative raster
  through the slot registry.
- Caption is optional; if you write one, hold it to the `copywriting` bar.

## Step 6 — Attribution (don't fake it)

The registry validator (`check-website-finish.mjs`) hard-requires, for every
`sourcedAssetOverrides` entry: `type: "image"`, `src` under `/assets/sourced/`, a
`sourceUrl` starting with `https://`, and non-empty `credit` and `license`. Map these
honestly for a **user-owned** photo (it has no third-party source URL):

| Field | Third-party sourced image | User-owned image |
| --- | --- | --- |
| `sourceUrl` | the page you got it from | the owner's real canonical URL (e.g. the site's own domain) — **never invent one** |
| `credit` | photographer / institution | the owner ("Acme Inc.", the person) |
| `license` | the actual license/use policy | an ownership statement: "Owned by Acme; used with permission." |

Keep a human-readable inventory alongside the assets. **Drift to know:**
`check-website-finish.mjs` reads `SOURCED_ASSET_INVENTORY.md`, but the file currently on
disk is `solar-source-inventory.md`. If you wire sourced images and the inventory
fragment check bites, reconcile the filename (prefer fixing the source of truth) rather
than working around it.

## Verify before declaring done

1. **File present in `public/` (not only `dist/`)**, path is absolute `/assets/sourced/…`.
2. **Build, then confirm the slot actually renders — this is the real gate.**
   ```bash
   cd sites/yoursolarinfo && npm run build      # astro build → dist/
   rg 'data-asset-slot="<slot.id>"' dist          # expect the <figure><img src="/assets/sourced/…">
   ```
   If the `<figure>` is absent, you hit the `isRealAsset` gate — confirm the file is under
   `/assets/sourced/` and the override `src` points there. For inline sites, build + grep `dist`
   for the `<img src>`, and run that site's own checker (e.g. `node oneandonlybenji/check-launch.mjs`,
   which HEAD-checks `/assets/social-preview.jpg`).
3. **Heads-up — `check-website-finish.mjs` is currently stale; don't treat it as the gate.**
   It reads `index.html`, `styles.css`, and a `SOURCED_ASSET_INVENTORY.md` from the *site root*
   (Astro builds to `dist/`, and the inventory file on disk is named `solar-source-inventory.md`),
   so it throws ENOENT on the current tree and isn't wired into any `package.json` script. Its
   per-image *rules* are still the spec to satisfy (alt ≥20, `width`/`height`, `src` under
   `/assets/sourced/`, `sourceUrl`/`credit`/`license`) — but verify with step 2, and only run the
   script after reconciling those paths if you intend to rely on it.
4. **No broken refs**: every `<img src>` / `socialImage` resolves to a file in `public/`.
5. **Dimensions set** (`width`/`height` match intrinsic) so there's no layout shift; below-fold images `loading="lazy"`.
6. **Optimized**: sized to display, modern format + fallback, sane weight.
7. **Alt + attribution** present and truthful; light *and* dark pages still look right.

## Sources
- Slot registry + render gate: `sites/yoursolarinfo/site-config.ts` (`requiredAssetSlotIds`, `sourcedAssetOverrides`), `sites/yoursolarinfo/src/lib/site.mjs` (`isRealAsset`, `mediaSlot`, `imageSlot`).
- Validator: `sites/yoursolarinfo/check-website-finish.mjs` (alt ≥20, width/height, file existence, sourced-override credit/license/sourceUrl).
- Inline examples: `sites/bookwithbenji/public/site-config.js` (`socialImage`), `sites/oneandonlybenji/check-launch.mjs` (social-preview HEAD check).
- Vector/OG authoring, asset taxonomy, a11y/reduced-motion: the **`sites-graphics`** skill. Tokens/theme: **`sites-design-system`**. JSON-LD/OG meta: **`sites-structured-data`**.
