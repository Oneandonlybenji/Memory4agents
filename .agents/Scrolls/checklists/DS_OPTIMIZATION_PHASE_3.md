<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# DS Optimization — Phase 3: Structural decision + measured bundle optimization

> Parent strategy: [design-system-optimization-strategy.md](../strategies/design-system-optimization-strategy.md)
> Status: not started · Effort: L (or deliberately none) · Risk: high · Prereq: Phases 1–2

> Current checkout refresh 2026-06-11: historical context below still names `apps/app-shell-next`, but the active shell path in this checkout is `apps/app-shell-app`. Do not decide or measure design-system relocation/bundle work from the old path without first mapping current symlink/source ownership and rerunning build/measure commands after the root `game`/`sandbox` build-scope blocker is fixed.

**Goal:** make the two **big-bet** decisions explicitly, with evidence — not by drifting into them.
Both items may correctly resolve to "do nothing." The deliverable of this phase is a **decision**,
documented, even if the decision is to keep things as they are.

---

## 3A — The structural question: relocate the design system, or accept the `ln/` facade?  ·  Effort: L or none

**Context (verified):** the design system + shared UI physically live in `apps/app-shell-next/` and
are surfaced at root via git-tracked symlinks (`libraries/platform` → `apps/app-shell-next/platform`;
`design_system/base/tokens` → the CSS dir). This is a **deliberate, repo-wide convention** (the
`ln/` "linked" paths in `.agents/MEMORY.md`) and is **load-bearing**: single tsconfig,
`transpilePackages`, and shared webpack resolution roots all point into that tree.

**Default recommendation: accept the convention and guard it (do NOT relocate now).**

- [ ] **Decision gate:** confirm whether there is an ADR or git-history rationale for the co-location.
      `rg -rin 'ln/|symlink|co-locat|design_system' .agents/**/adr* .agents/**/decisions* 2>/dev/null`
      and `git log --oneline -- design_system libraries/platform | head`.
- [ ] If deliberate (expected): **document the convention** where readers actually look — a short
      "Why the design system lives in app-shell-next" section in
      `apps/app-shell-next/design_system/base/README.md` and a pointer from the root `CLAUDE.md`. It
      currently surprises every reader (four exploration agents + the author of this strategy all
      misread it at first).
- [ ] Rely on the **Phase 1B glob/name-collision guard** as the structural safety net.
- [ ] **Only if** the business wants to publish/version the design system independently of the shell,
      open a separate **extraction RFC** scoping: real top-level packages with their own build, every
      app's resolution config, the `ln/` removal, and a migration sequence. Call out that this is a
      repo-wide change touching every app. Do not start it inside this checklist.
- [ ] **Acceptance:** a written decision (accept-and-document **or** extraction RFC opened), linked
      from the strategy doc. No half-migration.

## 3B — Measured bundle optimization (measure first)  ·  Effort: M, gated on data

**Context:** the shell's `src/style/index.css` chains ~19 `@import`s, and sub-apps alias
`@wa-aas/ui/tokens.css` → `shell-tokens.css` per surface. This *could* double-bundle primitives per
app surface — but this is **unmeasured**. Do not optimize on suspicion.

- [ ] **Spike (1 day): measure actual output.** Build two representative surfaces (app-shell + one
      sub-app, e.g. crm-tool) and inspect emitted CSS for duplicated primitive/token blocks. Use the
      existing build-cache/measure tooling (`bun run build:cache-report`, `bun run build:measure`) plus
      a manual look at the generated CSS bundles.
- [ ] Quantify: is the primitives/token layer emitted once or per-surface? By how many KB?
- [ ] **Decision gate:** if duplication is negligible → **close this item as "measured, not worth it"**
      and record the numbers. If material → proceed.
- [ ] If proceeding: dedupe by ensuring the primitives/token layer is loaded once at the shell level
      and sub-apps consume via cascade rather than re-importing; verify no visual regression across
      light/dark and all surfaces.
- [ ] **Acceptance:** either a recorded "not worth it" with evidence, or a measured KB reduction with
      no visual regression (`bun run qa` / experience audits green).

---

## Phase 3 definition of done

- [ ] 3A: explicit, written structural decision (accept-and-document, or extraction RFC opened) — linked from the strategy.
- [ ] 3B: bundle question resolved with **measured** evidence (either closed as not-worth-it, or a verified reduction).
- [ ] No regressions: `bun run build`, `bun run qa`, experience + style-contract audits green.
- [ ] Strategy doc phase table updated to "done" with date, and the strategy's "Out of scope" note on relocation reconciled with the decision made here.
