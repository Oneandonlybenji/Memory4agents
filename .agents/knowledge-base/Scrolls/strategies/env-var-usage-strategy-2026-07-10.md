# Env Var Usage — Operating Strategy (2026-07-10)

How to work with environment variables in WA-AAS without breaking the contract or leaking a secret. Pairs with `../indexes/env-var-usage-report-2026-07-10.md` (the map) and `../checklists/env-var-usage-checklist-2026-07-10.md` (the actions).

## Core principles

1. **The registry is the law.** `env/registry.mjs` defines every legal key, its owner, which tiers require it, which targets may read it, and where it's stored. Code, YAML, and property placeholders must reference **registered** names — `env:check` fails otherwise. Never introduce a raw `process.env.FOO` without registering `FOO` first.
2. **One local file.** Put shared local values and *fake* provider placeholders in `env/.env` (→ root `.env`, gitignored). Do **not** create app/service-local runtime env files for normal dev. If a temporary override is unavoidable, migrate it back into `env/.env` or a secret manager before handing off the branch.
3. **Real secrets never touch the repo.** Staging/production values come from the approved deployment store (GitHub Environments, Linode systemd env files, Cloudflare, provider dashboards, operator vault) — see `DEPLOYMENT_STORE_RULES`. The only exception is SOPS-encrypted `*.enc.env` files, which must carry SOPS markers before commit.
4. **Frontend is a strict subset.** Only `NEXT_PUBLIC_*` + routing/session-control names reach browser/frontend targets. Provider secrets, backend-only names, `TELEPHONY_*`, and any Twilio secret in a `NEXT_PUBLIC_*` var are forbidden and stripped by `env:run` for frontend targets. The frontend calls backend endpoints; backend/service-run workers do the privileged work.
5. **Local-only bypass flags stay local.** `WA_AAS_ALLOW_LOCAL_*_WITHOUT_SESSION` and peers must be disabled in any non-`local` tier (`env:check` enforces).
6. **Generated artifacts are generated.** Never hand-edit `env/deployment-secret-manifest.json`. Change `env/registry.mjs`, then run `env:generate`.

## Decision guide — "I need a new env var"

1. **Classify it.** Frontend-public? backend runtime? provider credential? script-only? finance? telephony? This picks the key family and target scope.
   - Browser-visible → `NEXT_PUBLIC_*`, add to a frontend target's `allowedFileKeys`.
   - Provider credential → `INTEGRATION_*`, backend/`service-run` only, add to production-required integration set if go-live needs it.
   - Runtime flag → `WA_AAS_*`; if it's a bypass, gate it to `local`.
2. **Register it** in `env/registry.mjs`: add the definition (owner, required/optional-by-tier), and add the name to the right target(s) `allowedKeys`/`requiredKeys` and to a deployment store rule.
3. **Regenerate** the manifest: `bun run env:generate`.
4. **Add a local value** (fake if it's a secret) to `env/.env`.
5. **Verify**: `bun run env:check` → `bun run env:generate:check` → `bun run env:doctor --profile <matching>`.

## Decision guide — "which tier/target do I run?"

```bash
# Run a surface with correctly-scoped env (frontend targets strip secrets):
bun run env:run --tier local --target crm-app     -- bun run --cwd apps/crm-app dev
bun run env:run --tier local --target app-shell   -- bun run --cwd apps/app-shell-app dev
bun run env:run --tier local --target chat-gateway -- bun run --cwd services/chat/chat-gateway start
bun run env:run --tier local --target service-run -- bun run dev:backend
```

Tiers escalate `local → dev → preview → staging → production`. Required-by-tier metadata in the registry decides what must be present at each.

## Secret handling posture (what's actually enforced)

- **Enforced (🟢):** tracked-file secret regex scan + full-history Gitleaks + pre-commit hook + `secrets-guard.yml` on `*.enc.env`.
- **NOT enforced (blind spot):** the untracked root `.env` is never scanned. Treat it as if it were public infrastructure — only fake placeholders and local-safe values, never a real credential you'd regret.
- **In progress (🟡):** SOPS is only half-wired — `.sops.yaml` still uses placeholder age recipients and the decrypt→deploy path is unproven. A real `*.enc.env` (`launch/env/secrets/production.enc.env`) has appeared; don't assume the pipeline works until proven end-to-end.

## When you touch enforcement wiring

If you add/remove/change an env or secret check (CI job, guard, hook), update the 🟢/🟡/🔴 flag in `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md` **in the same change** (use the `update-guardrail-flag` skill) or the doc silently drifts.

## Verification ladder (smallest → widest)

| Change | Run |
| --- | --- |
| Added/renamed a key | `env:check` + `env:generate:check` |
| Touched a target's allowed/required keys | `env:check` + `env:doctor --profile <x>` |
| Before local/staging smoke | `env:probe --tier <t> --target <x>` |
| Anything that could contain a credential | `bun run security:secrets` |
| Registry contract change | full `env:generate` then commit the manifest |

## Anti-patterns to reject in review

- Raw `process.env.X` where `X` isn't in the registry.
- A new `apps/*/.env.local` or `services/*/.env.local` checked in "just for now."
- A provider secret or `TELEPHONY_*` name added to a frontend target's allowed keys or exposed via `NEXT_PUBLIC_*`.
- A bypass flag enabled outside `local`.
- Hand-edited `deployment-secret-manifest.json`.
- A real-looking credential in `env/.env` (even though it's gitignored — it defeats the scanner and leaks on any accidental `git add -f`).
