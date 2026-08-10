# Env Var Usage — Checklist (2026-07-10)

Actionable items to keep the env-var system healthy and close the gaps surfaced in `../indexes/env-var-usage-report-2026-07-10.md`. Strategy: `../strategies/env-var-usage-strategy-2026-07-10.md`.

## A. Adding / changing an env var (per-change gate)

- [ ] Key name follows the family convention (`NEXT_PUBLIC_*` public, `INTEGRATION_*` provider, `WA_AAS_*` flag, `TELEPHONY_*` backend-only SIP, `FINANCE_*` finance).
- [ ] Registered in `env/registry.mjs` with `owner` + required/optional-by-tier metadata.
- [ ] Added to the correct target(s) `requiredKeys`/`allowedFileKeys` in `ENV_TARGET_DEFINITIONS` — **not** to a frontend target if it's a secret.
- [ ] Mapped to a `DEPLOYMENT_STORE_RULES` entry so non-local tiers know where it lives.
- [ ] Local value (fake if secret) added to `env/.env`.
- [ ] `bun run env:generate` run; `env/deployment-secret-manifest.json` committed (never hand-edited).
- [ ] `bun run env:check` ✅ and `bun run env:generate:check` ✅.
- [ ] `bun run env:doctor --profile <frontend|backend|finance-scripts>` ✅ for the affected profile.
- [ ] If the key is production-required, added to the right production-required set (`productionRequiredIntegrationKeys` / `productionRequiredFinanceKeys` / etc.).

## B. Secret hygiene gate (before commit)

- [ ] No real credential in `env/.env` (gitignored ≠ safe — scanner never sees it; `git add -f` would leak it).
- [ ] No provider secret / `TELEPHONY_*` name exposed via any `NEXT_PUBLIC_*` var or frontend-target allowed key.
- [ ] `bun run security:secrets` ✅ (regex scan of tracked files).
- [ ] Pre-commit hook active (`git config core.hooksPath` = `.githooks`).
- [ ] Any bypass flag (`WA_AAS_ALLOW_LOCAL_*_WITHOUT_SESSION`) disabled outside `local`.

## C. Open gaps to close (from the report)

- [ ] **`launch/env/secrets/production.enc.env`** (currently untracked) — confirm it is SOPS-encrypted (carries SOPS markers, no plaintext) **before** committing; `secrets-guard.yml` will reject a plaintext leak. Decide whether it should be tracked at all.
- [ ] **Operationalize SOPS (🟡→🟢).** Replace placeholder age recipients in `.sops.yaml` with real recipient material; prove the decrypt→deploy path end-to-end with a real encrypted file; then flip the flag in `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md`.
- [ ] **Confirm deleted `.env.example` files are intentional** (`services/chat/communication-matrix`, `services/chat/llm-plugin`, `services/finance/personal-db`, `services/chat/chatgpt-sync-pipeline/fixtures/sample-auth.env`). If yes, ensure any keys they documented now live in `env/registry.mjs`; if no, restore them.
- [ ] **Reconcile README vs registry drift.** `env/README.md` says `env/.env` is the only local file, but `ENV_TARGET_DEFINITIONS.files` still lists `env/{tier}/.env` and `apps/*/.env.{tier}.local` / `services/*/.env.local` fallbacks. Update the README (or prune the fallbacks) so they agree.
- [ ] **Close the root-`.env` scanner blind spot.** Add a `pre-commit` / local doctor check that scans the untracked root `.env` for real-looking credentials (the CI scanner can't — it's gitignored). Document the residual risk if left open.
- [ ] **Migrate remaining legacy `TWILIO_*` readers.** Audit `crm-data-pipeline` and any direct callers off deprecated `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` onto canonical `INTEGRATION_TWILIO_*`; retire the deprecated aliases once no reader remains.

## D. Periodic audit (repo-wide)

- [ ] `rg -c "process\.env\." -g '!node_modules/**'` — spot new unregistered keys (baseline: 358 files) and run `env:check` to confirm all placeholders are registered.
- [ ] `rg "NEXT_PUBLIC_" -g '!node_modules/**' -l` — review the ~124 files exposing public vars; confirm none leak a secret-shaped value.
- [ ] Verify CI still runs `env:generate:check` + `env:check` in both `ci.yml` jobs (lines ~80/86 and ~279/285).
- [ ] Regenerate manifest and diff against committed copy to catch silent registry drift: `bun run env:generate:check`.
- [ ] Re-run `bun run env:doctor` for all three profiles and record redacted presence.

## Verification commands

```bash
bun run env:check
bun run env:generate:check
bun run env:doctor --profile frontend
bun run env:doctor --profile backend
bun run env:doctor --profile finance-scripts
bun run env:probe --tier local --target crm-app
bun run security:secrets
```
