# Markdown Audit — files outside `.agents/`

**Date:** 2026-06-20 · **Branch:** `cleanup/app-shell-structure` · **Scope:** every `*.md` outside `.agents/` (excluding `node_modules/` and `.git/`)

## Inventory

| Bucket | Count | Notes |
| --- | --- | --- |
| **Total `*.md` outside `.agents/`** | **2,793** | excl. `node_modules`, `.git` |
| Vendored design exports (`*/sandbox-apps/*`) | 133 | Figma/community design dumps — not project docs |
| Generated + gitignored (`*/scrolls-docs/*` = 719, `model-inventory/out` = 2) | 721 | Intentionally gitignored build artifacts; present on disk only |
| Bulk **content-data** (marketing-site templates: `sites/leadcarvan/templates`, `yoursolarinfo`, `cs-app/Active/*`) | ~1,400 | Niche/playbook content, not code documentation |
| **Actual documentation** (READMEs, runbooks, design docs) | **318** tracked | The set worth auditing for correctness |
| Genuinely **untracked** docs (gitignored already excluded) | 388 | See §3 |

Git-tracked, non-vendored total: **1,196**. The audit below focuses on the **318 real doc files** plus structural problems in the wider tree.

---

## 1. Broken relative links — 234 across 318 docs

A link scan of the 318 doc files found **234 broken relative links** (511 relative links checked → 46% broken). Worst offenders:

| Broken | File |
| --- | --- |
| 35 | `server-launcher/03-platform-runtime/69. Browser/src/app/README.md` (vendored-export README pointing at missing assets) |
| 17 | `services/chat/chat-gateway/chat_docs/security/README.md` |
| 10 | `server-launcher/launch/README.md` |
| 8 | `apps/app-shell-app/platform-ops/scripts/deploy/README.md` |
| 8 | `launch/README.md` |
| 5 | `README.md` (repo root) |

Full list saved to the audit data (regenerate with the link scanner). Many are systemic, not one-off — see §2 and §4.

## 2. Root `README.md` is stale and non-portable

The repo-root `README.md` (164 lines) links to **machine-specific absolute paths from a *different* checkout**:

```
/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb…/launch/README.md
/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb…/launch/docker-compose.yml
/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb…/scripts/START.md
/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb…/scripts/SCRIPT_INVENTORY.md
```

The current checkout hash is `f7cc69fd…`, so every one of these links is dead, and they leak a local filesystem path into a tracked, user-facing file. It also links to `./apps/sandbox` which does not exist. Two other tracked docs carry the same hardcoded bind-mount paths:
- `apps/creative-app/db/postgres-schema/README.md`
- `libraries/artifacts/schema-packs/creative/postgres/README.md`

**Fix:** rewrite root README links as repo-relative; purge absolute `/mnt/wsl/...` paths everywhere.

## 3. Systemic stale boilerplate header — `packages/docs/README_INDEX.md`

**61 doc files** link to a non-existent `packages/` tree. There is **no top-level `packages/` directory** (the repo's layers are `apps`/`services`/`libraries`/`design_system`/`launch`/`env`/`scripts`). The common pattern is an auto-inserted header:

```
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
```

`launch/README.md` similarly points at `../packages/README.md`, `../apps/README.md`, `../services/README.md`, `../AGENTS.md`, and `../services/App-Shell/memory/docs/repo-structure.md` — none of which exist at those paths. This is generated boilerplate that was never repointed after the `packages/` → `libraries/` restructure. **Fix at the generator**, not file-by-file.

## 4. Untracked docs — 388 files

`git ls-files --others` (gitignored already excluded) finds 388 untracked markdown docs:

- **356** are under `apps/customer-success-app/sites/**` — see §5 (duplicate site copies).
- **22** are operational artifacts that arguably *should* be tracked or deliberately ignored, currently neither:
  - `apps/chat-app/PROVIDER_FALLBACK_RUNBOOK.md`
  - `apps/crm-app/OPERATIONAL_READINESS.md`, `OPERATIONAL_RUNBOOK.md`
  - `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`
  - `apps/crm-app/scrolls/checklists/*` (4 dated checklists)
  - `design_system/checklists/app-components/*` (13 component checklists) + `design_system/base/checklists/shader-tokenization/audit-latest.md`
- ~10 misc (`apps/app-shell-app/platform-ops/ANALYTICS-AND-DOMAINS-GO-LIVE.md`, site reports, etc.)

**Decision needed:** track the runbooks/checklists (they're operational source-of-truth) or add them to `.gitignore` if they're scratch. Right now they're invisible to anyone who clones.

## 5. Marketing-site content is duplicated 2–3× (divergent)

The marketing sites live at top level (`sites/leadcarvan`, `sites/yoursolarinfo`, `sites/wa-aas`, …) **and** are copied under the customer-success app:

| Location | leadcarvan `.md` | Tracked? |
| --- | --- | --- |
| `sites/leadcarvan/` | 322 | ✅ tracked |
| `apps/customer-success-app/Active/leadcarvan/` | 322 | ✅ tracked (second copy) |
| `apps/customer-success-app/sites/leadcarvan/` | 322 | ❌ untracked (third copy) |

These are **not** symlinks and **not** identical — `sites/leadcarvan/README.md` differs from the `cs-app/Active` copy, so the copies have already diverged. This is ~966 leadcarvan files (×3) plus similar fan-out for the other sites, and is the single biggest source of markdown bloat outside `.agents/`. **Fix:** pick one canonical home, replace the others with a symlink or build step, and delete the untracked third copy.

## 6. Generated artifacts on disk (informational — correctly gitignored)

- `apps/project-management-app/public/scrolls-docs/` — 719 generated docs, **gitignored** (correct).
- `apps/app-shell-app/model-inventory/out/` — generated, gitignored (correct).
- `*/sandbox-apps/*` (133) — vendored Figma/community exports; their READMEs/ATTRIBUTIONS account for many of the §1 broken links but are not ours to fix.

No action — flagged so the counts above reconcile.

---

## Recommended actions (priority order)

1. **Root `README.md`** — strip the 5 absolute `/mnt/wsl/...61c89deb.../` links + `./apps/sandbox`; make them repo-relative. (Also the 2 other docs in §2.) *Highest value, user-facing, ~1 file.*
2. **Fix the README-header generator** so the `packages/docs/README_INDEX.md` / `../AGENTS.md` links resolve (61 files) — fix the template + regenerate, don't hand-edit.
3. **De-duplicate the marketing sites** (§5) — choose canonical `sites/<name>`, drop the `cs-app/Active` and untracked `cs-app/sites` copies. Largest cleanup win.
4. **Resolve the 22 untracked operational docs** (§4) — track or ignore them explicitly.
5. **Sweep remaining broken links** in first-party docs (`services/chat/.../security/README.md`, `launch/README.md`, etc.) after #2 removes the systemic ones.

**Re-run the link scan after fixes** to confirm the 234 → near-zero for first-party docs.
