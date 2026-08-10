# Component Architecture Audit — 2026-07-11

Findings report over the repo-wide component index. Read alongside the raw inventory it summarizes:
- **Inventory:** `.agents/reports/frontend-and-design/component-index/INDEX.md` (29 area docs under `by-area/`).
- **Companion docs:** [strategy](../strategies/component-consolidation-strategy-2026-07-11.md) · [checklist](../checklists/component-consolidation-checklist-2026-07-11.md).

**Scope of this audit:** the *component inventory* — where components live, how they're named, what's duplicated, and what could be shared. **Out of scope** (tracked elsewhere, do not duplicate): design-token debt → `.agents/knowledge-base/design-system/DESIGN_SYSTEM_GAP_CHECKLIST.md` + `audit-latest.md`; ui-kit mirror drift → `.agents/knowledge-base/Scrolls/checklists/ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md`; header/class unification → `.agents/knowledge-base/Scrolls/strategies/app-header-class-strategy-2026-06-30.md`.

## Snapshot

| Metric | Value |
| --- | ---: |
| Component files (`.tsx` + `.astro`) | 5,010 |
| Described catalog entries | 4,702 |
| Areas (top-level buckets) | 29 |
| App-surface components (`apps/**`) | ~2,042 |
| Standalone-site components (`sites/**`) | ~1,424 |
| Tool-prototype components (`tool/**`) | ~894 |
| Generated DS mirror (`design_system/mirrored-components`) | 279 |
| `server-launcher` | 143 |
| Files that are duplicate/scaffold, not unique components | **~2,070 (≈41%)** |

### Where the real app components live (apps/**)

| App | Files |
| --- | ---: |
| app-shell-app | 967 |
| creative-app | 281 |
| crm-app | 210 |
| chat-app | 143 |
| product-app | 127 |
| project-management-app | 89 |
| finance-app | 72 |
| customer-success-app | 66 |
| tech-app | 52 |
| legal-app | 21 |
| game-app | 9 |
| front-end | 5 |

## Findings

### F1 — Shared-kit migration is complete (healthy baseline) 🟢
1,260 app files import `@wa-aas/ui-kit`. **Zero** legacy `@wa-aas/ui` component imports remain in source — the 10 `@wa-aas/ui` string matches are config/manifest placeholders (`launcher-delivery-manifest.json` filter defaults, a `createSubAppNextConfig` transpile entry), not imports. The historical "ui-kit vs legacy ui" trap is effectively closed for app source. Keep new work on `@wa-aas/ui-kit`.

### F2 — ~41% of component files are duplicate scaffold, not unique components 🟡
- **`sites/_starter-template` = 1,399 files but only 144 distinct component basenames** — ~10× materialization (15 niche variants × 2 template systems `astro` + `raw-vite`). One canonical component set, copied 30 ways.
- **671 shadcn "barrel shim" files** (`export * from "@wa-aas/ui-kit/primitives"`) across `tool/**` and some apps — thin re-export stubs re-pointing classic shadcn names onto the shared kit. No local logic.
- Implication: "5,010 components" overstates surface area. Real, unique, hand-authored components number closer to **~2,900**. Metrics, reviews, and audits should exclude the scaffold buckets or they drown the signal.

### F3 — Component-dir *placement* is inconsistent across apps 🟡
Apps disagree on whether components live at the app root (`<app>/<name>_components`) or under `src/app/<name>_components`. **Three apps are split across both locations:**

| App | root `*_components` | `src/app/*_components` |
| --- | ---: | ---: |
| chat-app | 89 | 5 |
| crm-app | 33 | 30 |
| product-app | 47 | 4 |

`app-shell-app` additionally has both `shell_components/` (root) and `src/app/components/`. crm-app is the worst split (near 50/50). This makes "where does component X live?" ambiguous per app and defeats muscle memory.

### F4 — Naming is inconsistent and two dirs are misspelled 🔴 (cheap to fix)
Per-app dir names vary in form (`crm_components`, `chat_components`, `creative_components`, `shell_components`, `finance_components`, `tech_components`, …) and **two carry typos that are now load-bearing paths:**
- `apps/customer-success-app/src/app/customer_succes_components/` — missing an `s` (should be `success`).
- `apps/project-management-app/src/app/project_mangement_components/` — transposed (`mangement` → `management`), 14 files.

### F5 — Cross-app repeated patterns = promotion candidates (hypotheses, verify before merging) 🟡
Same-named components recur across apps and are candidates to promote into `@wa-aas/ui-kit` or the app-shell shared layer:

| Pattern | Occurrences (apps/**) |
| --- | ---: |
| `Badge` families | 12 |
| `Avatar` | 8 |
| `*ErrorBoundary` | 7 |
| `CommandPalette` | 4 |
| `Skeleton` | 4 |
| `*EmptyState` | 3 |

These are **hypotheses, not proven duplicates** — several are thin local wrappers around an already-shared primitive (e.g. CRM `CommandPalette` wraps `@wa-aas/app-shell` `WorkspaceCommandPalette` with app-specific nav config). The reuse opportunity is usually "promote the wrapper or standardize its config contract," not "delete N copies." Eyeball two of each before acting.

### F6 — The DS mirror is generated, not hand-debt (but its drift lane is itself drifting) 🟢/🟡
`design_system/base/mirrored-components/` (279 files) is a **generated** mirror produced/validated by `tooling/generate-kit.mjs` + `tooling/check-drift.mjs` (`bun run --cwd design_system/base/mirrored-components check:drift`). Do **not** hand-edit it; it is neither "debt" nor "guaranteed in sync" — drift is what `check:drift` catches. Note the existing `ui-kit-mirror-drift-cleanup-checklist-2026-06-30.md` still lists `apps/crm-tool/…` orphan paths, but that app was renamed to `apps/crm-app/` — the drift checklist is itself stale. Reconcile there, not here.

## Verification basis
- Inventory: 143-agent `component-index` workflow (all 5,010 files read); see index INDEX.md "Coverage & method".
- F1: `git grep -nE "@wa-aas/ui(/|['\"])" -- apps sites tool | grep -v ui-kit` → 10 matches, all non-import strings.
- F2: `git ls-files sites/_starter-template` basename dedup (144/1,399); `git grep -l 'export \* from "@wa-aas/ui-kit/primitives"'` → 671.
- F3: per-exact-dir `git ls-files | grep -c`.
- F4/F6: `git ls-files` dir enumeration; `design_system/base/mirrored-components/tooling/*.mjs`.
