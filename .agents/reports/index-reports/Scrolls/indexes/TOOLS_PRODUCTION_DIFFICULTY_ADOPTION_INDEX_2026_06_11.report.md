# Tools Production Difficulty and Adoption Index (2026-06-11) — Report

> Companion report for [`TOOLS_PRODUCTION_DIFFICULTY_ADOPTION_INDEX_2026_06_11.md`](../../../../Scrolls/indexes/TOOLS_PRODUCTION_DIFFICULTY_ADOPTION_INDEX_2026_06_11.md).

## Purpose / what it catalogs
A planning index (explicitly NOT measured production analytics) that scores every user-facing Tools surface — App Shell Tools routes, Sandbox tool/micro-app candidates, and chat-plugin/API tools — on production-readiness difficulty (1-5), estimated coding-agent build-token cost (XS-XXL bands), runtime LLM/media token cost, and estimated first-90-day adoption if launched. Includes a scoring model, a Production App Shell Tool Index (5 ranked surfaces), a Sandbox Migration Group Index (8 groups covering 168 candidate routes), an Individual Tool Candidate Index (~20 named tools with likely owner + recommendation), API/script tooling notes, a recommended launch order in waves, and a "proof needed before calling any tool production" checklist.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** Hand-curated analysis/planning doc (dated 2026-06-11, ~1 month old) with cited evidence inputs (specific source files) but subjective scoring — not something `index:check` regenerates; that command only validates links.

## Coverage & known gaps
The doc is upfront that its numbers are estimates, not measurements — "adoption estimate" and "token cost" are analyst judgment, clearly labeled as such throughout. It cites concrete evidence files (`ToolsPage.tsx`, `WorkflowBuilderRuntimePage.tsx`, etc.) as of 2026-06-11; given ~1 month of subsequent repo activity (e.g. this batch's other files show app-directory renames like `crm-tool`→`crm-app`), some cited paths or route counts (106 Tools entries, 168 sandbox candidates) may have shifted and should be spot-checked before using this as a current route census. It explicitly cross-references `STABLE_TOOL_PROMOTION_INVENTORY.md` (also in this batch) as existing policy, so the two documents should be read together rather than treated as redundant.

## How to use it
Use as a prioritization/planning reference when deciding what to build next among Tools/Sandbox surfaces — the "Recommended Launch Order" and "Individual Tool Candidate Index" are the fastest entry points. Treat difficulty/token/adoption numbers as directional estimates for scoping a task, not as committed budgets. Before acting on a specific surface's evidence citation, verify the cited file/path still exists and matches, since app-directory naming has churned since 2026-06-11.
