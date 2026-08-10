---
status: active
source-report: .agents/reports/strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md
source-basename: ASSET_AND_BLOB_STORAGE_INDEX.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/ASSET_AND_BLOB_STORAGE_INDEX_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# ASSET_AND_BLOB_STORAGE_INDEX — execution checklist

Source report: `ASSET_AND_BLOB_STORAGE_INDEX.md` (`.agents/reports/strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Asset & Object-Blob Storage — Repo Index — sections: TL;DR — there are 4 storage paths, not 1; Quick "where is X" lookup; 1. Assets subsystem (the central object store); 2. Service Artifacts subsystem; 3. Chat attachments subsystem; 4. Domain blob handling (pointers, proxies, inline); 5. Contracts & frontend clients; 6. Config & env reference.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/asset-storage-implementation-checklist.md` — 151/177 done (85%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR — there are 4 storage paths, not 1

- [ ] Assess & close: The only S3/R2-capable store is **#1 (Assets)** — real AWS SigV4 signing, presigned PUT/GET/HEAD.
- [ ] Assess & close: **#2 and #3 each have their own separate local-dir backend** and do **not** share the asset bucket.
- [ ] Assess & close: Two upload mechanisms exist: **signed-URL intent→PUT→complete** (assets) vs **POST multipart**
- [ ] Assess & close: Public delivery CDN = **`https://assets.wa-aas.com`** — a default baked into config, but **not

### Phase 3 — 1. Assets subsystem (the central object store)

- [ ] Assess & close: `LocalAssetObjectStorageAdapter` (provider `local-dev`, L125-306) — writes under local dir
- [ ] Assess & close: `S3CompatibleAssetObjectStorageAdapter` (providers `r2`, `s3`, L308-420) — **real AWS SigV4**
- [ ] Assess & close: Provider selected by `AssetObjectStorageAdapterFactory` (L114-123). DB CHECK also permits
- [ ] Assess & close: `POST /backend/assets/upload-intents` → object key
- [ ] Assess & close: Client PUTs bytes to the signed URL.
- [ ] Assess & close: `POST /backend/assets/upload-intents/{id}/complete` → verifies byte-size, magic-byte MIME, image
- [ ] Assess & close: Lifecycle: `POST /backend/assets/{assetId}/lifecycle` (publish/archive/delete). Publish requires a
- [ ] Assess & close: Download: `GET /backend/assets/{assetId}/download` — **proxy-streams bytes through the gateway**

### Phase 4 — 5. Contracts & frontend clients

- [ ] Assess & close: **Canonical types:** `libraries/contracts/assets/src/` — `asset-upload.ts`, `asset-record.ts`,
- [ ] Assess & close: **⚠ Duplicated** byte-for-byte in `apps/app-shell-next/contracts/assets/src/` (drift risk).
- [ ] Assess & close: **No generated fetch client** — frontends hand-roll `fetch('/backend/assets/…')` and re-declare
- [ ] Assess & close: **Two upload patterns:** signed-URL intent (creative, finance) vs POST-multipart (chat).
- [ ] Assess & close: **Apps with no upload UI:** product, legal, project-management, customer-success, game, crm-tool

### Phase 5 — 7. Notable gaps (state of the system, for awareness)

- [ ] Assess & close: **Malware scanning is a no-op stub** (`NoOpAssetMalwareScanner`, `AssetUploadSafetyService.kt:16`).
- [ ] Assess & close: **Variant generation is metadata-only** — `AssetVariantGenerator` plans variant *rows* but never
- [ ] Assess & close: **No physical object deletion** — asset & retention "deletes" are soft (status flips); objects are
- [ ] Assess & close: **Private serving buffers whole objects in memory** (`readBytes()`) — unsuitable for large
- [ ] Assess & close: **`local-dev` provider can't serve browser uploads** (`file://` targets), so local-dev asset upload
- [ ] Assess & close: **Service-artifact retention is recorded but never enforced** (no purge worker).
- [ ] Assess & close: **Artifact redaction only at the HTTP boundary** — internal pipeline writes are unredacted.
- [ ] Assess & close: **Chat attachments bypass central Assets** (separate fs store, own tokens; pre-V77 forgeable tokens).

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
