# `.agents/` Markdown Organization Audit — 2026-07-22

**Scope:** all **3,103** markdown files under `.agents/` (excluding `node_modules`). **Mode:** audit + plan; no doc moves performed — findings feed [Phase 5](../../Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_5.md).
**Predecessor:** [AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-06-25.md](AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-06-25.md) (1,419 files then). This report is the delta + current drift list.
**Companions:** [file index](../../knowledge-base/Scrolls/indexes/agents-markdown-file-index-2026-07-22.md) · [strategy](../../knowledge-base/Scrolls/strategies/agents-markdown-organization-strategy-2026-07-22.md).

---

## TL;DR

The tree is still fundamentally healthy, and the June plan mostly worked — but it grew **+1,684 files in 4 weeks** (1,419 → 3,103), almost entirely in the *intended* lanes (`reports/` 141→719, `Scrolls/` 456→710, `knowledge-base/Scrolls/` 0→539, `models/claude/skills/` via new skill imports). The two problems that were true in June are still true:

1. **The tracked landing zones never drained.** `moved-docs/` is still 129 tracked files, `imported-docs/` still 8. *(Correction during Phase 5 execution: Phase 4 had in fact **copied** 105 of them into `reports/*/from-moved-docs/` in June — the failure was that the tracked originals were never deleted, so the drain never completed. Resolved 2026-07-22: all 137 routed/deduped, both dirs deleted.)*
2. **The June strategy is now factually wrong.** It states `knowledge-base/Scrolls/` "does not exist"; today it is the 539-file *tracked* scrolls lane and the destination current work actually uses. Superseded by the 2026-07-22 strategy.

## What changed since 2026-06-25

| Area | June | Today | Verdict |
| --- | --- | --- | --- |
| Total md files | 1,419 | 3,103 | Growth in intended lanes; no new generated explosion. |
| `knowledge-base/Scrolls/` | did not exist | 539 tracked (apps 428, indexes 46, strategies 34, checklists 31) | New canonical tracked scrolls lane — strategy must acknowledge it. |
| `.agents/apps/*scrolls/` | 305 (gitignored) | 9 residual | Migration to `knowledge-base/Scrolls/apps/` effectively done; residue remains. |
| `.agents/reports/` | 141 | 719 | Heavy use. New `index-reports/` category (127) is **not** in the CLAUDE.md category list. |
| `moved-docs/` / `imported-docs/` | 129 / 8 tracked | 129 / 8 tracked | **Unchanged — still the real git mess.** |
| `design system/` space-dir | flagged | still present (8 md, INDEX 🔴 0/18 links) alongside `design-system/` (11 md, 🟢) | Rename in flight on this branch (git status shows the old checklist deleted); finish it. |
| Tracked total | 559 | 1,568 | The "committed knowledge" bucket tripled — organize-carefully surface is much bigger now. |

## Current drift findings (each has a Phase 5 item)

1. **`moved-docs/` (129) + `imported-docs/` (8) still tracked.** Phase 4 P1 routing is claimed-but-missing (`from-moved-docs/` dirs absent). Resolution unchanged from June: per-file route to `reports/<category>/` or the real tree, then delete the dirs.
2. **`knowledge-base/design system/` vs `design-system/`.** Old space-dir still holds 8 files incl. a 🔴 `INDEX.md` (0/18 links resolve). The hyphen-dir is live. Finish the move, leave a tombstone note or nothing.
3. **CLAUDE.md report-category list drifted.** Actual lane has three categories CLAUDE.md doesn't list — `index-reports/` (127 md, generated index-audit output), `sprint-updates/` (2), `backend-and-data/` (1) — plus one stray report at the lane root (`CODEX_SPARK_MULTI_AGENT_PROCESS_ROLLOUT_REPORT_2026-06-22.md`) violating the "no files at this root" rule. Update the CLAUDE.md list and re-home the stray.
4. **Residual `.agents/apps/` lane (9 files)** — `CRMscrolls/checklists` 7, `Financescrolls/checklists` 1, 1 index. CLAUDE.md still names `.agents/apps/<App>scrolls/checklists/` as an active lane. Either finish the migration and update CLAUDE.md, or declare the lane active-again explicitly.
5. **June strategy contradicts reality** (`.agents/Scrolls/strategies/agents-docs-reorganization-strategy.md`): says `knowledge-base/Scrolls` doesn't exist, calls `.agents/apps/*scrolls` the live app lane. Marked superseded by the 2026-07-22 strategy.
6. **Root-wide `rg` sweeps are blind to ~1,430 files** (`.gitignore:225` ignores `.agents/Scrolls/`; `**/reports/` ignores the report lane). Targeted lane searches (`rg <term> .agents/Scrolls/checklists`) do work. Document the `--no-ignore` requirement wherever sweep commands are prescribed (CLAUDE.md's checklist-search command is safe; ad-hoc audits are not).
7. **Naming split in checklist lanes:** SCREAMING_SNAKE (`AGENTS_DOCS_REORG_PHASE_4.md`, `COMPLETION_CHECKLIST.md`) vs kebab-dated (`search-platform-rollout-checklist-2026-06-29.md`). Kebab-dated is the convention in every tracked lane; adopt it for new files (don't mass-rename).
8. **Index health** (`.agents/INDEX.md`, 259 index files): 🟢 234 · 🟡 3 · 🔴 6 · ⚪ 16. The 🔴s cluster in the space-dir INDEX and legacy Shellscrolls memory indexes — all either die with finding 2 or belong to `legacy/` trees Phase 4 already scoped.

## Confirmed healthy (leave alone)

- `models/claude/skills/` (563 md) — large but intentional: imported skill packs with references/workflows subtrees.
- `knowledge-base/Scrolls/apps/` (428) — consistent per-app shape (`analysis/checklists/docs/readiness/reports/research/runbooks/strategies/tools`).
- `agents/` pods (146), `tool/` (35), `policies/`, `prompts/`, `guardrails/`, `infra/` — coherent, indexed, no action.
- `.agents/Scrolls/archive/` (98) — proper archive lane; keep sending retired docs there.

## Method

`find`-based inventory (not `rg` — see finding 6) into per-directory counts; `git ls-files` for the tracked split; `.agents/INDEX.md` for index health; spot-reads of the June audit, parent strategy, and Phase 3/4 checklists for continuity. Raw file list retained in session scratchpad only.
