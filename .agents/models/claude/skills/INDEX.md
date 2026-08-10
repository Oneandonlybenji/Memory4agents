# Skills — RYG Index

Red/Yellow/Green index of the model-invoked **skills** under `.agents/models/claude/skills/`
(surfaced to the harness via `.claude/skills →` this dir). Each skill auto-loads when its
`description` matches the work, and is also `/name`-invokable. This is the *index*; the decision
rule for when a skill vs command/agent/workflow is right lives in
[`../SKILLS_STRATEGY.md`](../SKILLS_STRATEGY.md). Verified against the filesystem **2026-06-19**.

## Status legend

The flag answers one question: **if I ignore this skill, will CI catch me?** — the same
🟢/🟡/🔴 convention as the [guardrails reference](../../../knowledge-base/guardrails/).

- 🟢 **LIVE** — the skill's rules are backed by checks that **fail the build** in CI. Ignoring it
  gets caught. Trust the body and run the checks it names.
- 🟡 **MANUAL** — usable and correct, but **nothing fails the build** if you skip it: advisory
  guidance, human-gated/opt-in tooling, or audits that don't block. The skill *is* the guard.
- 🔴 **GAP** — missing, broken, or stale. (No skill body is red; one meta-gap is — see bottom.)

All 25 curated skill bodies are complete and their reference files resolve. The flag is about
**enforcement backing**, not authoring quality.

---

## 🟢 LIVE — CI bites if you ignore it

| Skill | Auto-loads when… | Carries / backed by |
| --- | --- | --- |
| **db-change** | before touching a migration, `*.sql`, schema pack, or generated model | the 17 `db:*` pipeline + the **CI-live** applied-migration-edit guard and naming/ownership guards |
| **repo-placement** | before adding/moving/renaming a file or new folder | owner lookup + the four `launch/boundaries.yml` rules, enforced by `check:repo-structure` |
| **verify** | after an edit, before saying "done", or unsure which check covers a change | change → minimal subset of the 327+ scripts — **plus the "green ≠ tested" traps** (qa smoke passes when origins are down; E2E not wired). Meta-skill: the checks it routes to are live; trust it to pick them |
| **design-tokens** | editing styles/CSS/components under `apps/**`, or adding a token | `quality:design-tokens`, `accessible-tokens`, `app-style-contracts` audits + style-ownership rules |
| **contracts** | editing `apps/app-shell-app/contracts/**`, adding an endpoint/route/event, or `/create-api`·`/create-event`·`/create-service` | the nightly contract pipeline — `contract:gate` **errors on missing/stale** contracts + the generated-over-hand-written rule. ⚠️ nightly/`workflow_dispatch`, **not per-PR** — verify locally before merge |

## 🟡 MANUAL — advisory or human-gated; nothing fails the build

| Skill | Auto-loads when… | Why yellow |
| --- | --- | --- |
| **app-shell-structure** | editing `apps/app-shell-app`, `apps/subapps/*`, subapp manifests, shell routes/CSS | the 8 `quality:shell-*` guards are a **mostly-manual** gate set; `check:repo-structure` does **not** cover them |
| **security-secrets** | touching auth/identity, secrets/env, permissions, RLS; before committing credentials | `security:*` runs, but the key facts are 🟡 — SOPS unproven, SBOM-diff **never fails**. Advisory where it matters most |
| **release-runtime** | before deploying, or editing deploy/backup/release-workflow/edge-IaC | deploy/rollback/DR/observability is **mostly gated/opt-in**; "don't assume it's wired" |
| **update-guardrail-flag** | after changing any CI check, guard, gate, or enforcement wiring | pure discipline — keeps the 🟢/🟡/🔴 docs honest; **nothing enforces** that you actually update the flag |
| **copywriting** | writing/reviewing/sharpening marketing copy (headlines, subheads, body, CTAs), esp. `/sites` | DR rubric + score-then-rewrite playbook. Pure judgment; no CI |
| **hallmark** | building a new page/app, redesign, audit, or "study" a URL/screenshot; invoked by name | anti-AI-slop design system (558-line body + 107 reference files, vendored). Advisory; no CI |
| **saas-page-review** | reviewing or polishing one SaaS app page across UX, copy, visual design, performance, and accessibility | audit-to-fix workflow with rendered proof; its cross-lens judgment is not fully CI-enforced |
| **components** | adding, reviewing, reusing, or promoting a React component | reuse and placement rules, component API/state quality, and promotion judgment are only partially guarded |
| **accessibility** | interactive UI or keyboard, focus, screen-reader, contrast, and accessibility questions | static a11y lint misses keyboard flow, focus management, screen-reader behavior, contrast, and runtime reduced-motion proof |
| **forms** | adding or improving a form, field, validation path, or multi-step flow | schema-renderer adoption and interaction quality require review beyond static checks |
| **animation-maxxin** | adding, changing, reviewing, or debugging motion anywhere in WA-AAS, or invoked as animationMAXXin | cross-repo intent/engine/accessibility/performance workflow; runtime and reduced-motion quality still require manual browser proof |
| **sites-design-system** | before adding/editing CSS, tokens, color, font, or theme on a `/sites` page | the **vendored** token model + the hard rule: never cross-repo `@import design_system/**` (404s in prod → unstyled). Correctness-critical but unenforced |
| **sites-graphics** | before adding/editing a logo, icon, illustration, OG image, or canvas hero **asset** on `/sites` | token-driven SVG / OG / canvas + the `three-system` hero-canvas contracts. **Motion behavior → `sites-animation`.** Advisory; no CI |
| **sites-animation** | before adding/editing how anything **moves** on `/sites` — reveal/stagger/scroll/transition/hero motion + reduced-motion | the `design_system/motion system` governance (intent map, accessibility duration/property limits, rubric) applied to the **vendored motion-token + `.is-revealed` `[data-reveal]`** vanilla wiring (React primitives can't run on the flat nginx root). Advisory; no CI |
| **sites-images** | before populating a provided photographic/raster image into a `/sites` slot, or auditing empty image slots | audit → place under `/assets/sourced/` → optimize (sharp/svgo) → wire → alt + attribution. Registry validator (`check-website-finish.mjs`) is yoursolarinfo-only and not in CI. Advisory |
| **sites-structured-data** | before adding/editing JSON-LD / structured data / rich-result schema on `/sites` | page-type → schema.org → productontology `additionalType` mapping + `@graph`/`@id` pattern. Advisory; no CI |
| **testing** | adding/changing a test, choosing a test level, or touching an E2E suite | `test`/`test:changed` + coverage run in CI, but **E2E is mostly manual** (only offline smoke wired) and "should this have a test" isn't enforced. Authoring guidance |
| **checklist-discipline** | start of any multi-step/multi-file task, before planning | lane locations + search-before-create + burn-down. Pure discipline; **nothing enforces** it |
| **content-schemas** | before changing a content-template schema/channel under `libraries/content/**` | regenerate + check the generated `schema-registry`/`object-graph`. ⚠️ `quality:content-schemas` is **not in CI** — drift is not caught automatically |
| **strategy-reroll** | selecting, filtering, section-picking, or re-sequencing strategy, index, checklist, or report documents | deterministic typed document roll-ups, generated re-roll artifacts, and managed Master Strategist attachments; advisory because prioritization remains human-reviewed |

## 🔴 GAP — meta

- None open. (The `SKILLS_STRATEGY.md` catalog tracks the skill set; `contracts`/`testing`/
  `checklist-discipline`/`content-schemas` were added 2026-06-19, the `eventing`/`testing`
  instruction stubs retired, `sites-animation` was added 2026-06-23, and `animation-maxxin` was
  added 2026-07-18 as the cross-repo motion router.) Reopen a row here if a skill is added without
  a catalog entry.

---

## How to use this

- **Don't wait to be told.** Skills auto-load by `description` — the table's "auto-loads when…"
  column is the trigger surface. If your work matches a row, that skill's body is already (or will
  be) in context; read it before acting.
- **🟢 ≠ safe-to-skip-thinking, 🟡 ≠ optional.** The flag tells you *who catches the mistake* — CI
  (🟢) or only you (🟡). The 🟡 skills are the ones where there is **no safety net**, so they
  deserve *more* care, not less. `sites-design-system`'s import rule and `security-secrets`'
  caveats are correctness-critical despite being unenforced.
- **Skills aren't a drift fix.** A skill that names a script or path goes stale like any doc; they
  are in scope for `bun run memory:refresh`. When you change enforcement wiring, the 🟢/🟡 flags
  here can move — re-check this index against the [guardrails reference](../../../knowledge-base/guardrails/).

> Keep this honest. When a skill is added/removed or its CI backing changes, update the matching
> row and flag here in the same change, then reconcile `SKILLS_STRATEGY.md`.

---

<!-- skills:health:auto:start -->
## Skill health (generated)

_Generated by `bun run skills:check:write`. 58 skills: 🟢 28 · 🟡 30 · 🔴 0. Structural health only — frontmatter, freshness, and intra-skill reference integrity, **not** advice quality or trigger precision._

| Skill | Health | `verified:` | Refs | Issues |
| --- | --- | --- | --- | --- |
| `accessibility` | 🟢 GREEN | 2026-06-26 | 0 | — |
| `agentic-actions-auditor` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `animation-maxxin` | 🟢 GREEN | 2026-07-18 | 0 | — |
| `app-shell-structure` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `ask-questions-if-underspecified` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `checklist-discipline` | 🟢 GREEN | 2026-07-26 | 0 | — |
| `chrome-mcp-troubleshooting` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `codeql` | 🟡 AMBER | — | 15 | missing `when_to_use`; missing `verified:` date |
| `components` | 🟢 GREEN | 2026-06-26 | 0 | — |
| `content-schemas` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `contracts` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `copywriting` | 🟢 GREEN | 2026-06-19 | 1 | — |
| `db-change` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `design-tokens` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `designing-workflow-skills` | 🟡 AMBER | — | 6 | missing `when_to_use`; missing `verified:` date |
| `devcontainer-setup` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `differential-review` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `dimensional-analysis` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `docx` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `forms` | 🟢 GREEN | 2026-06-26 | 0 | — |
| `fp-check` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `gh-cli` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `git-cleanup` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `hallmark` | 🟢 GREEN | 2026-06-19 | 30 | — |
| `insecure-defaults` | 🟡 AMBER | — | 1 | missing `when_to_use`; missing `verified:` date |
| `mcp-builder` | 🟡 AMBER | — | 4 | missing `when_to_use`; missing `verified:` date |
| `modern-python` | 🟡 AMBER | — | 9 | missing `when_to_use`; missing `verified:` date |
| `mutation-testing` | 🟡 AMBER | — | 2 | missing `when_to_use`; missing `verified:` date |
| `pdf` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `pptx` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `property-based-testing` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `release-runtime` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `repo-placement` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `saas-page-review` | 🟢 GREEN | 2026-06-26 | 1 | — |
| `sarif-parsing` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `second-opinion` | 🟡 AMBER | — | 2 | missing `when_to_use`; missing `verified:` date |
| `secure-workflow-guide` | 🟡 AMBER | — | 2 | missing `when_to_use`; missing `verified:` date |
| `security-secrets` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `semgrep` | 🟡 AMBER | — | 4 | missing `when_to_use`; missing `verified:` date |
| `semgrep-rule-creator` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `semgrep-rule-variant-creator` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `sharp-edges` | 🟡 AMBER | — | 16 | missing `when_to_use`; missing `verified:` date |
| `sites-animation` | 🟢 GREEN | 2026-06-23 | 0 | — |
| `sites-design-system` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `sites-graphics` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `sites-images` | 🟢 GREEN | 2026-06-23 | 0 | — |
| `sites-structured-data` | 🟢 GREEN | 2026-06-19 | 1 | — |
| `skill-improver` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `strategy-reroll` | 🟢 GREEN | 2026-07-25 | 0 | — |
| `supply-chain-risk-auditor` | 🟡 AMBER | — | 0 | missing `when_to_use`; missing `verified:` date |
| `testing` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `update-guardrail-flag` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `verify` | 🟢 GREEN | 2026-06-19 | 0 | — |
| `wa-aas-root-scripts` | 🟢 GREEN | 2026-07-24 | 0 | — |
| `wa-aas-sandbox-ownership-move` | 🟢 GREEN | 2026-07-24 | 0 | — |
| `wa-aas-token-audit-execution` | 🟢 GREEN | 2026-07-24 | 0 | — |
| `webapp-testing` | 🟡 AMBER | — | 1 | missing `when_to_use`; missing `verified:` date |
| `xlsx` | 🟡 AMBER | — | 2 | missing `when_to_use`; missing `verified:` date |
<!-- skills:health:auto:end -->
