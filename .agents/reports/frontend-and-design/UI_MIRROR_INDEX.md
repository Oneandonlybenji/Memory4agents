# UI Mirror Index — `@wa-aas/ui-kit` vs live app sources

**Generated:** 2026-06-12 · **Source of truth for components:** the live app folders, **not** the mirror.

> **Hardening status (2026-06-12).** Direction chosen: *harden into a real adopted package.*
> Landed: drift guard (`tooling/check-drift.mjs` + `bun run check:drift`), barrel dedup (primitives
> exported once, not also namespaced), package `scripts`, refreshed the one stale file (`motion.tsx`),
> and registered the package in `module-catalog.yml` (`id: ui-kit`, `status: experimental`). The drift
> guard is green (317/317 exact). **Remaining blockers to "adopted"** — see [Hardening roadmap](#hardening-roadmap-to-adopted).

## What this is

`design_system/base/mirrored-components/` (package `@wa-aas/ui-kit`) is a **vendored copy** of first-party
UI pulled out of the app shell and a few apps, re-wired into one installable package. It is a snapshot,
not the live source — it drifts. This index answers: **what is mirrored, what isn't, and which copies still
match their origin vs. have drifted.**

The mirror preserves origin paths 1:1: a file at
`mirrored-components/apps/<X>` corresponds to the live file at repo-root `apps/<X>`. The generator
(`tooling/generate-kit.mjs`) only writes wiring (`index.ts`, `package.json`, `tsconfig`, shims) — it does
**not** transform component bodies, so a byte-diff against the origin is a true match/drift test.

## Headline numbers

| Status | Count | Meaning |
| --- | --- | --- |
| **Exact match** | **343** | Mirror file is byte-identical to its live origin. |
| **Variant (drifted)** | **1** | Mirror file differs from live origin — mirror is stale. |
| **Orphaned** (in mirror, no live origin) | **0** | Nothing in the mirror points at a deleted source. |
| **Gap** (live file in a mirrored folder, never copied) | **7** | Live source the mirror skipped. |
| **Apps with UI but zero mirror coverage** | **7** | Whole apps the mirror never touched. |

So: the mirror is **99.7% exact** today. The risk is not divergence-in-place (only 1 file) — it's
**coverage**: large parts of the app surface are not mirrored at all.

## Coverage by source root (what IS mirrored)

| Source root | Exports as | Files | Tier |
| --- | --- | ---: | --- |
| `apps/app-shell-app/shell_components` | `@wa-aas/ui` (flat primitives) | 80 | Reusable |
| `apps/app-shell-app/platform/app-shell` | `@wa-aas/app-shell` | 31 | Reusable |
| `apps/app-shell-app/src/app/components` | `@wa-aas/workspace-ui` | 107 | Feature (host-dependent) |
| `apps/app-shell-app/src/components` | — (shell internals) | 3 | Mixed |
| `apps/app-shell-app/src/sandbox` | — (automation) | 1 | Feature |
| `apps/chat-app` | namespaced (`ChatChat*`) | 27 | Feature |
| `apps/creative-app` | namespaced (`Creative*`) | 82 | Feature |
| `apps/crm-tool` | namespaced (`Crm*`) | 13 | Feature |
| `apps/tech` | — | **0** | **claimed in README, empty in mirror** |

**Tiers:** *Reusable* primitives compile standalone after `bun install`. *Feature* components import host
context (`@/…`, `@crm/…`, contracts) and only run inside a host app that provides those modules
(`host-shims.d.ts`).

### Primitives mirrored flat (the `@wa-aas/ui` surface, 77 components)

`accordion · alert · alert-dialog · aspect-ratio · asset-slots · avatar · badge · breadcrumb · button ·
calendar · card · carousel · chart · checkbox · collapsible · command · context-menu · custom-modal ·
date-picker · dialog · drawer · dropdown-menu · form · hover-card · input · input-otp · label · menubar ·
modal · motion · navigation-menu · pagination · popover · progress · radio-group · resizable · scroll-area ·
select · separator · sheet · sidebar · skeleton · slider · sonner · spinner · switch · table · tabs ·
textarea · toggle · toggle-group · tooltip` — plus chart helpers (`mini-area-chart`, `mini-donut`),
loaders (`workspace-loader-bar/-loading-card/-shell-loading`, `launchpad-brand`), media
(`image-with-fallback`, `image-tooltips`, `ImageWithFallback`), input plumbing
(`mobile-keyboard-provider`), and the doc/guide + onboarding components that are **not** self-contained
(`AccessibilityGuide`, `ViewportsGuide`, `OnboardingTooltip`, `OnboardingMilestoneLink`,
`WorkspaceWelcomeCard`, `AppRouteStatusNotice`, theme/system showcases).

Full per-component API/coverage matrix already exists at
`libraries/platform/ui/COMPONENT_COVERAGE.md` (canonical-source = `shell_components`).

## The 1 drifted file (variant)

| Mirror file | Drift |
| --- | --- |
| `apps/app-shell-app/shell_components/motion.tsx` | Live origin has **+344 lines** the mirror lacks — a reduced-motion / optional-animation helper block (`OptionalAnimationCleanup`, `runOptionalCleanup`, …). The mirror copy predates that addition. |

**Fix:** re-run `node tooling/generate-kit.mjs` after refreshing the copy, or copy the live file over.

## Gaps — live files in a mirrored folder that were skipped (7)

All in `apps/app-shell-app/platform/app-shell/src/hooks/` — the shell hooks the `@wa-aas/app-shell`
components depend on were only partially vendored:

- `hooks/index.ts`
- `hooks/useShellManifestApp.ts`
- `hooks/useShellOfflineMode.ts`
- `hooks/useShellOperatingMode.ts`
- `hooks/useShellPlatformEvents.ts`
- `hooks/useShellPreferences.ts`
- `hooks/useShellRouteState.tsx`

These are why some "reusable" components (onboarding, loaders, route-status notice) are flagged
not-self-contained in the README — their hook dependencies live in the host, not the kit.

## Apps with UI but **no** mirror coverage at all (7)

The mirror only covers app-shell + chat/creative/crm-tool/(tech). These shipping apps are entirely absent:

- `apps/customer-success`
- `apps/finance-app`
- `apps/game`
- `apps/legal-app`
- `apps/product-app`
- `apps/project-management`
- `apps/server-launcher`

(`apps/tech` is "half-absent": it has a mirror directory but **zero files**, despite the README claiming
`automation` is mirrored.)

## How to regenerate this index

```bash
MIR=design_system/base/mirrored-components
# exact vs variant vs orphaned: diff every mirror file against repo-root/apps/<same path>
find "$MIR/apps" -type f \( -name '*.ts' -o -name '*.tsx' \) -not -path '*/node_modules/*' |
while read -r f; do rel=${f#$MIR/};
  [ -f "$rel" ] || { echo "ORPHAN $rel"; continue; }
  diff -q "$f" "$rel" >/dev/null && echo "EXACT $rel" || echo "VARIANT $rel"; done
```

To refresh the mirror copies themselves and the wiring:
`cd design_system/base/mirrored-components && node tooling/generate-kit.mjs`.

## Hardening roadmap (to "adopted")

What's done and what still gates real adoption, in dependency order:

| # | Step | State | Notes |
| --- | --- | --- | --- |
| 1 | **Drift guard** (`check-drift.mjs`, `bun run check:drift`) | ✅ done | Catches DRIFT/ORPHAN/GAP; exits non-zero on drift. Wire into repo `qa`/CI next. |
| 2 | **Refresh stale copy** (`motion.tsx`) | ✅ done | Was the only drifted file; now byte-exact. |
| 3 | **Dedup barrel** | ✅ done | Primitives exported once (flat). Generator skips files already in `shell_components/index.ts`. |
| 4 | **Package `scripts`** (`check:drift`, `check-types`, `generate`) | ✅ done | Emitted by the generator so they survive regeneration. |
| 5 | **Register in `module-catalog.yml`** | ✅ done | `id: ui-kit`, `type: package`, `owner: platform-ui`, `status: experimental`. |
| 6 | **Type-checkability** | 🔴 blocker | `tsc` reports **652 errors**, **476 of them TS2709** ("namespace used as type"). Root cause: `host-shims.d.ts` declares host modules as *shorthand ambient* (`declare module 'X'`), which makes every imported symbol a namespace, so any `: SomeType` annotation on a host import fails. Fixing this is an architectural change to the shim strategy (typed stubs, or a tsconfig scoped to the self-contained reusable tier) — not a one-line flag. **This is the real gate to "adopted."** |
| 7 | **Wire `check:drift` into repo `qa`/CI** | ⬜ todo | Add to root `qa`/`qa:fast` so drift fails the build. Touches the tracked root `package.json`. |
| 8 | **Commit the package** | ⬜ todo | The whole dir is currently **untracked** (`??`). It must be committed (and `bun install` run for the workspace) before anything can depend on it. User-gated. |
| 9 | **Migrate a real consumer** | ⬜ todo | The proof of "adopted." Best target is a *standalone/external* surface that does **not** already resolve `@wa-aas/ui` via monorepo aliases (existing apps import the real packages directly at 944/449 sites — pointing them at a vendored copy would be a regression). Candidate: the standalone marketing sites under `apps/customer-success/Active/*` (see memory: broken CSS imports there). Needs a target decision. |

### Coverage still open (informational, not blocking soundness)

- 7 shell hooks under `platform/app-shell/src/hooks/` are GAPs — intentionally excluded because they
  pull an unvendored closure (`../routes`, `../offline/*`, `../manifest/*`, `../operating-mode/*`,
  `../platform-events/*`). Filling them requires vendoring that closure, not just copying the files.
- `apps/tech` has an empty mirror dir (README claims `automation` is mirrored).
- 7 whole apps unmirrored (`customer-success`, `finance-app`, `game`, `legal-app`, `product-app`,
  `project-management`, `server-launcher`).

### Separate, bigger duplication (flagged, not addressed here)

The primitive components appear to exist in **three** live locations —
`apps/app-shell-app/shell_components`, `apps/app-shell-app/platform/ui` (the published `@wa-aas/ui`,
944 import sites), and `libraries/platform/ui/src`. Consolidating those into one source of truth is a
larger initiative than the mirror and deserves its own pass.

## Takeaways

1. **Drift-in-place is not the problem** — 343/344 files still match origin. Only `motion.tsx` is stale.
2. **Coverage is the problem** — 7 whole apps and the `tech` folder are unmirrored, and the shell hook
   layer is only partially vendored, which is what makes parts of the "reusable" tier non-portable.
3. The mirror is a **read-only snapshot**: edit components at their live origin (`shell_components`,
   `platform/app-shell`, app feature folders), never in `mirrored-components/`, then regenerate.
