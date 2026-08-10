# Skills Strategy

Companion to `ORCHESTRATION.md`. That doc governs **agents/commands/workflows** (the *doing*
primitives). This one governs **skills** — the *knowing* primitive — and the rule that keeps all
four from overlapping. Router, not manual: it defers to the source-of-truth files like everything
else here.

## Why skills, and why now

We have three primitives and a hole:

| Primitive | Trigger | Isolation | Good for |
| --- | --- | --- | --- |
| **Command** (`commands/*.md`) | user types `/x` | none (main loop) | deliberate task kickoff |
| **Agent** (`agents/*.md`) | dispatched | own context + model pin | delegated work unit, returns a result |
| **Workflow** (`workflows/*.js`) | `Workflow` tool | many agents | deterministic fan-out / pipeline |
| **Skill** (`skills/*/SKILL.md`) | **model-invoked** by description match | progressive (desc always in context, body on demand) | reusable *knowledge/procedure* pulled in automatically when relevant |

The hole is the last row. Today, the model-invoked knowledge layer is the `*.instructions.md`
stubs — but they're vestigial (`backend.instructions.md` is three lines that say "Follow
CLAUDE.md"). So in practice the model re-reads the root `CLAUDE.md` and re-derives the same
procedures every task. Skills close that: the description sits in context cheaply, the body loads
only when the work actually matches.

**Skills replace the stubs; they are not a third layer.** As each domain skill lands, delete the
matching `*.instructions.md` stub. Do not let CLAUDE.md → stubs → skills become three parallel
knowledge stores — that is exactly the drift this repo fights in its Caveats sections.

## The decision rule (memorize this)

> **A command is the *trigger*. A skill is the *knowledge*. An agent is the *worker*. A workflow is the *orchestration*. They compose; they don't compete.**

- **Skill** when the model should pull in a procedure/knowledge **automatically** the moment the
  work matches — no user keystroke. Verification steps, placement rules, design-token usage.
- **Command** when a human deliberately kicks off a task. Stays a thin dispatcher (per
  `ORCHESTRATION.md`). A command may *defer to* a skill for its checklist.
- **Agent** when the work needs isolated context or a pinned model and returns a result.
- **Workflow** when many agents must run in a deterministic shape.

These stack. The right answer for "verify a change" is **both**: a `/verify-change` command (the
user-typed trigger) whose body is one line — "apply the `verify` skill" — and a model-invoked
`verify` skill (the knowledge) that *also* auto-loads when the model finishes an edit without
anyone typing anything. This resolves the open item from prior planning: `/verify-change` and
`/refresh-memory` are **commands that wrap skills**, not either/or.

Decision shortcut:

```
Should the model do this WITHOUT being asked, when context matches?  → skill
Does a human pull the trigger?                                       → command (may wrap a skill)
Needs its own context / model pin / returns a result?               → agent
Many agents, fixed shape?                                           → workflow
```

## Where skills live

Mirror the existing wiring exactly:

```
.agents/models/claude/skills/<skill-name>/SKILL.md     # source of truth (tracked)
.claude/skills → ../.agents/models/claude/skills        # symlink, like agents/commands/workflows
```

**Phase 0 gate:** symlinked skill dirs are not documented as supported (agents/commands symlinks
work, so it's likely). Validate once with a throwaway skill before building on the path; if the
symlink isn't discovered, make `.claude/skills/` a real directory and keep sources here via a sync
step. Do not author the catalog until discovery is confirmed.

## Authoring conventions

Follow the same ethos as the stubs and commands — **defer to source-of-truth, never duplicate it.**

- **`description` is the trigger surface.** It's the only thing always in context, and it's what the
  model matches on. Write it as *when to reach for this*, not *what it contains*. Name the symptoms
  ("after editing files under apps/ or services/…", "before adding a new file…"), not just the noun.
- **Body is progressive disclosure.** Keep SKILL.md short; push long reference into sibling files
  the skill points at. The win over CLAUDE.md is that the body is lazy-loaded — don't squander it by
  inlining a manual.
- **Point at the real files.** `launch/boundaries.yml`, `module-catalog.yml`, `package.json`
  scripts — link, don't copy. A skill that hardcodes a script list rots the same way a stub would.
- **Invocation mode:**
  - *default* (model-invoked + user-invokable) — for knowledge/guidance skills.
  - `disable-model-invocation: true` — for skills with **side effects** that should fire only on an
    explicit `/trigger` (e.g. anything that writes/commits/refreshes).
  - `user-invocable: false` — pure background knowledge the user never types.
- **`allowed-tools`** — scope to what the skill needs (e.g. `Bash(bun run *)`, `Read`, `Grep`).

## Honest about drift

Skills are **not** a drift fix. Auto-loading by `description` does not make the body self-updating —
a skill that names a script or path goes stale exactly like a stub. The drift defense is the same as
everywhere in this repo: **defer to source-of-truth, and treat skills as part of the
`memory:refresh` surface.** When structure/ownership/scripts change, the skill bodies are in scope
to review, same as `.agents/MEMORY.md`. Owners: skills inherit the owner of the layer they describe
(per `module-catalog.yml` / `launch/ownership.yml`).

## Catalog — built (4 tiers; CI-tied tiers 2026-06-13, advisory tier 2026-06-19)

Tiers 1–3 come from the repo scan (the `package.json` scripts + the guardrail
🟢/🟡/🔴 flags), not a generic list — each is tied to checks this repo's CI actually runs.
Tier 4 is advisory (judgment/design; no CI). **25** curated skills ship under
`skills/<name>/SKILL.md`.
✅ = built. For the per-skill 🟢/🟡/🔴 enforcement-backing flags, see
[`skills/INDEX.md`](./skills/INDEX.md).

### Tier 1 — where this repo's CI bites

| Skill | Form | Carries / evidence |
| --- | --- | --- |
| ✅ `verify` | skill + `/verify-change` command | change → minimal check subset across 327+ scripts, **plus the "green ≠ tested" traps** (qa smoke silently passes when origins down; E2E not wired). |
| ✅ `db-change` | skill | 17 `db:*` pipeline; the **CI-live** applied-migration-edit guard + naming/ownership guards. |
| ✅ `app-shell-structure` | skill (`paths:` scoped) | the 8 `quality:shell-*` guards + manual gate set that `check:repo-structure` doesn't cover. |
| ✅ `contracts` | skill (`paths:` scoped) | the **CI-live nightly** contract pipeline (`contract:generate`→`gate`, errors on missing/stale) + generated-over-hand-written; API/event/service contract authoring `db-change` doesn't cover. **Retires `eventing.instructions.md`.** |

### Tier 2 — retire the dead stubs

| Skill | Retires stub | Carries / evidence |
| --- | --- | --- |
| ✅ `design-tokens` | `ui.instructions.md` | token debt / a11y / style-ownership audits (`quality:design-tokens`, `accessible-tokens`, `app-style-contracts`). |
| ✅ `security-secrets` | `security.instructions.md` | `security:*` checks + the 🟡 facts (SOPS unproven, SBOM-diff never fails). |
| ✅ `repo-placement` | `repo` + `architecture` | owner lookup + the four `boundaries.yml` rules; libs under `libraries/`, not the legacy packages path. |
| ✅ `testing` | `testing.instructions.md` | how to *author* tests (colocated `*.test.ts`, `test:changed`, coverage, contract-test matrix, the 🟡 E2E suites). The *run* side stays in `verify`. |

### Tier 3 — lower frequency

| Skill | Retires stub | Carries / evidence |
| --- | --- | --- |
| ✅ `update-guardrail-flag` | — | the 🟢/🟡/🔴 convention; "update the flag when you change wiring." |
| ✅ `release-runtime` | `deployment.instructions.md` | deploy/rollback/DR/observability — mostly 🟡 gated/opt-in; "don't assume it's wired." |
| ✅ `checklist-discipline` | — | lane locations + search-before-create + burn-down discipline CLAUDE.md re-derives every multi-step task. Wraps `/checklist:claude`. |
| ✅ `content-schemas` | — | `libraries/content` generated `schema-registry`/`object-graph`; `quality:content-schemas[:write]`. 🟡 **not in CI** — regenerate-and-check is manual. |
| ✅ `strategy-reroll` | — | deterministic strategy/index/checklist/report-corpus selection, section extraction, checklist-posture re-roll, and backlink attachment to the Master Strategist report. |

### Tier 4 — advisory (judgment/design; no CI gate)

These auto-load on product UI, UX, content, and design work across apps and the standalone sites.
They carry rules nothing in CI fully enforces. The skill **is** the guard, so they're all 🟡 in
[`skills/INDEX.md`](./skills/INDEX.md). Not stub-retirements; net-new knowledge.

| Skill | Scope | Carries / evidence |
| --- | --- | --- |
| ✅ `copywriting` | marketing copy (any page, esp. `/sites`) | DR rubric (headline/subhead/body/CTA) + score-then-rewrite playbook. Pure judgment. |
| ✅ `hallmark` | greenfield pages, redesigns, audits, URL/screenshot "study" | anti-AI-slop design system — 558-line body + ~107 vendored reference files. |
| ✅ `saas-page-review` | reviewing and improving one app page across UX, copy, visual design, performance, and accessibility | page-level audit-to-fix workflow that delegates to the focused UI skills and requires rendered verification. |
| ✅ `components` | adding, reviewing, reusing, or promoting a React component | reuse-first placement, `@wa-aas/ui-kit` ownership, component API, state, a11y, and promotion rules. |
| ✅ `accessibility` | interactive app UI, keyboard/focus/screen-reader/contrast questions, or accessibility claims | static-lint limits plus manual keyboard, focus, screen-reader, contrast, and reduced-motion proof. |
| ✅ `forms` | adding or improving forms, fields, validation, or multi-step input flows | schema-renderer-first form design, accessible validation, low-friction field and submission behavior. |
| ✅ `sites-design-system` | CSS/tokens/color/font/theme on `/sites` | the **vendored** token model + hard rule: never cross-repo `@import design_system/**` (404s → unstyled in prod). |
| ✅ `sites-graphics` | logos/icons/illustration/OG/canvas-hero **assets** on `/sites` | token-driven SVG / OG / canvas + the `three-system` hero-canvas contracts. Hands motion **behavior** to `sites-animation`. |
| ✅ `animation-maxxin` | motion across React apps, shared UI, `/sites`, loaders, scroll scenes, animated media, and 3D/canvas | cross-repo motion router: intent-first brief, smallest-capable-engine selection, canonical tokens/ui-kit primitives, reduced-motion equivalence, performance budgets, and rubric/browser proof. |
| ✅ `sites-animation` | how anything **moves** on `/sites` — reveal/stagger/scroll/transition + reduced-motion | the `design_system/motion system` governance (intent map, accessibility policy, rubric) applied to the vendored motion-token + `.is-revealed` `[data-reveal]` vanilla wiring. |
| ✅ `sites-structured-data` | JSON-LD / rich-result schema on `/sites` | page-type → schema.org → productontology `additionalType` mapping + `@graph`/`@id` pattern. |

**Phase 0 (symlink discovery) — validated 2026-06-13.** `.claude/skills →
../.agents/models/claude/skills` is discovered by the harness (skills appeared in the
model's skill list immediately after authoring).

## Tuning loop — built 2026-06-19

Skills auto-load by `description`; nothing logged whether they fired, so "improve over time" had no
signal. Three repo-native mechanisms close that (run them alongside `memory:refresh`):

1. **Skill-health lint** — `bun run skills:check` (`scripts/quality/check-skill-health.mjs`). Rates
   each skill 🟢/🟡/🔴 on frontmatter completeness, a `verified:` freshness stamp, and **intra-skill
   reference integrity** (every `references/*` file a SKILL.md points at must resolve). `--strict`
   fails CI on 🔴; `:write` refreshes the generated health block in [`skills/INDEX.md`](./skills/INDEX.md).
2. **Misfire scan** — `bun run skills:misfires` (`scripts/quality/scan-skill-misfires.mjs`). Mines
   `~/.claude/projects/*.jsonl` for in-domain work per skill. **Important limitation, verified
   2026-06-19:** transcripts expose only *explicit* Skill-tool invocations (1 in ~127 sessions);
   **auto-load engagement leaves no distinct marker**, so the scanner cannot yet measure trigger
   precision. Today it reports domain coverage + explicit-invocation lower bounds only — useful for
   spotting skills worth wiring an explicit `/command` for, not a load-rate grade. It's scaffolding
   for when the harness exposes an auto-load signal; treat its numbers accordingly.
3. **`verified:` field** — now in every skill's frontmatter (bulk-stamped 2026-06-19 = "present and
   structurally checked", not hand-reviewed); the lint flags missing/stale (> 120d).

**Tuning levers, in priority order:** keep bodies short, push detail to `references/` → sharpen each
`description` to name symptoms, not nouns, and narrow over-broad `paths:` → bump `verified:` when you
actually re-review the body. (The misfire scan will rank these once auto-load engagement is
observable; until then, lean on judgment + the health lint.) The discriminator for a *new* skill is
unchanged: it must carry non-obvious trap knowledge not already in CLAUDE.md/another skill that the
model currently re-derives every time.

### Harness facts (verified against official docs, 2026-07-24)

These bound every tuning decision above:

- **Listing budget is real:** the available-skills listing gets ~1% of the model's context window
  (`skillListingBudgetFraction`). Over budget, the harness **silently drops descriptions** (names
  remain), starting with least-invoked skills — a skill without its description in context cannot
  auto-load. This is why the 52 irrelevant vendored skills were quarantined to
  `skills-vendored-archive/` (see `skills/_VENDORED.md`); keep the live count lean.
- **Per-skill cap:** `description` + `when_to_use` combined are truncated at **1,536 chars**
  (`skillListingMaxDescChars`). Stay well under it.
- **`paths:` is officially supported** — paths-scoped skills (app-shell-structure, contracts,
  design-tokens, content-schemas, sites-*) surface only when matching files are in play. Working as
  designed; don't "fix" their absence from general listings.
- **Subagents:** a subagent only sees skills if it has the `Skill` tool (dynamic discovery) and/or a
  `skills:` frontmatter list (**preloads full skill bodies at startup**). All core pipeline agents
  now preload their domain skill (qa-verifier→verify, schema-migrator→db-change,
  integration-engineer→contracts, frontend-builder→design-tokens, test-author→testing,
  repo-orchestrator→checklist-discipline) and carry `Skill` for the rest — wired 2026-07-24, when
  the last four `*.instructions.md` stubs were also deleted.
- **`skillOverrides: "name-only"`** in settings is the escape hatch if the listing ever grows past
  budget again without wanting to move folders.

## Still open (next, not yet built)

- **Discriminator-passing candidates — now built (2026-06-19):** `contracts` (absorbed + deleted the
  `eventing` stub), `checklist-discipline`, `testing` (deleted the `testing.instructions.md` stub),
  and `content-schemas`. No outstanding new-skill candidates pass the filter right now.
- **Stubs not yet migrated:** `backend`, `frontend`, `observability`, `workflows`. **These fail the
  discriminator** — `frontend`→`design-tokens`/`app-shell-structure`, `backend`→`repo-placement`/
  `contracts`, `observability`→`release-runtime`, `workflows`→`ORCHESTRATION.md` + the Workflow tool
  docs already cover them; a "follow boundaries.yml" skill *is* the drift this doc fights. Delete
  each stub as its knowledge is confirmed owned, rather than skill-ifying it to fill the matrix.
- **Command wrappers with side effects:** `/refresh-memory` (wrap `bun run memory:refresh`,
  `disable-model-invocation: true`) and `/create-adr` (scaffold into
  `.agents/Scrolls/architecture/adrs/`). Strategy-level candidates; build when the friction shows.

After changes here, run `bun run memory:refresh` and keep this catalog honest (mark built / drop).
Each skill earns its slot by replacing real re-derivation — don't batch-scaffold the open list.
