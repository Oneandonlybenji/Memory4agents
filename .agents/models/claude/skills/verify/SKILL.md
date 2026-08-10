---
name: verify
description: >-
  Use after code, documentation, or configuration edits to select the smallest
  valid repo checks and avoid treating weak green results as proof.
when_to_use: After an edit, before saying "done", or when unsure which check covers a change.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
verified: 2026-06-19
---

# Verify a change

Run the **smallest relevant** checks; widen only when you touch shared
architecture/contracts/routing. There is **no** root `bun run test` or
`repo:validate` — use the table below. Authoritative list: `package.json` (327
scripts) and `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.

## Change → minimal check set

| You changed… | Run |
| --- | --- |
| One file, one module | `bun run lint` · `bun run check-types` · `bun run test:changed` |
| Anything under `apps/**` or `services/**` | + `bun run check:repo-structure` · `bun run quality:boundaries` |
| A subapp / app-shell structure | use the **app-shell-structure** skill (8 `quality:shell-*` checks) |
| DB schema / a migration | use the **db-change** skill (generate→sync→contracts→guards) |
| Styles / tokens under `apps/**` | use the **design-tokens** skill |
| Auth / secrets / RLS | use the **security-secrets** skill + `bun run security:secrets` |
| Contracts / routing / cross-cutting | widen: `bun run qa:fast`, then targeted `bun run check-types:<surface>` |
| Guardrail wiring (CI/enforcement) | use the **update-guardrail-flag** skill |

Per-surface variants exist for the heavy ones (`check-types:crm`, `test:e2e:crm`,
`build:crm`, …) — prefer the surface-scoped script over the repo-wide one.

## Green ≠ tested (do not trust these blindly)

The guardrails doc records checks that **pass without testing**:

- **`qa` / `qa:fast` / `qa:app` smoke steps silently SKIP (pass) when origins are
  unreachable.** A green qa run with the stack down proves nothing. Confirm the
  target origin was actually up, or treat the smoke portion as unrun.
- **Full Playwright E2E (20 suites) is NOT wired** — only the offline smoke subset
  gates. `test:e2e:*` for crm/chat/calendar/finance/etc. is manual/local.
- **`format:check`** can fail on pre-existing drift in unrelated files; scope to
  changed files when that happens.
- **SBOM diff never fails** and **SOPS secrets are unproven** — see the
  **security-secrets** skill.

## Reporting

State what you ran, what passed/failed with the real output, what you **skipped**,
and any residual risk. If a smoke step skipped because an origin was down, say so —
don't report it as passed.
