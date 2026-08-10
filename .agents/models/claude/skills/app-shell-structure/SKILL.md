---
name: app-shell-structure
description: >-
  Use when changing app-shell or subapp manifests, routes, shell CSS, cross-app
  isolation, or shell-service boundaries; includes focused manual guards.
when_to_use: Editing app-shell, a subapp, a subapp manifest, shell routes, or shell CSS.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
paths: "apps/app-shell-app/**,apps/subapps/**,services/App-Shell/**"
verified: 2026-06-19
---

# App-shell & subapp structure

The shell has its own guard set under `services/App-Shell/app-shell-guards/`,
flagged 🟡 MANUAL in `.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md`
— `bun run check:repo-structure` (CI-live) does **not** run them. Run them yourself.

## Boundary rules (from `launch/boundaries.yml`)

- `apps/**` must **not** import `services/**`.
- `apps/subapps/*/**` must **not** import other subapps directly.
- A subapp shell is **thin** — it points at the real owner (see `/create-subapp`),
  it doesn't reimplement it.

## The shell guard set — run all five via `quality:shell`

`bun run quality:shell` chains:

| Check | Guards against |
| --- | --- |
| `quality:shell-boundaries` | shell importing across its boundary |
| `quality:shell-cross-app` | one subapp depending on another |
| `quality:shell-manifest` | subapp manifest drift / missing registration |
| `quality:shell-css` | CSS/style ownership leaks between surfaces |
| `quality:shell-routes` | route-generation drift |

Plus, not in that aggregate:
- `bun run quality:app-service-boundaries` and `bun run quality:app-shell-data`
  (data readiness).
- `bun run shell:check-types` — App-Shell typecheck (separate from repo-wide).
- `bun run check:repo-structure` — allowed-folder / placement (CI-live).

## Verify

`bun run quality:shell` · `bun run shell:check-types` · `bun run check:repo-structure`,
then the **verify** skill's base set. E2E: `bun run test:e2e:app-shell` (offline
smoke is the only wired subset — see the **verify** skill on green ≠ tested).

When you change shell wiring/enforcement, update the flag in the guardrails doc via
the **update-guardrail-flag** skill.
