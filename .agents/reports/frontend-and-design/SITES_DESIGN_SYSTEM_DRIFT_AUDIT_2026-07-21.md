# Sites → Design System consumption & drift audit (2026-07-21)

Scope: the 8 standalone site roots under `sites/` and the machinery that keeps their
vendored design-system CSS in sync with `design_system/tokens/CSS`.

## How sites consume the DS

The sites are flat nginx/Astro roots — `public/` **is** the web root — so a cross-repo
`@import "design_system/…"` would 404 in production. Every site therefore **vendors** a
copy of the token CSS. There is no package dependency on `@wa-aas/design-system-base`.

Two distinct vendoring lanes exist:

| Lane | Target | Gate | Status |
| --- | --- | --- | --- |
| **Live sites** | `sites/<site>/public/{tokens,motion,styles}.css` | `check-site-motion-tokens.mjs` — motion `:root` block only | Passes (7 sites) |
| **Scaffold templates** | `sites/_starter-template/templates/astro/wa-aas/<niche>/src/styles/vendor/ds-tokens/` (11 dirs) | `sync-vendored-tokens.mjs` — 14 files/dir | **Vacuously passes — checks 0 dirs** |

### Per-site consumption map

| Site | Mode | Stylesheet order | Gated `--color-*` |
| --- | --- | --- | --- |
| leadcarvan | vendored | `tokens` → `motion` → `styles` (`BaseLayout.astro:253-255`) | 32 (+10 derived `--color-chart-*`, out of scope) |
| _starter-template | vendored | `tokens` → `motion` → `styles` (`BaseLayout.astro:36-38`) | 0 |
| keystroke-lock | vendored | `tokens` → `motion` → `styles` (`BaseLayout.astro:106-108`) | 0 |
| oneandonlybenji | vendored + project sheet | `project-sheet` → `tokens` → `motion` → `styles` (`BaseLayout.astro:210-213`) | 0 |
| bookwithbenji | vendored + project sheet | single `<link>` to `styles.css` → `@import` chain to `tokens` → `project-sheet` | 0 |
| yourhvacinfo | vendored + project sheet | `tokens` → `motion` → `styles` (`site.mjs:463-465`) | 43 |
| yoursolarinfo | vendored + project sheet | **`motion` → `styles`** (`site.mjs:971-972`) — see below | 43 |
| wa-aas | **package dep + Tailwind** (Next.js) | `@import '@wa-aas/design-system-base/…'` in `globals.css` | n/a (not vendored) |

Two things worth noting from that map:

- **`wa-aas` is the exception** — it's a Next.js app, not a flat nginx root, so it consumes
  the DS through the real package export. It's the only site not subject to the vendoring
  gates, and correctly so.
- **`yoursolarinfo` loads its stylesheets in a different order than every other site**:
  it links only `motion.css` → `styles.css`, with `tokens.css` arriving indirectly via
  `styles.css` → `design-system-project-sheet.css` → `tokens.css`. Net effect: motion loads
  *before* tokens, inverting the documented `tokens → motion → styles` contract. It works
  today (motion.css doesn't consume token vars), but it's a latent trap — worth normalizing.

Runnable scripts (all in `design_system/base/package.json`, none in root `package.json`):
`tokens:vendor:check` / `tokens:vendor:sync` / `motion:sites:check` / `motion:sites:sync` /
`check:css-layout`.

## Findings

### 1. The vendored-token gate checks nothing (highest leverage)

`design_system/scripts/sync-vendored-tokens.mjs:69-71` still points at a path that no
longer exists:

```js
const TEMPLATE_ROOTS = [ "sites/wa-aas/templates" ];   // ← gone
```

The 11 vendored dirs live at `sites/_starter-template/templates/astro/wa-aas/*`. The
older `sites/wa-aas/templates` and `apps/customer-success-app/Active/wa-aas` trees the
gate once synced are both gone (consolidated into the starter template). Result:

```
$ node design_system/scripts/sync-vendored-tokens.mjs
Vendored token snapshot check passed: 0 template dirs in sync with canonical.   # exit 0
```

A green check that inspects zero files. Re-pointing it at the live root surfaces real drift:

```
in-sync: 132 | drifted: 22 | missing: 0
  semantic.css    drifted in 11/11 template dirs
  component.css   drifted in 11/11 template dirs
```

The drift is **pure staleness, not local edits** — the vendored copies are strict subsets:
`semantic.css` is 67 lines vs 119 canonical (52 missing tokens: the whole `--chart-*`
family), `component.css` is 65 vs 116 (51 missing: the whole `--component-alert-*` family).
Zero extra/modified lines in either. So `--write` is non-destructive.

**Blast radius:** scaffolding only. Nothing live is broken — but every *new* site generated
from these templates inherits token sets missing chart and alert semantics.

### 2. No workflow runs any of these gates

```
$ rg -n "tokens:vendor|motion:sites|sync-vendored|check:css-layout" .github/workflows/
(no matches)
```

`.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md:18`
is marked `[x]` for *"Add blocking CI step 'Vendored design token drift gate' to `ci.yml`
(pr-validate + main-validate)"*. `git log -S` finds no commit that ever added it to any
workflow, and the checklist's own recheck verifier already flagged it (line 54,
`missing path: ci.yml`) without the box being un-checked.

The CI gates that *do* exist don't cover this transitively:
- `quality:design-tokens` → `apps/app-shell-app/model-inventory` audit (apps only)
- `check:ui-drift` → `design_system/base/mirrored-components` (components, not tokens)

Neither touches `sites/`. This is why #1 could rot unnoticed.

### 3. `check:css-layout` currently fails — and blocks wiring it up

```
$ node design_system/scripts/check-token-css-layout.mjs        # exit 1
Design token CSS layout check failed:
- runtime app CSS must consume design-system tokens through package exports:
  apps/project-management-app/src/style/app.css
```

This is an **app** violation, not a site one, but it matters here: `check-token-css-layout.mjs:6,365`
imports `checkVendorSync()` — so this script is the natural CI home for the vendored gate.
Wiring it into CI will red the build until the project-management-app violation is fixed.
**Sequence that fix first.**

### 4. `oneandonlybenji/check-site.mjs` is a permanently-failing, unwired gate

`check-site.mjs:6` roots at the site directory, but the site's assets moved into `public/`.
Every required file resolves to a missing path:

```
$ node sites/oneandonlybenji/check-site.mjs        # exit 1
- Missing required analytics file: assets/analytics.js
- Missing required sitemap.xml / robots.txt / styles.css     (all present under public/)
```

It is referenced by no `package.json` script and no workflow. Separately, `check-site.mjs:51-54`
asserts that `design-system-project-sheet.css` `@import`s
`../../design_system/base/tokens/primitives.css` — but that sheet's own header comment
(`sites/oneandonlybenji/public/design-system-project-sheet.css:3-4`) says the tokens are
deliberately **inlined** precisely because a cross-repo `@import` 404s from the nginx root.
So the assertion contradicts the intended architecture and would still fail after the root fix.

**Note:** the previously-recorded "standalone sites @import DS primitives via a 404ing path
and render unstyled in prod" issue appears **already resolved** for `/sites` — both
`oneandonlybenji` and `bookwithbenji` inline their tokens with an explanatory comment. No
site was found shipping a cross-repo `@import`.

### 5. `motion.css` is gated; `tokens.css` is not gated at all

`check-site-motion-tokens.mjs` compares **only the first `:root { … }` block** of
`public/motion.css` (by design — the `[data-reveal]` utilities below it are site-owned).
That is a genuinely working gate: 7 sites, all in sync.

But `public/tokens.css` — which vendors canonical `--color-*` primitives as **hardcoded
hex literals** — has no equivalent gate:

| Site | matches canonical | mismatched | site-only |
| --- | --- | --- | --- |
| yourhvacinfo | 43 | 0 | 0 |
| yoursolarinfo | 43 | 0 | 0 |
| leadcarvan | 28 | **4** | 10 |
| bookwithbenji / keystroke-lock / oneandonlybenji / _starter-template | 0 | 0 | 0 |

If canonical `colors.css` changes, these copies silently keep the old value. Today only
leadcarvan diverges — and that divergence is a different problem (below).

### 6. leadcarvan overwrites canonical primitive slots with brand values

`sites/leadcarvan/public/tokens.css:38,52,53` redefine DS primitive names with brand hexes:

| Token | leadcarvan | canonical |
| --- | --- | --- |
| `--color-blue-500` | `#2b7fff` | `#3b82f6` |
| `--color-red-500` | `#e50914` | `#ef4444` |
| `--color-red-600` | `#b20710` | `#dc2626` |
| `--color-red-300` | `#ff3b44` | `#fca5a5` |

These are then consumed as brand tokens (`--lead-auth-dark-primary: var(--color-red-500)`,
line 103). Functionally intentional, but it means the canonical scale is *shadowed*: the
four brand values sit inline among 28 faithful canonical copies with nothing marking which
is which, and any future gate on `tokens.css` would flag them as drift. The DS-correct
shape is a brand token (`--lead-brand-primary: #e50914`) referencing its own namespace,
leaving `--color-red-500` canonical.

### 7. The gates are undocumented in the guardrails reference

```
$ rg -n "tokens:vendor|motion:sites|check:css-layout|sync-vendored" .agents/knowledge-base/guardrails/*.md
(no matches)
```

Four enforcement scripts exist with no 🟢/🟡/🔴 entry, so the guardrail docs imply less
coverage than exists — and gave no signal when #1 and #2 rotted.

## Status — all 6 remediation items completed 2026-07-21

| # | Action | Status |
| --- | --- | --- |
| 1 | Fix `TEMPLATE_ROOTS`, converge 22 stale files | ✅ 594 insertions / 0 deletions; gate now sees 11 dirs |
| 2 | pm-app CSS → package export so `check:css-layout` passes | ✅ (fixed concurrently by another agent mid-session; verified — the webpack alias in `src/app/next.config.ts` resolves to the identical file, palette preserved) |
| 3 | Wire the gates into CI | ✅ "Vendored design token drift gate" in `pr-validate` + `main-validate` |
| 4 | Un-rot `oneandonlybenji/check-site.mjs` | ✅ re-rooted + 3 stale/inverted assertions fixed + wired; **1 open owner decision** (below) |
| 5 | Gate `tokens.css` colour primitives | ✅ new `check-site-color-primitives.mjs`; 118 tokens, 7 sites, empty allowlist |
| 6 | Re-shape leadcarvan's 4 brand overrides | ✅ `--lead-brand-*` layer-3 block; computed-value parity verified, zero visual change |
| 7 | Document in guardrails | ✅ 🟢 entry in `CODE-QUALITY-AND-CI.md` |

**Verification:** all three gates exit 0; each negative-tested (perturb → fail → restore →
pass), including the empty-discovery guard. `ci.yml` parses, gate present in both jobs. All
178 leadcarvan tests pass. No cross-repo `@import` introduced; no undefined custom properties.

### Bonus finding: oneandonlybenji.com is serving a stale deployment

`check-launch.mjs` had the *same* root drift as `check-site.mjs` (plus two stale markers)
and crashed with `ENOENT` on startup, so its live-vs-repo comparison had not run in a long
time. Fixed the same way; it now runs — and reports that the **live site does not match the
repo build**:

| | live `oneandonlybenji.com` | local `dist/index.html` |
| --- | --- | --- |
| bytes | 11,695 | 17,038 |
| social image | `assets/social-preview.*` (old) | `assets/brand-hero-v2.png` |

The repo has moved on (new social asset, ~45% more markup); production is still on an older
build. 4 of 7 launch checks fail against live. **Not fixed here — deploys are human-gated.**
This is a deployment-state issue, not design-system drift, but it is exactly what that
checker exists to catch and it was silently crashing instead.

**Two things a human must decide:**
1. `oneandonlybenji` `check-site.mjs` now surfaces one *genuine, pre-existing* conflict:
   its rule `letter-spacing must remain 0` vs 7 deliberate tracking values in the live
   stylesheet (`0.2em`/`0.16em` on uppercase labels, `-0.01em`..`-0.02em` on display
   headings). Either the rule is too strict or the CSS is. **Not wired into CI until resolved.**
2. leadcarvan's ChatWidget wrote `var(--color-red-500, #ef4444)` — the fallback shows the
   author expected *semantic error-red*, but primitive-squatting made it render brand-red.
   The refactor **preserved current appearance** (repointed to `--lead-brand-primary`, still
   `#e50914`) because changing a live payments site's error colour is a product decision, not
   a refactor. Flagging it as a genuine latent bug.

## Recommended actions, in dependency order

1. **Fix `TEMPLATE_ROOTS`** → `sites/_starter-template/templates/astro/wa-aas` (one line,
   `sync-vendored-tokens.mjs:69-71`), then `bun run --cwd design_system/base tokens:vendor:sync`
   to converge the 22 stale files. Verified non-destructive (subset-only drift).
2. **Fix `apps/project-management-app/src/style/app.css`** to consume tokens via package
   exports, so `check:css-layout` goes green. *(Blocks step 3.)*
3. **Wire into CI** (`ci.yml`, `pr-validate` + `main-validate`) — the step the checklist
   already claims exists: `check:css-layout` (covers vendored drift transitively) +
   `motion:sites:check`. Un-check line 18 of the checklist until it actually lands.
4. **Un-rot `oneandonlybenji/check-site.mjs`**: re-root to `public/`, drop the contradictory
   cross-repo `@import` assertion, and wire it to that site's `package.json`. Consider
   generalizing it — the other 7 sites have no site-level checker at all.
5. **Gate `tokens.css` primitives** the same way motion is gated: assert vendored
   `--color-*` literals equal canonical, with an explicit per-site brand-override allowlist.
6. **Re-shape leadcarvan's 4 brand overrides** into a brand namespace (prerequisite for 5).
7. **Add the four scripts to `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`**
   with honest flags (🔴 until step 3 lands).

## Structural observation

Every finding here is the same failure mode: **the drift gates themselves drifted.** Paths
moved (`sites/wa-aas/templates`, `Active/`, `oneandonlybenji/*.css` → `public/`) and the
checkers that referenced those paths were not updated — so they degraded to *passing
vacuously* (#1) or *failing permanently and being ignored* (#3, #4) rather than failing
loudly. Nothing in CI ran them, so neither state was visible.

The cheap systemic fix: make every gate **assert it inspected a non-zero number of files**.
`sync-vendored-tokens.mjs` printing `0 template dirs` should have been a failure, not a pass.

## Continue on

`.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md` —
Tier 1 is marked done but items 1–3 above are its unfinished tail.
