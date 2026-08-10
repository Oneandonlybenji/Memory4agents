# `.agents/` Markdown Organization Audit — 2026-06-25

**Scope:** all 1,419 markdown files under `.agents/`. **Mode:** audit + plan only — no files were changed.
**Method:** deterministic signals (basename/content hashing, git tracked-vs-ignored, mtime) + 5 read-only Explore agents over the large subdirs.

---

## TL;DR

The `.agents/` tree is **mostly well-organized and intentional**. The headline duplication numbers look alarming but evaporate once you split the tree by git status:

| | Files | Tracked in git | Verdict |
|---|---|---|---|
| **Committed knowledge** (`models/`, `agents/`, `tool/`, `knowledge-base/`) | 367 | yes | Healthy. Minor cleanup only. |
| **Tracked landing zones** (`moved-docs/` 129, `imported-docs/` 8) | 137 | **yes** | **The real problem.** Parking lots that shipped into git. |
| **Local-only scratch** (`Scrolls/` 456, `apps/*scrolls/` 305, `reports/` 141) | 902 | **no (gitignored)** | Heavy duplication, but disposable & regenerable. Low stakes. |

**The 122 content-identical files and the `legacy/` mirrors are almost all in gitignored local scratch** — they never pollute the repo and are personal working state. The duplication that actually lives in git is the `moved-docs/` parking lot.

**Priority order:** (1) resolve tracked `moved-docs/` + `imported-docs/`, (2) tidy committed `models/codex/` stale stubs + the `design system/` space-dir, (3) refresh the generated indexes, (4) optional local-scratch dedup.

---

## Tracked vs. gitignored (the lens that matters)

`git ls-files` over `.agents/`: **559 tracked of 1,419**.

- **Tracked (organize carefully):** `models/` 187, `moved-docs/` 129, `knowledge-base/` 89, `agents/` 57, `tool/` 34, `imported-docs/` 8.
- **Gitignored, local-only (low-stakes):** `Scrolls/` (456, 0 tracked), `apps/*scrolls/` (305, 0 tracked), `reports/` (141, 0 tracked).

`.gitignore` carries `**/reports/` plus the Scrolls/`*scrolls` lanes; `.agents/README.md` confirms only `knowledge-base/`, `models/`, `agents/`, and the root `README/AGENTS/MEMORY` are normally tracked.

---

## Priority 1 — Tracked landing zones (the actual git mess)

### `moved-docs/` (129 files, **tracked**)
A mirror of real repo paths (`moved-docs/apps/chat-app/PROVIDER_FALLBACK_RUNBOOK.md` ↔ `apps/chat-app/...`). It's a relocation parking lot that got committed.

- **106 of 129** no longer exist at their mirrored real path → these are orphaned relocations.
- **23 of 129** still exist at the real path. Spot-checks (`PROVIDER_FALLBACK_RUNBOOK.md` 47 vs 22 lines; `OPERATIONAL_READINESS.md`; `APP_COMPONENT_CHECKLISTS.md`) show they are **divergent, not byte-identical** — do not blind-delete.

Content categories: services/ (53), apps/ (34), design_system/ (31), server-launcher/ (9), libraries/ (1), launch/ (1).

**Proposed resolution (per file, not bulk):**
1. For the 106 orphaned files: these are docs pulled out of the real tree. Decide per file — most are audits/runbooks/plans that belong in `.agents/reports/<category>/` (durable report lane) or `.agents/Scrolls/` (active checklists), **not** back in production code dirs.
2. For the 23 still-at-real-path: diff each against its real counterpart; keep the real one as canonical and either merge unique context from the moved-docs copy or drop it.
3. Once drained, delete `moved-docs/` and remove it from tracking. It's a transit folder, not a home.

### `imported-docs/` (8 files, **tracked**)
Tiny landing zone: 2 Rust-browser plans, 1 creative design-pipeline checklist, 5 micro-app `notes.md`. Route each to a durable home and delete the dir:

| File | Proposed destination |
|---|---|
| `server-launcher/.../RUST_BROWSER_BUILDOUT_PLAN.md` | `.agents/reports/platform-and-devops/` |
| `server-launcher/.../RUST_BROWSER_PHASE_SPEC.md` | `.agents/reports/platform-and-devops/` |
| `services/creative/.../LIVE_SITE_SYNC_CHECKLIST.md` | `.agents/Scrolls/checklists/` |
| 4× tech-app micro-app `notes.md` | `.agents/apps/Techscrolls/` (or back beside the micro-app source) |
| 1× sandbox `tokeneyesyou-com/notes.md` | `.agents/apps/Sandboxscrolls/` |

---

## Priority 2 — Committed knowledge tidy-ups

### `models/codex/` stale stubs (tracked noise)
The claude/codex split is **by design** (two harnesses) — keep it. But `codex/` is now near-empty except dead artifacts superseded by `models/claude/skills/`:
- ~11 `*.instructions.md` prose stubs (architecture/backend/database/… ) — superseded by skills.
- empty `codex/prompts/` dir.
- `codex/WORKFLOW_PARITY.md` and `codex/instruction-path-drift.mjs` — audit tooling for a parity that no longer exists.

**Recommendation:** delete the empty dir + the two audit artifacts; deprecate or delete the stubs (confirm none are still referenced by `.claude/` symlinks first).

### `knowledge-base/design system/` — directory name with a space
A real naming smell that breaks shell/automation expecting kebab-case, and it's the source of one of the 🔴 broken index entries. **Recommendation:** rename to `design-system/` and fix the inbound links in `INDEX.md` / `AGENT_CONTEXT.md`. (Tracked change — do deliberately with link updates.)

### Confirmed healthy (leave as-is)
- `.agents/agents/` (57) — org-chart/persona topology, **not** a duplicate of `models/claude/agents/` (the runtime subset). Intentional.
- `.agents/tool/` (34) — maintained mirror of `services/sandbox/tools/`, synced via `sync-tool-readmes.mjs`. Not orphaned.
- The 64 `README.md` / per-area `INDEX.md` basenames — expected per-directory docs, not collisions.

---

## Priority 3 — Generated indexes (refresh, don't hand-edit)

- **`INDEX.md`** self-reports ~6 sub-indexes 🔴 and ~2 🟡. **All flagged files physically exist** — the flags reflect *internal link rot* (targets moved/deleted), not missing indexes. Regenerate with `bun run index:check:write`. The `design system/` space-dir and `moved-docs/.../CHECKLIST_RYG_INDEX.md` are among the 🔴 — fixing P1/P2 clears several.
- **`MEMORY.md`** (~84KB) is auto-generated (`bun run memory:refresh`, service `services/project-management/memory-refresh`) with MANUAL-START/END guard blocks. **Do not hand-edit.** One stale self-reference in its header points at `services/sandbox/memory-refresh` (old generator path) — gets corrected on next refresh.
- **Action:** after P1/P2 moves, run `bun run memory:refresh` and `bun run index:check:write` so both indexes match the filesystem.

---

## Priority 4 — Local-only scratch (optional, low stakes)

All gitignored — cleaning helps your local navigation but touches nothing in the repo. Regenerable working state.

- **`apps/*scrolls/checklists/legacy/`** — 9 of 11 app scroll dirs carry a `legacy/` subtree that is a byte-identical mirror of the active checklists (confirmed: `_template/market-checklist.md` etc. share md5). Safe to delete locally if you don't want the history.
- **Cross-app dup:** Techscrolls (`micro-apps/`) and Sandboxscrolls (`tools/`) hold identical micro-app checklists (tokeneyesyou-com, currency-commodities-desk, responsive-qa-lab, `_template`) under inconsistent folder names. Pick one convention if consolidating.
- **`Scrolls/` empty declared dirs:** `evidence/`, `projects/`, `checklists/by-source/tmp/` — prune.
- **`Scrolls/checklists/by-source/` vs `apps/*scrolls/`** — overlapping copies with no enforced canonical; the README intends `by-source` as canonical. Only worth reconciling if the duplication actively confuses you.

The 11 per-app scroll dirs are otherwise consistently named (PascalCase + `scrolls`) and individually well-structured.

---

## Suggested execution order (when you decide to act)

1. Drain `imported-docs/` (8 files) → durable homes; delete dir. *(small, safe)*
2. Drain `moved-docs/` (129) per-file → reports/Scrolls or merge-then-drop the 23 divergent; delete dir + untrack. *(largest git win)*
3. `models/codex/` stub cleanup + rename `design system/` → `design-system/` with link fixes.
4. `bun run memory:refresh && bun run index:check:write`.
5. (Optional) local-scratch dedup in `apps/*scrolls/legacy/` and `Scrolls/`.

None of this is done yet — this document is the plan. Steps 1–3 are tracked git changes and should go through normal review; step 5 is local-only.
