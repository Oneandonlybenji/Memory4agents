---
name: wa-aas-token-audit-execution
description: Execute WA-AAS token-gap or design-token checklist work when the user asks to "look for token gaps", "fix that token debt", or "complete that checklist" across an app or repo surface.
when_to_use: When asked to find token gaps, fix token debt, or complete a design-token checklist across an app or repo surface. Pairs with the design-tokens skill (rules) — this one executes the checklist.
verified: 2026-07-24
---

# WA-AAS Token Audit Execution

## When to use

Use this for WA-AAS design-token work where the user wants an audit, a cleanup pass, or checklist completion for a named app, CSS surface, or repo-wide debt bucket.

Strong triggers:
1. The user says "look for token gaps", "find token debt", or "audit tokens".
2. The user follows with "fix that token debt", "fix those 5 things", or "clean up all of the ... debt".
3. The user asks to "complete that checklist" and the checklist is a design-system or tokenization checklist.

Non-goals:
1. Do not treat this as a generic visual-design review with no token/debt requirement.
2. Do not stop at a report if the user has asked for fixes.

## Inputs / context to gather

1. Confirm the checkout and target scope.
   - Common WA-AAS worktrees differ; re-read the actual files before editing.
2. Read the active checklist and audit outputs first.
   - `design_system/base/DESIGN_SYSTEM_GAP_CHECKLIST.md`
   - `design_system/base/checklists/app-tokenization/apps/*.md`
   - `apps/app-shell-next/model-inventory/design-tokenization-audit.{md,json}`
3. Read the current audit/classifier entrypoints before patching:
   - `apps/app-shell-next/model-inventory/src/audit-design-tokenization.ts`
   - app-local class or token guards, if they exist
4. Identify whether the ask is audit-only or audit-then-fix.

## Procedure

1. Start audit-first.
   - If the user asked to "look at" a surface, inspect the current checklist/audit output before editing.
   - Prefer the written JSON/MD audit outputs over repeated full-tree reruns while scoping.
2. Classify the debt correctly.
   - Separate real debt from generated/template/token-source/test-fixture surfaces.
   - If the scope is missing from the repo-wide audit, add it to the scanner rather than doing only ad hoc local cleanup.
3. Patch the owning layer.
   - Add or extend app-owned/shared token definitions in the token source CSS/JSON files.
   - Replace inline colors, arbitrary sizing/typography/layout values, and generated staging tokens with named tokens/classes/helpers.
   - For layout math that must stay numeric, group values into named constants instead of anonymous literals.
4. Update supporting guards and checklists when needed.
   - Expand class guards to cover the real app roots.
   - Regenerate tokenization audit outputs after scope/classifier changes.
   - Regenerate checklist artifacts if structural changes make the old checklist stale.
5. Re-run the narrowest authoritative verification.
   - App-local `check-types`, focused tests, and targeted scans first.
   - Repo-wide token audit check when classifier/scope changes are involved.
6. Stop when only human-only review/setup remains.
   - Report any remaining blockers explicitly instead of guessing.

## Efficiency plan

1. Read current checklist and audit artifacts before broad scans.
2. Use the JSON audit report to find the top remaining debt files instead of rerunning slow full-tree scans repeatedly.
3. Scope lint/test verification to touched files when the repo has unrelated debt.
4. Cache these facts once found:
   - active audit entrypoint
   - current scan roots
   - current allowlist/classifier buckets
   - app-owned token source files
5. Stop after the repo has one clear proof path, such as a passing audit check plus focused app checks.

## Pitfalls and fixes

- Symptom: the audit over-counts debt in generated or project-local token files.
  - Likely cause: surface classification is too broad or missing.
  - Fix: refine classifier buckets narrowly instead of suppressing whole folders.

- Symptom: a checklist says token work is incomplete after structural cleanup.
  - Likely cause: the checklist artifact was not regenerated from the current tool/state.
  - Fix: rerun the checklist generator or update the checklist from the current audit outputs.

- Symptom: the scope looks clean locally but the repo-wide audit still fails.
  - Likely cause: the target app is not in `SCAN_ROOTS`, or stale build snapshots are being scanned.
  - Fix: add the real scope to the audit roots and ignore stale generated directories explicitly.

- Symptom: regex scans fail on patterns beginning with `-`.
  - Likely cause: `rg` parsed the pattern as a flag.
  - Fix: use `rg -- <pattern> ...`.

## Verification checklist

1. The current checklist and audit outputs were read before editing.
2. App-local token debt was fixed in the owning token/class layer, not only papered over inline.
3. Any scope/classifier change was followed by regenerated audit artifacts.
4. Focused tests or app-local type/build checks passed for the touched surface.
5. Repo-wide token audit proof was rerun when the work changed audit coverage or classifier logic.
