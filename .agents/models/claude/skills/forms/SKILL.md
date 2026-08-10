---
name: forms
description: >-
  Use for forms, fields, validation, errors, and multi-step flows; prefers the
  repo's schema-driven renderer and accessible low-friction patterns.
when_to_use: Before adding/reviewing a form, input group, or multi-step flow under apps/**, or fixing validation/error/required-optional UX. Use the schema-driven @wa-aas/forms-react renderer rather than hand-building fields where it fits.
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
verified: 2026-06-26
---

# Forms

Forms are where SaaS UX bleeds most — every field, every validation message, every error is a
drop-off point. This is the forms lens `saas-page-review` defers to under its **friction** rubric,
and it pairs tightly with **`accessibility`** (forms are a top a11y failure surface) and
**`components`** (field controls come from the kit).

## The one rule everything serves

> **Ask for the least, default what you can, validate kindly, and never lose the user's input.**

## Reuse first: the schema-driven renderer

This repo has **`@wa-aas/forms-react`** — `FormRenderer` + `FieldRenderer`, a **schema-driven**
form system (used in CRM growth, e.g. `apps/crm-app/src/features/growth`). Before hand-building a
form:
- **If the form is data/schema-shaped** (a definition of fields → rendered UI, like the CRM
  forms-and-surveys / public form preview), use `FormRenderer`/`FieldRenderer` — don't re-implement
  field rendering, validation wiring, and layout by hand.
- **If it's a bespoke product form** (a few fields tied to specific app logic), compose kit field
  components (`@wa-aas/ui-kit` — input, select, checkbox, etc. via the `components` skill) and apply
  the standards below. Still don't hand-roll inputs that the kit provides.

A second hand-rolled form system is the duplication this repo fights — reach for the renderer or
the kit fields first.

## Form UX standards (the rubric)

- **Minimize fields.** Every field is friction. Cut, default, or defer anything not required *now*.
  Don't ask for what the system already knows. Split genuinely long forms into steps with progress.
- **Right input for the data.** Correct `type`/control (email, tel, number, date-picker, select,
  combobox) so keyboards and validation help instead of fight. Use the kit's composed date controls
  (`DatePicker`/`DateRangePicker`) rather than raw text.
- **Validate kindly and at the right time.** Validate on blur / on submit, **not** aggressively
  on every keystroke before the user finishes. Show success affirmatively where it helps. Never
  validate-on-submit-only for a long form.
- **Error messages that fix the problem.** Specific, plain-language, next to the field, and
  actionable ("Enter a date after today", not "Invalid"). Summarize errors at the top for long
  forms and move focus to the first error. Preserve all entered values on error — never clear the form.
- **Required vs optional is unambiguous.** Mark one convention consistently; don't make the user guess.
- **Submit is state-aware.** Disabled-with-reason when blocked, loading state on submit (no double-
  submit), clear success/failure outcome after. A submit that silently does nothing is a bug.
- **Accessible by construction** (load **`accessibility`**): every field has a real `<label>`;
  errors tied via `aria-describedby` + `aria-invalid`; required via `aria-required`; the form is
  fully keyboard-operable; error summaries use `aria-live`. Placeholder is **not** a label.
- **Forgiving.** Confirm or allow undo on destructive submits; autosave or warn on unsaved-changes
  navigation for long forms.

## Implement constraints (repo-aware)

- **Reuse `@wa-aas/forms-react` / kit fields**, don't fork a renderer (see `components`).
- **Tokens, not hardcodes** for spacing/color/error styling (`design-tokens`).
- **Boundaries** — form code under `apps/**` must not import `services/**`; post through the
  contract/client, not a direct service import. Validation that mirrors a backend contract should
  derive from the generated contract, not a hand-copied duplicate.
- **a11y is part of done**, not a follow-up (`accessibility` skill).

## Verify before declaring done

1. **Builds/types/lint** — incl. `bun run lint:apps:a11y` (forms are where it bites).
2. **Keyboard-only**: tab through, fill, trigger an error, recover, submit — all without a mouse.
3. **Error path**: invalid input shows a specific inline message, focus lands on it, values are
   preserved, screen-reader announces it.
4. **Submit states**: loading shown, no double-submit, success/failure feedback visible.
5. **No duplicated renderer / hand-rolled field** the kit or `@wa-aas/forms-react` already provides.

When invoked from `saas-page-review`, report form fixes into that review's fix table
(`file:line` + what changed).
