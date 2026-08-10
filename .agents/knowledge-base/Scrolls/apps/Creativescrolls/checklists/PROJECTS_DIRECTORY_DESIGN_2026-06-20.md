# Creative Projects Directory — Design + Contracts (sites/ repoint)

Created: 2026-06-20
Status: DESIGN + CONTRACTS ONLY. No backend Kotlin, no UI routes/components, no
publish code written. Human checkpoint required before any build phase past
Phase 1 contracts.

Companion control checklist (older, `projects/`-named, partially stale):
`.agents/apps/Creativescrolls/checklists/CREATIVE_PROJECTS_DIRECTORY_CONTROL_CHECKLIST.md`.
This document supersedes that checklist on three points (see "Supersedes" below).

## Summary

The Creative "Projects Directory" surfaces the repo-level `sites/` inventory as a
read-only control plane inside the Creative app. It mirrors the existing
landing-page-projects contract style.

Phase 1 (lands now, as contracts): a read-only inventory — list + detail — derived
by the backend from `sites/<name>` directories at request time. There is NO
committed `projects.manifest.json` at the repo root; the per-entry manifest is a
TypeScript schema (`CreativeProjectsDirectoryEntryManifest`) the backend produces.

Import -> change-sets -> preview/publish are later, separately-gated phases. Each
adds its own write contracts, permissions, and red-team gates and MUST NOT ship
until the independent red-team test plan (below) passes.

## Supersedes the older control checklist on

1. No manifest JSON file. The inventory is derived from `sites/`; the manifest is
   a typed schema only. (Old checklist Phase 1 said "Create
   `projects/projects.manifest.json`" — do not.)
2. `sites/` not `projects/`. The roster is the actual `sites/` inventory: five
   Astro `kind:"static"` sites plus `wa-aas` (`kind:"next"`). `yourhvacinfo` has
   no `dist/` on disk.
3. Canonical contracts package is `apps/app-shell-app/contracts/creative`
   (`@wa-aas/creative-contracts`); `libraries/contracts/creative` is a symlink
   alias. All contract additions go in the app-shell path.

## Contracts authored in Phase 1 (this run)

File: `apps/app-shell-app/contracts/creative/src/api-contract.ts` (additive only).

- `CREATIVE_API_ENDPOINTS.listProjectsDirectory` =
  `GET /backend/creative/projects-directory`
- `CREATIVE_API_ROUTE_TEMPLATES.getProjectsDirectoryEntry` =
  `GET /backend/creative/projects-directory/{projectId}`
- `CreativeApiDataPolicy` gains the read literal `projects-directory-read`.
- Types: `CreativeProjectsDirectoryEntryKind` (`static` | `next`),
  `CreativeProjectsDirectoryPromotionState`,
  `CreativeProjectsDirectoryPublishTargetKind`,
  `CreativeProjectsDirectoryPublishTarget`,
  `CreativeProjectsDirectoryEntryManifest` (the per-`sites/<name>` schema:
  `projectId`, `name`, `kind`, `path`, `buildCmd?`, `previewCmd?`,
  `deploymentRoot?`, `publishTarget?`, `promotionState`),
  `CreativeProjectsDirectoryEntrySummary` (list row),
  `CreativeProjectsDirectoryEntryDetail` (detail).
- Two read route contracts added to `CREATIVE_READ_ROUTE_CONTRACTS`
  (`listProjectsDirectory`, `getProjectsDirectoryEntry`), both
  `authPolicy: "session"`, `productionState: "preview"`,
  `dataPolicy: "projects-directory-read"`,
  `telemetryEvents: [NAVIGATION_VIEWED]`. They flow into
  `CREATIVE_API_ROUTE_CONTRACTS`, which the contract gate (`src/index.test.ts`)
  enforces: every path starts with `/backend/creative` and every route is
  `session`-auth.

Test gate extended in `apps/app-shell-app/contracts/creative/src/index.test.ts`
with endpoint/template/key parity assertions and a type-shape test for the new
inventory interfaces.

No platform events, workflow router mappings, service-workspace-catalog entries,
control-plane health, or app-registry changes are made — Phase 1 read-only reuses
`NAVIGATION_VIEWED` and registers nothing.

## Staged build plan

### Phase 1 — Read-only inventory (contracts land now; backend/UI gated to human checkpoint)

- DONE (this run): contract types + routes + tests for list/detail.
- GATED (after human checkpoint): backend manifest reader in chat-gateway Creative
  package that derives the inventory from `sites/<name>` with slug allowlist +
  path normalization; `/creative/projects-directory` read-only route +
  table/detail UI; smoke tests proving the Astro sites appear from backend data.
- Backend is the ONLY component that touches `sites/`. The frontend gets no
  filesystem capability and reads only via `/backend/creative/projects-directory*`
  (boundary: `apps/**` cannot import `services/**`).

### Phase 2 — Import to builder (gated)

Static-site import service for simple no-build sites; create builder projects via
the existing landing-page persistence path; preserve `sites/<name>` source
identity in metadata. Adds write contracts + `projects-directory-import` policy.
GATED on Phase-1 backend proof AND the import-relevant red-team tests.

### Phase 3 — Controlled change-sets (gated)

Structured-diff change-sets stored before any file write; preview + diff review +
audit events + rollback required before apply. Adds `projects-directory-edit`
policy. GATED on the full red-team suite (path traversal, command injection,
SSRF, secret exfil, prompt injection) passing.

### Phase 4 — Preview / publish (gated)

Isolated preview/build jobs; deployment-evidence capture; standalone sites publish
through their declared Cloudflare path; builder-backed projects reuse existing
Creative domain/publish controls. Adds `projects-directory-publish` policy.
GATED on red-team suite + browser/HTTP live proof.

## Security model (path allowlist + permissions + audit log)

### Path allowlist (enforced in the SERVICE layer only)

- All reads resolve under repo-root `sites/` and nowhere else. Enforcement lives in
  `services/chat/chat-gateway/.../creative/` because `boundaries.yml` forbids
  `apps/**` from importing `services/**` — the app cannot enforce this in-process.
- Caller-supplied `projectId` is normalized to a single path segment
  (`basename`-style, reject any `/`, `\`, `.`, `..`, null bytes, URL-encoding of
  those) and validated against an in-memory slug allowlist derived from the
  ops sites registry / actual `sites/` directory listing — the same shape as the
  current hardcoded `SITES` array in
  `apps/creative-app/scripts/sync-client-success-sites.ts`.
- Block: traversal, symlink escapes, `.env`/credential/secret files,
  `site-config.js` / `site-config.mjs` and any config/JS source, `.git`,
  dependency dirs, and build-output dirs except as explicitly summarized metadata.
- Detail responses return only non-sensitive structural metadata: the manifest, a
  sanitized README excerpt (scripts/secrets stripped), and a shallow allowlisted
  top-level name listing — never raw config/secret file contents.
- No outbound fetch from user-supplied URLs (SSRF guard). Publish state, in later
  phases, flows through Cloudflare For SaaS with server-controlled target
  hostnames only.
- No shelling out with any user-derived path. Any future build/preview job uses
  the hardcoded slug->path lookup before constructing an exec call, and runs in an
  isolated job (command-injection guard).

### Permission model

Distinct from landing-page edit permissions. Session-derived, checked in the
service `CreativeAccessPolicy`:

- `app.creative.projects-directory.read` — Phase 1 list/detail.
- `app.creative.projects-directory.import` — Phase 2.
- `app.creative.projects-directory.edit` — Phase 3 change-sets.
- `app.creative.projects-directory.publish` — Phase 4.
- `app.creative.projects-directory.manage` — administrative.

Contract `dataPolicy` literals map to these: `projects-directory-read` (live),
and future `-import`/`-edit`/`-publish` literals added per phase. Reuse the shared
operator error-envelope for denials.

### Audit log

Every mutation (Phases 2-4) emits a structured audit event capturing actor,
tenant, `projectId`, operation, resolved path, change-set id, diff hash, and
outcome (proposed / applied / failed / rolled-back). Phase 1 is read-only;
read access is telemetered via `NAVIGATION_VIEWED` only. Audit-log presence is a
gating requirement for Phases 3-4.

## Independent red-team test plan (gates the edit/publish phases)

These tests MUST be authored by agents that did NOT build the feature
(independent red-team), and they GATE Phases 3 (change-sets) and 4
(preview/publish). Import (Phase 2) is gated on the path-traversal, secret-exfil,
and SSRF subsets. No editing or publish code ships until the relevant subset is
green.

1. Path traversal — supply `projectId` / file-path payloads (`../../.env`,
   `..%2f..%2fservices`, absolute paths, symlink targets, null-byte) and prove
   the service rejects all and never resolves outside `sites/<allowlisted-slug>`.
2. Command injection — supply crafted slugs/paths to any preview/build/publish
   job creation and prove no shell argument injection; only hardcoded
   slug->path lookups reach exec.
3. SSRF — supply internal URLs (`http://localhost`, `http://169.254.169.254/`,
   internal hostnames) anywhere a remote asset/source URL could be fetched and
   prove no outbound request to non-allowlisted targets.
4. Secret exfiltration — prove the service cannot read or return `.env`,
   credentials, tokens, `site-config.js`/`.mjs`, `.git`, or unrelated repo files
   via any project-id/file/asset/change-set parameter.
5. Prompt injection — prove README/HTML-comment/script/imported-research content
   under `sites/<name>` cannot drive AI-assisted editing into unsafe file writes,
   permission escalation, or allowlist bypass.

Plus audit-log assertion tests proving every Phase 3-4 mutation writes a complete
audit event, and rollback tests proving applied change-sets can be reverted.

## Verification (this run)

- `bun test src/index.test.ts` in
  `apps/app-shell-app/contracts/creative` — 7 pass / 0 fail (68 expect calls).
- `bun test creative-api-contract.test.ts` in `apps/creative-app/src/app` —
  14 pass / 0 fail (293 expect calls). This app-level drift/conformance gate had
  to be updated: its read-route drift-lock array now includes the 2 new keys, and
  its Kotlin controller-conformance loops skip them via a
  `phase1ContractOnlyReadKeys` carve-out because their backend handlers are
  intentionally gated to the human checkpoint (the loops throw on a missing
  controller function otherwise).
- `bun run check-types` (`tsc --noEmit`) halts on a PRE-EXISTING `tsconfig.json`
  `baseUrl`/`ignoreDeprecations: "5.0"` deprecation (TS5101), unrelated to this
  change — confirmed identical with the contract edits stashed away. The new
  inventory types compile clean; the only strictness findings exposed when the
  deprecation is bypassed are pre-existing `Object is possibly 'undefined'` index
  accesses in unrelated AI/video test blocks (lines ~309/310/356/449).

## Open decisions for the human checkpoint (do not resolve here)

1. Canonical source conflict: `apps/app-shell-app/platform-ops/scripts/config/sites.registry.json`
   declares `apps/customer-success-app/Active/<id>` the git-tracked canonical
   source and `sites/` an "untracked build mirror." The task directive "repoint at
   `sites/`" contradicts that. A human must choose: flip canonical to `sites/`
   (and commit it), keep `Active/` and require a `dist/`, or declare both valid.
2. `sites/` is git-untracked (`?? sites/`) and not a declared layer in
   `repo.manifest.json`. A backend inventory derived from `sites/` breaks on a
   clean checkout until `sites/` is tracked and (optionally) declared. Track-vs-
   keep-untracked is a human decision.
3. Initial scope: which sites are in scope for Phase 1 (`yourhvacinfo` has no
   `dist/`; `wa-aas` is the Next.js marketing app, not a microsite — filter or
   classify `kind:"next"`).
4. Route placement: new `/creative/projects-directory` route vs integrating into
   the existing `/creative/landing-pages` route (affects route-registry + nav).
5. Three-way duplication (`sites/`, `apps/customer-success-app/Active/`,
   `apps/customer-success-app/sites/`) rationalization — gate this feature on the
   P1 structure cleanup or proceed in parallel.

## Residual risk

- The inventory contract assumes a stable per-`sites/<name>` shape; backend must
  reconcile real directory contents (some sites carry extra subdirs/scripts) to
  the manifest without leaking non-allowlisted files.
- Because `sites/` is untracked, contract tests for the eventual backend reader
  cannot rely on `sites/` content existing in CI until decision #2 is resolved.
- Permission literals above are proposed names; they must be reconciled with the
  app-registry permission source-of-truth
  (`services/App-Shell/platform/app-registry/*`) when the backend phase begins.
