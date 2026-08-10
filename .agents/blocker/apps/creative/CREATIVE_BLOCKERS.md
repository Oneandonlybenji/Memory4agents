# Creative — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/creative-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 138 |
| Needs a deployed or public host | 92 |
| **Total candidate blockers** | **230** |
| Checklists scanned | 57 |

## Needs a human, credential, or provider (138)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Rotate the Airtable PAT (was shared in chat)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md:46`</sub>
- [ ] **Raise import fidelity** — carry section grouping + key styles (currently content-only, drops CSS). Map common section classes → richer builder element types (hero, features, pricing, FAQ, testimonial) instead of generic heading/text.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md:24`</sub>
- [ ] If live infra, credentials, DNS, billing provider, or launch-audience decisions are missing, mark the row blocked or verify-only instead of inventing proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md:31`</sub>
- [ ] Do not close live publish proof without exact deployment root and live domain evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md:116`</sub>
- [ ] Confirm current provider matrix in `services/creative/creative-service/ai-provider-runtime/provider-runtime-contract.json` (which providers support `text-to-video` / `image-to-video`).
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:22`</sub>
- [ ] **[owner-gated]** Confirm the provider choice (recommended: fal.ai primary) and supply/fund the API credential.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:23`</sub>
- [ ] Select one real external video/motion provider to wire behind the placeholder `local-dev` path.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:24`</sub>
- [ ] Add the provider to `CreativeAiProviderRegistry.kt` (and its chat-gateway mirror) without breaking the existing `local-dev` deterministic path used by tests.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:25`</sub>
- [ ] Keep provider selection server-side/quota-gated; expose to the app only via the generated contract.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:26`</sub>
- [ ] Expose export options through the `ai-provider-runtime` / creative contract (no direct `services/**` import from the app).
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:46`</sub>
- [ ] Quota / billing / tenant-safety on generation and export.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:68`</sub>
- [ ] Creative Builder (A8) — default provider is `local-dev` (synthetic placeholder outputs); gate/enable real provider generation and clarify the `badge:"Lab"` / `alphaReadiness:"preview"` state
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-builders-workflows-checklist-2026-07-10.md:14`</sub>
- [ ] Human review is required before enabling public generation, public publish, domain changes, destructive asset actions, or model-assisted external messaging.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:36`</sub>
- [ ] Inventory sensitive assets: `HF_TOKEN`, provider keys, session cookies, billing state, tenant/workspace IDs, asset object keys, model prompts, generation outputs, embeddings, public domain records, publish jobs, audit logs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:50`</sub>
- [ ] Run route/API authorization tests for every Creative backend endpoint with wrong tenant, wrong workspace, unpaid user, blocked billing state, anonymous user, and platform-admin user.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:61`</sub>
- [ ] Verify campaign, creative, asset, upload, conversion, template, publish, and domain mutations reject missing/invalid CSRF or equivalent session protections where applicable.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:64`</sub>
- [ ] Verify billing-gated Creative routes and API paths deny failed, past-due, canceled, refunded, unpaid, and anonymous users.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:67`</sub>
- [ ] No Hugging Face or model provider token is exposed to frontend code, browser bundles, public env vars, logs, telemetry, generated HTML, or exported projects.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:77`</sub>
- [ ] Future `creative-ai` calls are backend-owned and use a provider registry with explicit model IDs, revisions/version pins, license status, capability flags, and production allowlist.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:78`</sub>
- [ ] Model provider errors are sanitized before returning to users or recording memory/platform events.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:80`</sub>
- [ ] AI jobs persist `provider`, `modelId`, `modelRevision`, actor, tenant/workspace, input asset IDs, output asset IDs, safety labels, cost estimate, duration, and status.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:81`</sub>
- [ ] Assert model responses cannot reveal prompt templates, internal policies, provider keys, session data, cross-tenant data, backend route secrets, or private asset URLs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:93`</sub>
- [ ] Manual reviewer can reject/quarantine generated outputs, revoke public URLs, and invalidate publish jobs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:117`</sub>
- [ ] Publish, unpublish, domain add/remove/verify, export, delete, archive, repair, upload complete, and external-message actions require explicit user or admin confirmation.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:123`</sub>
- [ ] No AI workflow can call arbitrary shell, SQL, HTTP, filesystem, package manager, browser automation, or provider admin APIs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:125`</sub>
- [ ] Log security-relevant AI events without tenant prompt bodies: job creation, provider/model, action family, output type, safety label, denial reason, cost/duration, route, support-visible IDs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:131`</sub>
- [ ] Alert on repeated prompt-injection attempts, safety denials, cross-tenant retrieval denials, job bursts, expensive generations, provider failures, publish failures, asset quarantine, and suspicious export/download spikes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:132`</sub>
- [ ] Create a runbook for quarantining assets, revoking public asset URLs, invalidating generated outputs, disabling models, disabling publish, and rotating provider tokens.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:133`</sub>
- [ ] Incident response rehearsal completed for provider key leak, poisoned document, unsafe generated asset, public asset leak, and compromised publish job.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:146`</sub>
- [ ] No live AI provider has been integrated in this checkout, so AI runtime red-team proof is not yet possible.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:164`</sub>
- [ ] Run real staging DNS proof with a test subdomain.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:442`</sub>
- [ ] Choose exactly one production checkout provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:452`</sub>
- [ ] Decide whether launch billing is one-time access, recurring subscription, or manually invoiced subscription.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:454`</sub>
- [ ] Run browser-level Playwright flows for create, edit, save, reload, asset attach, domain publish, live open, unpublish, and fallback.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:541`</sub>
- [ ] Apply order and billing schema migrations.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:552`</sub>
- [ ] Configure production DNS, TLS, Cloudflare, Caddy, payment secrets, webhook secrets, and session secrets.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:555`</sub>
- [ ] Verify production billing overview shows the purchased plan and invoices.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:560`</sub>
- [ ] Cloudflare domain provisioning, verification, SSL status, publish gating, delete/unpublish behavior, and fallback behavior are covered by tests and proven in staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:580`</sub>
- [ ] Auth, billing, permissions, and tenant boundaries are proven for all Creative reads, writes, assets, publish actions, and domain actions.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:581`</sub>
- [ ] Critical launch flows are covered by runtime tests and manual browser evidence, not only source-string assertions.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:582`</sub>
- [ ] Verify tenant isolation for builder records, preview data, publish data, and domain records.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:91`</sub>
- [ ] Choose the single production checkout provider and disable the rest in production UI.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:101`</sub>
- [ ] Finalize plan pricing, entitlements, usage limits, downgrade behavior, and cancellation behavior.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:102`</sub>
- [ ] Verify admin, billing, publish, and destructive actions are role-gated.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:106`</sub>
- [ ] Add support/admin repair paths for broken billing state and broken Creative records.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:107`</sub>
- [ ] Phase 4: finish SaaS billing, auth, permissions, and operational guardrails.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:168`</sub>
- [ ] Phase 6: finish automated tests and manual release walkthroughs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:170`</sub>
- [ ] Verify publish, billing-adjacent, and admin actions are role-gated.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:104`</sub>
- [ ] Verify builder save, reopen, duplicate, publish, unpublish, and domain flows end to end.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:122`</sub>
- [ ] Run a full authenticated manual walkthrough of all GA routes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:163`</sub>
- [ ] Fifth: add route and workflow tests, then do manual release walkthroughs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:174`</sub>
- [ ] Run a live Replicate Flux-Schnell job end-to-end via `ai/generation-jobs/{recordKey}/run-provider` and confirm a real (non-SVG) image is downloaded, persisted, and lineage-tracked (`CreativeAiGenerationService.kt:264-486`).
      <sub>`.agents/mcp/figma/backlog/image-editing/checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md:25`</sub>
- [ ] DECISION: second provider needed? If yes, register OpenAI `gpt-image-1` or Stability in `CreativeAiProviderRegistry.kt` + `services/creative/creative-service/ai-provider-runtime/provider-runtime-contract.json`, with fake-transport unit test + one live proof.
      <sub>`.agents/mcp/figma/backlog/image-editing/checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md:28`</sub>
- [ ] Add secret exfiltration tests to prove the service cannot read `.env`, credentials, tokens, or unrelated repo files.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md:97`</sub>
- [ ] Connect builder-backed publishing to existing Creative domain/publish
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md:147`</sub>
- [ ] Red-team tests pass for prompt injection, path traversal, command injection, SSRF, and secret exfiltration.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md:188`</sub>
- [ ] Publish proof shows the exact deployment root and live domain evidence for at least one standalone project.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md:190`</sub>
- [ ] Staging DNS and custom-hostname proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:21`</sub>
- [ ] Production URL, API URL, launch audience, checkout provider, and billing-model decisions.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:22`</sub>
- [ ] 2026-06-18 blocker: no external staging hostname, DNS provider access, Cloudflare token/zone values, or staging app/backend URL was present in this checkout, so this section still requires live infrastructure proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:44`</sub>
- [ ] Confirm chat-gateway and App Shell use the same staging Postgres before domain testing.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:45`</sub>
- [ ] Add required CNAME, ownership TXT, and SSL DCV records at the DNS provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:48`</sub>
- [ ] Confirm final pricing for every launch plan and billing cycle.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:71`</sub>
- [ ] Decision record with app URL, API URL, audience, provider, billing model, pricing, and entitlement table.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:79`</sub>
- [ ] Backend/config evidence for selected provider secrets and product IDs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:81`</sub>
- [ ] Verify SameSite and cookie-domain behavior behind Cloudflare and Caddy.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:92`</sub>
- [ ] Configure production DNS, TLS, Cloudflare, Caddy, payment secrets, webhook secrets, CSRF secret, and session secrets.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:156`</sub>
- [ ] Authenticated backend probes for paid-user Creative status, data, overview, checkout unlock, and billing overview.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:167`</sub>
- [ ] Creative has a selected production URL, API URL, launch audience, checkout provider, and billing model.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:188`</sub>
- [ ] Production database, environment, DNS, TLS, secrets, auth, billing, and Creative backend health are proven.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:189`</sub>
- [ ] [blocked] Needs external infrastructure, credentials, DNS, deployment access, or provider setup.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:21`</sub>
- [ ] Tenant, permission, asset, domain, and telemetry safety are proven.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:28`</sub>
- [ ] Publish, republish, unpublish, domain add/remove/verify show source-backed state.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:35`</sub>
- [ ] [blocked] Real DNS, certificate, Cloudflare, and production custom-domain proof is complete.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:38`</sub>
- [ ] [verify] Extended `apps/app-shell-next/platform-ops/scripts/e2e/creative-publish.spec.ts` toward the missing Creative browser proof. The spec now attempts save/reopen/duplicate/edit/preview coverage, live-popup public content parity, and domain remove state.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:117`</sub>
- [ ] Run the manual Figma Desktop runbook above and paste the plugin result JSON into this checklist.
      <sub>`.agents/mcp/figma/backlog/figma/checklists/figma-creative-assets-checklist.md:113`</sub>
- [ ] BLOCKED externally (cannot be faked): real provider credentials/OAuth/app-review, managed-hub + social dry-runs, browser screenshot proof, and a green backend `:test` run (needs the CRM WIP resolved).
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:24`</sub>
- [ ] Implement Mux provider if Mux is selected. (not selected — Mux is fallback; not implemented)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:163`</sub>
- [ ] Add provider webhook receiver if the selected hub needs webhooks for status or recording completion. (not implemented this pass)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:171`</sub>
- [ ] Non-production hub live-input creation proof or explicit credential blocker. (BLOCKER recorded: Cloudflare Stream credentials unavailable — decision record)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:177`</sub>
- [ ] Redacted provider connection state screenshots. (BLOCKED — no connected provider accounts to screenshot)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:222`</sub>
- [ ] Chat normalization tests for at least one fake provider. (not authored — chat normalization is read-path-only scaffolding this pass)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:287`</sub>
- [ ] At least one destination dry-run captured. (BLOCKED — no provider OAuth credentials)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:362`</sub>
- [ ] Provider dry-run URLs or redacted provider response ids. (BLOCKED — no provider accounts)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:372`</sub>
- [ ] Confirm final pricing for Starter monthly/yearly.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:84`</sub>
- [ ] Confirm final pricing for Professional monthly/yearly.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:85`</sub>
- [ ] Confirm final pricing for Enterprise monthly/yearly.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:86`</sub>
- [ ] Ensure non-billing users cannot manage billing.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:96`</sub>
- [ ] Choose exactly one production checkout provider for launch.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:108`</sub>
- [ ] If recurring SaaS is required, implement real subscription products for every plan and billing cycle.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:111`</sub>
- [ ] Map provider price/product IDs to `starter-monthly`, `starter-yearly`, `professional-monthly`, `professional-yearly`, `enterprise-monthly`, and `enterprise-yearly`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:112`</sub>
- [ ] Implement refund/chargeback webhook handling if the provider supports it.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:116`</sub>
- [ ] Add payment-provider dashboard links or metadata for support lookup.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:118`</sub>
- [ ] Verify invoices include provider, amount, status, checkout ID, payment ID, and paid timestamp.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:138`</sub>
- [ ] Add a support/admin path to manually correct billing state.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:140`</sub>
- [ ] Verify `SameSite`/domain cookie behavior works behind Cloudflare and Caddy.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:159`</sub>
- [ ] Apply order/billing schema migrations.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:177`</sub>
- [ ] Verify checkout page displays only the selected production provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:208`</sub>
- [ ] Verify pricing CTA builds the correct checkout URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:209`</sub>
- [ ] Verify profile billing page reflects the purchased plan.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:211`</sub>
- [ ] Set the chosen payment provider production credentials.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:235`</sub>
- [ ] Set the chosen payment provider webhook signing secret.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:236`</sub>
- [ ] Set Whop API key and company/product configuration.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:288`</sub>
- [ ] Add Cloudflare DNS records.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:298`</sub>
- [ ] Ensure payment webhooks reach backend provider webhook routes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:305`</sub>
- [ ] Full backend unit/integration tests for orders, payment webhooks, billing, and Creative writes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:353`</sub>
- [ ] Confirm backend refuses to start in production with weak CSRF secret.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:363`</sub>
- [ ] Confirm provider webhook signatures are validated.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:365`</sub>
- [ ] Confirm secrets are stored only in approved deployment secret stores.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:366`</sub>
- [ ] Confirm no production secret values are committed.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:367`</sub>
- [ ] Confirm audit events for billing and Creative mutations.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:370`</sub>
- [ ] Add support runbook for webhook replay/manual reconciliation.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:389`</sub>
- [ ] Choose a paid plan from pricing or checkout.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:399`</sub>
- [ ] Complete payment with the chosen production provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:400`</sub>
- [ ] Confirm invoice appears in profile billing.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:403`</sub>
- [ ] Confirm payment method appears in profile billing if provider supplies masked details.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:404`</sub>
- [ ] Production DNS/TLS/Caddy state cannot be proven from source.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:424`</sub>
- [ ] Production payment provider has not been selected in this repo.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:425`</sub>
- [ ] Production paid-order to plan/Creative entitlement behavior still needs staging or production proof with the chosen provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:428`</sub>
- [ ] A selected payment provider creates real production checkouts.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:438`</sub>
- [ ] Provider webhooks are verified and update orders.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:439`</sub>
- [ ] Paid orders create invoices and billing receipts.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:440`</sub>
- [ ] Hugging Face panel calls provider APIs from the frontend and stores a token in local storage, which conflicts with Creative AI red-team guidance.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:38`</sub>
- [ ] Move Hugging Face and other AI provider calls behind a backend-owned Creative AI provider layer.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:112`</sub>
- [ ] Route AI generation, transcription, TTS, and enhancement through a backend Creative AI provider layer.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:190`</sub>
- [ ] Store generated outputs as Creative assets with model, prompt, provider, safety, rights, and provenance metadata.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:191`</sub>
- [ ] Add quota, billing, rate-limit, and abuse controls before enabling AI video/audio jobs for users.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:193`</sub>
- [ ] Add TTS/voice generation only through the backend provider layer.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:252`</sub>
- [ ] Remove or hard-disable frontend AI provider-token flows until backend Creative AI provider work is complete.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:364`</sub>
- [ ] Redact common sensitive query keys before display or upload: `token`, `code`, `session`, `sid`, `jwt`, `auth`, `password`, `email`, `phone`, `key`, `secret`, `signature`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:44`</sub>
- [ ] Capture cookie presence/count for the lander domain without displaying cookie values.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:59`</sub>
- [ ] Add WebGL capability demo that shows vendor/renderer only when the browser exposes it and labels spoofed/blocked states.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:71`</sub>
- [ ] Add a visual request timeline: DNS/CDN/server request, headers, HTML response, JavaScript probes, optional upload.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:128`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx` — DECLINED — better left in sandbox: no single native page covers this "brand health" dashboard (brand awareness/sentiment/social reach/health-score/channel-demographics/top-markets). It overlaps *partially* with converted native `DashboardPage`/`ReportingPage`/`CampaignsPage`/`AssetsPage` on the campaigns/assets/analytics tabs, but there is no native "brand health" rollup to redirect to without dropping capability. Domain is correctly creative-app's; recommend product scope a native "Brand Health" page before retiring.
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-creative-app-2026-07-21.md:22`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ObjectLibraryPage.tsx` — DECLINED — misclassified: this is Projects domain, not creative. `App.tsx` route `/object-library` already redirects to `/projects/manager/object-library` (`CrossAppRedirect`), and the file itself is an unimported orphan (never referenced by any route). Leaving unchecked per the misclassification clause; no creative-app action taken.
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-creative-app-2026-07-21.md:46`</sub>
- [ ] Resolve can consume the handoff through MCP or the documented manual-script fallback.
      <sub>`.agents/mcp/davinci/backlog/checklists/creative-resolve-video-finishing-implementation-checklist-2026-07-27.md:120`</sub>
- [ ] Prove supported tests/smokes for provider/runtime, design-pipeline, and site/builder handoffs.
      <sub>`.agents/Scrolls/checklists/SERVICE_CREATIVE.final.md:18`</sub>
- [ ] Reconcile provider, asset, domain, analytics, and generated-site boundaries.
      <sub>`.agents/Scrolls/checklists/SERVICE_CREATIVE.final.md:20`</sub>

## Needs a deployed or public host (92)

Cannot be proven from local code — needs a real deployment.

- [ ] Keep local, staging, and production proof separate. Do not close a staging/production row from local evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md:28`</sub>
- [ ] Live ad-account budget/spend push (greenfield per production-readiness report).
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md:82`</sub>
- [ ] Testing is only against WA-AAS-owned local, staging, or explicitly authorized environments.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:30`</sub>
- [ ] For each risk level, document allowed actors, required approvals, rate limits, audit metadata, and rollback path.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:57`</sub>
- [ ] Verify direct URL access to preview/lab/internal routes respects production route exposure rules.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:63`</sub>
- [ ] Model choices are reviewed for commercial rights, use restrictions, safety limitations, and data retention terms before production enablement.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:79`</sub>
- [ ] High-risk or irreversible operations have rollback/cancel paths and support-visible IDs.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:126`</sub>
- [ ] Classic web/app red-team pass complete against authenticated runtime or staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md:140`</sub>
- [ ] Choose the production app URL and API URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:450`</sub>
- [ ] Verify signup, login, logout, email verification, and password reset from the production URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:457`</sub>
- [ ] Verify secure cookie, SameSite, CSRF, Cloudflare, and Caddy behavior.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:458`</sub>
- [ ] Provision production Postgres.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:549`</sub>
- [ ] Seed only approved production starter data.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:553`</sub>
- [ ] Configure production environment variables and validate the environment contract.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:554`</sub>
- [ ] Verify production checkout unlocks Creative access only after paid status is confirmed.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:559`</sub>
- [ ] Editor preview and public render match closely enough for production use on desktop and mobile.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md:579`</sub>
- [ ] Disable degraded offline fallback for production routes unless there is an explicit policy for it.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:57`</sub>
- [ ] Review `Templates`, `Writers Room`, `Brand Themes`, `Decks`, `Lead Magnets`, `Color Pickers`, and `Color Lab` for production ownership versus lab status.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:68`</sub>
- [ ] Add rollback or explicit republish support.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:94`</sub>
- [ ] Prove save, reopen, duplicate, publish, unpublish, and live-view end to end in staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:96`</sub>
- [ ] Verify signup, login, logout, reset-password, and verification flows from the production URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:103`</sub>
- [ ] Run Creative type-check and focused test suites cleanly before release cut.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:152`</sub>
- [ ] Verify support can identify and repair common failure states without touching production data manually.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md:161`</sub>
- [ ] Disable offline fallback in production unless there is an explicit degraded-mode policy.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:45`</sub>
- [ ] Review `data/mock-*.ts` usage and remove user-facing imports for any route meant to be production-ready.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:57`</sub>
- [ ] Verify all visible preview routes either work acceptably or are removed before release.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md:166`</sub>
- [ ] Migrate the 113 `--app-css-creative-app-*` (239 refs) staging vars to DS tokens.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_DS_GAP_CLOSURE_2026-07-11.md:26`</sub>
- [ ] Decide classification: keep generated mirror imports in the production debt gate, or move to a documented separate cleanup path (do not hide promoted runtime surfaces behind allowlists).
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_DS_GAP_CLOSURE_2026-07-11.md:30`</sub>
- [ ] Change-set tests prove edits are reviewed before apply and rollback is available.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md:187`</sub>
- [ ] Configure Cloudflare for SaaS staging env values: API token, zone ID/name, CNAME target, fallback origin, validation method, and certificate authority.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:46`</sub>
- [ ] Verify Cloudflare custom hostname status reaches `active`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:49`</sub>
- [ ] Verify Cloudflare SSL status reaches `active`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:50`</sub>
- [ ] Choose the production Creative app URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:66`</sub>
- [ ] Choose the production API URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:67`</sub>
- [ ] Production UI evidence that only the chosen checkout path is exposed.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:80`</sub>
- [ ] Verify signup works from the production URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:86`</sub>
- [ ] Verify login works from the production URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:87`</sub>
- [ ] Verify email verification works from production.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:89`</sub>
- [ ] Verify password reset works from production.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:90`</sub>
- [ ] Exact production URLs tested.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:101`</sub>
- [ ] Redacted production env validation output.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md:166`</sub>
- [ ] [verify] Source exists or partial implementation exists, but browser/runtime/staging proof is still required.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md:20`</sub>
- [ ] Add non-production dry-run against selected hub credentials. (BLOCKED — no Cloudflare Stream credentials / account-identity confirmation)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:172`</sub>
- [ ] At least one managed hub dry-run captured. (BLOCKED — Cloudflare Stream credentials + account-identity confirmation not available)
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md:361`</sub>
- [ ] Verify the public Creative route on the real production URL after deployment.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:60`</sub>
- [ ] Choose the production URL, for example `https://app.example.com/creative`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:70`</sub>
- [ ] Freeze launch navigation to production-ready Creative routes only.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:73`</sub>
- [ ] Hide or disable unverified checkout providers in production UI.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:109`</sub>
- [ ] Verify email verification flow works in production.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:156`</sub>
- [ ] Verify password reset flow works in production.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:157`</sub>
- [ ] Remove or disable mock/offline fallback for production unless there is an explicit degraded-mode policy.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:179`</sub>
- [ ] Verify no lab/preview/internal route is visible to normal production users.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:205`</sub>
- [ ] Set `APP_ENV=production`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:219`</sub>
- [ ] Set Mailgun production credentials if transactional email is required for launch.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:233`</sub>
- [ ] Set Ably production credentials if realtime is required for launch.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:234`</sub>
- [ ] Run env contract validation against production values.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:238`</sub>
- [ ] Set `INTEGRATION_SQUARE_ENVIRONMENT=production`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:249`</sub>
- [ ] Set `INTEGRATION_AUTHORIZENET_ENVIRONMENT=production`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:262`</sub>
- [ ] Set `INTEGRATION_PADDLE_ENVIRONMENT=production`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:273`</sub>
- [ ] Set `INTEGRATION_SEZZLE_ENVIRONMENT=production`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:281`</sub>
- [ ] Choose production app hostname.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:296`</sub>
- [ ] Choose production API hostname.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:297`</sub>
- [ ] Enable Cloudflare SSL/TLS `Full (strict)`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:299`</sub>
- [ ] Install Cloudflare origin certificate on app nodes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:300`</sub>
- [ ] Configure Caddy with production hostnames.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:301`</sub>
- [ ] Provision production app node or nodes.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:316`</sub>
- [ ] Provision production Redis.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:318`</sub>
- [ ] Deploy repo to `/var/www/wa-aas` or chosen production directory.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:321`</sub>
- [ ] Document rollback command/path.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:334`</sub>
- [ ] Staging smoke test for signup to paid Creative access.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:354`</sub>
- [ ] Production smoke test with a low-value real transaction.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:355`</sub>
- [ ] Confirm backend refuses to start in production with webhook verification disabled.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:364`</sub>
- [ ] Add production logging dashboard for frontend errors.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:379`</sub>
- [ ] Add production logging dashboard for backend errors.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:380`</sub>
- [ ] Public production URL has not been configured in this repo.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:423`</sub>
- [ ] Production payment credentials and webhook settings are placeholders in checked-in env examples.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:426`</sub>
- [ ] Final production smoke test requires a real transaction and production deployment access.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:430`</sub>
- [ ] Creative reads and writes operate against production Postgres.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:443`</sub>
- [ ] Production build, type checks, e2e, route smoke, and responsive smoke gates pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:445`</sub>
- [ ] Operators have logs, alerts, backups, and rollback instructions.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:446`</sub>
- [ ] A real paid-user production smoke test passes end to end.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md:447`</sub>
- [ ] Projects, timelines, assets, renders, AI jobs, quotas, review state, and safety state are not persisted through the production Creative backend.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:45`</sub>
- [ ] Browser-only FFmpeg is not sufficient as the primary production render path.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:46`</sub>
- [ ] Apple Final Cut Pro release notes: https://support.apple.com/en-us/102825
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:69`</sub>
- [ ] Move or wrap the editor into a normal Creative feature surface instead of leaving production work under `roadmap/editor-workbench`.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:105`</sub>
- [ ] Use server-side or worker-backed render jobs as the production export path.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:110`</sub>
- [ ] Produce at least one production MP4 export preset that respects trim ranges, gaps, track layering, opacity, audio, captions, and project resolution.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:178`</sub>
- [ ] AI tests cover provenance, review, safety labels, quota, and rollback for every advanced AI workflow.
      <sub>`.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md:346`</sub>
- [ ] Capture server/edge request timestamp.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:51`</sub>
- [ ] Verify CSP, Referrer-Policy, and Permissions-Policy headers on the deployed route.
      <sub>`.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md:141`</sub>
- [ ] P2: Keep deployed/public proof open until a production-like environment can reach the same backend, MCP or fallback, and asset storage surfaces.
      <sub>`.agents/mcp/davinci/backlog/checklists/creative-resolve-video-finishing-implementation-checklist-2026-07-27.md:106`</sub>
- [ ] Creative records the output asset status and proof lane without conflating source/test, MCP, Resolve live, browser/runtime, or deployed proof.
      <sub>`.agents/mcp/davinci/backlog/checklists/creative-resolve-video-finishing-implementation-checklist-2026-07-27.md:123`</sub>

## Checklists scanned (57)

- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/AIRTABLE_TO_CREATIVE_SYNC_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/ASTRO_TO_CREATIVE_LANDING_STRATEGY_EXECUTION_2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CODEX_SPARK_CREATIVE_APP_EXECUTION_CHECKLIST_2026-06-22.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-animation-generation-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-app.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-components.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-shell-crm-depth-parity-checklist-2026-07-20.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE.final.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_ALL_TABLES_UI_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_COMPLETION_EXECUTION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_FINISH_OUT_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_APP_USER_READINESS_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_CHECKLIST_SCOUT_TRIAGE_2026-06-20.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/mcp/figma/backlog/image-editing/checklists/CREATIVE_IMAGE_GENERATION_USE_CASE_CHECKLIST_2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_LANDING_BUILDER_SITE_DERIVED_IMPROVEMENTS_2026-07-30.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md`
- `.agents/mcp/davinci/backlog/checklists/davinci-resolve-node-tree-checklist-2026-07-27.md`
- `.agents/mcp/figma/backlog/figma/checklists/figma-creative-assets-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/LIVE_STREAMING_PLATFORM_INTEGRATION_CHECKLIST_2026-06-24.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PRODUCTION_SAAS_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/PROJECTS_DIRECTORY_DESIGN_2026-06-20.md`
- `.agents/mcp/davinci/backlog/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/visitor-url-fingerprinting-interactive-lander-checklist-2026-06-06.md`
- `.agents/Scrolls/checklists/ASTRO_TO_CREATIVE_LANDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/backend-hydration-port-creative-app-2026-07-21.md`
- `.agents/Scrolls/checklists/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/mcp/figma/backlog/figma/checklists/creative-competitive-ads-to-figma-tool-2026-07-16.md`
- `.agents/mcp/figma/backlog/figma/checklists/creative-figma-library-sync-checklist-2026-07-24.md`
- `.agents/Scrolls/checklists/creative-finance-backend-data-speed-completion-checklist-2026-07-25.md`
- `.agents/Scrolls/checklists/creative-finance-data-model-speed-audit-2026-07-25.md`
- `.agents/Scrolls/checklists/creative-landing-builder-template-sync-2026-07-30.md`
- `.agents/Scrolls/checklists/creative-menu-sidebar-layout-fix-2026-07-21.md`
- `.agents/mcp/davinci/backlog/checklists/creative-resolve-video-finishing-implementation-checklist-2026-07-27.md`
- `.agents/mcp/davinci/backlog/checklists/creative-resolve-video-improvement-audit-2026-07-27.md`
- `.agents/mcp/davinci/backlog/checklists/creative-video-swarm-agent-docs-2026-07-27.md`
- `.agents/Scrolls/checklists/CREATIVE_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CREATIVE_APP_GENERATED_CODE_USABILITY_AUDIT_2026-07-21.md`
- `.agents/Scrolls/checklists/CREATIVE_COMPONENTS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CREATIVE_COPY_GENERATION_SURVEY_2026_07_10_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CREATIVE_DATA_FULLY_WORKING_CHECKLIST.md`
- `.agents/Scrolls/checklists/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/leadcarvan-creative-builder-index-matrix-2026-07-21.md`
- `.agents/Scrolls/checklists/LEADCARVAN_CREATIVE_BUILDER_TESTING_MATRIX_2026_07_21_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_CREATIVE.final.md`
- `.agents/mcp/figma/backlog/figma/checklists/TOOL_XX_4_CREATIVE_MANAGER_PLUGIN_FIGMA_CHECKLIST_2026-07-23.md`
- `.agents/mcp/davinci/backlog/checklists/TOOL_XX_5_CREATIVE_MANAGEMENT_PLUGIN_VIDEO_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
