---
name: security-secrets
description: >-
  Use for auth, secrets/env, permissions, roles, RLS, or credential-sensitive
  changes; distinguishes enforced security gates from advisory policy.
when_to_use: Touching auth/identity, secrets, permissions, RLS, or before committing credentials.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
verified: 2026-06-19
---

# Security & secrets

Source of truth: `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md` and
`.agents/knowledge-base/prompts/security-policy.md`. **Never commit a secret** — no
keys, tokens, passwords, or real `.env` values.

## Know what gates vs what only advises

| Area | Run | Status |
| --- | --- | --- |
| Secret hygiene | `bun run security:secrets` | live check; run before any commit that could carry a credential |
| Permission catalog | `bun run security:permission-catalog` | enforced |
| Role bundles | `bun run security:role-bundles` | enforced |
| RLS coverage | `bun run security:rls` | enforced |
| Identity surface | `bun run security:identity-surface` | enforced (+ identity unit test) |
| SBOM | `bun run security:sbom` | generates; **SBOM-diff PR check never fails** (informational) |

**Advisory traps (🟡 — don't mistake green for safe):**
- **SOPS / encrypted secrets are unproven.** `.sops.yaml` uses placeholder age
  recipients; no real `*.enc.env` exists; the decrypt/deploy path was never proven.
  Don't assume committed-secret encryption works end to end.
- **SBOM diff is informational only** — it never blocks a PR until someone adds
  `--fail-on-added`.

## Verify

Run the relevant `security:*` checks above + `bun run security:secrets`, then the
**verify** skill's base set. When you change enforcement wiring, update the flag via
the **update-guardrail-flag** skill. Record auth/identity/data-flow decisions as an
ADR (`.agents/Scrolls/architecture/adrs/`).
