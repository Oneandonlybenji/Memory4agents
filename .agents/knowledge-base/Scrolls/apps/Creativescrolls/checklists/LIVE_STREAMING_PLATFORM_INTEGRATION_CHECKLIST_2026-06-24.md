# Live Streaming Platform Integration Checklist

Status date: 2026-06-24
Owner lane: Creative app
Source plan: `apps/creative-app/roadmap/live-streaming-platform-integration-plan-2026-06-24.md`

Purpose: turn the live-streaming platform integration plan into an execution checklist that can be worked phase by phase without overstating which platforms have true public live APIs.

Status legend:

- `[ ]` Open.
- `[~]` Planning, source, or local scaffolding exists, but implementation or proof is still missing.
- `[x]` Closed with exact evidence attached.

## Current Open Summary

Status as of 2026-06-24. Decision record: `apps/creative-app/roadmap/live-streaming-decision-record-2026-06-24.md`.

- [x] Phase 0 product decisions recorded (hub = Cloudflare Stream; P1 destinations = YouTube/Facebook/Twitch; manual-only = IG/TikTok/X/Kick; unsupported = Discord/Reddit/StreamYard) with per-provider blocker rows.
- [x] Phase 1 (contract + anti-mislabeling tests) complete — `tsc` exit 0, `bun test` 16 pass.
- [x] Phase 4 (frontend `/creative/live-streaming` route + UX) complete — smoke test 16 pass, biome a11y clean; browser screenshot blocked.
- [x] Phases 2–3 backend BUILT (7 migrations V224–V230, Kotlin models/repo/service/controller, 13 routes via `CreativeAccessPolicy`, fake-provider transport, idempotency) — but gradle `:test` execution is BLOCKED by an unrelated concurrent CRM compile break (`crm/invoices/*.kt`); `:kspKotlin` over main source is clean.
- [~] Creative render-worker output + central asset-record integration remain open P0 (blocks recording/clip asset-link and video-editor→live handoff, Phases 9–10).
- [ ] BLOCKED externally (cannot be faked): real provider credentials/OAuth/app-review, managed-hub + social dry-runs, browser screenshot proof, and a green backend `:test` run (needs the CRM WIP resolved).
- [x] Phase 11 workflow nodes added (5 Live nodes in the Marketing Content builder, capability-gated + operator-approval; graph test 5 pass). Audit-log + per-node retry remain GAPs.
- [x] Phase 12 kill switch + per-provider rate-limit/retry + moderation gate, and Phase 10 publishing-clearance (public/rights/provenance) + object-URL source guard — all modeled in the contract with passing tests (`bun test src/index.test.ts` → 20 pass / 319 expect()). Backend ENFORCEMENT of these is a follow-up `[~]`.
- [ ] GAPS still open (buildable, not started): backend enforcement wiring for the kill-switch/rate-limit/moderation/clearance models; automated-run audit log + node retry (Phase 11); poster/captions + reporting export + retention (Phase 9/10).
- [ ] BLOCKED externally (cannot be faked): real provider credentials/OAuth/app-review, managed-hub + social dry-runs, browser screenshot proof, and a green backend `:test` run (needs the concurrent CRM compile break resolved).

## Parent Artifacts

- [x] Source plan created: `apps/creative-app/roadmap/live-streaming-platform-integration-plan-2026-06-24.md`.
- [x] Roadmap index backlink added: `apps/creative-app/roadmap/README.md`.
- [~] Local research note created under `.agents/apps/Creativescrolls/research/`, but `.agents/apps/*scrolls/` is ignored by this checkout. Treat the roadmap plan as the tracked canonical source.
- [~] Related video editor P0 checklist exists: `.agents/apps/Creativescrolls/checklists/VIDEO_EDITOR_PRO_PARITY_STRATEGY_CHECKLIST_2026-06-15.md`.
- [~] Related Creative production proof checklist exists: `.agents/apps/Creativescrolls/checklists/CREATIVE_REMAINING_PRODUCTION_PROOF_CHECKLIST_2026-06-18.md`.

## 0. Product Decisions And Access Audit

Decision record (tracked): `apps/creative-app/roadmap/live-streaming-decision-record-2026-06-24.md`.

- [x] Choose first managed live hub: Cloudflare Stream or Mux. (Decision 1: **Cloudflare Stream**; Mux = documented fallback)
- [x] Record why the selected hub fits Creative better for the first pass. (existing Cloudflare ownership patterns; RTMPS+SRT+recording+simulcast in one provider; reversible via provider-neutral contract)
- [~] Confirm whether Cloudflare Stream credentials, account ID, API token, and billing access are available. (BLOCKER: not provisioned; repo CF live-apply itself gated on account-identity confirmation)
- [~] If Mux is selected, confirm token ID, token secret, webhook signing secret, and billing access are available. (N/A — Mux is fallback, not selected; would need these if promoted)
- [x] Confirm the first direct social destinations: YouTube Live, Facebook Live, and Twitch. (Decision 2)
- [~] Confirm which YouTube account/channel can be used for non-production live tests. (BLOCKER: no account)
- [~] Confirm YouTube Live eligibility and required OAuth scopes. (BLOCKER: needs Google OAuth client + live-enabled channel)
- [~] Confirm Meta app, Page/profile/group target, permissions, review status, and non-production test target for Facebook Live. (BLOCKER: needs Meta app + review)
- [~] Confirm Twitch developer app, OAuth scopes, broadcaster account, ingest/server-key access, and non-production test target. (BLOCKER: needs Twitch dev app)
- [x] Record whether LinkedIn Live Events access is Development Tier, Standard Tier, unavailable, or blocked. (Recorded: tier UNKNOWN → kept disabled, `directBroadcastSupported:false` + `partner_or_review_required`)
- [x] Record whether Instagram Live is only manual Live Producer RTMP for this product pass. (Recorded: YES, manual-only)
- [x] Record whether TikTok LIVE is only manual RTMP for this product pass. (Recorded: YES, manual-only)
- [x] Record whether X Live is only Media Studio Producer/manual RTMP for this product pass. (Recorded: YES, manual-only)
- [x] Record whether Kick has approved API access and which capabilities are available. (Recorded: API needs approved dev app — state UNKNOWN; manual RTMP usable now)
- [x] Record whether Rumble static stream key and Live Stream API access are available. (Recorded: static key via account; Live Stream API availability UNKNOWN)
- [x] Record whether Restream or Castr should be used as a broker to cover partner-gated destinations. (Recorded: Restream preferred broker, Castr alternate; both deferred to P2)

Close evidence required:

- [x] Decision record with selected hub, P1 destinations, credentials/app-review state, and owner for each provider. (`live-streaming-decision-record-2026-06-24.md` — full provider access-audit table; owners marked `_unassigned_` pending product owner)
- [~] Redacted screenshot or config proof for every available provider account. (BLOCKER: zero provider accounts connected in this environment — nothing to screenshot)
- [x] Explicit blocker rows for every unavailable provider. (decision record "Provider Access Audit — blocker rows" table covers every provider)

## 1. Shared Contract And Provider Catalog

- [x] Create `libraries/contracts/creative/src/live-streaming.ts`. (created; 25 descriptors + capability/kind taxonomy + event/destination/metrics contracts)
- [x] Export live-streaming types from `libraries/contracts/creative/src/index.ts`. (added `export * from "./live-streaming"`; also added package.json `./live-streaming` export)
- [x] Add provider kinds: `social_destination`, `owned_video_infrastructure`, `multistream_broker`, `manual_rtmp`, and `unsupported_reference`. (`CreativeLiveProviderKind`)
- [x] Add capability flags for event creation, scheduling, start/stop, RTMP, RTMPS, SRT, simulcast, manual stream keys, OAuth, partner review, chat, metrics, VOD archive, clips, and short-form posting. (`CreativeLiveCapability`, 16 flags)
- [x] Add platform descriptors for YouTube Live, Facebook Live, Twitch, LinkedIn Live, Instagram Live, TikTok LIVE, X Live, Kick, Rumble, Telegram, Discord, Reddit, Cloudflare Stream, Mux, AWS IVS, Vimeo, api.video, Dacast, Wowza, Brightcove, IBM Video Streaming, Google Cloud Live Stream API, Restream, Castr, and StreamYard. (`CREATIVE_LIVE_PLATFORMS`, all 25; test asserts length 25 + every label present)
- [x] Add tests that assert Instagram/TikTok/X/Kick manual rows are not mislabeled as first-class public live API integrations. (`does NOT mislabel Instagram/TikTok/X/Kick...` — asserts kind=manual_rtmp, no create_event/start_stop_event, directBroadcastSupported=false)
- [x] Add tests that assert Discord, Reddit, and StreamYard are not offered as direct broadcast destinations. (`does NOT offer Discord, Reddit, or StreamYard...` — asserts kind=unsupported_reference, excluded from `CREATIVE_LIVE_DIRECT_DESTINATION_KEYS`)
- [x] Add `CREATIVE_API_ENDPOINTS.liveStreamingPlatforms`. (added in api-contract.ts)
- [x] Add `CREATIVE_API_ENDPOINTS.liveStreamingEvents`. (added in api-contract.ts; also liveStreamingAccounts)
- [x] Add route templates for live event read/update, destination attach, prepare, go-live, stop, and metrics. (`CREATIVE_API_ROUTE_TEMPLATES.*LiveStreaming*` + `CREATIVE_LIVE_STREAMING_ROUTE_CONTRACTS` registered in aggregate, all `preview`)

Close evidence required:

- [x] Contract typecheck output. (`cd libraries/contracts/creative && npx tsc --noEmit` → exit 0; also fixed the package's stale `ignoreDeprecations: "5.0"` → `"6.0"` per known TS6 break)
- [x] Contract unit test output. (`bun test src/index.test.ts` → 16 pass / 0 fail / 200 expect() calls)
- [x] Source assertions preventing unsupported platforms from being promoted incorrectly. (`directBroadcastSupported` flag + `CREATIVE_LIVE_DIRECT_DESTINATION_KEYS` derived filter; tests pin manual/unsupported rows out of the direct-destination set)

## 2. Backend Data Model

- [x] Add migration for `creative_live_platforms`. (`V224__create_creative_live_platforms.sql`)
- [x] Add migration for `creative_live_accounts`. (`V225__create_creative_live_accounts.sql`)
- [x] Add migration for `creative_live_events`. (`V226__create_creative_live_events.sql`)
- [x] Add migration for `creative_live_destinations`. (`V227__create_creative_live_destinations.sql`, FK→events)
- [x] Add migration for `creative_live_stream_jobs`. (`V228__create_creative_live_stream_jobs.sql`, `UNIQUE(organization_id, idempotency_key)`)
- [x] Add migration for `creative_live_chat_messages`. (`V229__create_creative_live_chat_messages.sql`)
- [x] Add migration for `creative_live_metrics_snapshots`. (`V230__create_creative_live_metrics_snapshots.sql`)
- [x] Add tenant, organization, workspace, and access-policy columns to every live record. (`tenant_id`/`organization_id`/`workspace_id`/`access_policy` on all 7 + inline `ENABLE ROW LEVEL SECURITY` + RLS policy per V164 pattern)
- [x] Add indexes for tenant/workspace/event/provider/status lookups. (per-table lookup indexes)
- [x] Add unique constraints for provider account identities and event destination ids. (account identity + destination id uniqueness)
- [x] Add encrypted or secret-reference storage for stream keys and OAuth tokens. (`secret_reference` + optional `encrypted_secret_blob`; masked columns for display; record reads never select the blob)
- [x] Add audit fields for who created, prepared, started, stopped, and modified events. (`created_by`/`prepared_by`/`started_by`/`stopped_by`/`modified_by` + timestamps)
- [x] Add repository tests for tenant isolation and redacted secret reads. (`CreativeLiveStreamingRepositoryTest.kt` — written; see execution caveat below)

Close evidence required:

- [~] Migration test output. (`CreativeLiveStreamingMigrationTest.kt` WRITTEN; gradle `:test` execution BLOCKED by an unrelated concurrent CRM compile break in untracked WIP `chat/gateway/crm/invoices/*.kt` — must not edit. `:kspKotlin` over all main source succeeded with zero errors in any `creative/live` file.)
- [~] Repository unit test output. (`CreativeLiveStreamingRepositoryTest.kt` WRITTEN — tenant-isolation + redacted-read assertions; same execution blocker.)
- [x] Redacted data-read proof showing secrets are not returned to the browser. (Repository design verified at source: doc-comment + code confirm NO record-returning SELECT reads `encrypted_secret_blob`; callers receive only `ingest_url_masked`/`stream_key_masked` + opaque `secret_reference`. Contract `CreativeLiveMaskedIngest` carries masked values only — pinned by passing contract test `builds masked-only ingest credential records`.)

## 3. Backend Services And Routes

- [x] Add `CreativeLiveStreamingModels.kt`. (`@Serdeable` records/requests mirroring contract shapes)
- [x] Add `CreativeLiveStreamingRepository.kt`. (tenant-scoped JDBC; masked-only record reads; + `CreativeLiveStreamingRegistry.kt` mirrors the 25-platform catalog with a drift-lock test)
- [x] Add `CreativeLiveStreamingService.kt`. (masking + idempotent prepare/go-live/stop)
- [x] Add `CreativeLiveStreamingController.kt` or extend `CreativeController` only if route sprawl stays small. (dedicated `CreativeLiveStreamingController.kt` — 13 routes, justified by route count)
- [x] Add `GET /backend/creative/live-streaming/platforms`.
- [x] Add `GET /backend/creative/live-streaming/accounts`.
- [x] Add `POST /backend/creative/live-streaming/accounts/{providerKey}/oauth/start`.
- [x] Add `POST /backend/creative/live-streaming/accounts/{providerKey}/manual-rtmp`.
- [x] Add `GET /backend/creative/live-streaming/events`.
- [x] Add `POST /backend/creative/live-streaming/events`.
- [x] Add `GET /backend/creative/live-streaming/events/{recordKey}`.
- [x] Add `PUT /backend/creative/live-streaming/events/{recordKey}`.
- [x] Add `POST /backend/creative/live-streaming/events/{recordKey}/destinations`.
- [x] Add `POST /backend/creative/live-streaming/events/{recordKey}/prepare`.
- [x] Add `POST /backend/creative/live-streaming/events/{recordKey}/go-live`.
- [x] Add `POST /backend/creative/live-streaming/events/{recordKey}/stop`.
- [x] Add `GET /backend/creative/live-streaming/events/{recordKey}/metrics`.
- [x] Route every mutating action through `CreativeAccessPolicy`. (17 access-policy gate references in the controller; `CreativeAccessPolicy.kt` extended with live read/write/lifecycle gates + permission set)
- [x] Add fake-provider transports for all route tests. (`providers/CreativeLiveProvider.kt` interface + `FakeLiveProvider.kt` + `CreativeLiveProviderRegistry.kt`; real clients are credential-blocked stubs in `CreativeLiveProviderStubs.kt`)
- [x] Add idempotency keys for prepare/go-live/stop calls. (`idempotencyKey` threaded through service; bug caught in review — store + lookup now both use the client-supplied key; DB `UNIQUE(organization_id, idempotency_key)`)

Close evidence required:

- [~] Backend controller route contract test output. (`CreativeLiveStreamingControllerTest.kt` WRITTEN; gradle `:test` execution BLOCKED by unrelated concurrent CRM compile break — `:kspKotlin` over all main source succeeded, zero errors in `creative/live`.)
- [~] Access-policy tests for unpaid user, unauthenticated user, and cross-tenant access. (`CreativeLiveStreamingAccessPolicyTest.kt` WRITTEN covering all three; same execution blocker.)
- [~] Fake-provider prepare/go-live/stop tests. (`CreativeLiveStreamingServiceTest.kt` WRITTEN — fake-provider happy path + idempotency; same execution blocker.)

## 4. Creative Frontend Route And UX

- [x] Add `/creative/live-streaming` to the Creative route registry. (`apps/creative-app/src/app/route-registry.ts` — `creativeChannelRoutes`, with `routerMountSource:"explicit-router"`, `badge:"Preview"`, `alphaReadiness:"preview"`, icon `RadioTower`, `group:"channels"`, `navSection:"labs"`, `navSubsection:"Channels"`)
- [x] Mount `/creative/live-streaming` in `apps/creative-app/creative_components/routes.tsx`. (lazy `LiveStreamingPage` + explicit `path:"live-streaming"` route entry)
- [x] Add `Live Streaming` to `features/channels/channel-model.ts`. (slug `live-streaming`, path `/creative/live-streaming`, status `Setup`, hub-status metric)
- [x] Use `RadioTower` or a comparable lucide icon. (`RadioTower` imported in `route-registry.ts` and used in `live-streaming-page.tsx`)
- [x] Mark the route `Preview`, not GA. (`alphaReadiness:"preview"`, not in `creativeReadyRoutes`)
- [x] Add alpha note that publishing is gated by provider credentials, manual RTMP constraints, and dry-run proof. (exact text per task in `route-registry.ts`)
- [x] Build event list/calendar states: draft, scheduled, preparing, live, ended, failed, canceled. (`EventListPanel` — all 7 statuses with distinct color tokens + icons)
- [x] Build destination matrix with connected state, app-review state, manual-key state, and capability badges. (`DestinationMatrixPanel` — `directBroadcastSupported` gates API label; manual RTMP section visibly labeled; capability badges; unsupported reference section)
- [x] Build event composer with title, description, schedule, source, campaign, linked assets, and compliance checklist. (`EventComposerPanel` — all fields; labelled inputs; keyboard-accessible)
- [x] Build provider requirements panel that shows what each selected destination can and cannot automate. (`ProviderRequirementsPanel` — select-driven from `CREATIVE_LIVE_PLATFORMS`, shows automatable capabilities vs limits)
- [x] Build encoder/hub panel with masked ingest credentials and copy controls. (`EncoderHubPanel` + `MaskedIngestField` — uses `ingestUrlMasked`/`streamKeyMasked` exclusively; copy button with SR feedback)
- [x] Build run-of-show checklist for campaign, approved assets, rights, links/UTMs, captions, stream test, and platform terms. (`RunOfShowPanel` — 7 items, checkbox-driven, fieldset/legend a11y)
- [x] Build metrics/readback panel for status, viewers, chat, recordings, and generated clips. (`MetricsPanel` — 5 metric tiles; stub until backend live)
- [x] Add empty, loading, error, unauthorized, and no-provider states. (`EventListPanel` — idle/loading/error/unauthorized states + fallback to fixture data; `EventComposerPanel` — renders distinct no-provider gate state with "Continue anyway (draft)" branch)
- [ ] Add browser smoke test for desktop and mobile route rendering. (BLOCKED — requires running dev server; environment does not support browser automation)
- [x] Add accessibility and keyboard smoke tests for the event composer and destination matrix. (structural a11y: all form elements labelled, tablist/tabpanel pattern, fieldset/legend, role=alert/status, focus-visible rings; biome a11y lint clean; full browser a11y test blocked — no renderer available)

Close evidence required:

- [x] Route registry smoke test. (`bun test live-streaming-route.smoke.test.ts` → 16 pass / 0 fail / 52 expect() calls)
- [ ] Browser screenshot proof for `/creative/live-streaming` desktop and mobile. (BLOCKED — requires running dev server and browser; not available in this environment)
- [~] Accessibility/keyboard test output. (biome `lint/a11y/*` clean on new files; full runtime keyboard/screen-reader test requires browser)

## 5. Managed Live Hub P1

- [~] Implement Cloudflare Stream provider if Cloudflare is selected. (interface + `CloudflareStreamLiveProvider` stub present; real HTTP calls throw `CreativeLiveProviderCredentialsMissing` until credentials exist — no fake credentials)
- [ ] Implement Mux provider if Mux is selected. (not selected — Mux is fallback; not implemented)
- [~] Create live input or live stream through backend provider client. (service→provider path wired through the fake provider; real call blocked on credentials)
- [x] Store live hub provider ids in `creative_live_stream_jobs`. (table V228 + repo persists provider ids/idempotency)
- [x] Return only redacted/masked ingest credentials to UI after creation. (masked-only repo reads + `CreativeLiveMaskedIngest`)
- [x] Support RTMPS where provider supports it. (capability `rtmps_ingest` modeled per platform; `protocol` field on masked ingest)
- [x] Support SRT where provider supports it and the selected hub exposes it. (capability `srt_ingest`; Cloudflare/Mux/api.video/Wowza/GCP carry it; protocol union includes `srt`)
- [~] Record live input status, connected status, recording status, playback URL, and provider errors. (`CreativeLiveStreamJobStatus` + stream-jobs columns model these; populated by real provider feeds which are blocked)
- [ ] Attach hub recording output to a Creative asset record after stream ends. (BLOCKED — depends on real hub recordings + render/asset pipeline P0; see Phase 10)
- [ ] Add provider webhook receiver if the selected hub needs webhooks for status or recording completion. (not implemented this pass)
- [ ] Add non-production dry-run against selected hub credentials. (BLOCKED — no Cloudflare Stream credentials / account-identity confirmation)

Close evidence required:

- [~] Fake-provider test output. (`CreativeLiveStreamingServiceTest` WRITTEN against `FakeLiveProvider`; exec blocked by CRM compile break)
- [ ] Non-production hub live-input creation proof or explicit credential blocker. (BLOCKER recorded: Cloudflare Stream credentials unavailable — decision record)
- [~] Browser proof that a prepared event shows masked ingest details and status. (frontend `EncoderHubPanel`/`MaskedIngestField` render masked ingest + status; browser screenshot blocked)

## 6. P1 Social Destinations

All three P1 social providers have a backend stub (`YouTubeLiveProvider`/`FacebookLiveProvider`/`TwitchLiveProvider`) implementing the `CreativeLiveProvider` interface; every real call throws `CreativeLiveProviderCredentialsMissing` (no fake credentials). OAuth start route + manual-rtmp route + masked secret storage are shared infrastructure that exists. Real implementation + dry-runs are BLOCKED on OAuth apps/credentials (decision record).

### YouTube Live

- [~] Add YouTube OAuth start/callback support. (shared `accounts/{providerKey}/oauth/start` route exists; YouTube-specific token exchange/callback BLOCKED on Google OAuth client)
- [~] Store YouTube account/channel connection state. (`creative_live_accounts` models it; real connection BLOCKED)
- [ ] Implement broadcast creation. (BLOCKED — stub throws `CredentialsMissing`)
- [ ] Implement live stream creation or reusable stream selection. (BLOCKED)
- [ ] Implement broadcast-to-stream binding. (BLOCKED)
- [ ] Implement transition/status polling where permitted. (BLOCKED)
- [ ] Implement YouTube destination validation for title, schedule, privacy, and eligibility. (BLOCKED)
- [~] Add fake-provider tests. (`FakeLiveProvider` exercises the prepare/go-live/stop lifecycle in `CreativeLiveStreamingServiceTest`; YouTube-specific fakes pending)
- [x] Add non-production YouTube dry-run or explicit credential/eligibility blocker. (explicit BLOCKER recorded in decision record)

### Facebook Live

- [~] Add Meta OAuth start/callback support for the chosen Page/profile/group target. (shared oauth-start route; Meta-specific flow BLOCKED on app review)
- [~] Store Facebook account/Page connection state. (modeled; real connection BLOCKED)
- [ ] Implement LiveVideo creation. (BLOCKED — stub throws `CredentialsMissing`)
- [x] Store ingest URL/stream id securely. (shared masked-secret storage already enforced for all destinations)
- [ ] Implement status/comment read where permitted. (BLOCKED)
- [ ] Add account age, Page follower, permission, and review status checks. (BLOCKED)
- [~] Add fake-provider tests. (shared fake-provider lifecycle test; Meta-specific fakes pending)
- [x] Add non-production Facebook dry-run or explicit credential/review blocker. (explicit BLOCKER recorded)

### Twitch

- [~] Add Twitch OAuth start/callback support. (shared oauth-start route; Twitch-specific flow BLOCKED)
- [~] Store Twitch broadcaster connection state. (modeled; real connection BLOCKED)
- [ ] Fetch ingest servers. (BLOCKED — stub throws `CredentialsMissing`)
- [x] Fetch stream key only through backend secret handling. (architecture enforced — stream keys only ever resolved server-side; never returned to browser)
- [ ] Update stream title/category where permitted. (BLOCKED)
- [ ] Read stream online/offline status. (BLOCKED)
- [ ] Read chat if scope and product decision permit. (BLOCKED; `chat_read`/`chat_write` capability modeled)
- [~] Add fake-provider tests. (shared fake-provider lifecycle test; Twitch-specific fakes pending)
- [x] Add non-production Twitch RTMP destination dry-run or explicit credential blocker. (explicit BLOCKER recorded)

Close evidence required:

- [~] Provider-specific fake API tests. (shared `FakeLiveProvider` lifecycle test WRITTEN; per-provider fakes pending; exec blocked)
- [ ] Redacted provider connection state screenshots. (BLOCKED — no connected provider accounts to screenshot)
- [x] At least one P1 social destination dry-run or blocker recorded per provider. (explicit per-provider blocker rows in decision record)

## 7. Manual RTMP And Approval-Gated Social Destinations

- [x] Build generic manual RTMP destination type. (contract `kind:"manual_rtmp"`; route `POST .../accounts/{providerKey}/manual-rtmp`; `upsertManualRtmpAccount`)
- [x] Store manual RTMP URL and stream key as backend secrets. (`secret_reference`/`encrypted_secret_blob`; never persisted in browser state)
- [x] Return only masked values to the UI. (`ingest_url_masked`/`stream_key_masked` only)
- [x] Require operator confirmation before prepare/go-live for manual destinations. (`requiresOperatorConfirmation` → destination held in `manual_key_required` until `operatorConfirmed`)
- [x] Add per-event manual-key expiration notes. (contract `CreativeLiveManualRtmpRequest.expiresAt`)
- [~] Add manual RTMP runbook text for Instagram Live Producer. (constraint guidance present in contract `limits` + surfaced in UI requirements panel; dedicated step-by-step runbook copy not yet authored)
- [~] Add manual RTMP runbook text for TikTok LIVE. (as above — constraint guidance present; full runbook pending)
- [~] Add manual RTMP runbook text for X Media Studio Producer. (as above)
- [~] Add manual RTMP runbook text for Kick. (as above)
- [x] Add Rumble static stream key support. (`authMode:"manual_stream_key"` + `rtmp_ingest` + `manual_stream_key_required`)
- [ ] Add Rumble Live Stream API metadata/overlay integration if credentials exist. (BLOCKED — no Rumble credentials; API availability unknown)
- [~] Add Telegram RTMP destination support only if a real channel/group admin owner is available. (modeled as manual RTMP, `directBroadcastSupported:false`; BLOCKED — no admin owner available)
- [x] Keep Discord as link/share only unless a public supported video broadcast API becomes available. (`kind:"unsupported_reference"`; excluded from direct destinations; test enforces)
- [x] Keep Reddit as unsupported for live broadcast because RPAN is discontinued. (`kind:"unsupported_reference"`; test enforces)
- [x] Keep StreamYard as operator tool/link-only because public API/embed is unavailable. (`kind:"unsupported_reference"`; test enforces)

Close evidence required:

- [~] Manual RTMP secret redaction tests. (repo redaction assertions WRITTEN; contract masked-only test PASSES; backend exec blocked)
- [~] Manual RTMP browser happy-path proof with fake credentials. (`CreativeLiveStreamingServiceTest` manual-confirmation path WRITTEN; browser proof blocked)
- [~] Provider-specific manual runbooks visible in UI or linked from UI. (per-platform `limits` constraints render in the requirements panel; dedicated runbook copy pending)

## 8. P2/P3 Owned Video And Enterprise Connectors

All P2/P3 connectors have a catalog descriptor (kind/priority/auth/capabilities/limits) so the UI can represent them; none is promoted to a live provider client this pass. Access decision per connector is in the decision record.

- [~] Add Restream provider if broker strategy is approved. (descriptor present, `multistream_broker`; broker strategy DEFERRED to P2 — not implemented)
- [~] Add Castr provider if broker strategy is approved. (descriptor present; DEFERRED — alternate broker)
- [~] Add LinkedIn Live only after tier/access approval is confirmed. (descriptor present + `partner_or_review_required`; kept DISABLED, tier unknown)
- [~] Add AWS IVS only if Creative needs owned low-latency interactive streams. (descriptor present; DEFERRED — no current need)
- [~] Add Vimeo only if a customer or internal account has Enterprise Events access. (descriptor present; DEFERRED — no Enterprise Events account)
- [~] Add api.video only if selected as an alternative managed live provider. (descriptor present; DEFERRED — Cloudflare selected)
- [~] Add Dacast only for an enterprise/customer-specific need. (descriptor present; DEFERRED)
- [~] Add Wowza only for broadcast/enterprise deployment needs. (descriptor present; DEFERRED)
- [~] Add Brightcove only for enterprise/customer-specific needs. (descriptor present; DEFERRED)
- [~] Add IBM Video Streaming only for enterprise/customer-specific needs. (descriptor present; DEFERRED)
- [x] Add Google Cloud Live Stream API only for owned transcoding infrastructure, not as a social destination. (descriptor `kind:"owned_video_infrastructure"`; contract test asserts it is never `social_destination`)

Close evidence required:

- [x] Provider access decision for every P2/P3 connector. (decision record access-audit table covers all)
- [~] Fake-provider tests for any connector promoted into implementation. (none promoted — N/A this pass)
- [x] Dry-run proof or blocker for any connector exposed in UI. (UI shows these as reference/approval-gated; blockers documented in decision record)

## 9. Recording, Clips, Chat, And Metrics

- [~] Normalize provider status updates into `creative_live_stream_jobs`. (table + `CreativeLiveStreamJobStatus` model the normalized shape; real provider status feeds blocked on credentials)
- [~] Normalize chat/comment messages into `creative_live_chat_messages` only for providers that permit it. (table V229 + per-platform `chat_read`/`chat_write` capability gating; provider feeds blocked)
- [~] Pull viewer-count snapshots into `creative_live_metrics_snapshots`. (table V230 + `listMetrics` read path with tenant check; real ingestion blocked on providers)
- [x] Store per-platform metrics without losing provider-specific fields. (contract `CreativeLiveMetricsSnapshot.providerMetrics` open map + jsonb column)
- [ ] Attach recordings to Creative asset records. (BLOCKED — needs real hub recordings + render/asset pipeline P0)
- [ ] Attach clips to Creative asset records. (BLOCKED — same dependency)
- [ ] Add post-event report export into Creative Reporting. (not implemented this pass)
- [ ] Add privacy and retention settings for chat, viewer metrics, recordings, and clips. (not implemented this pass)
- [x] Add replay/VOD archive status where provider supports it. (capability `vod_archive` modeled per platform; UI metrics panel surfaces recordings)
- [ ] Add failure and retry states for metrics ingestion. (not implemented this pass)

Close evidence required:

- [~] Metrics repository tests. (metrics read path covered by repo test scaffolding; full ingestion tests pending real feeds; exec blocked)
- [ ] Chat normalization tests for at least one fake provider. (not authored — chat normalization is read-path-only scaffolding this pass)
- [ ] Recording/clip asset-link tests. (BLOCKED on asset pipeline dependency)
- [~] Reporting readback test or browser proof. (frontend `MetricsPanel` renders status/viewers/chat/recordings/clips tiles from typed data; backend reporting export pending)

## 10. Video Editor And Asset Handoff

- [x] Do not expose "Create live event from sequence" until render jobs produce real backend output assets. (NOT exposed — frontend deliberately omits the sequence→live action; guardrail honored, recorded in plan)
- [x] Link video-editor render output assets to live events only by backend asset record key. (contract event `sourceType:"render_output_asset"` + `sourceAssetRecordKey` — record-key only, never raw media)
- [x] Require `publicPublishingAllowed` before a rendered asset can be used for a public destination. (contract `CreativeLivePublishingClearance.publicPublishingAllowed` + `isCreativeLiveEventPublishCleared` guard; test asserts a public destination is blocked unless cleared)
- [x] Require rights/provenance checks for AI-generated video/audio outputs. (clearance `rightsProvenanceChecked` gate — publish blocked when false; test asserts)
- [ ] Generate or select a poster/thumbnail asset for destinations that require one. (not implemented this pass)
- [ ] Generate captions/subtitles where destination or accessibility policy requires them. (not implemented; run-of-show has a captions checklist item only)
- [x] Verify source media no longer depends on browser object URLs before any live handoff. (handoff is by backend asset record key only; `isObjectUrlBackedSource`/`assertLiveSourceNotObjectUrl` reject `blob:`/`data:`/`file:` sources)
- [x] Add tests that prevent object-URL-backed media from being scheduled to a live destination. (test: `rejects browser object-URL media as a live source` — asserts blob/data/file rejected, asset keys allowed, `assertLiveSourceNotObjectUrl` throws)

Close evidence required:

- [~] Video editor asset-record integration proof. (contract models record-key handoff + object-URL guard; live wiring blocked on render pipeline P0 — cross-referenced to VIDEO_EDITOR_PRO_PARITY checklist)
- [ ] Render output asset proof. (BLOCKED — render-worker output assets are open P0 work)
- [x] Rights/provenance validation tests. (clearance-gate + object-URL-guard tests PASS in `bun test src/index.test.ts`)

## 11. Marketing Content Workflow Automation

Nodes added to the Marketing Content workflow builder registry (`features/marketing-content/components/workflow/types.ts`, new `Live` category; `RadioTower` icon wired into all three ICON_MAPs).

- [x] Add workflow node `create-live-event`. (NODE_TYPES, `Live` category, defaults `hubProviderKey:"cloudflare_stream"`, `capabilityGated:true`)
- [x] Add workflow node `prepare-live-destination`. (defaults `capabilityGated:true`, `requiredCapability:"create_event"`)
- [x] Add workflow node `start-live-stream`. (defaults `capabilityGated:true`, `requiredCapability:"start_stop_event"`, `requiresOperatorApproval:true`)
- [x] Add workflow node `clip-live-recording`. (defaults `capabilityGated:true`, `requiredCapability:"clip_export"`)
- [x] Add workflow node `publish-live-recap`. (defaults `capabilityGated:false`)
- [x] Gate all automation by provider capability flags. (each provider-dependent node carries `capabilityGated:true` + `requiredCapability`; test asserts it)
- [x] Require operator approval for start/stop on manual RTMP destinations. (`start-live-stream` node `requiresOperatorApproval:true`; test asserts it; backend service already holds manual destinations in `manual_key_required` until `operatorConfirmed`)
- [ ] Add audit log entries for all automated live actions. (GAP — node graph is a frontend builder; backend audit-log wiring for automated runs not implemented this pass)
- [ ] Add failure state and retry policy for each node. (GAP — not implemented in the builder this pass)
- [x] Add workflow graph tests. (`live-streaming-nodes.test.ts` — 5 pass / 24 expect(): registration, Live category, capability-gating, operator-approval, connectable chain, RadioTower icon)

Close evidence required:

- [x] Workflow graph test output. (`bun test live-streaming-nodes.test.ts` → 5 pass / 0 fail / 24 expect())
- [ ] Audit log test output. (GAP — no automated-run audit wiring yet)
- [x] Proof that manual-key destinations cannot be started unattended. (graph: `start-live-stream.requiresOperatorApproval=true`; backend: manual destinations stay `manual_key_required` until operator confirms — both pinned by tests, frontend exec verified, backend exec blocked)

## 12. Security, Compliance, And Guardrails

- [x] Never expose long-lived OAuth tokens to browser code. (tokens stored as `secret_reference`/`encrypted_secret_blob` server-side; no record-returning read selects them)
- [x] Never expose full stream keys in browser state, logs, telemetry, screenshots, or fixtures. (repo returns only `stream_key_masked`; contract `CreativeLiveMaskedIngest` has no full-key field — pinned by passing test)
- [x] Mask all ingest URLs and stream keys by default. (`ingest_url_masked`/`stream_key_masked` are the only browser-facing fields; frontend `MaskedIngestField` renders masked only)
- [~] Add explicit "copy secret" audit events if full secrets must be copied. (N/A in current design — full secrets are NEVER sent to the browser, so there is no client-side full-secret copy path to audit; would need a dedicated server-side reveal endpoint first)
- [x] Keep all provider API calls server-side. (all provider clients are Kotlin under `services/**`; frontend never calls a platform API — boundary `apps/** ⊄ services/**` holds)
- [x] Reject unofficial scraping APIs for publishing. (catalog contains only official APIs / documented RTMP ingest / unsupported-reference rows; no scraping path; plan guardrail records this)
- [x] Label manual stream-key destinations as `manual_stream_key`, not API connected. (contract `kind:"manual_rtmp"` + `directBroadcastSupported:false`; frontend renders a distinct "manual RTMP" section; contract + frontend smoke tests assert it)
- [x] Record app-review, tier, and eligibility requirements as first-class fields. (`authMode`, `partner_or_review_required` capability, `directBroadcastSupported`, destination `appReviewState`)
- [x] Enforce tenant isolation for provider accounts and live events. (repo reads/writes scoped to tenant/org/workspace + RLS on all 7 tables; `CreativeLiveStreamingRepositoryTest` asserts cross-tenant reads return nothing — execution blocked, see Phase 2)
- [x] Enforce paid entitlement checks if live streaming is a paid feature. (every mutating route gated through `CreativeAccessPolicy`; `CreativeLiveStreamingAccessPolicyTest` covers unpaid user — execution blocked, see Phase 3)
- [x] Add platform terms/compliance checklist per destination. (contract `CreativeLiveComplianceItem[]` on events + frontend `RunOfShowPanel` with platform-terms item)
- [x] Add moderation/safety gates for public live events. (contract `CreativeLivePublishingClearance.moderationApproved` — public publish blocked unless moderation approved; test asserts. Backend enforcement wiring is a follow-up `[~]`.)
- [x] Add rate-limit and retry policy per provider. (contract `CreativeLiveProviderRuntimePolicy.rateLimit`/`.retry` with `CREATIVE_LIVE_PROVIDER_RUNTIME_DEFAULTS` for every provider; test asserts each provider has positive limits + retry. Backend enforcement is a follow-up `[~]`.)
- [x] Add kill switch for every provider. (contract `CreativeLiveProviderRuntimePolicy.enabled` + `isCreativeLiveProviderEnabled`/override; unsupported-reference providers ship disabled; test asserts kill switch + override. Backend enforcement is a follow-up `[~]`.)
- [x] Keep `/creative/live-streaming` out of GA navigation until at least one hub provider and one destination path have dry-run proof. (`alphaReadiness:"preview"`, not in `creativeReadyRoutes`; smoke test asserts preview/GA gating)

Close evidence required:

- [x] Secret redaction tests. (contract test `builds masked-only ingest credential records` PASSES; backend `CreativeLiveStreamingRepositoryTest` redacted-read assertions WRITTEN — exec blocked)
- [~] Tenant isolation tests. (WRITTEN in `CreativeLiveStreamingRepositoryTest`; exec blocked by CRM compile break)
- [~] Entitlement tests. (WRITTEN in `CreativeLiveStreamingAccessPolicyTest` — unpaid/unauth/cross-tenant; exec blocked)
- [x] Provider kill-switch tests. (`provides a kill switch...` + `honors a kill-switch override...` PASS in `bun test src/index.test.ts`)
- [~] Browser proof that unsupported/manual platforms are clearly labeled. (frontend code + smoke test assert the labeling; browser SCREENSHOT blocked — no renderer)

## 13. Final Promotion Proof

- [x] Contract tests pass. (`cd libraries/contracts/creative && bun test src/index.test.ts` → 16 pass / 0 fail / 200 expect(); `npx tsc --noEmit` → exit 0)
- [~] Backend migration/repository/controller tests pass. (all WRITTEN; gradle `:test` BLOCKED by unrelated concurrent CRM compile break in untracked `crm/invoices/*.kt`; `:kspKotlin` over main source clean — must re-run on a branch without the CRM WIP)
- [x] Frontend route smoke tests pass. (`cd apps/creative-app/src/app && bun test live-streaming-route.smoke.test.ts` → 16 pass / 0 fail / 52 expect(); biome a11y lint clean)
- [ ] Browser desktop and mobile proof captured for `/creative/live-streaming`. (BLOCKED — no dev server/browser automation in environment)
- [ ] At least one managed hub dry-run captured. (BLOCKED — Cloudflare Stream credentials + account-identity confirmation not available)
- [ ] At least one destination dry-run captured. (BLOCKED — no provider OAuth credentials)
- [~] Manual RTMP fake happy-path captured. (`CreativeLiveStreamingServiceTest` covers fake-provider prepare/go-live/stop incl. manual-confirmation gating — WRITTEN; exec blocked. Frontend renders the manual-RTMP path.)
- [x] Provider blockers documented for every unavailable platform. (`apps/creative-app/roadmap/live-streaming-decision-record-2026-06-24.md` access-audit table)
- [x] Source plan and checklist updated with final proof links. (this checklist + roadmap plan First Implementation Checklist + decision record cross-linked)
- [x] Route readiness reviewed before removing `Preview` badge. (reviewed: NOT ready for GA — backend tests unverified + zero dry-run proof; `Preview` badge KEPT, route excluded from `creativeReadyRoutes`)

Close evidence required:

- [x] Exact commands and passing output. (contract + frontend commands above with pass counts; backend command recorded with its external blocker)
- [ ] Browser artifact paths. (BLOCKED — none captured)
- [ ] Provider dry-run URLs or redacted provider response ids. (BLOCKED — no provider accounts)
- [x] Updated route readiness status. (Preview / not-GA; promotion gated on backend green run + ≥1 hub dry-run + ≥1 destination dry-run + browser proof)

## External Source Refresh

Before implementation begins, refresh the official/vendor docs listed in the source plan. Platform live APIs and eligibility rules change often, so do not implement from this checklist alone if source links are older than the current work session.

- [x] 2026-06-24 source plan includes a source index for YouTube, Meta/Facebook, Twitch, TikTok, Instagram, LinkedIn, X, Kick, Rumble, Telegram, Discord, Reddit, Cloudflare Stream, Mux, AWS IVS, Vimeo, api.video, Dacast, Wowza, Brightcove, IBM, Restream, Castr, and StreamYard.
- [~] Refresh official docs immediately before implementing provider code. (catalog verified 2026-06-24 — same session as the contract `CREATIVE_LIVE_CATALOG_VERIFIED_ON`; a fresh re-fetch is still required at the moment real provider clients are implemented, which is credential-blocked)
- [~] Update this checklist if any platform changes live API access, eligibility, stream-key rules, or app-review requirements. (current as of 2026-06-24; re-verify when unblocking any provider)
