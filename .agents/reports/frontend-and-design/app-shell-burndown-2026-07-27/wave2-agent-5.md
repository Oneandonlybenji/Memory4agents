# Wave 2 / Agent 5 — App Shell report-checklist retirement pass (2026-07-27)

## Per-file results

**APP_SHELL_DRIFT_REPORT_CHECKLIST** (47 rows): 8 RETIRED, 13 N/A, 1 UNCERTAIN, 22 STILL-LIVE, 3 wrap-up
left open/deferred. RETIRED: crm-tool TS `^5` skew (fixed, `apps/crm-app/package.json` no longer pins
`typescript`); sandbox Vite/ESLint toolchain (×2 rows — `apps/sandbox` no longer standalone, merged into
`apps/app-shell-app/src/sandbox`); app-shell-next identity mismatch (front-end and admin verified as two
genuinely separate apps now); crm-tool path citations (renamed to crm-app, values re-verified at new path);
project-management npm lockfile citation (gone).

**APP_SHELL_CLEANUP_STRATEGY_CHECKLIST** (15 rows): 0 standalone RETIRED, 5 N/A, 10 STILL-LIVE (one of
which folds in a retired ST4 sub-finding). Triage claimed premises dead; **wrong** — see below.

**APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY_CHECKLIST** (9 rows): 4 RETIRED, 2 N/A, 3 wrap-up left open.
Triage correct — genuine ADR, all 4 decisions independently re-verified in force today.

## Triage hypothesis corrections (high-value — triage was wrong here)

- **CLEANUP_STRATEGY S1 / DRIFT §3,§6,§7**: `apps/customer-success-app/{services,libraries,scripts}`
  (renamed from `apps/customer-success`) are **still git-tracked symlinks** (mode `120000`, confirmed via
  `git ls-files -s`) resolving to the repo root. Triage called this "gone" — it isn't; S1 was never done.
- **CLEANUP_STRATEGY "real home of scripts"**: `apps/app-shell-next/platform-ops/scripts/` was a
  **rename**, not a removal, to `apps/app-shell-app/platform-ops/scripts/`. `apps/chat-app` still builds
  through that exact path; ST1/ST2/ST3 (alias-graph doc, de-load mother app, flatten symlink chains) are
  all still live and unstarted.
- **DRIFT project-management**: `apps/project-management-app/src/app/project_mangement_components/` is
  still misspelled; lint scripts still reference it; root `package.json` is still a devDeps-only stub.
  (npm lockfile is gone — that part is retired.)
- **DRIFT gateway controllers**: `LegalController`/`CustomerSuccessController`/`ProductController` still
  don't exist anywhere in `services/chat/chat-gateway`. `creative`'s DB layer is still just a `.gitkeep`
  placeholder. `project-management/projects-backend` is still README-only.
- **DRIFT tech-app**: still Electron + `react-router-dom ^6.26.2`.
- **DRIFT chat-app build-path spelling**: still non-canonical (via `apps/app-shell-app/platform-ops/...`).
- **DRIFT customer-success naming split**: still live, and worse than described — the components dir is
  `customer_succes_components` (missing an "s", typo on top of the underscore/hyphen split).
- **DRIFT module-catalog double-listing**: `crm-tool`/`crm` both still `path: apps/crm-app`, `promoted` —
  now has an explanatory note but the two-entry structure is unchanged.
- **DRIFT README-only stubs (partial correction both ways)**: `crm/review-queue` and
  `App-Shell/platform/{app-registry,assets,observability}` are no longer stubs (real code found) — but
  `chat/integration-health` and `project-management/{artifact-store,service-run-console}` still are.

## Retirement convention used

No existing "retired premise" convention found in `.agents/Scrolls` or `.agents/knowledge-base/Scrolls`
(searched `RETIRED`, `premise.*dead/gone`, `no longer exists`, `[~]`, `[!]`). Proposed and applied
consistently across all 3 files (confirmed via the checklist-refresh regex, `marker.toLowerCase()==="x"`
is the only "done" branch — anything else counts open, so neither marker inflates completion):
- `[RETIRED]` — premise verifiably gone/superseded, path cited.
- `[N/A]` — no filesystem premise (descriptive/methodology prose, or procedural instruction).
- `[ ]` unchanged — still-live, annotated with what remains (re-pointed at renamed paths where needed).
Row counts were preserved exactly in every file (47/15/9) — compound findings got one marker + a note
splitting the sub-findings in prose, never a new bullet line.

## Deferred

- Updating the 3 source reports under `.agents/reports/frontend-and-design/` and running
  `bun run report:master-chief` — out of this agent's file scope (checklist markdown only). All three
  source reports are stale on pre-rename paths (`app-shell-next`, `crm-tool`, `project-management`,
  `customer-success`, `tech`, `sandbox`, `game`) and need an owner pass.
  <br>Ordering mismatch (`apps.yml` vs `subapps.json` child list) — left UNCERTAIN, only entry counts
  compared (12 vs 11), not re-diffed.
- Did not run `checklists:refresh` (conductor-owned) or touch `shell.final.md`.
