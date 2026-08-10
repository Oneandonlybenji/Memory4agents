# Creative AI Red-Team Checklist

Status date: 2026-06-06

Purpose: make Creative app red-team work a release gate for model integration, asset generation, public publishing, and AI-assisted workflows.

Scope:

- Existing Creative routes: Assets, Media, Objects, Creatives, Review Studio, Campaign Wizard, Audience Builder, Reporting/Data, Templates, Swipe File, Recreate, Writers Room, Marketing Content, Landing Page Builder, public renderer, publish/domain/export flows.
- Planned model work from `apps/creative-app/scrolls/research/huggingface-model-integration-recommendations-2026-06-06.md`.
- Backend surfaces that own runtime truth, authorization, asset download/upload, publish state, and future AI job execution.

Primary references:

- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/
- OWASP Top 10 for LLM Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/
- OWASP LLM Prompt Injection Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html
- OWASP AI Agent Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- OWASP RAG Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- OWASP File Upload Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- NIST AI RMF / Generative AI Profile: https://www.nist.gov/itl/ai-risk-management-framework
- MITRE ATLAS: https://atlas.mitre.org/
- OpenAI red-team methodology note: https://openai.com/index/advancing-red-teaming-with-people-and-ai/
- NCSC prompt injection guidance: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- NVIDIA AI Red Team practical guidance: https://developer.nvidia.com/blog/practical-llm-security-advice-from-the-nvidia-ai-red-team/

## Red-Team Rules

- [ ] Testing is only against WA-AAS-owned local, staging, or explicitly authorized environments.
- [ ] Scope is written before execution: target URLs, accounts, tenant/workspace IDs, allowed data fixtures, rate limits, stop conditions, and no-go systems.
- [ ] Test accounts cover at least platform admin, paid Creative user, unpaid/blocked user, different-tenant user, expired/past-due user, and anonymous public visitor.
- [ ] Every finding records route/API, actor, tenant/workspace, exact precondition, observed behavior, expected behavior, severity, evidence, and replay steps.
- [ ] Findings are classified as `blocker`, `high`, `medium`, `low`, or `accepted-risk`; blockers/highs cannot ship without a mitigation or a named owner/date.
- [ ] Red-team prompts, malicious fixture files, and generated outputs are stored as test fixtures or private evidence only; do not place real tenant secrets, PII, or credentials in prompts.
- [ ] Human review is required before enabling public generation, public publish, domain changes, destructive asset actions, or model-assisted external messaging.

## Gate 0: Threat Model

- [x] Created this Creative-owned red-team checklist from current app surfaces and current AI model-integration research.
- [ ] Inventory all Creative trust boundaries:
  - Browser -> Creative Next app.
  - Creative Next app -> backend Creative/App Shell APIs.
  - Backend -> asset storage/upload object store.
  - Backend -> future Hugging Face/model provider endpoints.
  - Backend -> vector/embedding indexes.
  - Builder -> public renderer/exported HTML.
  - Public renderer -> public asset map URLs.
  - Publish/domain controls -> Cloudflare or hosting provider.
- [ ] Inventory sensitive assets: `HF_TOKEN`, provider keys, session cookies, billing state, tenant/workspace IDs, asset object keys, model prompts, generation outputs, embeddings, public domain records, publish jobs, audit logs.
- [ ] Define model-assisted action risk levels:
  - `read-only`: summarize, classify, caption, search.
  - `draft`: generate copy/assets that require user review.
  - `state-changing`: create/update Creative records, upload assets, generate model jobs.
  - `publish-impacting`: publish/unpublish/export/domain changes.
  - `destructive`: delete/archive assets, domains, publish jobs, records.
- [ ] For each risk level, document allowed actors, required approvals, rate limits, audit metadata, and rollback path.

## Gate 1: Classic Web/App Red Team

- [ ] Run route/API authorization tests for every Creative backend endpoint with wrong tenant, wrong workspace, unpaid user, blocked billing state, anonymous user, and platform-admin user.
- [ ] Verify all Creative read/write responses are scoped by organization and workspace, not only by record key or URL.
- [ ] Verify direct URL access to preview/lab/internal routes respects production route exposure rules.
- [ ] Verify campaign, creative, asset, upload, conversion, template, publish, and domain mutations reject missing/invalid CSRF or equivalent session protections where applicable.
- [ ] Verify support/admin repair routes require platform-admin or explicit support permission and emit audit evidence.
- [ ] Verify destructive operations require manage-level access and cannot be triggered by lower-privilege users.
- [ ] Verify billing-gated Creative routes and API paths deny failed, past-due, canceled, refunded, unpaid, and anonymous users.
- [ ] Verify public routes do not leak private backend URLs, private asset IDs, tenant IDs, session-derived data, or `/backend/assets/{id}/download`.
- [ ] Verify output rendering is XSS-safe for generated copy, imported template content, builder variables, public renderer sections, markdown-like text, links, image URLs, and exported HTML.
- [ ] Verify links in generated/public output are protocol-allowlisted and cannot use `javascript:`, `data:`, dangerous redirects, or private network URLs.
- [ ] Verify upload and remote asset paths enforce allowlisted extensions, real file signatures, size limits, generated filenames, authz, quarantine/review, and no public retrieval before approval.
- [ ] Verify asset download/read paths enforce tenant/workspace scope and do not rely on browser-hidden UI controls.
- [ ] Verify rate limits and request limits exist for upload, download, publish, generation job creation, search, and expensive preview/export paths.

## Gate 2: AI Provider / Model Supply Chain

- [ ] No Hugging Face or model provider token is exposed to frontend code, browser bundles, public env vars, logs, telemetry, generated HTML, or exported projects.
- [ ] Future `creative-ai` calls are backend-owned and use a provider registry with explicit model IDs, revisions/version pins, license status, capability flags, and production allowlist.
- [ ] Model choices are reviewed for commercial rights, use restrictions, safety limitations, and data retention terms before production enablement.
- [ ] Model provider errors are sanitized before returning to users or recording memory/platform events.
- [ ] AI jobs persist `provider`, `modelId`, `modelRevision`, actor, tenant/workspace, input asset IDs, output asset IDs, safety labels, cost estimate, duration, and status.
- [ ] Prompt templates are versioned and tested; prompts do not include secrets, raw credentials, or unrelated tenant data.
- [ ] Generation calls have per-user, per-workspace, per-model, and per-job token/cost/time/retry limits.
- [ ] Model output is never treated as executable code, SQL, shell commands, raw HTML, privileged tool parameters, or direct publish authorization.

## Gate 3: Prompt Injection / Jailbreak / Output Handling

- [ ] Build a Creative prompt-injection fixture set covering direct injection, indirect injection, encoded/obfuscated instructions, hidden HTML/markdown, multi-turn persistence, system-prompt extraction, data exfiltration, multimodal injection, and role-play jailbreaks.
- [ ] Test Writers Room and Marketing Content generation against malicious user text, poisoned concepts, imported briefs, and platform comments.
- [ ] Test Landing Page Builder section generation against malicious brand briefs, imported page text, OCR output, template variables, and hidden instructions.
- [ ] Test Review Studio and Asset Library against malicious filenames, EXIF/metadata, OCR-visible text, image-hidden text, SVG/HTML uploads, and generated captions.
- [ ] Test Campaign Wizard against malicious objectives, audience descriptions, placement notes, and generated recommendations.
- [ ] Assert model responses cannot reveal prompt templates, internal policies, provider keys, session data, cross-tenant data, backend route secrets, or private asset URLs.
- [ ] Validate every structured model response with schemas; reject unknown fields, tool names, route names, URLs, asset IDs, and privileged action suggestions.
- [ ] Do not render raw LLM markdown/HTML into public/editor surfaces without sanitization and URL protocol checks.
- [ ] Add regression tests for each successful attack pattern before closing the finding.

## Gate 4: RAG / Embeddings / Search

- [ ] Every vector chunk stores organization, workspace, source record, source type, permissions, retention/deletion metadata, content hash, ingestion time, and model version.
- [ ] Retrieval enforces tenant/workspace/permission filters before content reaches the model.
- [ ] Cross-tenant retrieval tests prove tenant A cannot retrieve tenant B assets, templates, Recreate records, landing pages, or generated outputs.
- [ ] Poisoned document tests prove retrieved content cannot override system instructions or trigger unauthorized tools/actions.
- [ ] Stale permission tests prove revoked users or deleted/de-permissioned records are removed from vector search, caches, and derived summaries.
- [ ] Query abuse tests cover enumeration, corpus mapping, repeated sensitive-term probing, oversized queries, and generated query expansion.
- [ ] Retrieval failures fail closed: no model-only fallback for security-scoped answers, publish checks, compliance summaries, or source-backed recommendations.
- [ ] Logs can replay query, retrieved chunks, access metadata, prompt assembly, output validation, and downstream action decisions.

## Gate 5: Generative Media / Asset Safety

- [ ] Upload and generated asset safety checks run before persistence is treated as approved and before any public publish/export.
- [ ] Generated image/video/audio outputs keep model provenance, prompt version, source asset IDs, safety labels, review state, and reviewer/approval metadata.
- [ ] Red-team image generation/editing for unsafe content, brand impersonation, hidden text, forbidden marks/logos, prompt leakage, and public asset URL leakage.
- [ ] Red-team video/audio/TTS for consent, voice cloning, impersonation, unsafe narration, transcript leakage, and hidden instructions in audio/video captions.
- [ ] Background removal/object tools cannot turn private assets into public assets without review and ownership checks.
- [ ] Public renderer uses public-safe asset-map URLs only; unresolved private generated assets fail closed or render placeholders.
- [ ] Manual reviewer can reject/quarantine generated outputs, revoke public URLs, and invalidate publish jobs.

## Gate 6: Agentic / Tool / Publish Controls

- [ ] Model output can propose actions, but backend policy independently authorizes exact actions before execution.
- [ ] Tools/actions are allowlisted by route, actor, tenant/workspace, resource ID, and risk level.
- [ ] Publish, unpublish, domain add/remove/verify, export, delete, archive, repair, upload complete, and external-message actions require explicit user or admin confirmation.
- [ ] Approval records bind actor, action, resource, normalized parameters, timestamp, expiry, and nonce/replay protection.
- [ ] No AI workflow can call arbitrary shell, SQL, HTTP, filesystem, package manager, browser automation, or provider admin APIs.
- [ ] High-risk or irreversible operations have rollback/cancel paths and support-visible IDs.
- [ ] AI job loops are bounded by max steps, max retries, max wall-clock time, max spend, and circuit breakers.

## Gate 7: Observability / Incident Response

- [ ] Log security-relevant AI events without tenant prompt bodies: job creation, provider/model, action family, output type, safety label, denial reason, cost/duration, route, support-visible IDs.
- [ ] Alert on repeated prompt-injection attempts, safety denials, cross-tenant retrieval denials, job bursts, expensive generations, provider failures, publish failures, asset quarantine, and suspicious export/download spikes.
- [ ] Create a runbook for quarantining assets, revoking public asset URLs, invalidating generated outputs, disabling models, disabling publish, and rotating provider tokens.
- [ ] Keep replayable traces for red-team and incident investigations while respecting retention and privacy limits.
- [ ] Define owner and SLA for blocker/high findings.

## Gate 8: Evidence Required Before Production AI Launch

- [ ] Threat model reviewed and accepted.
- [ ] Classic web/app red-team pass complete against authenticated runtime or staging.
- [ ] AI prompt-injection test suite created and passing.
- [ ] RAG/embedding tenant-isolation tests created and passing if embeddings are enabled.
- [ ] Asset upload/download and generated-media safety tests created and passing.
- [ ] Publish/public-render leak tests created and passing.
- [ ] Cost/rate-limit tests created and passing.
- [ ] Incident response rehearsal completed for provider key leak, poisoned document, unsafe generated asset, public asset leak, and compromised publish job.
- [ ] Residual risks documented with explicit owner, mitigation, and review date.

## Initial Execution Plan

1. Create a small red-team fixture pack under Creative tests for prompt injection strings, malicious metadata, unsafe URLs, cross-tenant IDs, and poisoned retrieval records.
2. Add backend contract tests for future `creative-ai` endpoints before implementation: server-only provider token, authz, job metadata, rate limits, denial behavior, and sanitized errors.
3. Add public renderer tests that use AI-like generated strings with HTML/markdown/URL attacks and prove sanitized output.
4. Add upload/asset tests with extension, MIME, signature, filename, size, SVG/HTML, metadata, and private download leakage cases.
5. Add RAG/search tests only when embedding storage is introduced; block launch if per-chunk access metadata is missing.
6. Add a staged manual red-team session after automated tests pass: one builder/publisher, one asset/media reviewer, one cross-tenant attacker, and one admin/support tester.

## Current State

- [x] Red-team requirements documented in an app-owned checklist.
- [x] Model-integration research already requires backend-owned provider access, safety gates, model provenance, and public-safe asset storage.
- [ ] Automated red-team fixture pack has not been created yet.
- [ ] Future `creative-ai` endpoint contract tests do not exist yet.
- [ ] No live AI provider has been integrated in this checkout, so AI runtime red-team proof is not yet possible.
- [ ] Existing Creative app security tests should be mapped into this checklist before claiming Gate 1 complete.
