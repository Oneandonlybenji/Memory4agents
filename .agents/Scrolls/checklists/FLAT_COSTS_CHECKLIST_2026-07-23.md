---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/flat-costs.md
source-basename: flat-costs.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/FLAT_COSTS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# FLAT_COSTS — execution checklist

Source report: `flat-costs.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/flat-costs.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Flat Cost Reference — sections: Baseline Monthly Hosting; Recommended Monthly Hosting; Small HA Monthly Hosting; Storage Costs; LLM Token Costs; Voice And Transcription; User Communication Costs; Per-User Variable Examples.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/flat-costs.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Source Links

- [ ] Assess & close: Linode/Akamai pricing: https://www.linode.com/pricing/
- [ ] Assess & close: Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- [ ] Assess & close: Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- [ ] Assess & close: Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- [ ] Assess & close: Cloudflare KV pricing: https://developers.cloudflare.com/kv/platform/pricing/
- [ ] Assess & close: OpenAI pricing: https://developers.openai.com/api/docs/pricing
- [ ] Assess & close: Gemini pricing: https://ai.google.dev/gemini-api/docs/pricing
- [ ] Assess & close: Anthropic Claude pricing: https://docs.anthropic.com/en/docs/about-claude/pricing

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/flat-costs.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
