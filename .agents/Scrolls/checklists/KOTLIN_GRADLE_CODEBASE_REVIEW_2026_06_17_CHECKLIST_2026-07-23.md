---
status: active
source-report: .agents/reports/strategy-and-assessments/KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md
source-basename: KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/KOTLIN_GRADLE_CODEBASE_REVIEW_2026_06_17_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# KOTLIN_GRADLE_CODEBASE_REVIEW_2026_06_17 — execution checklist

Source report: `KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md` (`.agents/reports/strategy-and-assessments/KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Kotlin & Gradle Codebase Review — 2026-06-17 — sections: Part 1 — Build structure (Gradle); Part 2 — Kotlin code review (22 confirmed findings); Recommended order; Method note.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Part 1 — Build structure (Gradle)

- [ ] Assess & close: **`chat-gateway` composite** — one build of 7 modules wired in
- [ ] Assess & close: **`model-management`** — separate build, different stack (Ktor, Kotlin 2.3.21),
- [ ] Assess & close: `.gradle-local/caches` is **correctly gitignored** (`git ls-files` → 0). Not committed.
- [ ] Assess & close: `micronautVersion=4.9.4` (the Micronaut **platform/BOM**, read by the plugin) vs the

### Phase 3 — Recommended order

- [ ] Assess & close: **Fix the confirmed security/correctness bugs** K1–K12 (smallest, highest value).
- [ ] Assess & close: **B3 — add detekt + baseline**, wire into `qa`. Cheap, lasting gate; auto-catches god
- [ ] Assess & close: **B1 + B2 — convention plugin + `libs.versions.toml`** for the chat-gateway composite.
- [ ] Assess & close: **God-file decomposition**, incrementally, behind the detekt threshold.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
