# Multi-agent orchestration (Claude Code)

How the WA-AAS subagents fit together. Read this before reaching for a subagent or writing a new command.

## The one rule everything follows from

**The main session is the conductor. Subagents are one level deep — a subagent cannot spawn another subagent.**

So `repo-orchestrator` does not dispatch builders; it returns a *plan* that the main session executes. Every
"hand off to X" / "delegate to qa-verifier" in an agent or command is an instruction to **the conductor**, not a
call the subagent makes itself. Dispatch is: `main → specialist (returns) → main reads result → main → qa-verifier`.

## The roster (and why each model)

| Subagent | Model | Role | Tools |
|---|---|---|---|
| `repo-orchestrator` | opus | Plan a change + emit acceptance criteria. Does not build; `Write` is scoped to the auto research report only (`.agents/Scrolls/research/`). | Read, Grep, Glob, Bash, Write |
| `research-navigator` | sonnet | Answer "where does X live / who owns it / what exists". Read-only sweeps. | Read, Grep, Glob, Bash |
| `schema-migrator` | opus | Schema/data-model/contract changes; keep generated models in sync. | +Edit, Write |
| `integration-engineer` | opus | Cross-boundary wiring: events, workflows, webhooks, app-registry, auth. | +Edit, Write |
| `backend-builder` | opus | Backend runtime/service code under `services/**`. | +Edit, Write |
| `frontend-builder` | sonnet | Next.js app-surface / UI under `apps/**`. | +Edit, Write |
| `site-builder` | sonnet | Standalone marketing sites under `sites/**` (Astro, brand tokens, SEO). | +Edit, Write, Skill |
| `design-system-steward` | sonnet | DS source, `@wa-aas/ui-kit`, token lifecycle, promote-to-shared. | +Edit, Write, Skill |
| `platform-ops` | opus | Infra/runtime config: `infra/**`, `launch/`, `env/` (no live deploys). | +Edit, Write, Skill |
| `test-author` | sonnet | AUTHOR tests (unit/contract/E2E); distinct from qa-verifier which only runs. | +Edit, Write, Skill |
| `qa-verifier` | sonnet | Verification gate: run the smallest relevant checks, confirm boundaries/tests/secrets. | Read, Bash, Grep, Glob (no Edit/Write) |
| `runtime-prover` | sonnet | PROVE it in the running app: Playwright vs live containers, evidence capture, runtime-failure diagnosis (build-corruption / CSP-dev / HMR-ws signatures). | Read, Bash, Grep, Glob, Write (evidence lane), Skill |
| `security-auditor` | opus | Repo-STATE security audits (RLS/RBAC/secrets/auth); findings only, fixes route to specialists. Distinct from `/security-review` (change review). | Read, Grep, Glob, Bash, Write (report lane), Skill |
| `correctness-auditor` | opus | Audit one numbered algorithm-category checklist (01–19) for correctness bugs; read-only on product code. | Read, Grep, Glob, Bash, Write (report lane), Skill |
| `page-reviewer` | sonnet | Review + fix ONE `apps/**` page across the four saas-page-review lenses; fan out per page. | +Edit, Write, Skill |
| `docs-scribe` | sonnet | Docs/knowledge-base hygiene, generated indexes, report-lane placement. | +Edit, Write, Skill |
| `checklist-manager` | sonnet | One task's branch/checklist lifecycle: adopt/create, document, scoped commit, push handoff. | +Edit, Write, Skill |
| `scrolls-gardener` | sonnet | Checklist-FLEET hygiene: dedup/merge/archive/retire across the lanes; never flips boxes. | +Edit, Write, Skill |
| `campaign-composer` | sonnet | Execute client marketing rounds (ads/email/social/leadmag/decks/video copy) from a resolved brief; interviews stay in the `/new-*` commands. | +Edit, Write, Skill |

Pins fire regardless of session model and regardless of whether dispatched from a command. Audit/adjust with
`./check-fable-pinning.sh` (or `--pin <agent> <model>`). The `sonnet` pins (navigator, frontend-builder, qa)
are the first A/B candidates if quality disappoints — bump to opus then. No subagent runs on fable.

## The standard pipeline

```
research-navigator        repo-orchestrator            specialist(s)              qa-verifier
(where / what exists)  →  (plan + acceptance     →     (build, honor return   →   (verify against
   — optional, when         criteria; parallel          contract; parallel if      acceptance criteria;
   scope unclear)           vs ordered steps)           steps independent)         report ran/passed/failed)
```

- **Locate** — for a single "where is X?" question use `research-navigator`. For a multi-step change, `repo-orchestrator`
  does its own locating as step 1 of planning; don't pay for both.
- **Plan** — `repo-orchestrator` returns an ordered plan, the specialist for each step, **acceptance criteria** (the
  checkable definition of done), and which steps are independent (parallel-safe) vs ordered. It also auto-writes a
  research report to `.agents/Scrolls/research/<slug>-research-<date>.md` and names that path in its answer.
- **Build** — dispatch the named specialist per step. Independent steps (e.g. two unrelated files) can be dispatched in
  parallel; ordered ones (schema → backend → UI) in sequence. Each specialist returns its handoff contract.
- **Verify** — `qa-verifier` checks the result against the acceptance criteria and reports exactly what ran. If it
  fails, the conductor routes back to the owning specialist with the failure — qa never edits.

## Routing cheat-sheet

| Work | Specialist |
|---|---|
| API endpoint, service, backend pipeline | `backend-builder` |
| Subapp shell, component, app route, styling | `frontend-builder` |
| Table, domain model, contract/schema, generated models | `schema-migrator` |
| Event, workflow, webhook, app-registry, auth/identity, observability wiring | `integration-engineer` |
| Marketing site under `sites/**` | `site-builder` |
| DS tokens, shared-kit component, promotion to shared | `design-system-steward` |
| Infra, compose, tunnels, env contracts | `platform-ops` |
| New/updated tests, regression test for a bug | `test-author` |
| Browser-level proof that a change works live | `runtime-prover` |
| RLS/RBAC/secrets/auth state audit | `security-auditor` |
| Numbered algorithm-category checklist audit (01–19) | `correctness-auditor` |
| Page review + fix (UX/copy/visual/perf-a11y) on `apps/**` | `page-reviewer` |
| Checklist-fleet dedup/merge/archive | `scrolls-gardener` |
| Client campaign/round deliverables from a resolved brief | `campaign-composer` |

The `create-*` / `fix-bug` / `refactor-module` slash commands already encode this routing — they are thin dispatchers,
not inline builders. The build substance lives once in each agent definition.

## When to use what

- **Inline (no subagent)** — a single-file edit, a lookup, a quick check. Spawning an agent costs a fresh context; don't
  for trivia.
- **A subagent** — work that fits one specialist's lane and benefits from its pinned model + focused instructions.
- **The orchestrator first** — non-trivial or multi-area work where a wrong plan is expensive. It also keeps the build
  agents from re-deriving the layer map.
- **A Workflow** (the `Workflow` tool / a saved script) — when you genuinely fan out across many independent items or
  want adversarial verification at scale. Saved workflow: **`cross-cutting-change`** (`.claude/workflows/` →
  `workflows/cross-cutting-change.js`) — plan → schema → backend ∥ frontend → qa → adversarial review, for a feature
  spanning a new table + endpoint + UI. Invoke via the `Workflow` tool with `name: "cross-cutting-change"` and
  `args: "<feature brief>"`. It edits the working tree but does not commit; run `/code-review` + `/security-review`
  after. Add further saved workflows only for fan-out patterns you actually repeat.

## Verification feedback loop

`qa-verifier` is a gate, not a fixer (no Edit/Write). On failure the **conductor** re-dispatches the owning specialist
with the qa output, then re-runs qa. For adversarial correctness/security review of a **change/diff**, use the
main-loop skills `/code-review` and `/security-review` — don't add a subagent that duplicates them. The audit
subagents (`security-auditor`, `correctness-auditor`, `page-reviewer`) are the complementary lane: they review
**repo/surface state** driven by checklists, not diffs, and return findings/fixes the conductor routes onward.
`runtime-prover` extends the gate with browser-level proof when "green checks" isn't enough.
