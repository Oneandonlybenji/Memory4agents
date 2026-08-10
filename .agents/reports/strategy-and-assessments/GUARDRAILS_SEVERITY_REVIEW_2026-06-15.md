# Guardrails Flags — Multi-Agent Severity Review

_Generated: 2026-06-15 · Scope: the enforcement-status flags (🟢 LIVE / 🟡 MANUAL / 🔴 GAP) in `.agents/knowledge-base/guardrails/*.md` (5 files). · Method: 5 per-file verifier agents statically inspected every flagged claim against the live tree (`.github/workflows/*.yml`, `package.json`, guard scripts, `launch/*`, compose, terraform) — **without executing the guards** — then every non-confirmed verdict was independently re-checked by a second adversarial agent that tried to refute the correction. Run: 26 agents, ~824k tokens._

> **What "severity" means here.** The flag *is* the severity: it rates **enforcement strength**, not whether a guard passes. 🟢 LIVE = enforced automatically; 🟡 MANUAL = exists but nothing runs it automatically / advisory; 🔴 GAP = absent. Confirming severities = checking each flag against what is actually wired.

## Executive summary

Counts below are **distinct guardrails** (the headline), with **doc-entry counts** in parentheses where the same guardrail is restated across a table row + a "Gaps" list item. Reviewed: ~45 distinct guardrail claims (~80 doc entries).

| Verdict (distinct guardrails) | Count |
| --- | --- |
| **CONFIRMED** (flag accurate) | ~31 |
| **MISMATCH** (flag should change) | 13 (≈20 doc entries) |
| **UNVERIFIABLE-FROM-REPO** | 1 |

Of the 13 mismatches, the headline is **not** "14 dangerous over-claims." Broken down honestly:

| Category | Distinct | What it means |
| --- | --- | --- |
| **Genuine over-claims** (🟢 unsupported under *any* reading) | **2** | pre-commit hook (absent), coverage helper (wired nowhere) |
| **Citation fix** (a working alternative *is* wired) | 1 | repo-metadata CLI row names the wrong script |
| **Strict-reading reclassifications** (legend-dependent) | 4 | push-only / scheduled automation flagged 🟢 |
| **Under-claims** (doc *undersells* real coverage — stale) | 4 (≈6 entries) | formatter, OSV, SLO gates, CF-edge |
| **Flag-vs-strict-rubric** (arguably already correct) | 2 | dispatch-only break-glass deploy/rollback |

Adversarial agreement: **21/21** disputed doc-entries — the second reviewer agreed with every correction (consensus on the *facts*; the framing tiers below are mine). `APP-SHELL-STRUCTURE-AND-UI-KIT.md` (6 claims) was **100% accurate**.

### Read-this-first: the headline message

The docs are **mostly accurate**, and the two most actionable findings cut in *opposite* directions:
1. **One real hole:** the local pre-commit hook is claimed 🟢 in 5 places but `.githooks/` does not exist (Tier 1). The coverage helper is the only other 🟢 wired nowhere.
2. **The docs also *undersell* themselves:** the formatter check and OSV scanner are wired-and-blocking but flagged weaker; two release gates exist-but-gated yet are marked 🔴 GAP and contradict their *own* table rows (Tier 3). These survive the doc's own legend cleanly.

### The legend is ambiguous — that's the root cause of most disputes

The verifiers applied a **strict** 🟢 = "blocking on `pull_request`/`push`." But the legend (`ARCHITECTURE-AND-BOUNDARIES.md:15`) also allows _"**or is active in production**,"_ and the RELEASE file is looser still — its 🟢 section is titled _"Existing & active (🟢 LIVE / **wired**)"_ and it explicitly reserves 🟡 for things _"built but not live"_ (`RELEASE-AND-RUNTIME-OPS.md:15`). Under *that* definition, push-only build/deploy automation and working manual production tools are arguably 🟢. **The single highest-value fix is to disambiguate the legend** (pick: "blocking check" vs "a violation is caught" vs "active in production") — that resolves the entire Tier 2 at once. Until then, Tier 2 items are judgment calls, **not** safety gaps.

---

## Tier 1 — Genuine over-claims (fix first)

These 🟢 flags are unsupported under **any** reading of the legend: the guard is absent, or wired into no workflow at all and not "active in production."

### 🟢→🔴 The pre-commit hook does not exist (5 doc entries, one root cause)
- **Entries:** `ARCHITECTURE-AND-BOUNDARIES.md:19-22` (prose), `:46` (table), `:75` (gap #3); `SECURITY-AND-SECRETS.md:13-15` (cross-cutting fact), `:60` (gap #3). Findings ARCH-07, ARCH-15, ARCH-19, SEC-01, SEC-20.
- **Evidence:** `.githooks/` does **not exist on disk** (`ls` → No such file or directory) and is **not git-tracked** (`git ls-files .githooks/` is empty; no `pre-commit` anywhere, no husky/lefthook). `package.json:6` `hooks:install` only runs `git config core.hooksPath .githooks` — it **creates no hook file**. So `core.hooksPath` points at a non-existent directory and **nothing runs on commit**. The underlying guard scripts (`check:large-files`, `check:no-foreign-artifacts`, `security:secrets`) do exist and *are* wired in CI — only the local staged-hook layer is missing.
- **Fix:** Either commit a real `.githooks/pre-commit` that runs the staged guards, or change all five entries to 🔴 GAP and state that these guards are enforced **only in CI**, and that `hooks:install` merely sets `core.hooksPath` without scaffolding a hook.

### 🟢→🟡 Coverage helper is not wired into any workflow
- **Entry:** `CODE-QUALITY-AND-CI.md:31` (CQ-06).
- **Evidence:** `test:coverage` (`package.json:261`) and `scripts/testing/check-coverage-threshold.mjs` **exist**, but no `.github/workflows/*.yml` invokes either (the only "coverage" hit is the unrelated `RLS Policy Coverage` in `security.yml`). CI's unit-test step is plain `bun run test` (`ci.yml:312`) / `changed:test` (`ci.yml:124`) — no `--coverage`, no threshold check. Runnable-but-ungated = 🟡.
- **Fix:** Downgrade to 🟡 MANUAL. (Gap #4 at `:59`, CQ-22, only claims the helper *exists* — that is accurate; just don't let it read as "enforced.")

### 🟢→🟡 Repo-metadata CLI row cites an unwired script
- **Entry:** `ARCHITECTURE-AND-BOUNDARIES.md:47` (ARCH-08).
- **Evidence:** `scripts/repo/cli.mjs` exists and its content is correct, but it is **referenced by no workflow**. CI's metadata gate uses a *different*, genuinely-wired script: `quality:repo-metadata` → `scripts/quality/check-repo-metadata.mjs` (`package.json:305`, invoked `ci.yml:97`/`:270`). The metadata gate is real; the row names the wrong script.
- **Fix:** Either re-point the row to `quality:repo-metadata` (stays 🟢), or move `cli.mjs` to 🟡. (Gap #6 at `:78`, ARCH-18, only claims `cli.mjs` was *fixed* — accurate; leave it.)

---

## Tier 2 — Legend-dependent reclassifications (not safety gaps)

Real automation that is **not a blocking PR/push gate**, flagged 🟢. Whether these are "wrong" depends entirely on the unresolved legend question above — under a strict "blocking check" reading they are 🟡; under "active in production / wired" they are fine. **Resolve the legend first; don't bulk-reflag these as holes.**

**2a — Strict-reading reclassifications (push/scheduled automation).** Lean 🟡 under a strict reading; defensible 🟢 under "active in production."

| Finding | Entry | Now | Strict | Why |
| --- | --- | --- | --- | --- |
| SEC-10 | `SECURITY:35` SBOM generation | 🟢 | 🟡 | `ci.yml:372-374` gated `if: push && ref main/development` — never runs on PR. Doc says "Required? No". |
| SEC-11 | `SECURITY:36` Gradle dep submission | 🟢 | 🟡 | `security.yml:241-257` job `if: push` — not a PR gate; feeds dependency graph. |
| SEC-12 (+SEC-22 `:62`) | `SECURITY:37` Dependabot | 🟢 | 🟡 | `.github/dependabot.yml` is a native **scheduled** service; invoked by no workflow; can't block a merge. Config breadth (docker×2, gradle×9) is real. |
| CQ-13 | `CODE-QUALITY:38` contract pipeline (nightly) | 🟢 | 🟡 | `contract-pipeline-nightly.yml` triggers **only** `schedule` + `workflow_dispatch`. Doc itself says "Not a per-PR check by design." |

**2b — Arguably already correct (manual production tooling).** The verifiers' strict rubric flagged these 🟡, but under the RELEASE file's own legend ("active / wired"; 🟡 = "built but not live") a *working* manually-triggered prod tool is reasonably 🟢. The "manual only" prose describes the **trigger**, not a gate claim — so this is **not** a prose contradiction. Recommend **leaving 🟢** (or adding a "manual/break-glass" marker), not downgrading.

| Finding | Entry | Now | Note |
| --- | --- | --- | --- |
| REL-05 | `RELEASE:27` Release Rollback | 🟢 | `release-rollback.yml` is `workflow_dispatch`-only, `environment: production` gated; a live recovery tool. |
| REL-06 | `RELEASE:28` Deploy Production (break-glass) | 🟢 | `deploy-production.yml` is `workflow_dispatch`-only by design (auto-trigger intentionally removed); a live escape hatch. |

---

## Tier 3 — Under-claims (doc is stale; reality is *stronger*)

Good news that the docs haven't caught up to. Worth fixing so the docs don't under-sell real coverage.

| Finding | Entry | Now | Verified | Why |
| --- | --- | --- | --- | --- |
| CQ-17 / CQ-25 | `CODE-QUALITY:49` & gap #7 `:62` Formatter check | 🟡 | 🟢 | `format:check` is invoked **blocking** in `ci.yml:130` (PR) and `:306` (push), no `continue-on-error`. The "local run fails on drift" caveat is about pass/fail, not wiring. |
| SEC-26 | `SECURITY:66` gap #9 broader vuln tooling | 🟡 | 🟢 | An **OSV Scanner** job now exists: `security.yml:190-212` (`google/osv-scanner-action@v2.2.1`), runs on PR+push, no `if:`-gate, no `continue-on-error`. "OSV…not added" is stale. (Note: the action is **tag-pinned `@v2.2.1`, not SHA-pinned**, unlike its siblings — worth hardening.) |
| REL-20 | `RELEASE:54` gap #3 SLO freeze gates | 🔴 | 🟡 | Not absent: `release-train.yml:268` + `release-policy.yml:59` carry the `if: vars.ERROR_BUDGET_ENABLED` steps and `error-budget.sh` exists — gated-off = 🟡. **Internally inconsistent** with line 44 (REL-15) which already flags the same guard 🟡. |
| REL-26 | `RELEASE:60` gap #9 Cloudflare edge security | 🔴 | 🟡 | Not absent: `cloudflare-security.tf` (WAF `:73`, rate-limit `:107`, SSL `:30`, DNSSEC `:57`) + `-lb`/`-healthcheck` exist; apply is operator-gated. **Inconsistent** with line 40 (REL-11) which flags it 🟡. |

---

## UNVERIFIABLE-FROM-REPO

| Finding | Entry | Now | Verified | Why |
| --- | --- | --- | --- | --- |
| REL-21 | `RELEASE:55` gap #4 Release sign-off external config | 🔴 | UNVERIFIABLE | Branch-protection, the required-status-check on `release-policy`, and `environment: production` approval reviewers are **GitHub-UI/ruleset settings outside the repo** — can't be confirmed or denied from files. In-repo sub-parts *do* exist (`.github/CODEOWNERS` with `/launch/env/releases/** @platform-team`; `release-policy.yml` PR-triggered; `environment: production` referenced). The doc's 🔴 honestly frames it as external; recommend marking it UNVERIFIABLE rather than a definitive GAP, and noting CODEOWNERS is present. |

> The SECURITY file's "Required? Yes" column (SEC-02..SEC-15) and other merge-required assertions carry the same caveat: the **wiring** is confirmed LIVE, but the **merge-blocking** dimension depends on branch protection and is UNVERIFIABLE-FROM-REPO. These were *not* counted as mismatches.

---

## Prose-accuracy fixes (flag is correct, text is wrong)

These do **not** change a flag but the surrounding text is inaccurate:

- **SEC-02** (`SECURITY:27`): says "6 high-confidence patterns" — `check-secret-hygiene.mjs` actually defines **~10** (adds JWT, Stripe, Twilio, DB DSN). Flag stays 🟢; update the count.
- **ARCH-06** (`ARCHITECTURE:45`): anti-bloat guards are correctly 🟢 (CI-wired), but the trailing **"+ `.githooks/pre-commit` staged mode"** clause is false (see Tier 1). Delete that clause.
- **SEC-27** (`SECURITY:67`): flag stays 🟡, but "still lacks … signature" is **stale** — SBOM signing now exists (`ci.yml:376-388` cosign `sign-blob`, `:411-415` attest, push-only). The license-enrichment gap *does* still hold (`generate-release-sbom.mjs` license fields are all `NOASSERTION`). Split the subclaim.
- **REL-12 / REL-22** (`RELEASE:41`, `:56`): the cited `…/platform-ops/scripts/deploy/DR_RUNBOOK.md` **does not exist** at that path (also referenced in `dr-drill.yml:6`) — broken reference; fix or restore it.

---

## Confirmed accurate (no change)

The bulk of the flags held up. Notably **all of `ARCHITECTURE` boundary gates** (`quality:boundaries`, `app-service`/`backend`/`shell` boundaries, `check:repo-structure`, anti-bloat ratchet) are genuinely 🟢 blocking in `ci.yml` PR+main; **all of `SECURITY`'s SAST/secret/dep/RLS/permission jobs** (CodeQL, gitleaks, secret-regex, permission-catalog, role-bundles, dependency-review, bun-audit, Trivy, RLS, identity-surface, secrets-guard) are 🟢 blocking in `security.yml`/`ci.yml`; **the release train, policy, build-images, reconcile, dev-deploy, compose health, flyway edit-guard, HA tunnels** are 🟢 as described; and **all 6 `APP-SHELL` entries** are accurate (1 live `check:repo-structure`, 5 correctly 🟡). The 🟡 advisory set (full E2E, `qa` wrappers with the silent-skip warning, WCAG, lint-layering warnings, metadata validators, SOPS operationalization, SBOM-diff, observability catalogs, DR drill, auto-promote, preview-envs) all verified accurate, including the honest "🔴 frontend strictness not enabled" (`tsconfig.frontend.base.json` `strict:false`).

---

## Recommended doc edits (actionable, in priority order)

0. **Disambiguate the legend first** (`ARCHITECTURE-AND-BOUNDARIES.md:13-17`): decide whether 🟢 means "blocking PR/push check" or "active in production / wired," and apply consistently. This alone resolves all of Tier 2 — do it before reflagging individual rows.

**High-value, unambiguous (do regardless of the legend call):**
1. **`ARCHITECTURE-AND-BOUNDARIES.md`**: lines 19-22, 45 (clause only), 46, 75 → reflect that no `.githooks/pre-commit` exists (Tier 1); line 47 → re-point the row to the actually-wired `quality:repo-metadata`.
2. **`SECURITY-AND-SECRETS.md`**: lines 13-15, 60 → pre-commit hook is absent (Tier 1); 66 → OSV is now 🟢 **and SHA-pin the `@v2.2.1` action**; 27 → pattern count 6→~10; 67 → SBOM signing now exists, keep only the license-enrichment gap.
3. **`CODE-QUALITY-AND-CI.md`**: line 31 → coverage helper 🟡 (Tier 1); 49 & 62 → formatter check 🟢 (under-claim).
4. **`RELEASE-AND-RUNTIME-OPS.md`**: line 54 → SLO gates 🔴→🟡 (match line 44); 60 → Cloudflare edge 🔴→🟡 (match line 40); 55 → mark UNVERIFIABLE, note CODEOWNERS present; 41/56 → fix the missing DR_RUNBOOK path.

**Legend-dependent (only after step 0):** SEC-35/36/37/62, CQ-38 (Tier 2a); REL-27/28 likely **stay 🟢** with a "manual/break-glass" marker (Tier 2b).

5. After edits, per `CLAUDE.md`'s `update-guardrail-flag` guidance, re-stamp the "Verified against the tree on …" date in each file.

---

## Method & caveats

- **Static only.** Guards were inspected, not executed — the flag is about wiring, not pass/fail (running them in this sandbox would throw env/DB/network errors and falsely "fail" correctly-green guards).
- **Merge-enforcement is external.** `required-checks.json` is a manifest; whether a check actually blocks merge depends on GitHub branch protection (outside the repo) and was treated as UNVERIFIABLE, not a mismatch.
- **Legend tension is real.** The strict "PR/push blocking" reading drove the Tier-2 reclassifications; under the legend's "or active in production" clause those are defensible. Tier 1 over-claims and all under-claims stand under any reading.
- This file lives under `.agents/reports/` (gitignored via `**/reports/`); it was force-added to track it.
