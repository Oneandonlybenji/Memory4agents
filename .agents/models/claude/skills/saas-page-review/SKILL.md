---
name: saas-page-review
description: >-
  Use when reviewing and then improving one app page for UX, copy, visual
  design, performance, and accessibility.
when_to_use: Before reviewing or improving a page/screen on an app surface under apps/** — when asked to audit, critique, polish, tighten, or "make better" a route, page component, or in-app view, and then carry out the fixes.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash, WebFetch
verified: 2026-06-26
---

# SaaS page review & improve

You are reviewing **one page of a SaaS app surface** the way a product designer + CRO
specialist + front-end lead would in a working session: look at the *rendered* page, score
it against a rubric, agree the fixes worth making, then **implement them at the source** —
inside this repo's boundaries, tokens, and component library.

This is a **score → recommend → implement** loop, not a one-shot rewrite. Default mode:
present the prioritized recommendations, get a go-ahead, then apply them. The page is an
internal app surface under `apps/**` — so you can read *and edit* the source, and you must
honor the repo's architecture rules while doing it.

This skill **orchestrates** four single-lens skills rather than duplicating them. Its own
net-new knowledge is the **SaaS UX/conversion rubric** (built for in-app screens, not
marketing pages) and the **repo-aware implement constraints**. Both live below / in
`references/saas-review-rubric.md`.

## The one rule everything serves

> **Every element on the screen either moves the user toward their goal or it's in the way.**

An app page is judged by task success, not first impressions: can the user find the one
thing they came for, understand the state they're in, and take the next action without
friction? The enemies are **clutter, ambiguous state, dead ends (bad empty/error states),
unclear hierarchy, and friction in the primary flow**.

## Workflow

1. **Locate the page and its owner.** Resolve the route → page component → owning module.
   Use `.agents/MEMORY.md` (grep, don't whole-read) and `module-catalog.yml` to find the
   path/owner, then read the **nearest `README.md`/`AGENTS.md`** for that surface and honor
   its rules. Confirm with the user *which* route if it's ambiguous.

2. **See the page rendered, not just the source.** Source alone hides state, spacing,
   contrast, and load behavior. Launch the owning surface and view the route:
   - Use the **`/run` skill** to launch the app, or the per-surface dev script
     (`bun run dev:crm | dev:chat | dev:finance | dev:frontend`, etc. — see root `CLAUDE.md`).
     Warn the user first: a cold Next build is Short-tier (1–5 min).
   - Capture the rendered route (screenshot) **in both light and dark mode** and at a narrow
     viewport — this repo's surfaces must work in dark mode and be responsive. If you can't
     launch it, say so and review from source + components, flagging the reduced confidence.
   - Also exercise the **non-happy states**: empty (no data), loading, error, and a long/overflow
     case. These are where app pages fail and screenshots of the happy path hide it.

3. **Score across the four lenses.** For each, mark ✅ pass / ⚠️ weak / ❌ fail **with the
   specific reason and the element**. Defer the deep rubric to the owning skill; don't re-derive it:
   | Lens | Defer to | This skill adds |
   | --- | --- | --- |
   | **UX / conversion** | *(net-new — `references/saas-review-rubric.md`)* | hierarchy, primary action, friction, state coverage, trust, navigation |
   | **Copy** | `copywriting` skill (DR rubric) | applied to in-app microcopy, empty-state text, button labels, errors |
   | **Visual / design** | `hallmark` + `design-tokens` skills | anti-AI-slop polish, spacing/rhythm, token usage, a11y contrast |
   | **Components** (sub-lens of UX+visual) | `components` skill | reuse-vs-duplication, kit adoption, component API/variants/state, a11y semantics — load it whenever a finding is "this control/card/form/modal is the problem" |
   | **Performance / a11y** | `web-perf` skill | Core Web Vitals, render-blocking, keyboard/focus/ARIA, color contrast |
   Load each skill when its lens is in scope — they carry the detail this body deliberately doesn't.

4. **Prioritize.** Collapse findings into a single table ordered by **impact × (1/effort)** —
   high-impact/low-effort first. Tag each `now` / `next` / `later`. Separate *bugs* (broken/
   inaccessible) from *improvements* (better) — bugs jump the queue.

5. **Recommend, then implement (default).** Present the prioritized list and the proposed
   fixes. On go-ahead, apply the `now`/`next` items **at the source**, honoring the implement
   constraints below. (If the user said "just do it / auto", skip straight to implementing the
   high-confidence items and report after. If "recommend only", stop at the table.)

6. **Verify** — see the checklist at the bottom. Re-render and re-screenshot; a review that
   breaks the page is a regression, not an improvement.

## Implement constraints (repo-aware — this is the part the lens skills don't carry)

When you apply fixes, you are editing product code under `apps/**`. Non-negotiables:

- **Edit the source, never a build artifact.** The route's page component / its imports — not
  `.next/`, `dist/`, or a generated file.
- **Boundaries (`launch/boundaries.yml`).** `apps/**` must **not** import `services/**`;
  `apps/subapps/*/**` must **not** import another subapp directly. If a fix wants cross-boundary
  data, go through the contract/client, not a direct import. Reach for the **`repo-placement`**
  skill if a fix adds/moves a file.
- **Tokens + components, not hardcodes.** Use `@wa-aas/design-system-base` tokens and the
  shared **`@wa-aas/ui-kit`** components (not the legacy `@wa-aas/ui` shim); no raw hex/px where a
  token exists. The **`design-tokens`** skill carries the audit rules; a fix that hardcodes
  color/spacing will fail `quality:design-tokens`. If a fix is component-level (reuse, variants,
  a11y, or a new/promoted component), load the **`components`** skill — it owns that decision.
- **App-shell / subapp isolation.** If the page is under `apps/app-shell-app` or a subapp, load
  the **`app-shell-structure`** skill — the `quality:shell-*` guards apply.
- **Preserve behavior and facts.** Don't invent data, change business logic, or alter claims to
  make the page look better. Copy fixes preserve every real claim/number (the `copywriting` skill's rule).
- **Keep the diff scoped.** A page review is not a refactor licence — change what the findings
  name, leave the rest. Track multi-fix work as a checklist (`checklist-discipline` skill) if it
  spans more than a couple of files.

## Output format

**Review** — a short scorecard per lens (Element | Lens | Verdict ✅/⚠️/❌ | Why), then the
single prioritized fix table: `# | Finding | Impact | Effort | now/next/later | Fix`.

**Implement** — apply the agreed items at source with `Edit`/`Write`, then a one-line note per
fix of what changed and where (`file:line`).

## Verify before declaring done

1. **It builds and renders** — the owning surface still builds; the route renders in **light and
   dark mode** and at a narrow viewport. Re-screenshot and compare.
2. **States still work** — empty/loading/error states you touched still behave; you didn't fix
   the happy path by breaking a state.
3. **Repo checks pass** — run the smallest relevant via the **`verify`** skill: at minimum
   `bun run lint`, `check-types`, and `quality:design-tokens` if you touched styles; widen if you
   crossed shared architecture/contracts/routing.
4. **No boundary/token regressions** — no new `services/**` import from `apps/**`, no cross-subapp
   import, no hardcoded color/spacing where a token exists.
5. **a11y not regressed** — keyboard focus order, visible focus, contrast, and ARIA on anything
   you changed (the `web-perf` skill's a11y checklist).
6. **Read the page cold once more** — does it now pass the one rule: every element moves the user
   toward their goal, or it's gone?

See `references/saas-review-rubric.md` for the full UX/conversion rubric (hierarchy, primary
action, friction, state coverage, trust, navigation), the impact×effort scoring guide, and the
state-matrix checklist.
