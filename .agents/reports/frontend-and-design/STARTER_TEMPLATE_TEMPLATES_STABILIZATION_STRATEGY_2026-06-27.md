# Starter Template Templates Stabilization Strategy

- **Date:** 2026-06-27
- **Source report:** [`STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md`](STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md)
- **Checklist:** [`../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md`](../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md)
- **Scope:** `sites/_starter-template/templates`
- **Goal:** turn the moved starter-template tree into a stable, slug-driven template catalog with clear metadata, reproducible installs, and a proof path from source inspection to build and browser validation.

## Operating Decision

Treat `sites/_starter-template/templates` as an in-repo source catalog first, not as a ready-to-copy standalone export format. The current templates intentionally rely on repo-local `design_system` and `shared` imports that resolve in this checkout. A template becomes exportable only after a build or export step vendors the design tokens and any generated aliases it needs.

This avoids two bad outcomes:

- treating source templates as standalone deliverables before their cross-repo imports are bundled; and
- over-converting raw Vite/Figma exports before the catalog contract is stable.

## Target State

The starter-template catalog should have one consistent contract:

| Concern | Target |
| --- | --- |
| Folder identity | Slug folders only: `<stack>/<source>/<slug>` |
| Public URL contract | `/templates/<slug>` unless a specific site intentionally declares another prefix |
| Registry identity | Registries point to real folders and use the same status vocabulary across sources |
| Package identity | Every package has a unique private package name |
| Metadata identity | Every template has a package-local `template.manifest.json` with slug, source, stack, public path, package name, and proof status |
| Dependency policy | Per-template lockfiles are not committed; source proofs install with `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save` |
| Proof | Static checks first, then install/build/typecheck, then rendered/browser proof |

## Sequence

### Phase 0 — Contract Alignment

Fix the mismatches that can mislead automation or build output.

1. **Normalize Lead Caravan solar URL/base.**
   - Preferred default: change `astro/leadcarvan/solar` from `/template/solar` to `/templates/solar`.
   - Rationale: Lead Caravan niche metadata and the starter registry already use `/templates/solar`.
   - Alternative: if singular `/template/solar` is intentional, update the Lead Caravan niche metadata and registry to match it.

2. **Clarify WA-AAS registry status fields.**
   - Replace ambiguous `astro: false` on folders that live under `astro/wa-aas`.
   - Recommended shape: `stack: "astro"` and `proofStatus: "pending-build"` / `"reference-verified"`.
   - Keep proof status separate from stack identity.

3. **Give raw Vite templates unique package names.**
   - Example: `@leadcaravan/raw-template-cabinet-maker`.
   - Keep them `private: true`.
   - This makes logs, package scans, and future automation unambiguous.

4. **Use one lockfile policy.**
   - Chosen policy: no committed per-template lockfiles for the source catalog.
   - Source proof runs install dependencies with `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save`.
   - Standalone exports can add their own lockfile only as part of the export artifact, not the in-repo source catalog.

5. **Use one metadata contract.**
   - Every package has a `template.manifest.json`.
   - The source registries remain the catalog index, while the package-local manifest gives a generic picker/exporter a stable per-template contract.
   - Required fields: `templateId`, `slug`, `source`, `stack`, `publicPath`, `packageName`, `proofStatus`, and `metadataSource`.

### Phase 1 — Catalog Guardrails

Add repeatable static validation before spending time on full builds.

Recommended checks:

- all registry JSON files parse;
- every registry path resolves;
- all slug folders match the registry slug;
- no old source roots or removed project names appear in starter templates;
- every package name is unique;
- every Astro config `base` matches registry URL policy;
- lockfile policy is followed consistently;
- all relative `shared` and `design_system` imports resolve.

These checks can start as a small script under `sites/_starter-template/templates/registry` or a repo-owned script lane, then later be wired into root validation once stable.

### Phase 2 — Build Proof

Run representative builds before attempting all-template builds:

1. **Lead Caravan Astro:** `astro/leadcarvan/solar`.
2. **WA-AAS Astro reference:** `astro/wa-aas/solar`.
3. **One WA-AAS non-reference Astro template:** choose a non-solar slug after registry metadata is corrected.
4. **One raw Vite Lead Caravan template:** choose `raw-vite/leadcarvan/cabinet-maker` or another small representative.

Each proof run should record:

- install command;
- build command;
- check-types command where available;
- output directory;
- whether asset paths are correct under the configured base;
- any dependency/install blockers.

Only after the sample set passes should the work widen to all 22 packages.

### Phase 3 — Export/Standalone Decision

Decide whether these templates are only in-repo starters or also standalone handoff bundles.

If they are in-repo starters:

- keep repo-relative `design_system` imports;
- document that builds must run from this checkout;
- guard the import paths with static validation.

If they are standalone handoff bundles:

- add an export step that copies a template to a temporary output folder;
- vendors token CSS and shared CSS into that output;
- rewrites aliases/imports away from repo-relative paths;
- builds from the exported folder as proof.

Do not mix these models silently.

### Phase 4 — Full Catalog Proof

Once contracts, metadata, dependencies, and export policy are stable:

- install/build/check each Astro template;
- install/build each raw Vite template;
- run a basic rendered-page smoke check for representative routes;
- update registry proof status from `pending-build` to `source-and-build-verified` only after a passing build;
- keep browser/live proof as a separate status field if needed.

## Recommended Priority

| Priority | Work | Why |
| --- | --- | --- |
| P0 | Lead Caravan solar base, WA-AAS registry metadata, unique raw package names | Prevents wrong routes and ambiguous automation |
| P1 | Lockfile policy and metadata contract | Prevents drift and source-specific branching |
| P1 | Static validation script/check | Keeps the move from regressing |
| P2 | Representative build proof | Converts source confidence into build confidence |
| P3 | Export/standalone decision | Needed before treating templates as client-ready bundles |
| P3 | Full 22-template proof | Expensive; do after contracts are stable |

## Stop Conditions

Stop and document the blocker if:

- dependency install requires network access or credentials not available in the current environment;
- build output contradicts the intended public URL/base contract;
- a template cannot build without changing shared design-system assumptions;
- registry metadata cannot represent both raw Vite and Astro templates clearly.

## Success Definition

This work is complete when:

- the catalog is slug-only and registry-driven;
- route/base contracts match registry and site metadata;
- package names are unique;
- dependency policy is uniform;
- metadata contract is documented or normalized;
- static validation can be rerun;
- representative build proof exists; and
- remaining all-template/browser/live proof gaps are explicit rather than implied.
