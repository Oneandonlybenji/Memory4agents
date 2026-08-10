# Asset & Object-Blob Storage — Repo Index

_Generated 2026-06-08. A "where is everything" map of how WA-AAS stores and serves binary files,
documents, media, and blobs. Every entry cites a real path; claims were confirmed by direct read._

---

## TL;DR — there are 4 storage paths, not 1

| # | Path | What it stores | Backend | Code home | DB |
|---|---|---|---|---|---|
| 1 | **Assets** (central) | user-uploaded media: images, docs, video, audio, logos, icons | S3/R2 (SigV4 presigned) or `local-dev` filesystem | `services/App-Shell/app-shell/.../gateway/assets/` | `asset_records`, `asset_variants`, `asset_upload_intents`, `asset_audit_events` (V111) |
| 2 | **Service Artifacts** | JSON/text payloads of service & workflow runs (inputs/outputs) | inline in Postgres (<256KB) → spills to local-dir | `services/App-Shell/app-shell/.../gateway/artifacts/` | `service_artifacts` (V79/V80), `service_runs` (V78) |
| 3 | **Chat attachments** | files attached to chat messages | **local filesystem** dir (`chat_attachments/`) | `services/chat/chat-gateway/.../gateway/chat/` | `chat_attachment_objects` (V10/76/77), `chat_message_attachments` (V9/14) |
| 4 | **Domain pointers / proxies / inline** | provider media & metadata that is *referenced*, not stored | external URLs, on-demand proxy, or inline `data:` URLs in DB | per-domain (crm/creative/finance/twilio/mailgun) | domain tables |

**Key facts:**
- The only S3/R2-capable store is **#1 (Assets)** — real AWS SigV4 signing, presigned PUT/GET/HEAD.
  Default provider is `local-dev` (filesystem); production target is **Cloudflare R2**.
- **#2 and #3 each have their own separate local-dir backend** and do **not** share the asset bucket.
- Two upload mechanisms exist: **signed-URL intent→PUT→complete** (assets) vs **POST multipart**
  (chat). They are not unified.
- Public delivery CDN = **`https://assets.wa-aas.com`** — a default baked into config, but **not
  wired anywhere in-repo** (lives in external R2/Cloudflare infra; see §6).

---

## Quick "where is X" lookup

| Looking for… | Go to |
|---|---|
| The S3/R2 client + SigV4 signing | `…/gateway/assets/AssetObjectStorage.kt` (`S3CompatibleAssetObjectStorageAdapter`, L308-420) |
| Asset upload HTTP endpoints | `…/gateway/assets/AssetController.kt` (`@Controller("/backend/assets")`) |
| Asset upload/verify business logic | `…/gateway/assets/AssetUploadService.kt` |
| Virus/SVG safety scan | `…/gateway/assets/AssetUploadSafetyService.kt` (**AV is a no-op stub**) |
| Thumbnail/variant planning | `…/gateway/assets/AssetVariantGenerator.kt` (**metadata only, no rendering**) |
| Asset retention cleanup job | `…/gateway/assets/AssetLifecycleCleanupWorker.kt` |
| Service-run artifact blob store | `…/gateway/artifacts/ArtifactBlobStorage.kt` (`LocalArtifactBlobStore`) |
| Artifact secret/PII redaction | `…/gateway/artifacts/ArtifactRedaction.kt` |
| Chat attachment file storage | `…/gateway/chat/ChatAttachmentStorageService.kt` |
| Chat attachment endpoints | `…/gateway/chat/ChatAttachmentController.kt` (`/backend/chat/attachments`) |
| All storage config keys | `services/chat/chat-gateway/src/main/resources/application.yml` (L335-366) |
| Asset TS contracts (types) | `libraries/contracts/assets/src/` (mirrored in `apps/app-shell-next/contracts/assets/src/`) |
| Asset delivery / CDN config (TS) | `services/App-Shell/platform/assets/asset-delivery-config.ts` + `…/asset-storage-policy.ts` |
| Frontend upload (creative) | `apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/assetStorage.ts` |
| Frontend upload (chat) | `apps/chat-app/src/features/chat-runtime/api.ts` (`uploadChatAttachment`) |
| Frontend upload (finance tax) | `apps/finance-app/src/features/finance/api.ts` (`createFinanceTaxDocumentUploadIntent`) |

> Path shorthand: `…/gateway/assets/` = `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/`.
> The asset/artifact **code** lives under `services/App-Shell/app-shell/`, but the **DB migrations and
> `application.yml` config** live under `services/chat/chat-gateway/` (one shared database).

---

## 1. Assets subsystem (the central object store)

**Code** — `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/`:
`AssetController.kt` · `AssetUploadService.kt` · `AssetUploadSafetyService.kt` · `AssetObjectStorage.kt`
· `AssetVariantGenerator.kt` · `AssetRepository.kt` · `AssetLifecycleCleanupWorker.kt`.
Tests in `.../app-shell/src/test/.../assets/`.

**Storage backends** (`AssetObjectStorage.kt`):
- `LocalAssetObjectStorageAdapter` (provider `local-dev`, L125-306) — writes under local dir
  `asset_objects`; the "upload URL" is a `file://` path (L137), so **local-dev upload is
  backend-only — browsers reject `file:` targets**.
- `S3CompatibleAssetObjectStorageAdapter` (providers `r2`, `s3`, L308-420) — **real AWS SigV4**
  (`AWS4-HMAC-SHA256`, HMAC signing-key derivation L414-419), presigned PUT/HEAD/GET, expiry clamped
  60–3600s.
- Provider selected by `AssetObjectStorageAdapterFactory` (L114-123). DB CHECK also permits
  `static-repo` but **no adapter implements it**.

**Upload flow** (intent → quarantine PUT → verify → ready → variants):
1. `POST /backend/assets/upload-intents` → object key
   `quarantine/{org}/{ownerApp}/{kind}/{assetId}/original.{ext}` (always lands in **quarantine** prefix
   first); presigned target returned. `AssetUploadService.kt:27-95`.
2. Client PUTs bytes to the signed URL.
3. `POST /backend/assets/upload-intents/{id}/complete` → verifies byte-size, magic-byte MIME, image
   dims, checksum, then safety scan; pass → status `ready` + variant rows planned. `AssetUploadService.kt:97-154`.
4. Lifecycle: `POST /backend/assets/{assetId}/lifecycle` (publish/archive/delete). Publish requires a
   client-supplied **immutable versioned** public URL (`/public/…/v{n}/…`) + rights flag.
5. Download: `GET /backend/assets/{assetId}/download` — **proxy-streams bytes through the gateway**
   (`readBytes()` into memory), no signed-URL redirect. `AssetUploadService.kt:184-198`.

**DB model** — `V111__add_asset_storage_records.sql`:
- `asset_records` — pointers (`storage_provider`, `bucket`, `object_key`, `public_url`,
  `signed_url_expires_at`), `kind` (12 values), `status` (draft→quarantine→processing→ready→
  published→archived→deleted), `visibility` (private/signed/public), `cache_policy`, media metadata
  (mime/size/checksum/etag/width/height/duration), rights, retention timestamps.
- `asset_variants` — per-asset derivatives (own object_key + cache_policy).
- `asset_upload_intents` — intent lifecycle (created→…→accepted/rejected/expired), expected
  mime/size/checksum, `verification_failures_json`.
- `asset_audit_events` — every action (intent-created, upload-completed, verification-*, downloaded,
  published, archived, deleted, …).

**Serving:** private = gateway proxy-stream with `Cache-Control` by policy; public = CDN at
`assets.wa-aas.com` (URL stored on the record, not minted by the adapter). `signed` visibility exists
but **no signed-URL endpoint is implemented** — private is always proxy-streamed.

**Who uses it:** finance tax docs (direct Kotlin call, `ownerApp="finance-app"`,
`FinanceService.kt:1263`), creative asset library / landing-page builder (HTTP), via the shared
`/backend/assets` API. TS parity enforced by `services/App-Shell/platform/assets/asset-storage-policy.ts`
+ quality scripts (`apps/app-shell-next/platform-ops/scripts/quality/check-asset-storage.mjs`).

---

## 2. Service Artifacts subsystem

**Code** — `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/`:
`ArtifactStoreController.kt` (`/backend/artifacts`) · `ArtifactRepository.kt` · `ArtifactBlobStorage.kt`
· `ArtifactRedaction.kt`.

**Purpose:** content-addressable JSON/text blob capturing the **input or output of a service/workflow
run** (not binary files, not logs). Linked to `service_runs` (V78) via `service_run_id`; `role` =
input/output.

**Inline vs external** (`ArtifactRepository.kt:83-87`): if object-store enabled **and**
`byteSize ≥ 256KB` (`large-artifact-threshold-bytes`), spill to `LocalArtifactBlobStore`
(`.txt` files under `service_artifacts/` dir, backend tag `local-object-store`); else store inline in
`content_json`/`content_text` (backend `postgres`). Reads transparently rehydrate from the blob if
`object_key` is set. **Only `LocalArtifactBlobStore` exists** — `s3` is CHECK-allowed (V80) but
unimplemented. This is a **separate adapter from the Assets subsystem** — they share no store/table.

**DB model** — `V79__add_service_artifacts.sql` + `V80__add_service_artifact_external_storage.sql`:
`service_artifacts(ref UNIQUE, service_run_id, org/workspace/actor, content_json, content_text,
storage_backend, object_key, object_uri, checksum_sha256, retention_policy, retention_expires_at,
legal_hold)`. CHECK: at least one of inline content or `object_key` present.

**Redaction** (`ArtifactRedaction.kt`): scrubs secrets/PII (`*_token`, `api_key`, `password`,
`authorization`, …) → `[REDACTED]`. **Gap: only runs at the HTTP boundary** (`POST /backend/artifacts`);
internal pipeline writers (`ServiceRunWorker.kt:142`, `ChatToolRunService.kt:246/300`,
`CrmReviewQueueController.kt:243`) store content **unredacted**.

**Retention:** `retention_expires_at = now + 90d` is written and indexed (partial index excluding
`legal_hold`), **but no purge worker exists** — retention is recorded, not enforced.

**Who writes:** service-run worker, chat tool runs, CRM review queue. HTTP clients in
`apps/crm-tool/src/features/crm-core/service-integrations-api.ts`.

---

## 3. Chat attachments subsystem

**Code** — `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/`:
`ChatAttachmentStorageService.kt` · `ChatAttachmentController.kt` (`/backend/chat/attachments`).

**Storage:** **local filesystem** dir (`chat.attachments.storage-dir`, default `chat_attachments`),
one file per random-UUID `storage_key`, 25 MB streaming cap. **Bypasses central Assets entirely** —
own controller, own store, own DB table. No bytea in DB.

**Flow:** `POST /upload` (multipart) → `GET /download` (auth) or `GET /public-download?token=` →
`POST /public-link/revoke`. Bytes read fully into memory (`Files.readAllBytes`). Content sniffing +
HTML/JS/SVG blocklist + `nosniff` + disposition guard.

**DB model:** `chat_attachment_objects` (V10) + token lifecycle: `public_token_expires_at` (7-day TTL,
V76), `public_token_hash` (constant-time compare, V77). Linked to messages via
`chat_message_attachments` (V9/V14).

**⚠ Security note (V77):** the backfill set `public_token_hash = sha256(storage_key)` for pre-existing
rows — and `storage_key` is a non-secret UUID in the same table, so **pre-V77 attachments have a
forgeable/derivable public token**. Only rows uploaded after the random-token code are protected.
(Also flagged in `DATABASE_STRUCTURE_REPORT.md`.)

---

## 4. Domain blob handling (pointers, proxies, inline)

| Domain | What | Where bytes live | Bypass central Assets? |
|---|---|---|---|
| **Finance tax docs** | `finance_tax_documents.asset_id` → `"asset:$id"` (`FinanceTaxRepository.kt:636`) | **Central Assets** (#1) | ✅ No — correct integration |
| **CRM documents / e-sign** | `crm_documents` + signing tables (V33/V51) — scalar + jsonb only, `session_token_hash` | **Nowhere** — metadata only, no file bytes, no PDF rendering | n/a (no files) |
| **Creative assets** | `creative_uploaded_assets`/`creative_marketing_assets` (V42) — metadata records | **Inline `data:` URLs in `source_url` (DB)**, base64-decoded per request by `CreativeController.kt:121-146` | ⚠ Yes — ad-hoc inline-blob path |
| **Twilio recordings** | `twilio_call_logs.recording_url` (V58) | **Twilio** — proxied on demand via `TwilioCallLogService.kt:142`, never stored | n/a (proxy) |
| **Mailgun** | `mailgun_event_logs.payload_json` (V52); outbound attachments | inbound = JSON only; outbound = in-memory passthrough to Mailgun API | n/a (passthrough) |
| **Avatars / profile images** | `avatarUrl` string fields; `apps/*/public/avatars/*.svg` static seeds | **No upload pipeline** — URL strings + static demo SVGs | n/a (none) |

---

## 5. Contracts & frontend clients

- **Canonical types:** `libraries/contracts/assets/src/` — `asset-upload.ts`, `asset-record.ts`,
  `asset-delivery.ts`, `object-keys.ts`, `policy.ts` (types only).
- **⚠ Duplicated** byte-for-byte in `apps/app-shell-next/contracts/assets/src/` (drift risk).
- **No generated fetch client** — frontends hand-roll `fetch('/backend/assets/…')` and re-declare
  response interfaces locally (creative `assetStorage.ts`, finance `api.ts`). End-to-end type safety
  relies on hand-kept parity, not codegen.
- **Two upload patterns:** signed-URL intent (creative, finance) vs POST-multipart (chat).
- **Apps with no upload UI:** product, legal, project-management, customer-success, game, crm-tool
  (CRM docs are editor/e-sign flows, not uploads).

---

## 6. Config & env reference

All storage config is in `services/chat/chat-gateway/src/main/resources/application.yml`:

| Block | Lines | Env-var prefix | Backend |
|---|---|---|---|
| `assets.object-store` / `.upload-intent` / `.lifecycle-cleanup` | L346-366 | `ASSET_OBJECT_STORE_*`, `ASSET_PUBLIC_BASE_URL`, `ASSET_UPLOAD_INTENT_TTL_SECONDS`, `ASSET_*_RETENTION_DAYS` | R2/S3/local-dev |
| `service-artifacts.object-store` / `.retention` | L338-345 | `SERVICE_ARTIFACT_*` (disabled by default) | local-dir |
| `chat.attachments` | L335 | `CHAT_ATTACHMENT_STORAGE_DIR`, `CHAT_ATTACHMENT_PUBLIC_BASE_URL` | local fs |

Key defaults: asset provider `local-dev`; public base `https://assets.wa-aas.com`; signed-URL TTL
300s; upload-intent TTL 900s; quarantine retention 7d; archive retention 365d; artifact threshold
256KB; artifact retention 90d.

**CDN / DNS:** `assets.wa-aas.com` is the R2 public-bucket delivery domain. It is a **default value
only** — no in-repo DNS seed or Cloudflare tunnel ingress creates it (`apps/app-shell-next/db/postgres/
init/001_cloudflare_dns.sql` seeds only `yoursolarinfo.com`; `V99` is tenant custom domains + Mailgun,
unrelated). The real mapping lives in external R2/Cloudflare infra. Cloudflare scripts:
`package.json` `deploy:cloudflare` / `tunnel:cloudflare` → `apps/app-shell-next/platform-ops/scripts/deploy/`.

**Next image optimization:** only `apps/app-shell-next/src/app/next.config.ts` and
`apps/creative-app/src/app/next.config.ts` wire `remotePatterns` to the asset domain — chat/crm/finance
do not.

**⚠ Env-registry gap:** `launch/env/registry.mjs` (and `env/registry.mjs`) register
`ASSET_STORAGE_DATABASE_URL`, `CHAT_ATTACHMENT_*`, and `SERVICE_ARTIFACT_*` — but **not**
`ASSET_OBJECT_STORE_*` or `ASSET_PUBLIC_BASE_URL`. The production object-store credentials/bucket are
unregistered, so they aren't validated/provisioned by the env tooling.

---

## 7. Notable gaps (state of the system, for awareness)

These are observations the mapping surfaced — not all are defects, but they're what an implementer
should know:

- **Malware scanning is a no-op stub** (`NoOpAssetMalwareScanner`, `AssetUploadSafetyService.kt:16`).
- **Variant generation is metadata-only** — `AssetVariantGenerator` plans variant *rows* but never
  renders thumbnails/resizes or writes variant bytes.
- **No physical object deletion** — asset & retention "deletes" are soft (status flips); objects are
  never removed from the bucket/fs. No orphan GC.
- **Private serving buffers whole objects in memory** (`readBytes()`) — unsuitable for large
  video/archive kinds (caps to 500MB).
- **`local-dev` provider can't serve browser uploads** (`file://` targets), so local-dev asset upload
  is backend-only.
- **Service-artifact retention is recorded but never enforced** (no purge worker).
- **Artifact redaction only at the HTTP boundary** — internal pipeline writes are unredacted.
- **Chat attachments bypass central Assets** (separate fs store, own tokens; pre-V77 forgeable tokens).
- **Creative media uses inline `data:` URLs in the DB** rather than the asset store.
- **Asset contract duplicated** in two trees; **no generated client**; **two upload patterns**;
  **`ASSET_OBJECT_STORE_*` unregistered** in env tooling.

---

## 8. How this index was produced

Four parallel read-only audits mapped (1) the Assets subsystem, (2) Service Artifacts, (3) chat
attachments + all domain-specific blob handling, and (4) frontend uploads + static assets + config/env.
Every cited path was confirmed by direct file read or `grep`. Storage backends, the SigV4 signing,
the inline/external artifact branch, the env-registry gap, and the contract duplication were verified
against source.
