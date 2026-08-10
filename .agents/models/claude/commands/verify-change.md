---
description: Verify the current change with the smallest relevant checks (wraps the verify skill)
argument-hint: "[optional: what changed]"
allowed-tools: Skill(verify), Agent(qa-verifier), Bash(bun run *), Bash(node *), Read, Grep, Glob
---

Verify the current change: **$ARGUMENTS**

Apply the **verify** skill to pick the smallest correct check set for what changed,
and heed its "green ≠ tested" warnings (qa smoke steps silently pass when origins are
down). For a multi-area or contract/routing change, dispatch **qa-verifier** instead
and verify against acceptance criteria.

Report what you ran, pass/fail with real output, what you skipped, and residual risk.
