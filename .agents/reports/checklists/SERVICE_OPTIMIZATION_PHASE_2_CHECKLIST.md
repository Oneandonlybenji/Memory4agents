# Service Optimization Phase 2 Checklist

> Status: started 2026-06-12. This checklist is the execution contract for the gated schema/storage phase. Do not treat a checked planning item as permission to migrate data or flip reads.
> Source strategy: `.agents/reports/platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md`
> Decision ADR: `.agents/Scrolls/architecture/adrs/adr-2026-06-12-messaging-authority-rls-and-attachment-assets.md`

## Guardrails

- [x] Preserve production topology. Phase 2 does not merge backend services or touch the Cloudflare tunnel.
- [x] Keep Phase 2 expand-contract: add nullable links, dual-write, verify, backfill, flip reads, then decommission.
- [x] Keep `service_artifacts` out of the media pipeline. It may share adapter/retention infrastructure, but remains structured run I/O.
- [ ] Do not execute any backfill until the ADR is accepted and the preflight SQL counts are captured.
- [ ] Do not flip any read path until parity tests and checksum checks pass.

## P2.0 Decision And Current-State Baseline

- [x] Read the phase source docs: `SERVICE_OPTIMIZATION_STRATEGY.md`, `DATABASE_UPGRADE_STRATEGY.md`, `DATABASE_STRUCTURE_REPORT.md`, `RLS_TENANT_ISOLATION_DESIGN.md`, `RLS_IMPLEMENTATION_PLAN.md`, and `ASSET_AND_BLOB_STORAGE_INDEX.md`.
- [x] Record the proposed authority decision: `inbox_os.*` is the target canonical messaging store; legacy `chat_*` remains the compatibility/live path during expand-contract.
- [x] Record the proposed RLS posture: make RLS live through the existing staged role/GUC approach, not a blind `FORCE` migration.
- [x] Record the proposed media decision: `asset_records` owns binary object identity/lifecycle; chat/inbox attachment rows keep message-local join semantics and link to assets.
- [ ] Owner accepts or revises the ADR.
- [x] Capture live row counts before schema work: `chat_chats`, `chat_messages`, `chat_attachment_objects`, `chat_message_attachments`, `inbox_os.conversations`, `inbox_os.messages`, `inbox_os.attachments`, `asset_records`.
  Evidence 2026-06-12, local `wa-aas-postgres`/`wa_aas`: `asset_records=0`, `chat_attachment_objects=0`, `chat_chats=1`, `chat_message_attachments=0`, `chat_messages=2`, `inbox_os.attachments=0`, `inbox_os.conversations=0`, `inbox_os.messages=0`.
- [x] Capture current attachment object sample checksums before any backfill design.
  Evidence 2026-06-12: no checksum samples exist because `chat_attachment_objects=0`.

## P2.1 RLS Enforcement Gate

- [x] Confirm RLS policy baseline exists: `V121__add_rls_policy_baseline.sql`.
- [x] Confirm pre-tenant bootstrap exemption exists: `V130__exempt_identity_tables_from_rls.sql`.
- [x] Confirm dormant GUC propagation exists: `TenantContext`, `TenantContextHolder`, `TenantAwareDataSource`, and `AuthenticatedSessionResolver` publishing.
- [x] Confirm forward RLS coverage migrations exist after V121: `V141__enable_rls_for_project_and_outreach_tables.sql`, `V146__enable_rls_for_tech_and_product_tables.sql`.
- [x] Confirm Testcontainers isolation harness exists: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/security/RlsTenantIsolationTest.kt`.
- [ ] Run the RLS isolation harness in an environment with Docker/Testcontainers available.
  Evidence attempt 2026-06-12: `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :clean :test --tests chat.gateway.security.RlsTenantIsolationTest` reached the selected test, then failed at `postgres.start()` because Testcontainers could not find a valid Docker environment in this session.
  Evidence attempt 2026-06-12: outside the sandbox, `docker info` succeeds (`29.4.3 Docker Desktop x86_64 docker-desktop`), but `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.security.RlsTenantIsolationTest` still fails at `postgres.start()` with Testcontainers `Could not find a valid Docker environment`; an explicit `DOCKER_HOST=unix:///var/run/docker.sock DOCKER_API_VERSION=1.51 TESTCONTAINERS_DOCKER_CLIENT_STRATEGY=org.testcontainers.dockerclient.UnixSocketClientProviderStrategy` retry fails the same way.
- [ ] Add or confirm a forward restricted-role migration/runbook for the production role. The test role is not the production migration.
- [ ] Stage with `wa-aas.security.tenant-context.enabled=true` while still using the owner role and measure checkout overhead.
- [ ] Flip staging `DB_USER` to the restricted role only after the isolation harness and performance gate pass.
- [ ] Add `FORCE ROW LEVEL SECURITY` only after staging proves the role/GUC cutover.

## P2.2 Messaging Authority Bridge

- [x] Add a forward migration with nullable bridge columns/mapping tables. Minimum expected links:
  - legacy chat to inbox conversation mapping;
  - legacy chat message to inbox message mapping;
  - legacy chat attachment object to asset record mapping;
  - inbox attachment to asset record mapping.
  Evidence 2026-06-12: added `services/chat/chat-gateway/src/main/resources/db/migration/V148__create_messaging_asset_bridge_links.sql` with `chat_inbox_conversation_links`, `chat_inbox_message_links`, `chat_attachment_asset_links`, and `inbox_attachment_asset_links`; each table is empty-by-default, scoped by nullable org/workspace/user columns, and protected with RLS policy hooks.
- [x] Add indexes for all bridge columns and mapping lookup paths.
  Evidence 2026-06-12: `V148__create_messaging_asset_bridge_links.sql` adds unique lookup constraints for source/target IDs plus scope, conversation, attachment, asset, and verification indexes. Rollback-only SQL validation passed in local Postgres via `docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -v ON_ERROR_STOP=1 -c "BEGIN" -f /tmp/V148__create_messaging_asset_bridge_links.sql -c "ROLLBACK"`.
- [ ] Add write-side parity tests that prove a new legacy chat message can produce the expected `inbox_os` conversation/message shape without changing the read path.
- [x] Add idempotency constraints for provider/external message IDs in the target authority path.
  Evidence 2026-06-12: added `services/chat/chat-gateway/src/main/resources/db/migration/V149__harden_inbox_os_message_authority.sql` with live-row unique indexes for `inbox_os.messages(channel_id, channel_account_id, external_message_id)`, `inbox_os.messages(channel_id, external_message_id)` when no channel account exists, and `inbox_os.attachments(storage_provider, storage_key)`.
- [x] Add RLS assertions for the target messaging tables before staging role cutover.
  Evidence 2026-06-12: `V149__harden_inbox_os_message_authority.sql` enables RLS and creates policies for `inbox_os.conversations`, `conversation_participants`, `messages`, `attachments`, and `message_drafts`; `AppShellMigrationClasspathTest` asserts the migration is packaged and contains the required idempotency/RLS fragments. Runtime restricted-role isolation remains tracked separately under P2.1.

## P2.3 Asset Substrate Hardening

- [x] Confirm central asset metadata and upload flow exists (`asset_records`, `asset_variants`, `asset_upload_intents`, `AssetUploadService`, `AssetObjectStorage`).
- [x] Confirm S3/R2-compatible adapter support exists for central assets.
- [x] Confirm lifecycle cleanup marks expired/quarantine/archive rows.
- [x] Register `ASSET_OBJECT_STORE_*` and `ASSET_PUBLIC_BASE_URL` in env registry if still absent.
  Evidence 2026-06-12: added `ASSET_OBJECT_STORE_PROVIDER`, `ASSET_OBJECT_STORE_ENDPOINT`, `ASSET_OBJECT_STORE_BUCKET`, `ASSET_OBJECT_STORE_REGION`, `ASSET_OBJECT_STORE_ACCESS_KEY`, `ASSET_OBJECT_STORE_SECRET_KEY`, `ASSET_OBJECT_STORE_LOCAL_DIR`, `ASSET_OBJECT_STORE_PRIVATE_PREFIX`, `ASSET_OBJECT_STORE_PUBLIC_PREFIX`, `ASSET_OBJECT_STORE_QUARANTINE_PREFIX`, `ASSET_OBJECT_STORE_ARCHIVE_PREFIX`, and `ASSET_PUBLIC_BASE_URL` to `env/registry.mjs` and `launch/env/registry.mjs`.
- [ ] Replace backend-mediated full `readBytes()` asset download with streaming/range-capable delivery for large media.
- [ ] Add physical object delete/orphan GC, or document why object-store lifecycle policy is the authoritative physical deletion mechanism.
- [ ] Replace `NoOpAssetMalwareScanner` with a production scanner, or add signed risk acceptance before moving untrusted chat uploads onto assets.
- [ ] Generate real transformed variant bytes and store checksums/byte sizes; planned rows alone are not enough for media consolidation.

## P2.4 First Safe Implementation Slice: New Chat Attachment Dual-Write

- [x] Add a feature flag for chat attachment asset dual-write, default off.
  Evidence 2026-06-12: added `CHAT_ATTACHMENT_ASSET_DUAL_WRITE_ENABLED` to both env registries and wired `chat.attachments.asset-dual-write.enabled` in `application.yml`; `ChatAttachmentStorageServiceTest` proves the asset planner is not called by default.
- [x] Add nullable `asset_record_id` or equivalent bridge on legacy chat attachment rows without changing existing reads.
  Evidence 2026-06-12: `V148__create_messaging_asset_bridge_links.sql` provides the non-read-path `chat_attachment_asset_links` bridge between `chat_attachment_objects` and `asset_records`; this slice adds a default-off planner hook that does not alter legacy reads.
- [x] On new chat upload, keep writing the current local attachment object and also create/complete a private asset record.
  Evidence 2026-06-12: `ChatAttachmentController` now passes the authenticated session into `ChatAttachmentStorageService.store`; when `CHAT_ATTACHMENT_ASSET_DUAL_WRITE_ENABLED=true`, `AssetBackedChatAttachmentAssetDualWritePlanner` creates a private `chat-app`/`chat-attachment` asset upload intent, writes the legacy bytes to the asset upload target, completes the upload intent, and records `chat_attachment_asset_links`.
- [x] Store byte size and checksum for both writes and assert equality.
  Evidence 2026-06-12: `ChatAttachmentStorageService` computes SHA-256 from the persisted legacy file and passes the legacy byte size/checksum into asset intent creation, completion, and bridge metadata; `ChatAttachmentAssetDualWritePlannerTest` asserts matching `byteSize`/`checksumSha256` through create, complete, and bridge link paths.
- [x] Keep `/backend/chat/attachments/{id}/download` and public-token routes on the legacy path until parity evidence exists.
  Evidence 2026-06-12: this slice changes the upload path only; download endpoints still call `storageService.loadForUser(...)` and `storageService.loadPublic(...)`, which resolve `chat_attachment_objects.storage_key`. Focused `ChatAttachmentStorageServiceTest` still passes the existing public-token route behavior.
- [x] Add tests for:
  - [x] legacy-only upload path with flag off;
  - [x] dual-write upload path with flag on;
  - [x] checksum mismatch failure leaves no partial public asset;
  - [x] legacy download remains unchanged;
  - [x] private asset authorization matches legacy attachment authorization.
  Evidence 2026-06-12: `ChatAttachmentStorageServiceTest` covers legacy-only default-off behavior, session-aware enabled planner request shape, and `loadForUser` reading bytes from `chat_attachment_objects.storage_key` without `chat_attachment_asset_links`/`asset_records` lookup even when the dual-write flag is enabled. `ChatAttachmentAssetDualWritePlannerTest` covers private asset intent creation, byte copy to local asset target, completion, bridge metadata, and rejected completion/no-bridge behavior. `ChatAttachmentAssetAuthorizationServiceTest` adds the guard future asset-backed reads must use: resolve `asset_record_id` through `chat_attachment_asset_links`, require `chat:read`, and then delegate to `ChatAttachmentRepository.findAttachmentObjectForUser(...)` so asset access follows the same uploader/chat-participant rules as legacy attachments.
- [x] Run a staging/local soak with dual-write on and reads still legacy.
  Evidence 2026-06-13: canonical local `wa_aas` could not be used for this soak because Flyway checksum drift blocks startup on existing migrations (observed drift on V98/V106/V108/V109); no repair was run. Used scratch DB `wa_aas_dualwrite_soak_pass2_20260613_0642` instead, where backend startup validated/applied 151 migrations to v151 with `CHAT_ATTACHMENT_ASSET_DUAL_WRITE_ENABLED=true`, `CHAT_ATTACHMENT_STORAGE_DIR=/tmp/wa-aas-soak-pass2-chat-attachments-20260613-0642`, and `ASSET_OBJECT_STORE_LOCAL_DIR=/tmp/wa-aas-soak-pass2-asset-objects-20260613-0642`.
  Evidence 2026-06-13: initial scratch counts were `chat_attachment_objects=0`, `asset_records=0`, `chat_attachment_asset_links=0`, and `asset_upload_intents=0`; login as `test@test.com` returned `200 OK` with `chat:read`, `chat:send`, and `chat:comment` permissions; upload to `/backend/chat/attachments/upload` returned `200 OK` with attachment `4eb5ec84-a278-467e-ab68-09488f6d3625` and `mediaUrl=/backend/chat/attachments/4eb5ec84-a278-467e-ab68-09488f6d3625/download`, proving reads still point at the legacy route.
  Evidence 2026-06-13: legacy download from `/backend/chat/attachments/4eb5ec84-a278-467e-ab68-09488f6d3625/download` returned `200` and 42 bytes; uploaded and downloaded SHA-256 both equal `69d134fc01e6e88ee2ddc5887758d164481028a70a1ba1144da4c7c28d6067ed`. Final scratch counts: `chat_attachment_objects=1`, `asset_records=1`, `chat_attachment_asset_links=1`, `asset_upload_intents=1`, `asset_variants=2`, `asset_audit_events=3`.
  Evidence 2026-06-13: final row details show attachment `4eb5ec84-a278-467e-ab68-09488f6d3625` stored as `final-dualwrite-soak.pdf`, 42 bytes, legacy key `753a7fe1-ccfd-4986-9879-1e68a2d3fb2a`; asset `f89b2d79-7b36-47a2-ae46-338e416b3aec` stored as `chat-app/document/ready/local-dev` with object key `quarantine/6cf820c6-bc15-46fe-affd-d2ae18d2bfa5/chat-app/document/f89b2d79-7b36-47a2-ae46-338e416b3aec/original.pdf`; bridge link status is `dual_written` with matching 42-byte size and matching SHA-256 on both sides. Filesystem evidence: `/tmp/wa-aas-soak-pass2-chat-attachments-20260613-0642/753a7fe1-ccfd-4986-9879-1e68a2d3fb2a` and `/tmp/wa-aas-soak-pass2-asset-objects-20260613-0642/quarantine/6cf820c6-bc15-46fe-affd-d2ae18d2bfa5/chat-app/document/f89b2d79-7b36-47a2-ae46-338e416b3aec/original.pdf` both exist at 42 bytes.

## P2.5 Backfill And Read Flip (Explicitly Later)

- [x] Design an idempotent backfill job that can resume by attachment ID and records checksum evidence.
  Evidence 2026-06-13: added `ChatAttachmentAssetBackfillService` and `PostgresChatAttachmentAssetBackfillStore` as a dry-run-only planning job for legacy `chat_attachment_objects` to central asset links. The store resumes with `afterAttachmentId`, scans in `attachment.id ASC` order, caps batches with `limit.coerceIn(1, 1000)`, and skips rows already present in `chat_attachment_asset_links` with `dual_written`, `backfilled`, or `verified` status. The report returns `nextAfterAttachmentId` plus discovered/planned/skipped/failed/checksumMismatch counts; item evidence includes legacy byte size, expected byte size, and SHA-256 when the legacy object is readable. Live mode intentionally fails closed until dry-run evidence is captured. Failure reasons covered in tests: `invalid-storage-key`, `missing-legacy-file`, and `byte-size-mismatch`.
- [x] Run backfill in dry-run mode and record counts: discovered, skipped, copied, failed, checksum mismatch.
  Evidence 2026-06-13: added the read-only operator runner `services/chat/chat-gateway/scripts/chat-attachment-asset-backfill-dry-run.mjs` and package script `attachments:backfill:dry-run`. Against scratch DB `wa_aas_dualwrite_soak_pass2_20260613_0642` with storage dir `/tmp/wa-aas-soak-pass2-chat-attachments-20260613-0642`, the dry-run command returned `discovered=1`, `planned=0`, `skipped=1`, `copied=0`, `failed=0`, and `checksumMismatch=0`. The single row was attachment `4eb5ec84-a278-467e-ab68-09488f6d3625`, skipped as `already-linked` with `dual_written` asset `f89b2d79-7b36-47a2-ae46-338e416b3aec`; legacy and asset SHA-256 both matched `69d134fc01e6e88ee2ddc5887758d164481028a70a1ba1144da4c7c28d6067ed`. Resume proof using `--after-attachment-id 4eb5ec84-a278-467e-ab68-09488f6d3625` returned `discovered=0`, `skipped=0`, `copied=0`, `failed=0`, and `checksumMismatch=0`. This was dry-run only; no asset rows were copied and no read path was flipped.
- [ ] Run backfill against staging and verify downloads through both paths.
  Evidence attempt 2026-06-13: staging execution remains blocked in this checkout because `env/releases/staging.json` is bootstrap metadata (`releaseSha` all zeros, empty image digests), `launch/env/registry.mjs` still contains placeholder staging database/API hosts, and `bun scripts/environment/probe-env-presence.mjs --tier staging --target backend` loaded no ignored staging env files. Added `services/chat/chat-gateway/scripts/chat-attachment-asset-download-parity.mjs` and package script `attachments:download-parity:verify` so the row can be run once real staging `DATABASE_URL`, backend origin, session token, and object-store access are available. Local scratch verifier proof against `wa_aas_dualwrite_soak_pass2_20260613_0642` passed DB checksum parity, DB size parity, legacy file verification, asset file verification, and legacy-vs-asset file checksum parity for attachment `4eb5ec84-a278-467e-ab68-09488f6d3625`; HTTP download parity was skipped because no staging/backend origin and session token were configured.
- [ ] Flip read path behind a feature flag for asset-backed rows only.
- [ ] Keep fallback to legacy attachment storage until monitoring is clean.
- [ ] Decommission legacy public-token behavior only after a separate migration note covers existing links.

## Validation Log

- [x] 2026-06-12: source artifact review completed; no data migrations executed.
- [x] 2026-06-12: proposed ADR and checklist created.
- [x] 2026-06-12: preflight DB row counts captured from local `wa_aas`; attachment checksum sample baseline is empty because there are no attachment rows.
- [x] 2026-06-12: asset object-store env keys registered and validated in both env registry copies.
- [x] 2026-06-12: Phase 2 messaging/asset bridge migration added and rollback-only SQL validation passed; focused chat-gateway migration test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.migration.AppShellMigrationClasspathTest` from `services/chat/chat-gateway`.
- [x] 2026-06-12: Phase 2 inbox authority hardening migration added and rollback-only SQL validation passed; focused chat-gateway migration test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.migration.AppShellMigrationClasspathTest` from `services/chat/chat-gateway`. Post-rollback DB sanity check showed `inbox_os` target RLS flags still `false` and `0` new unique indexes persisted.
- [x] 2026-06-12: chat attachment asset dual-write flag and default-off planner hook added; env registry import passed, registry mirror compare returned `0`, and focused chat-gateway test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.chat.ChatAttachmentStorageServiceTest` from `services/chat/chat-gateway`.
- [ ] RLS isolation harness result pending; current local attempts are blocked by Docker/Testcontainers environment discovery, not by a test assertion.
- [x] 2026-06-12: chat attachment private asset dual-write implementation added; focused chat-gateway test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.chat.ChatAttachmentStorageServiceTest --tests chat.gateway.chat.ChatAttachmentAssetDualWritePlannerTest` from `services/chat/chat-gateway`; scoped `git diff --check` passed for touched chat attachment files.
- [x] 2026-06-12: chat attachment legacy-download and private-asset authorization parity tests added; focused chat-gateway test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.chat.ChatAttachmentStorageServiceTest --tests chat.gateway.chat.ChatAttachmentAssetDualWritePlannerTest --tests chat.gateway.chat.ChatAttachmentAssetAuthorizationServiceTest` from `services/chat/chat-gateway`; scoped `git diff --check` passed for touched chat attachment files.
- [x] 2026-06-13: dual-write soak uncovered and fixed runtime asset repository issues: `asset_upload_intents.expires_at` now binds with `PreparedStatement.setTimestamp`, `AssetRepository` maps `timestamptz` reads through `ResultSet.getTimestamp(...).toInstant()`, and `acceptUploadIntent` variant audit metadata now JSON-escapes variant keys. Focused regression passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :app-shell:test --tests chat.gateway.assets.AssetRepositoryTest :test --tests chat.gateway.chat.ChatAttachmentStorageServiceTest --tests chat.gateway.chat.ChatAttachmentAssetDualWritePlannerTest --tests chat.gateway.chat.ChatAttachmentAssetAuthorizationServiceTest` from `services/chat/chat-gateway`.
- [x] 2026-06-13: P2.4 local scratch soak passed with dual-write enabled and reads still legacy: DB `wa_aas_dualwrite_soak_pass2_20260613_0642`, upload `200 OK`, legacy download `200`/42 bytes, matching SHA-256 `69d134fc01e6e88ee2ddc5887758d164481028a70a1ba1144da4c7c28d6067ed`, final counts `chat_attachment_objects=1`, `asset_records=1`, `chat_attachment_asset_links=1`, `asset_upload_intents=1`, `asset_variants=2`, `asset_audit_events=3`.
- [x] 2026-06-13: P2.5 backfill design slice added with dry-run-only resume/checksum planning and focused chat-gateway test passed with `./gradlew --no-daemon --no-build-cache --project-cache-dir /tmp/wa-aas-gradle-chat-project-cache :test --tests chat.gateway.chat.ChatAttachmentAssetBackfillServiceTest --rerun-tasks` from `services/chat/chat-gateway` (`BUILD SUCCESSFUL in 9m 58s`, 38 tasks executed). Scoped `git diff --check` passed for the checklist; `git diff --no-index --check` on the two new untracked files emitted no whitespace diagnostics.
- [x] 2026-06-13: P2.5 dry-run runner added and verified with `bun test services/chat/chat-gateway/scripts/chat-attachment-asset-backfill-dry-run.test.ts` (`3 pass`, `0 fail`), then executed read-only against scratch DB `wa_aas_dualwrite_soak_pass2_20260613_0642`: first batch `discovered=1`, `skipped=1`, `copied=0`, `failed=0`, `checksumMismatch=0`; resume batch after `4eb5ec84-a278-467e-ab68-09488f6d3625` returned all zeros.
- [ ] 2026-06-13: staging backfill/download verification could not be completed from this checkout because no real staging target/session was configured; backend env probe loaded no ignored staging files. Download parity verifier was added and tested with `bun test services/chat/chat-gateway/scripts/chat-attachment-asset-download-parity.test.ts` (`4 pass`, `0 fail`), then run read-only against scratch DB `wa_aas_dualwrite_soak_pass2_20260613_0642` with local legacy/asset object dirs: `discovered=1`, `dbChecksumMatched=1`, `dbSizeMatched=1`, `legacyFileVerified=1`, `assetFileVerified=1`, `fileChecksumMatched=1`, `httpLegacyVerified=0`, `httpAssetVerified=0`, `httpSkipped=2`, `failed=0`.
