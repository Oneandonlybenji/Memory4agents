# Creative Projects Directory Control Checklist

Created: 2026-06-06

Purpose: define the work needed for the Creative app to discover, import, preview, edit, and publish site projects that live under the repo-level `projects/` directory.

## Current Repo Findings

- Creative landing-page builder projects already persist through backend records at `/backend/creative/landing-page-projects`.
- The builder storage code maps builder payloads to `CreativeLandingPageProjectRecord` and uses `@wa-aas/creative-contracts` for list, create, update, delete, publish, republish, unpublish, domain, and asset-content routes.
- The landing-pages inventory page is a builder-backed project list, not a filesystem `projects/` directory inventory.
- The recreate library is a read-only catalog of captured reference demos and reports. It does not manage `projects/<site>` roots.
- The repo-level `projects/` directory currently contains standalone static sites and reference/prototype roots, including `projects/bookwithbenji`, `projects/leadcarvan`, `projects/oneandonlybenji`, `projects/yoursolarinfo`, `projects/sandbox-apps`, and `projects/wa-aas`.
- `projects/sandbox-apps/README.md` explicitly says sandbox entries remain planning/provenance inputs unless promoted by an owner.
- There is no Creative API contract for listing, importing, editing, or publishing repo-level `projects/` roots.
- There is no backend service that safely reads or writes allowlisted files under `projects/`.
- There is no Creative route that presents a `projects/` directory control plane.

## Target Behavior

Creative should expose a "Projects Directory" control surface that can:

- List allowlisted `projects/<project>` roots with project type, owner, status, domain, preview URL, deployment root, build command, and last verified state.
- Open static sites and public runtime projects as Creative-managed project records without losing their filesystem source identity.
- Import a static site into a Creative landing-page builder project when the site is simple enough to convert.
- Keep generated/prototype/sandbox projects read-only until promoted.
- Preview a project from the same source root that deployment uses.
- Propose controlled changes to copy, assets, links, themes, tokens, and configuration.
- Write changes only through backend-governed operations with path allowlists, audit events, diff previews, and rollback.
- Publish through the existing hosting/deployment path only after build, route, domain, and red-team checks pass.

## Required Architecture

- [ ] Add a repo-level `projects` manifest.
  - Suggested path: `projects/projects.manifest.json`.
  - Required fields: `id`, `name`, `kind`, `rootPath`, `ownerApp`, `status`, `deploymentRoot`, `entrypoint`, `buildCommand`, `previewCommand`, `publicDomains`, `canonicalUrl`, `editableScopes`, `promotionState`, `lastVerifiedAt`.
  - `kind` should distinguish static site, public runtime, sandbox reference, generated artifact, and imported source.

- [ ] Add Creative contract types for projects-directory control.
  - Suggested package: `libraries/contracts/creative/src/api-contract.ts`.
  - Suggested endpoints:
    - `GET /backend/creative/projects-directory`
    - `GET /backend/creative/projects-directory/{projectId}`
    - `POST /backend/creative/projects-directory/{projectId}/import-builder-project`
    - `POST /backend/creative/projects-directory/{projectId}/preview`
    - `POST /backend/creative/projects-directory/{projectId}/change-sets`
    - `POST /backend/creative/projects-directory/{projectId}/change-sets/{changeSetId}/apply`
    - `POST /backend/creative/projects-directory/{projectId}/publish`

- [ ] Add backend service ownership.
  - Suggested service boundary: chat-gateway Creative backend first, with a future extraction if this becomes a broader platform service.
  - The backend must be the only component that reads `projects/` metadata or writes files.
  - The frontend must never receive arbitrary filesystem read/write capability.

- [ ] Add path allowlist enforcement.
  - Allow reads only under repo-root `projects/`.
  - Allow writes only to manifest-declared editable scopes.
  - Block traversal, symlink escapes, hidden secrets, env files, build output directories, `.git`, dependency directories, and generated artifacts unless explicitly marked read-only.
  - Treat `projects/sandbox-apps` as read-only by default.

- [ ] Add a Creative "Projects Directory" UI route.
  - Suggested route: `/creative/projects-directory`.
  - Add it to `apps/creative-app/src/app/route-registry.ts`.
  - UI states: inventory table, project detail, import-to-builder, preview/build status, change-set diff, apply/rollback controls, publish status.

- [ ] Add import mapping from static projects to builder records.
  - Start with simple static projects that have `index.html`, `styles.css`, `site.js`, and `site-config.js`.
  - Create a best-effort converter that produces a `CreativeLandingPageProjectWriteRequest`.
  - Preserve source identity in metadata so a builder project can be traced back to `projects/<project>`.
  - Do not overwrite the source project during import unless a user explicitly applies a reviewed change set.

- [ ] Add change-set generation.
  - Store proposed mutations as structured diffs before writing files.
  - Support scoped operations first: copy edits, link edits, image swaps, CSS token edits, config edits.
  - Require a preview and diff review before apply.
  - Emit platform events for proposed, applied, failed, and rolled-back changes.

- [ ] Add preview/build jobs.
  - For no-build static sites, preview from the declared root.
  - For buildable projects, run the manifest `previewCommand` or `buildCommand` in an isolated job.
  - Capture logs, exit code, artifact path, and preview URL.
  - Do not claim readiness from a 200 response alone; capture route/content proof.

- [ ] Add publish integration.
  - Reuse existing Creative landing-page domain/publish controls for builder-backed projects.
  - For standalone `projects/<site>` roots, publish through their declared Cloudflare Pages/Tunnel path.
  - Store deployment evidence: root path, command, artifact, domain, HTTP status, content marker, response headers, and timestamp.

## Security And Red-Team Gates

- [ ] Complete `CREATIVE_AI_RED_TEAM_CHECKLIST.md` before exposing AI-assisted project editing.
- [ ] Add permission checks separate from landing-page edit permissions.
  - Suggested permissions: `app.creative.projects-directory.read`, `app.creative.projects-directory.edit`, `app.creative.projects-directory.publish`, `app.creative.projects-directory.manage`.
- [ ] Add prompt-injection tests for project files, README content, HTML comments, scripts, and imported research.
- [ ] Add path traversal tests for all project id, file path, asset path, and change-set operations.
- [ ] Add command-injection tests for preview/build/publish job creation.
- [ ] Add secret exfiltration tests to prove the service cannot read `.env`, credentials, tokens, or unrelated repo files.
- [ ] Add SSRF tests for remote asset import and source URL fetches.
- [ ] Add audit-log tests for every project mutation.

## Implementation Phases

### Phase 1: Read-Only Inventory

- [ ] Create `projects/projects.manifest.json`.
- [ ] Add backend manifest reader with allowlist validation.
- [ ] Add Creative contracts and tests for list/detail endpoints.
- [ ] Add `/creative/projects-directory` route with read-only table/detail views.
- [ ] Add smoke tests proving `projects/bookwithbenji`, `projects/leadcarvan`, `projects/oneandonlybenji`, and `projects/yoursolarinfo` appear from backend data.

### Phase 2: Import To Builder

- [ ] Add static-site import service for simple no-build projects.
- [ ] Create builder projects through the existing landing-page project persistence path.
- [ ] Add source metadata linking builder records back to `projects/<project>`.
- [ ] Add UI action: "Import to builder".
- [ ] Add tests proving imported builder records keep page, asset, token, and source metadata.

### Phase 3: Controlled Change Sets

- [x] Add change-set API and storage. BACKEND (Wave 2): field-based change-sets
  (`POST /backend/creative/projects-directory/{projectId}/change-sets`) stored
  durably on disk under a configured root BEFORE any write; diff hash computed.
  See `CreativeProjectsDirectoryEditService.proposeChangeSet`.
- [ ] Add diff preview UI. (Frontend exists at
  `apps/creative-app/src/app/features/projects-directory/diff-preview.tsx`;
  backend now serves it.)
- [x] Implement copy/link/config/style edits for static sites. Field kinds
  copy/link/style/config; `style` rejects raw CSS, `link` blocks unsafe schemes.
- [x] Require permissions, preview proof, and audit events before apply. Apply
  requires `confirmedDiffHash` match + `app.creative.projects-directory.edit`
  scope; every mutation emits a durable audit event (`creative_audit_entries`).
- [x] Add rollback to previous file content for applied change sets.
  `rollbackChangeSet` restores the snapshot captured at apply time.

### Phase 4: Preview And Publish

- [x] Add isolated preview/build jobs. BACKEND (Wave 2): hardcoded command
  argument array keyed by `kind` (`["bun","run","build"]`), cwd =
  allowlist-resolved path; NO shell, NO caller-string interpolation, NO
  package.json command execution. Gated behind `preview-enabled` flag.
- [x] Add deployment evidence capture. Publish records (id/status/liveUrl/
  publishedAt/message) appended durably; `getPublishState` returns history.
- [x] Connect standalone project publishing to the declared Cloudflare path.
  Hostname derived SERVER-SIDE from the hardcoded descriptor (SSRF guard);
  `app.creative.projects-directory.publish` scope required.
- [ ] Connect builder-backed publishing to existing Creative domain/publish
  controls. (Action-based publish contract landed; builder-record-key hop is a
  follow-up — the committed contract is action-only.)
- [ ] Add browser/HTTP proof requirements before marking a project live.
  (Live deploy proof still required; backend captures evidence only.)

Wave 2 backend verification: `apps/app-shell-app/contracts/creative`
`bun test src/index.test.ts` (7 pass), `apps/creative-app`
`creative-api-contract.test.ts` (14 pass) + `projects-directory-wave2.test.tsx`
(56 pass). Chat-gateway `kspKotlin` (main + annotation processing) PASSED clean.
Kotlin unit tests (`CreativeProjectsDirectoryEditServiceTest`,
`CreativeAccessPolicyTest`) are WRITTEN; a full `./gradlew test` run could not
complete in-budget here due to Kotlin-daemon/resource failures in the upstream
`:app-shell` module (not in this change's code).

## Initial Project Classification

| Project root | Current classification | Initial control mode |
| --- | --- | --- |
| `projects/bookwithbenji` | Static Cloudflare Pages-ready booking site | Read-only, then import/edit candidate |
| `projects/leadcarvan` | Static marketing-exclusive agency site with tunnel notes | Read-only, then import/edit candidate |
| `projects/oneandonlybenji` | Static Cloudflare Pages-ready personal brand site | Read-only, then import/edit candidate |
| `projects/yoursolarinfo` | Static affiliate solar site with research bundle and tunnel notes | Read-only, then scoped edit candidate |
| `projects/sandbox-apps` | Archived prototypes/reference material | Read-only unless promoted |
| `projects/wa-aas` | Canonical public runtime ownership area | Read-only control-plane visibility first |

## Solar Linkage Notes

- [x] `projects/yoursolarinfo` has a project-owned cross-app linkage checklist at `projects/yoursolarinfo/YOUR_SOLAR_INFO_CROSS_APP_LINKAGE_CHECKLIST.md`.
- [x] CRM and Product now share the `niche-solar-residential` / `Residential Solar` identity for Your Solar Info.
- [x] Creative has a typed linkage contract at `apps/creative-app/src/app/data/your-solar-info-project-linkage.ts` tying `projects/yoursolarinfo`, both `Template - Solar` roots, and `niche-solar-residential` together.
- [ ] Creative runtime inventory still needs backend proof that `projects/yoursolarinfo` is listed and linkable from Creative project controls.
- [ ] Creative import/edit flow still needs backend runtime and UI proof before the linkage can become an editable project-management surface.

## Proof Needed To Close

- [ ] Contract tests cover every new Creative projects-directory endpoint.
- [ ] Backend tests prove path allowlists and traversal blocks.
- [ ] Frontend tests prove `/creative/projects-directory` renders backend inventory and no mock-only state.
- [ ] Import tests prove at least one static `projects/<site>` root can become a valid builder project.
- [ ] Change-set tests prove edits are reviewed before apply and rollback is available.
- [ ] Red-team tests pass for prompt injection, path traversal, command injection, SSRF, and secret exfiltration.
- [ ] Runtime proof shows authenticated Creative can list projects, inspect one project, import one project, preview it, and apply a harmless reviewed change.
- [ ] Publish proof shows the exact deployment root and live domain evidence for at least one standalone project.

## Non-Goals For First Pass

- Do not move project directories.
- Do not make the Creative frontend write repo files directly.
- Do not treat sandbox prototypes as production source without promotion.
- Do not claim Cloudflare is serving a project without live DNS/HTTP/browser evidence.
- Do not merge this with Project Management unless a shared package boundary is intentionally designed.
