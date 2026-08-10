# Chat Gateway and Model Generator System Map

Date: 2026-05-25

## Summary

`services/chat/chat-gateway` is the active Micronaut/Kotlin backend runtime for chat-owned routes, provider bridges, service-run tool execution, notifications, attachments, Ably publishing, and chat-adjacent app runtime wiring. It includes `services/App-Shell/app-shell` as the `:app-shell` Gradle module for shared shell/session/control-plane surfaces.

`services/sandbox/model-management` is a separate sandbox Gradle/Kotlin generator workspace. It is not a runtime dependency of chat-gateway. Its current code can generate Airtable schema/client models, reduced used-field models, Kotlin models from TypeScript inventory, and backend CRUD scaffolding that targets chat-gateway.

Current coupling is partial:

- Chat-gateway has 23 checked-in Airtable CRM client model files under `chat.gateway.integrations.airtable.client.crm`.
- Chat-gateway does not currently have a committed `chat.gateway.generated` tree.
- The backend CRUD generator expects `services/sandbox/model-management/generator/src/main/kotlin/generated/models`, but that input tree is currently absent.
- `tools/model-inventory/out/inventory.json`, the default input for the TypeScript-inventory-to-Kotlin generator, is also absent.

## Boundary Map

| Area | Path | Owner/status from catalog | Role |
| --- | --- | --- | --- |
| Chat gateway | `services/chat/chat-gateway` | `messaging-team`, active service | Executable backend runtime for chat app behavior and transitional app wiring. |
| App shell backend | `services/App-Shell/app-shell` | `platform-backend`, transitional service | Shared auth/session/profile/admin/workflow/control-plane backend surfaces included as `:app-shell`. |
| Chat Node tools | `services/chat/{llm-plugin,communication-matrix,external-mcp-handler}` | `messaging-team`, transitional services | Node packages invoked through chat-gateway service-run routes; default mode is dry-run. |
| Model generation | `services/sandbox/model-management` | sandbox-owned workspace by path | Generator workspace and local viewer; not a runtime service boundary. |
| Model inventory tooling | `packages/tooling/model-inventory` | tooling package | Audit/inventory tooling. Its checked-in outputs do not include the default `tools/model-inventory/out/inventory.json` used by the Kotlin model generator. |

Boundary rules to preserve:

- Apps must not import services directly.
- Subapps must not import each other directly.
- Generated clients/contracts should be preferred over duplicated hand-written shapes.
- Chat-gateway-specific runtime code should stay in chat-gateway; app-shell shared surfaces should stay in app-shell.
- The sandbox model-management workspace should not become a runtime dependency of chat-gateway.

## Flow Map

```text
Airtable metadata/API
  -> :generator:createAirtableDataClasses
  -> generated Airtable schema/client sources
  -> checked-in chat.gateway.integrations.airtable.client.crm models
  -> chat.gateway.integrations.airtable.frontend repositories/read services

Used-field markdown + generated Airtable client root
  -> :generator:generateUsedFieldModels
  -> reduced JVM models and shared JS DTO interfaces
  -> currently no confirmed checked-in output path in chat-gateway from this pass

TypeScript model inventory JSON
  -> :generator:generateKotlinModelsFromTsInventory
  -> services/sandbox/model-management/generator/src/main/kotlin/generated/models
  -> :generator:generateBackendCrudFromGeneratedModels
  -> chat.gateway.generated.{domain}.{models,repositories,services,controllers}
  -> optional V#__generated_core_domains.sql migration

Chat frontend/backend facade
  -> /backend/chat/tools/*
  -> ChatToolRunController and ChatToolRunService
  -> ServicePackageExecutor
  -> chat-owned Node tool packages
  -> service-run records, artifact store, platform audit events
```

## Generator Task Inventory

| Task | Main class | Primary inputs | Intended outputs | Current state |
| --- | --- | --- | --- | --- |
| `createAirtableDataClasses` | `generator.schema.cli.CreateAirtableSchemasKt` | Airtable API key, selected bases, output/package args | Airtable field reference, domain models, client transport models, optional graph HTML | Requires live Airtable access and explicit credentials. Chat-gateway contains checked-in Airtable client models, but the exact regeneration command/provenance is not documented here. |
| `fetchAllAirtableRecords` | `generator.archive.cli.FetchAllAirtableRecordsKt` | Airtable record fetch options | Archived raw/paginated records and analysis artifacts | Archive helper only; no direct chat-gateway runtime dependency observed. |
| `generateUsedFieldModels` | `generator.usedfields.cli.GenerateUsedFieldModelsKt` | `airtable-data/_USED_FIELDS.md`, `generated-airtable/client`, table filter | JVM models under generator source and JS DTOs under shared source | Default input paths are absent in this checkout, so this path cannot be confirmed as currently usable without restoring inputs. |
| `generateKotlinModelsFromTsInventory` | `generator.tsinventory.cli.GenerateKotlinModelsFromTsInventoryKt` | `tools/model-inventory/out/inventory.json` | `generated.models` Kotlin sources plus warning/name-map reports | Default inventory file is absent. This blocks the backend CRUD path before chat-gateway output exists. |
| `generateBackendCrudFromGeneratedModels` | `generator.backendcrud.cli.GenerateBackendCrudFromGeneratedModelsKt` | `generated.models`, `core-domains-config.json`, chat-gateway root, included domains | `chat.gateway.generated` support/models/repositories/services/controllers, reports, optional Flyway migration | Code exists and targets chat-gateway, but no generated model root exists. No `chat.gateway.generated` output is currently committed. |

## Chat-Gateway Consumption Points

Current checked-in generated-looking runtime code is the Airtable CRM client package:

- `chat.gateway.integrations.airtable.client.crm.*` contains 23 model/client files.
- `AirtableFrontendModels.kt` imports `Inbox` from that package.
- `PostgresChatAppFrontendRepository.kt` imports `CommunicationMatrix` from that package.

The backend CRUD generator would produce a separate package family:

- `chat.gateway.generated.support.GeneratedCrudSupport.kt`
- `chat.gateway.generated.<domain>.models.*`
- `chat.gateway.generated.<domain>.repositories.*`
- `chat.gateway.generated.<domain>.services.*`
- `chat.gateway.generated.<domain>.controllers.*`
- Optional `V<version>__generated_core_domains.sql`

That package family is absent today. Static searches found no chat-gateway imports of `chat.gateway.generated` or `generated.models`.

## Expected vs Actual

| Expected artifact | Expected path | Actual status |
| --- | --- | --- |
| Airtable CRM client models | `chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm` | Present, 23 files. |
| Backend CRUD input models | `services/sandbox/model-management/generator/src/main/kotlin/generated/models` | Missing. |
| Backend CRUD generated chat-gateway code | `chat-gateway/src/main/kotlin/chat/gateway/generated` | Missing. |
| Backend CRUD generated migration | `chat-gateway/src/main/resources/db/migration/V*__generated_core_domains.sql` | Missing. |
| Airtable full schema migration | `chat-gateway/src/main/resources/db/migration/V40__create_airtable_full_schema.sql` | Present. |
| TypeScript inventory default input | `tools/model-inventory/out/inventory.json` | Missing. |
| Model-generation report outputs | `services/sandbox/model-management/generator/build/reports/...` | Only prior test report observed before dry-run attempts. |

## Verification Findings

Commands run:

- `bun run --cwd services/chat/chat-gateway check-types`
  - Result: success.
  - Duration: about 3 minutes 24 seconds.
  - Notes: Kotlin emitted existing unchecked-cast and annotation-target warnings in enrichment, Mailgun, and Pipedrive code.
- `./gradlew :generator:generateBackendCrudFromGeneratedModels -PappArgs="--dry-run"` from `services/sandbox/model-management`
  - Result: failed before planning.
  - Reason: `Backend CRUD config not found: services/sandbox/model-management/generator/src/main/resources/backendcrud/core-domains-config.json`.
  - Interpretation: the Gradle task sets `workingDir = rootDir.parentFile.parentFile`, which resolves to the repo `services` directory for this workspace, while the CLI defaults appear to assume repo-root-relative paths.
- Same backend CRUD dry-run with explicit absolute `--config-path`, `--model-root`, `--reports-dir`, and `--chat-gateway-root`
  - Result: failed after loading config.
  - Reason: generated model root was missing at `services/sandbox/model-management/generator/src/main/kotlin/generated/models`.
  - Interpretation: even after correcting path resolution, the backend CRUD generator has no input model tree to scan.

## Recommended Next Actions

1. Decide whether `generateBackendCrudFromGeneratedModels` is an active path or a parked experiment. If active, fix the Gradle task working directory or CLI default paths before asking engineers to run it.
2. Restore or generate the TypeScript model inventory input, then run `generateKotlinModelsFromTsInventory` to create `generated.models`.
3. Re-run backend CRUD generation in dry-run mode and review the planned `chat.gateway.generated` routes, auth policy, and migration before allowing writes.
4. Document the Airtable CRM client regeneration command and source snapshot. The checked-in files are consumed by chat-gateway, but their current provenance is not obvious from local docs.
5. Keep chat tool route contracts in `@wa-aas/chat-contracts` as planned by the accepted Node-tools ADR, instead of duplicating tool-run envelopes in frontend code.

## Open Questions

- Is backend CRUD generation intended to become production chat-gateway code, or should it remain a sandbox planning aid?
- Which process is supposed to create `tools/model-inventory/out/inventory.json`?
- Are the checked-in Airtable CRM client models generated from live Airtable metadata, a stored schema snapshot, or a local checked-in source pack?
- Should generated CRUD endpoints live under `/backend/generated/...` long term, or should each promoted domain own explicit route contracts before production exposure?
