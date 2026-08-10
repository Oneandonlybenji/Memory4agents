# Shell Final Burn-Down — Triage Group 5 (P2: Generated / Report-Shaped / Reference Rows)

Date: 2026-07-27
Agent: repo-orchestrator (triage agent 5 of 5, READ-ONLY)
Index under triage: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/shell.final.md`
Governing rule: shell.final.md:165 — "Generated mirrors and report-shaped checklists must be
regenerated or reconciled through their owner scripts/reports; do not hand-edit generated
inventories just to flip boxes."

---

## HEADLINE

**273 open rows in this bucket. 209 (77%) are bookkeeping — dedup, regeneration, or
already-satisfied. Only 64 are genuine product work, and 41 of those are one roadmap file.**

The single biggest number in the bucket — the **181 open rows in
`DS-checklists/app-components/app-shell-components.md`** — is **not component work at all**.
Every one of the 181 is an auto-appended row of the form:

```
- [ ] Recheck verifier Missing for line 33: [AccessibilityGuide.tsx](<../../../apps/app-shell-app/shell_components/AccessibilityGuide.tsx>) (missing path: ../../../apps/...)
```

180 cite `line N`; 1 cites `line header`. They were appended by a link-integrity verifier because
the relative link depth is wrong for this file's location, **not** because the components are
missing. Spot-checked 4/4 cited paths and all exist on disk:

- `apps/app-shell-app/shell_components/AccessibilityGuide.tsx` — EXISTS
- `apps/app-shell-app/shell_components/AccountSwitcher.tsx` — EXISTS
- `apps/app-shell-app/src/app/components/homeHeroFirstPaint.ts` — EXISTS
- `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` — EXISTS

Depth math: the file lives at `.agents/Scrolls/checklists/DS-checklists/app-components/`. `../../../`
resolves to `.agents/Scrolls/checklists/` — repo root needs **five** levels
(`app-components → DS-checklists → checklists → Scrolls → .agents → root`). The mirror was moved
into the Scrolls lane without rewriting link depth. **This is a regeneration/retirement job, one
command plus a lane decision — not 181 units of component work.**

---

## Generators

Generator sources: `design_system/scripts/generate-app-{component,page,tokenization}-checklists.mjs`.
Scripts registered in `design_system/tokens/JSON/package.json:14-17`.
Root wrapper exists for tokenization **only** (`package.json:243-244`).

| File | Generated? | Owner command | Source of truth |
| --- | --- | --- | --- |
| `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md` | YES — stale mirror + verifier residue | `bun run --cwd design_system/tokens/JSON generate:app-component-checklists` (no root wrapper) | `design_system/scripts/generate-app-component-checklists.mjs` → writes `design_system/checklists/app-components/app-shell-app-components.md` |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/app-shell-components.md` | YES — older stale mirror (byte-identical to Shellscrolls copy) | same as above | same as above |
| `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-components.md` | YES — byte-identical dup of the by-source copy (md5 `177926381e...`) | same as above | same as above |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/apps/app-shell-next.md` | YES — stale mirror, dead app id | `bun run --cwd design_system/tokens/JSON generate:app-page-checklists` (no root wrapper) | `design_system/scripts/generate-app-page-checklists.mjs` → writes `design_system/checklists/app-pages/apps/app-shell-app.md` |
| `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/app-shell-next.md` | YES — stale mirror, dead app id | `bun run index:app-tokenization` (root wrapper; check mode `bun run index:app-tokenization:check`) | `design_system/scripts/generate-app-tokenization-checklists.mjs` → writes `design_system/checklists/app-tokenization/apps/app-shell-app.md` |
| `.agents/reports/checklists/shell-app-tool-separation/shell.md` | YES — header says `generated-by: shell-app-tool-drift; do-not-edit` | `bun run architecture:surface-drift` (`--write`); check `architecture:surface-drift:check`; json `:json` | `scripts/tools/shell-app-tool-drift.mjs` (`package.json:295-297`) |
| `.agents/reports/checklists/shell-app-tool-separation/tools/shell-apps.md` | YES — same header | same as above | same as above |
| `.agents/Scrolls/checklists/by-source/.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md` | **NO** — orphaned mirror, source `.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md` **no longer exists**; this copy is now de-facto canonical | none (hand-owned) | itself |
| `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/cross-app/projects-url-gap-checklist-2026-06-03.md` | NO — hand-owned | none | itself |
| `APP_SHELL_NEXT_WORKING_CHECKLIST.md` ×3 (root / `current-source/` / `src/app/`) | NO — hand-owned, 3 divergent hand copies | none | root copy (see reconciliation) |
| `.agents/reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P0..P7_*.md` | NO — hand-authored report artifacts | none | themselves |

### Generator drift (report to the conductor)

1. **Dead mirror root.** Every `by-source/` mirror shadows `design_system/base/checklists/**`.
   That directory **does not exist**. The generators write to `design_system/checklists/**`.
   The whole `by-source/design_system/base/checklists/**` subtree is a mirror of a path that was
   removed. `.agents/Scrolls/checklists/README.md:8,28` still describes it as the live mirror lane.
2. **Missing root wrappers.** `index:app-tokenization` has a root wrapper; the component and page
   generators do **not**. Regeneration requires the `--cwd design_system/tokens/JSON` form. Worth a
   follow-up to add `index:app-components` / `index:app-pages` root scripts for symmetry.
3. **Dead app id.** `apps/app-shell-next` no longer exists (confirmed: `ls` fails); the live app is
   `apps/app-shell-app`. The generator now emits ids `app-shell-app` / `app-shell-app-components.md`.
   Every `*app-shell-next*` mirror in this bucket is keyed to a retired app.
4. **`.agents/reports/**` is gitignored** (`.gitignore:229` → `**/reports/`) and the P0–P7 and
   drift-draft files are **untracked**. They are local-only artifacts being counted in a tracked
   burn-down total.

---

## Per-file triage

### 1. `by-source/.agents/agents/APP_SHELL_FRONTEND_HUB_CHECKLIST.md` — 3/46, 43 open

**HAND-OWNED, now canonical** (upstream source deleted). Real strategic roadmap: registry contract
consolidation, launchpad rewiring, proxy permission enforcement, public/authenticated route
boundary, plus a P0–P2 phase ladder. Two of the 43 are verifier residue.

| Bucket | Count | Notes |
| --- | --- | --- |
| A (code-closeable) | ~14 | P0.1–P0.3, P0.6 drift tests, registry contract, launchpad registry-driven, route-boundary doc, app switcher/command palette |
| B (runtime-provable) | ~6 | public route parity, public smoke+a11y coverage, health/data-source badges, mobile behavior |
| C (human-blocked) | ~21 | the "Nice-To-Haves"/P2.1 block: marketplace, custom-hostname self-service, experimentation, recommendations, analytics, offline continuity — product decisions, not code gaps |
| D (regenerate) | 2 | lines 144–145 `Recheck verifier` rows (one is the shared `line header` strategy-link row) |

**Recommendation:** this file is the *only* genuinely heavy item in the bucket. Promote it out of
`by-source/` into the active Shellscrolls lane (its source is gone; it is not a mirror any more),
then split C-bucket "Nice-To-Haves" into a separate roadmap file so they stop dragging the RYG score.

### 2. `by-source/.../app-components/app-shell-components.md` — 169/173, 4 open

Byte-identical (md5 `177926381e768d5d213ef01df18da1fa`) to
`.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-components.md`.
Structure: 169 `[x]` file-inventory rows + 4 `[ ]` generic coverage tasks.

The 4 open coverage tasks are **verbatim identical** to the 4 tasks the DS-checklists copy already
closed on 2026-06-30 with substantial written evidence (path audit, `@wa-aas/ui-kit` promotion
analysis, `libraries/platform/ui/COMPONENT_COVERAGE.md` + `FullLibrary.tsx` coverage links,
`baseline.css` keyboard/forced-colors/reduced-motion citations).

| Bucket | Count |
| --- | --- |
| F (already satisfied; port the DS-checklists evidence) | 4 |

### 3. `by-source/.../app-pages/apps/app-shell-next.md` — 5/6, 1 open

Stale mirror keyed to the retired `app-shell-next`. Its own body already says so
(`module-catalog.yml` assigns the live surface to `apps/app-shell-app`; the label is "retained below
only as snapshot provenance"). The single open row is the shared
`Recheck verifier Missing for line header` strategy-doc-link row.

| Bucket | Count |
| --- | --- |
| D/E (regenerate to `design_system/checklists/app-pages/apps/app-shell-app.md`, retire the mirror) | 1 |

### 4. `by-source/.../app-tokenization/apps/app-shell-next.md` — 2/20, 18 open

Stale mirror keyed to the retired app. **CAUTION FOR THE CONDUCTOR:** regenerating does **not**
close these rows — it *relocates* them. The live equivalent
`design_system/checklists/app-tokenization/apps/app-shell-app.md` is **20 open / 0 done**, i.e.
*worse* than the mirror. These are genuine tokenization tasks (surface/spacing/radius/shadow/
typography/motion/z-index/a11y-state token mapping) plus a verification block.

| Bucket | Count | Notes |
| --- | --- | --- |
| A (code-closeable) | 13 | the 8 required tokenization categories + token-placement policy rows + raw-value audit + build/type-check row |
| B (runtime-provable) | 2 | forced-colors legibility; reduced-motion behavior at runtime |
| C (human-blocked) | 1 | "visual parity: representative desktop and mobile screens reviewed before/after" — needs a human eye |
| D (regenerate first) | 2 | header counts are stale (`apps/app-shell-next`); regenerate before starting work so the raw-value counts are real |

Sequencing: **regenerate first (`bun run index:app-tokenization`), then work the live file.** Do not
work the mirror.

### 5. `DS-checklists/app-components/app-shell-components.md` — 189/370, 181 open

**370 = 4 coverage tasks `[x]` + 185 file-inventory rows `[x]` + 180 `Recheck verifier … line N`
`[ ]` + 1 `Recheck verifier … line header` `[ ]`.** So 180 of the 185 inventory rows each carry a
*duplicate* open recheck row. Zero of the 181 open rows is component work.

| Bucket | Count |
| --- | --- |
| D (regenerate / retire; link-depth artifact) | 181 |

**This is the single highest-leverage item in the whole bucket.** Correct action per shell.final.md:165:
regenerate via `bun run --cwd design_system/tokens/JSON generate:app-component-checklists`, treat
`design_system/checklists/app-components/app-shell-app-components.md` (285 `[x]` / 4 open) as the
owner-script output, and retire the three Scrolls-lane mirrors. Do **not** hand-flip the 181.

### 6. `.agents/reports/checklists/shell-app-tool-separation/shell.md` — 0/4

Generated drift draft. Header: `<!-- generated-by: shell-app-tool-drift; do-not-edit -->`, body:
`Status: generated review draft — do not record completion here`. **Structurally unflippable in
place.** Findings are real (stale cross-app baseline, 266 sandbox-alias baseline entries across 184
files, 162 sibling-app-source entries across 55 files, 2 `apps-cannot-import-services` allowlist
exceptions) but must be copied into the active lane to be worked. File is untracked/gitignored.

| Bucket | Count |
| --- | --- |
| E (exclude from total; copy findings into active lane, regenerate via `bun run architecture:surface-drift`) | 4 |

### 7. `.agents/reports/checklists/shell-app-tool-separation/tools/shell-apps.md` — 0/1

Same generator, same "do not record completion here" status. Row: `tool/shell-apps` has runtime
files but no `launch.json` ownership contract. Suggested lane is **Toolsscrolls**, not Shellscrolls —
arguably out of scope for the Shell burn-down entirely.

| Bucket | Count |
| --- | --- |
| E (exclude; wrong lane + non-completion draft) | 1 |

### 8. `Shellscrolls/checklists/cross-app/projects-url-gap-checklist-2026-06-03.md` — 13/18, 5 open

Hand-owned, genuine, small.

| Bucket | Row |
| --- | --- |
| A | "Clean up the local Projects port ownership gap." |
| A | "Decide whether `libraries/platform/workspace-ui/dist` declarations should be generated, committed, or avoided in App Shell type-check paths." |
| A | "Promote the stale profile/team layout test fix." |
| B | "Add a production/staging smoke command for the exact public route set." |
| B/C | "Promote the recovery connector into durable operations." |

### 9–10. `current-source/` and `src/app/` `APP_SHELL_NEXT_WORKING_CHECKLIST.md` — 8 open each

Duplicate phantoms. See reconciliation below.

| Bucket | Count |
| --- | --- |
| E (retire as provenance; 16 phantom open rows) | 16 |

### 11. `.agents/reports/checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P0..P7_*.md` — 0 open, 197 done

| File | done |
| --- | --- |
| P0 Discovery Safety | 44 |
| P1 UI Kit Unification | 34 |
| P2 Structure Guardrails | 38 |
| P3 Sandbox Dead Components | 17 |
| P4 App Shell check-types | 12 |
| P5 Folder Ownership | 14 |
| P6 Guardrails Docs | 16 |
| P7 Sandbox Tail Cleanup | 22 |

Spot-check verdict below. All untracked/gitignored.

---

## Duplicate reconciliation

### A. `APP_SHELL_NEXT_WORKING_CHECKLIST.md` × 3

| Copy | md5 | lines | open/done | app id |
| --- | --- | --- | --- | --- |
| `Shellscrolls/checklists/APP_SHELL_NEXT_WORKING_CHECKLIST.md` | `12ba09d0…` | 111 | 8/14 | **`app-shell-app`** (current) |
| `Shellscrolls/checklists/current-source/…` | `fe9c164e…` | 99 | 8/14 | `app-shell-next` (retired) |
| `Shellscrolls/checklists/src/app/…` | `4b873a41…` | 78 | 8/14 | `app-shell-next` (retired) |

**RECOMMENDATION: the root copy is canonical. Retire the other two as provenance**, exactly as
precedent for `APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` (shell.final.md:152-156).

Evidence, checked line by line (full diff, not truncated):
- Root is the only copy with paths rewritten to the live `apps/app-shell-app`; the other two still
  reference the deleted `apps/app-shell-next` in goal, source list, verification commands, and
  route-audit rows.
- Root is a **semantic superset**. Each line unique to a sibling has a reworded counterpart in root:
  - sibling `- [x] Confirm quality:shell passes once repo-level boundary drift is corrected.`
    → root:75 `- [x] Confirm quality:shell completes successfully end-to-end.`
  - sibling `2026-06-06` Full GA helper-chain line → root:98 (expanded, with the `20` admin API
    entries / `9` service-stub detail at root:63)
  - sibling `2026-06-02` pricing/checkout ownership audit line → root:104 (verbatim)
  - `## API Inventory Snapshot` block present in root (`current-source` has it, `src/app` dropped it)
- All three have identical open/done counts (8/14) — nothing is lost by retiring the siblings.
- No `Recheck verifier` residue in any of the three (0/0/0), so this is a pure hand-copy fork.

**Net effect: −16 phantom open rows from the shell.final.md total, zero work performed.**

Add a Legacy-Exclusions entry to shell.final.md mirroring the wording at lines 152-156.

### B. `app-shell-components.md` × 5 (task named 3; there are 5)

| Copy | open/done | total | Component files (header) |
| --- | --- | --- | --- |
| `Shellscrolls/checklists/app-shell-components.md` | 4/169 | 173 | 167 |
| `Scrolls/checklists/by-source/design_system/base/checklists/app-components/…` | 4/169 | 173 | 167 |
| `Scrolls/checklists/DS-checklists/app-components/…` | 181/189 | 370 | 183 |
| `reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/…` | 4/173 | 177 | — |
| `Scrolls/archive/moved-docs-divergent-2026-06-25/design_system/checklists/app-components/…` | 4/173 | 177 | — |
| **LIVE generator output** `design_system/checklists/app-components/app-shell-app-components.md` | **4/285** | **289** | **276** |

**Why the totals differ — three causes, none of them "different work":**

1. **Different generation vintages of the same script.** The inventory row count tracks the number
   of component files at generation time: 167 → 173 → 183 → 276 as the app grew and was renamed.
   Same generator, different runs.
2. **Verifier residue (the 370).** DS-checklists = 4 coverage + 185 inventory `[x]` + **181 appended
   `[ ]` recheck rows**. The inventory is counted twice — once as a satisfied `[x]` file row, once
   as an open `[ ]` link-recheck row. `370 ≈ 2 × 185`. That, not extra scope, is the doubling.
3. **Hand annotation.** DS-checklists is the only copy whose 4 coverage tasks were closed (with
   2026-06-30 evidence). The two 173-copies left them open. Byte-identical md5 between the
   Shellscrolls and by-source 173-copies proves they are the same file in two places.

**RECOMMENDATION:**
- Canonical = **`design_system/checklists/app-components/app-shell-app-components.md`** (the actual
  generator output path). It is owner-script-owned and current (`app-shell-app`, 276 files).
- Before retiring DS-checklists, **port its 4 closed coverage tasks + 2026-06-30 evidence** into the
  generator output (or into a hand-owned companion note), since regeneration will reset them to `[ ]`.
- Retire all four Scrolls/reports mirrors as provenance. Fix `.agents/Scrolls/checklists/README.md:8,28`
  which still points at the dead `design_system/base/checklists/**` root.
- **Net effect: −181 open rows from the shell.final.md total, zero component work performed.**

---

## P0–P7 spot-check verdict

**Claim holds for the artifact-shaped rows I could re-derive; self-attested command rows are not
re-provable in a read-only wave.** Confirmed `0` open rows across all 8 files (197 `[x]`).

Rows verified against the filesystem:

1. **P5 §2** — `- [x] Update apps/app-shell-app/STRUCTURE_OWNERSHIP.md with catalog evidence…`
   → `apps/app-shell-app/STRUCTURE_OWNERSHIP.md` exists (4095 bytes, mtime 2026-07-24). Cross-linked
   from `apps/app-shell-app/README.md:7,22,57`. **TRUE.**
2. **P3 §2** — `- [x] Delete confirmed zero-import files.` (scoped to `apps/app-shell-app/src/sandbox`)
   → `find apps/app-shell-app/src/sandbox` for `PartnerAgentChat.tsx`, `PixelTrackingExample.tsx`,
   `ChatPreferenceControls.tsx` returns **empty**. (Copies survive in `apps/tech-app/tech_components/`
   and `apps/app-shell-app/platform/workspace-ui/src/chat/` — both outside P3's declared sandbox
   scope, so not a contradiction.) **TRUE.**
3. **P6 §3** — `- [x] Run node design_system/scripts/check-app-component-boundaries.mjs.` and
   `- [x] Run bun run --cwd design_system/base/mirrored-components check:drift.`
   → both targets exist: the `.mjs` file is present, and
   `design_system/base/mirrored-components/package.json:28` defines
   `"check:drift": "node tooling/check-drift.mjs"`. Commands are real and runnable. **TRUE (runnable).**
4. **P4 §** — `- [x] Run bun run --cwd apps/app-shell-app/src/app build` / check-types recovery
   → `apps/app-shell-app/src/app/package.json:26` defines
   `"check-types": "tsc --noEmit --incremental false"`. Script exists as claimed. **TRUE (script present).**

**Honest framing:** rows shaped `- [x] Run <build/test command>` (P2 §"Build app-shell-app after
sandbox changes", P4 §"Run … build") are **self-attested**. I confirmed the commands exist and are
wired, but re-proving their exit status requires running builds, which this wave forbids. No
contradiction was found in any row I could check. **No evidence the 100%-done claim is inflated.**

Separate concern: all 8 files are **untracked and gitignored** (`.gitignore:229 → **/reports/`).
They are local-only artifacts feeding a tracked burn-down index. Either `git add -f` them or drop
them from the counted total — right now the index depends on files that don't exist for anyone else.

---

## Bucket totals for this group

| Bucket | Count | Share |
| --- | --- | --- |
| A — code-closeable | 30 | 11% |
| B — runtime-provable (containers up) | 10 | 4% |
| C — human-blocked / product decision | 24 | 9% |
| **D — generated (regenerate only, never hand-flip)** | **184** | **67%** |
| E — retire / obsolete / wrong lane | 21 | 8% |
| F — already satisfied, flippable with evidence | 4 | 1% |
| **Total open** | **273** | |

**Bookkeeping (D+E+F) = 209 rows = 77% of the bucket.** Genuine work = 64 rows, of which 41 sit in
one hand-owned roadmap file.

Recommended reduction of the shell.final.md counted total, all zero-code:
- −181 (DS-checklists regenerate/retire)
- −16 (retire the two duplicate working-checklist copies as provenance)
- −5 (exclude the two `do-not-edit` drift drafts)
- −4 (port DS-checklists coverage-task evidence to the by-source/Shellscrolls copies, or retire them)
- −1 (retire the stale `app-pages/apps/app-shell-next.md` mirror)
- **= −207 open rows without touching product code.**

---

## Handoff — top 8 A/B/F candidates

Ordered by leverage. Bucket D/E items above are *conductor decisions*, not specialist work, and are
deliberately excluded from this list.

1. **[F, ~5 min]** Port the 4 closed coverage-task evidence blocks from
   `DS-checklists/app-components/app-shell-components.md` into the canonical generator output.
   Specialist: **docs-scribe**. Unblocks the D-bucket retirement without losing the 2026-06-30 audit.
2. **[A, small]** Regenerate the tokenization checklist (`bun run index:app-tokenization`), then work
   `design_system/checklists/app-tokenization/apps/app-shell-app.md` starting with **Surface tokens**
   (backgrounds/foregrounds/borders/dividers/overlays/focus rings). Specialist:
   **design-system-steward**. *Ordered — regenerate before working.*
3. **[A, small]** Tokenization: **Radius + Shadow + Z-index/opacity** rows (mechanical, low-risk,
   parallelizable with #2 once regenerated). Specialist: **design-system-steward**.
4. **[A, medium]** Hub P0.2 — consolidate the registry/manifest source of truth
   (`services/App-Shell/platform/app-registry/*.yml` vs
   `libraries/platform/app-shell/src/manifest/subapps.json`). Specialist: **integration-engineer**.
   *Contract-first: this is the seam that P0.3/P0.4 and the launchpad rewiring both consume — do it
   before any builder touches launchpad.*
5. **[A, medium]** Hub P0.3 — enforce registry app-specific permissions on direct protected routes in
   `apps/app-shell-app/src/app/proxy.ts` (today it checks session presence only). Specialist:
   **backend-builder**. *Ordered after #4.*
6. **[A, small]** `projects-url-gap` — decide and implement the
   `libraries/platform/workspace-ui/dist` declaration policy (generate / commit / exclude from App
   Shell type-check paths). Specialist: **platform-ops**. Independent, parallel-safe.
7. **[A, small]** `projects-url-gap` — clean up the local Projects port ownership gap. Specialist:
   **platform-ops**. Independent, parallel-safe with #6.
8. **[B, medium]** Hub — public route smoke + accessibility coverage, and the
   `projects-url-gap` production/staging smoke command for the exact public route set (one runtime
   pass covers both). Specialist: **runtime-prover** → **qa-verifier**. *Requires containers up.*

### Acceptance criteria for the handoff

- #1: the 4 coverage tasks appear `[x]` with their 2026-06-30 evidence in the canonical file; a
  regeneration run does not silently drop them.
- #2/#3: `bun run index:app-tokenization:check` exits `0`; raw unit/effect/typography counts in the
  regenerated header strictly decrease; `bun run --cwd apps/app-shell-app/src/app check-types` clean.
- #4: exactly one registry contract module; no duplicate hand-written client; no
  `apps/**` → `services/**` import introduced (`bun run check:repo-structure` clean).
- #5: an unauthorized direct app route returns `403` (not `200`, not merely `401`); regression test
  added and passing.
- #6/#7: `bun run check-types` clean; dev Projects surface starts on the documented port.
- #8: named public routes return `200` with expected shape against a live stack; a11y smoke passes;
  results recorded in the Shellscrolls lane with the command and timestamp.

### Parallelism

- Independent / parallel-safe: #1, #6, #7 (and #2/#3 with each other, after the regeneration).
- Ordered: regenerate → #2/#3. #4 → #5. #8 last (needs containers).

---

## Drift / notes

- `.agents/Scrolls/checklists/README.md:8,28` documents `by-source/` as mirroring
  `design_system/base/checklists/**`, a directory that no longer exists. Generators write to
  `design_system/checklists/**`.
- No root `bun run` wrappers for the component and page checklist generators (tokenization has one).
  Suggest adding `index:app-components` / `index:app-pages`.
- `apps/app-shell-next` is fully retired; several mirrors in this bucket are still keyed to it.
- `.agents/reports/**` is gitignored; the P0–P7 files and both drift drafts are untracked yet counted
  in a tracked burn-down index.
- **Research-lane report suppressed.** My standing instructions call for a report under
  `.agents/Scrolls/research/`; the task's HARD RULE ("do NOT edit any file except your own triage
  output file") takes precedence. This scratchpad file is the only artifact written.
