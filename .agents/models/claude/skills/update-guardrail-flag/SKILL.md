---
name: update-guardrail-flag
description: >-
  Use after changing CI checks, boundary guards, release gates, or other
  enforcement so guardrail status flags stay accurate.
when_to_use: After changing any CI check, guard, gate, or enforcement wiring.
allowed-tools: Read, Grep, Glob, Edit
verified: 2026-06-19
---

# Update a guardrail flag

The four guardrail docs are a living status reference. Each entry carries a flag,
and the docs themselves say **"Update the flag here when you change wiring."** A
wiring change without a flag update is how this reference rots.

## Flag legend (defined in `ARCHITECTURE-AND-BOUNDARIES.md#status-legend`)

- 🟢 **LIVE** — enforced in CI / actually gates merges or deploys.
- 🟡 **MANUAL** — exists but advisory/local/opt-in; does **not** gate.
- 🔴 **GAP** — declared/intended but not real yet.

## Which file

| Domain | File |
| --- | --- |
| Boundaries, layering, repo structure | `ARCHITECTURE-AND-BOUNDARIES.md` |
| Lint, types, tests, qa, formatting | `CODE-QUALITY-AND-CI.md` |
| Secrets, auth, permissions, RLS, SBOM | `SECURITY-AND-SECRETS.md` |
| Deploy, rollback, DR, SLO, observability | `RELEASE-AND-RUNTIME-OPS.md` |
| App-shell / ui-kit manual gate set | `APP-SHELL-STRUCTURE-AND-UI-KIT.md` |

(all under `.agents/knowledge-base/guardrails/`)

## Do this

1. Find the entry for the check you changed (or add one).
2. Set the flag to match reality — promote 🟡→🟢 only if it now **gates** (runs in
   CI and can fail the build/merge), not merely "it runs locally."
3. Update the `Run / path` and `Why it doesn't gate` columns to the new truth.
4. Bump the `Verified <date>` line in the file header.

Be honest: a check that passes when origins are down, or never fails (like the SBOM
diff), is **not** 🟢. Under-claim before over-claim.
