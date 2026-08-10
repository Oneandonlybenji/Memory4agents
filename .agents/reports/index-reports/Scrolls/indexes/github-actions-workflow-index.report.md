# GitHub Actions Workflow Index — Report

> Companion report for [`github-actions-workflow-index.md`](../../../../Scrolls/indexes/github-actions-workflow-index.md).

## Purpose / what it catalogs

An audit (last audited 2026-06-04) of every workflow under `.github/workflows/*.yml` plus `.github/dependabot.yml`, `.github/CODEOWNERS`, and the Qodana config. For each of the 14 workflows (CI, Project Management CI, Security, CodeQL, Deploy Production, Deploy Development, Qodana, and six Gemini automation workflows) it lists triggers, jobs, current strengths, and remaining gaps against a stated best-practice baseline (root-relative path filters, least-privilege tokens, SHA-pinned actions, protected environments/OIDC, actionlint as a syntax gate, dependency automation, security-workflow coverage). It closes with an "Adjacent Automation" table and a "Gap Summary."

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated/verified — the file cites its own verification command (`bun run quality:github-actions`) and states the result ("actionlint passes after the P0 path-filter and Gemini input fixes"), so it's an audit doc backed by a runnable check rather than pure hand-curation.

## Coverage & known gaps

Coverage is thorough per-workflow (triggers/jobs/strengths/gaps for all 14), plus adjacent automation (dependabot, CODEOWNERS, the shared Bun-setup composite action, the deploy-config writer script, qodana.yaml). The doc is honest about its own residual gaps: branch-protection required-check settings and CodeQL alert-ingestion entitlement need GitHub-side verification (not visible from the repo alone), and runner/matrix-strategy sizing needs real Actions duration data it doesn't yet have. Long-lived SSH deploy keys are called out as an accepted risk pending OIDC/Vault. Dated 2026-06-04 — if workflows changed since, the per-workflow gap list could be stale; the cited `quality:github-actions` command is the way to re-verify actionlint cleanliness live.

## How to use it

Reach for this before adding/editing a workflow, to see the best-practice baseline this repo holds itself to and to check whether a similar gap was already tracked. Read the "Best-Practice Baseline" section once, then grep the "Current Inventory" table by workflow filename for a specific file's known strengths/gaps rather than re-auditing from scratch. Run `bun run quality:github-actions` to confirm actionlint still passes before trusting the "passes" claim.
