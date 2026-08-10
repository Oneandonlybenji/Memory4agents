# CI/CD Pipeline Assessment — WA-AAS

> **Date:** 2026-06-17 · **Branch:** `cleanup/app-shell-structure` · **Scope:** all 26 `.github/workflows/*.yml` + `required-checks.json`, `dependabot.yml`, guardrail docs.
> **Sourcing legend:** **[verified]** = inspected directly this session · **[doc]** = relayed from `.agents/knowledge-base/guardrails/` (dated "Verified 2026-06-11"; CLAUDE.md warns these can drift — spot-check before relying).
> **Execution checklist:** [`cicd-pipeline-green-checklist-2026-06-17.md`](../../Scrolls/checklists/cicd-pipeline-green-checklist-2026-06-17.md)

## TL;DR

A genuinely mature pipeline: 26 workflows, a manifest-driven blue/green release train, supply-chain attestation, and unusually honest self-documentation. The headline risk is **not** missing automation — it's that a green checkmark can overstate what was actually tested, and that the entire required-check gate depends on GitHub branch-protection config that lives **outside the repo and could not be verified from the CLI**.

The single highest-leverage action is #1 below — everything else is moot if the checks aren't actually *required* on the protected branches.

---

## Checklist To Make This Green

Use the executable checklist linked above as the source of truth. Do not mark this assessment green until these gates are complete and evidence is recorded there.

- [ ] Required checks in `.github/required-checks.json` are enforced by GitHub branch protection or rulesets on `main`.
- [ ] Required checks in `.github/required-checks.json` are enforced by GitHub branch protection or rulesets on `development`.
- [ ] CODEOWNERS review and `production` environment approvals are proven from live GitHub settings.
- [ ] QA, route smoke, E2E, and coverage paths cannot pass by silently skipping the intended test target.
- [ ] Full E2E has a scheduled gate with uploaded evidence; PR smoke remains fast and explicitly scoped.
- [ ] Frontend strictness is ratcheted so a green typecheck is a stronger signal than the current frontend base config.
- [ ] DR proof restores from the managed production-style backup path, not only local compose Postgres.
- [ ] Alert delivery and SLO/error-budget gates are wired to a real sink/backend or remain visibly open.
- [ ] Remaining tag-pinned actions, missing concurrency, and missing job timeouts are cleaned up.
- [ ] Guardrail docs and final verification evidence are updated in the same closeout pass.

---

## What's working well

- **Supply-chain hygiene is top-tier.** [verified] 83 of 86 external action references pinned to full 40-char SHAs. Release artifacts get SLSA build-provenance attestation (`attest-build-provenance@v3`), a cosign-signed SBOM, and images are Trivy-scanned + cosign-signed before their digests are recorded into the prod manifest.
- **Least-privilege tokens, done right.** [verified] Permissions are scoped *per-job* rather than blanket top-level (`security.yml`, the Gemini cluster, Qodana). This is the better pattern — not a gap.
- **Disciplined workflow mechanics.** [verified] Nearly every workflow has `timeout-minutes` and a `concurrency` group with `cancel-in-progress`. CI splits into `pr-validate` / `pr-smoke` / `main-validate`, with changed-scope builds/tests on PRs and full lint+typecheck as a backstop.
- **Release safety model is well-designed.** [doc] Manifest-as-driver GitOps: stage to the *idle* blue/green node, never touch live until a human merges the promote PR; `reconcile.yml` converges every 30 min and goes red on drift; failed apply auto-attempts rollback. `deploy-production.yml` correctly demoted to break-glass-only.
- **Security suite breadth.** [verified triggers/pinning, doc effectiveness] CodeQL (JS/TS + Java/Kotlin) on every PR, Gitleaks full-history, regex secret scan, Bun audit, OSV scanner, dependency review, Trivy, plus repo-specific guards (RLS coverage, permission catalog, role bundles, identity surface).
- **Gemini AI automation injection surface is closed.** [verified] Comment triggers gated to `OWNER/MEMBER/COLLABORATOR` (`gemini-dispatch.yml:60`), with per-job write scopes.
- **Honest, maintained guardrail docs** with 🟢/🟡/🔴 flags and a "update the flag when you change wiring" discipline. Rare and worth protecting.

---

## What to improve — ranked by impact on trust in a green check

### 1. 🔴 Confirm branch protection actually enforces `required-checks.json` *(verify externally — could not check from CLI; `gh` not installed)*
`required-checks.json` is **just a manifest**. It gates nothing unless GitHub branch-protection/rulesets on `main`/`development` are configured to require those exact check names. The repo's own docs flag this as unverifiable from inside the repo. **If it's not wired, all 26 workflows are advisory** and "PR merge = sign-off" is theater.
- **Action:** Settings → Branches/Rules, or `gh api repos/{owner}/{repo}/branches/main/protection` and `…/rulesets`. A 404/empty = not configured (critical). Also confirm CODEOWNERS + `environment: production` approval rules (RELEASE gap #4).

### 2. 🟡 "Green ≠ tested" hazards *(highest-value fixes — they erode trust in the checkmark itself)*
- QA smoke steps (`run-qa`/`qa:fast`) **silently skip and pass when origins are unreachable** [doc, CODE-QUALITY line 47]. A pass can mean "nothing ran." Make smoke fail-closed when the target origin is down.
- Only the **offline Playwright smoke subset** gates PRs; the full 20-suite E2E is manual-only [doc]. Add a nightly full-E2E run so breakage surfaces within a day.
- Coverage threshold is a **placeholder minimum** [doc] — ratchet it up now the suite is stable.

### 3. 🔴 Frontend type-safety is much weaker than backend
`tsconfig.frontend.base.json` runs `strict: false` + `noImplicitAny: false` [doc]. A green typecheck on app code is a weak signal. Plan exists (`FRONTEND_STRICT_MODE_PLAN.md`); strict not yet on. Enable incrementally (per-app/per-file ratchet) so the gap stops growing.

### 4. 🟡 DR drill is scheduled but unproven
`dr-drill.yml` runs weekly but the verifier defaults to the local compose `postgres` service [doc] — no in-repo proof it restores the *managed production* DB from offsite backup. A DR drill that doesn't exercise the real restore path is a false sense of security.

### 5. 🟡 Observability/alerting is catalogs-only
`notify-alert.sh` supports Slack/PagerDuty/Opsgenie and is wired into failure paths, but no checked-in proof the webhook secrets are configured or route to real on-call [doc]. No metrics backend, no SLO enforcement (error-budget freeze gates built but flagged off). Confirm someone actually gets paged when reconcile goes red.

### 6. Minor mechanical cleanups *(real, low-risk — don't prioritize over the above)* [verified]
- 3 actions pinned by tag not SHA: `sigstore/cosign-installer@v3.9.2` (×2), `google/osv-scanner-action@v2.2.1`. Low risk, but inconsistent with the 97% SHA-pin standard.
- Missing `concurrency:` on `gemini-dispatch.yml`, `qodana_code_quality.yml`, `secrets-guard.yml`; missing `timeout-minutes` on `game-verify.yml`.
- `sbom-diff.yml` is informational only (never fails) — fine, just not a gate.

---

## Cross-references
- `.agents/reports/platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md` — canonical release-train design.
- `.agents/knowledge-base/guardrails/{CODE-QUALITY-AND-CI,SECURITY-AND-SECRETS,RELEASE-AND-RUNTIME-OPS}.md` — living status flags (update flags when wiring changes).
- `.agents/reports/frontend-and-design/FRONTEND_STRICT_MODE_PLAN.md` — frontend strictness plan (improve #3).
