---
status: active
source-report: .agents/reports/strategy-and-assessments/GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md
source-basename: GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/GUARDRAILS_SEVERITY_REVIEW_2026_06_15_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# GUARDRAILS_SEVERITY_REVIEW_2026_06_15 — execution checklist

Source report: `GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md` (`.agents/reports/strategy-and-assessments/GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Guardrails Flags — Multi-Agent Severity Review — sections: Executive summary; Tier 1 — Genuine over-claims (fix first); Tier 2 — Legend-dependent reclassifications (not safety gaps); Tier 3 — Under-claims (doc is stale; reality is stronger); UNVERIFIABLE-FROM-REPO; Prose-accuracy fixes (flag is correct, text is wrong); Confirmed accurate (no change); Recommended doc edits (actionable, in priority order).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: **One real hole:** the local pre-commit hook is claimed 🟢 in 5 places but `.githooks/` does not exist (Tier 1). The coverage helper is the only other 🟢 wired nowhere.
- [ ] Assess & close: **The docs also *undersell* themselves:** the formatter check and OSV scanner are wired-and-blocking but flagged weaker; two release gates exist-but-gated yet are marked 🔴 GAP and contradict their *own* table rows (Tier 3). These survive the doc's own legend cleanly.

### Phase 3 — Tier 1 — Genuine over-claims (fix first)

- [ ] Assess & close: **Entries:** `ARCHITECTURE-AND-BOUNDARIES.md:19-22` (prose), `:46` (table), `:75` (gap #3); `SECURITY-AND-SECRETS.md:13-15` (cross-cutting fact), `:60` (gap #3). Findings ARCH-07, ARCH-15, ARCH-19, SEC-01, SEC-20.
- [ ] Assess & close: **Evidence:** `.githooks/` does **not exist on disk** (`ls` → No such file or directory) and is **not git-tracked** (`git ls-files .githooks/` is empty; no `pre-commit` anywhere, no husky/lefthook). `package.json:6` `hooks:install` only runs `git config core.hooksPath .githooks` — it **creates no hook file**. So `core.hooksPath` points at a non-existent directory and **nothing runs on commit**. The underlying guard scripts (`check:large-files`, `check:no-foreign-artifacts`, `security:secrets`) do exist and *are* wired in CI — only the local staged-hook layer is missing.
- [ ] Assess & close: **Fix:** Either commit a real `.githooks/pre-commit` that runs the staged guards, or change all five entries to 🔴 GAP and state that these guards are enforced **only in CI**, and that `hooks:install` merely sets `core.hooksPath` without scaffolding a hook.
- [ ] Assess & close: **Entry:** `CODE-QUALITY-AND-CI.md:31` (CQ-06).
- [ ] Assess & close: **Evidence:** `test:coverage` (`package.json:261`) and `scripts/testing/check-coverage-threshold.mjs` **exist**, but no `.github/workflows/*.yml` invokes either (the only "coverage" hit is the unrelated `RLS Policy Coverage` in `security.yml`). CI's unit-test step is plain `bun run test` (`ci.yml:312`) / `changed:test` (`ci.yml:124`) — no `--coverage`, no threshold check. Runnable-but-ungated = 🟡.
- [ ] Assess & close: **Fix:** Downgrade to 🟡 MANUAL. (Gap #4 at `:59`, CQ-22, only claims the helper *exists* — that is accurate; just don't let it read as "enforced.")
- [ ] Assess & close: **Entry:** `ARCHITECTURE-AND-BOUNDARIES.md:47` (ARCH-08).
- [ ] Assess & close: **Evidence:** `scripts/repo/cli.mjs` exists and its content is correct, but it is **referenced by no workflow**. CI's metadata gate uses a *different*, genuinely-wired script: `quality:repo-metadata` → `scripts/quality/check-repo-metadata.mjs` (`package.json:305`, invoked `ci.yml:97`/`:270`). The metadata gate is real; the row names the wrong script.

### Phase 4 — Prose-accuracy fixes (flag is correct, text is wrong)

- [ ] Assess & close: **SEC-02** (`SECURITY:27`): says "6 high-confidence patterns" — `check-secret-hygiene.mjs` actually defines **~10** (adds JWT, Stripe, Twilio, DB DSN). Flag stays 🟢; update the count.
- [ ] Assess & close: **ARCH-06** (`ARCHITECTURE:45`): anti-bloat guards are correctly 🟢 (CI-wired), but the trailing **"+ `.githooks/pre-commit` staged mode"** clause is false (see Tier 1). Delete that clause.
- [ ] Assess & close: **SEC-27** (`SECURITY:67`): flag stays 🟡, but "still lacks … signature" is **stale** — SBOM signing now exists (`ci.yml:376-388` cosign `sign-blob`, `:411-415` attest, push-only). The license-enrichment gap *does* still hold (`generate-release-sbom.mjs` license fields are all `NOASSERTION`). Split the subclaim.
- [ ] Assess & close: **REL-12 / REL-22** (`RELEASE:41`, `:56`): the cited `…/platform-ops/scripts/deploy/DR_RUNBOOK.md` **does not exist** at that path (also referenced in `dr-drill.yml:6`) — broken reference; fix or restore it.

### Phase 5 — Recommended doc edits (actionable, in priority order)

- [ ] Assess & close: **Disambiguate the legend first** (`ARCHITECTURE-AND-BOUNDARIES.md:13-17`): decide whether 🟢 means "blocking PR/push check" or "active in production / wired," and apply consistently. This alone resolves all of Tier 2 — do it before reflagging individual rows.
- [ ] Assess & close: **`ARCHITECTURE-AND-BOUNDARIES.md`**: lines 19-22, 45 (clause only), 46, 75 → reflect that no `.githooks/pre-commit` exists (Tier 1); line 47 → re-point the row to the actually-wired `quality:repo-metadata`.
- [ ] Assess & close: **`SECURITY-AND-SECRETS.md`**: lines 13-15, 60 → pre-commit hook is absent (Tier 1); 66 → OSV is now 🟢 **and SHA-pin the `@v2.2.1` action**; 27 → pattern count 6→~10; 67 → SBOM signing now exists, keep only the license-enrichment gap.
- [ ] Assess & close: **`CODE-QUALITY-AND-CI.md`**: line 31 → coverage helper 🟡 (Tier 1); 49 & 62 → formatter check 🟢 (under-claim).
- [ ] Assess & close: **`RELEASE-AND-RUNTIME-OPS.md`**: line 54 → SLO gates 🔴→🟡 (match line 44); 60 → Cloudflare edge 🔴→🟡 (match line 40); 55 → mark UNVERIFIABLE, note CODEOWNERS present; 41/56 → fix the missing DR_RUNBOOK path.
- [ ] Assess & close: After edits, per `CLAUDE.md`'s `update-guardrail-flag` guidance, re-stamp the "Verified against the tree on …" date in each file.

### Phase 6 — Method & caveats

- [ ] Assess & close: **Static only.** Guards were inspected, not executed — the flag is about wiring, not pass/fail (running them in this sandbox would throw env/DB/network errors and falsely "fail" correctly-green guards).
- [ ] Assess & close: **Merge-enforcement is external.** `required-checks.json` is a manifest; whether a check actually blocks merge depends on GitHub branch protection (outside the repo) and was treated as UNVERIFIABLE, not a mismatch.
- [ ] Assess & close: **Legend tension is real.** The strict "PR/push blocking" reading drove the Tier-2 reclassifications; under the legend's "or active in production" clause those are defensible. Tier 1 over-claims and all under-claims stand under any reading.
- [ ] Assess & close: This file lives under `.agents/reports/` (gitignored via `**/reports/`); it was force-added to track it.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
