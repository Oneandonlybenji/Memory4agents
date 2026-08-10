# Starter Template Templates Report

- **Date:** 2026-06-27
- **Scope:** `sites/_starter-template/templates`
- **Method:** Static source inspection, registry parsing, package inventory, relative import resolution, stale-reference scans. No template builds were run because the moved template packages do not have local `node_modules`.
- **Status:** Source/static audit complete. Runtime/build proof remains open.

## Follow-On Artifacts

- **Strategy:** [`STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md`](STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md)
- **Checklist:** [`../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md`](../checklists/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_CHECKLIST_2026-06-27.md)

## Executive Summary

The starter-template folder is now structurally organized around slug folders. It contains 22 template packages:

| Lane | Source | Count | Shape |
| --- | ---: | ---: | --- |
| `astro/wa-aas/<slug>` | WA-AAS | 11 | Astro packages with `build`, `dev`, `preview`, `check-types` scripts |
| `astro/leadcarvan/solar` | Lead Caravan | 1 | Astro package, SSR-style config |
| `raw-vite/leadcarvan/<slug>` | Lead Caravan | 10 | Raw Vite/React Figma exports |

The registries exist and parse cleanly:

- `sites/_starter-template/templates/registry/templates.index.json`
- `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json`

All registry paths resolve to real folders. A static import resolver checked 76 relative `shared` / `design_system` references and found no missing targets. Stale-reference scans found no remaining `Integrated Factoring`, `integrated-factoring`, `Project - Integrated Factoring`, `sites/leadcarvan/templates`, or `sites/wa-aas/templates` references inside the starter-template tree.

## Inventory

### Registry Coverage

| Registry | Entries | Notes |
| --- | ---: | --- |
| `templates.index.json` | 22 | Consolidated variant index across Lead Caravan raw Vite, Lead Caravan Astro, and WA-AAS Astro |
| `leadcarvan.templates.manifest.json` | 11 | One Astro solar entry, ten raw Vite entries |
| `wa-aas.templates.manifest.json` | 11 | All entries point at `../astro/wa-aas/<slug>` |

### Template Folders

Lead Caravan Astro:

- `astro/leadcarvan/solar`

Lead Caravan raw Vite:

- `raw-vite/leadcarvan/cabinet-maker`
- `raw-vite/leadcarvan/digital-product`
- `raw-vite/leadcarvan/electrician`
- `raw-vite/leadcarvan/hvac`
- `raw-vite/leadcarvan/landscaping`
- `raw-vite/leadcarvan/ma-advisory`
- `raw-vite/leadcarvan/plumbing`
- `raw-vite/leadcarvan/real-estate`
- `raw-vite/leadcarvan/roofing`
- `raw-vite/leadcarvan/supplement`

WA-AAS Astro:

- `astro/wa-aas/cabinet-maker`
- `astro/wa-aas/digital-product`
- `astro/wa-aas/electrician`
- `astro/wa-aas/hvac`
- `astro/wa-aas/landscaping`
- `astro/wa-aas/ma-advisory`
- `astro/wa-aas/plumbing`
- `astro/wa-aas/real-estate`
- `astro/wa-aas/roofing`
- `astro/wa-aas/solar`
- `astro/wa-aas/supplement`

Shared assets:

- `shared/leadcarvan/style/creative-refresh.css`
- `shared/leadcarvan/style/template-token-aliases.css`
- `shared/leadcarvan/template-runtime.ts`
- `shared/wa-aas/creative-refresh.css`

## Findings

### 1. Lead Caravan solar has a route prefix mismatch

`astro/leadcarvan/solar/astro.config.mjs` is configured for singular `/template/solar`:

- `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:8`
- `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:10`
- `sites/_starter-template/templates/astro/leadcarvan/solar/astro.config.mjs:14`

The Lead Caravan registry and live niche metadata use plural `/templates/solar`:

- `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json:6`
- `sites/_starter-template/templates/registry/leadcarvan.templates.manifest.json:7`
- `sites/leadcarvan/src/data/niches.ts:73`
- `sites/leadcarvan/src/data/niches.ts:74`

**Risk:** if this Astro template is built and dropped behind `/templates/solar`, its built asset and link URLs can be prefixed for `/template/solar` instead.

**Recommendation:** align `astro/leadcarvan/solar` to `/templates/solar` unless the intended public URL is actually singular. If singular is intentional, update the Lead Caravan niche route and starter registry so the contract has one source of truth.

### 2. WA-AAS registry metadata conflicts with folder reality

`wa-aas.templates.manifest.json` says it is an Astro template registry and every `dir` points into `../astro/wa-aas/<slug>`, but ten non-solar entries still have `"astro": false`:

- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:2`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:15`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:19`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:23`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:27`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:31`
- `sites/_starter-template/templates/registry/wa-aas.templates.manifest.json:35`

The actual template folders all contain `astro.config.mjs` and Astro scripts. For example:

- `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/astro.config.mjs:12`
- `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/astro.config.mjs:14`
- `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/astro.config.mjs:15`

**Risk:** consumers of the registry can treat these as non-Astro or not-yet-converted templates even though the directory layout has already moved them into the Astro lane.

**Recommendation:** replace the boolean with clearer fields, for example `stack: "astro"` and `conversionStatus: "pending-proof"`, or set `astro: true` and keep `status: "pending"` to mean unverified.

### 3. Raw Lead Caravan packages all share the same package name

All ten `raw-vite/leadcarvan/<slug>/package.json` files use the Figma export placeholder package name:

- `sites/_starter-template/templates/raw-vite/leadcarvan/cabinet-maker/package.json:2`
- `sites/_starter-template/templates/raw-vite/leadcarvan/hvac/package.json:2`

**Risk:** package identity is ambiguous in logs, install output, automation, and any future workspace/package tooling.

**Recommendation:** rename them to slug-specific private package names, for example `@leadcaravan/raw-template-cabinet-maker`, `@leadcaravan/raw-template-hvac`, and so on.

### 4. Dependency lock state is inconsistent

Lockfiles are mixed:

- `astro/leadcarvan/solar` has `bun.lock`.
- 7 of 11 WA-AAS Astro templates have `bun.lock`.
- 4 WA-AAS Astro templates do not: `cabinet-maker`, `digital-product`, `hvac`, `supplement`.
- None of the 10 raw Vite Lead Caravan packages have a lockfile.

No starter-template package currently has local `node_modules`, so build and typecheck proof were not collected.

**Risk:** reproducibility varies by template. A future template build can drift by package manager resolution rather than source changes.

**Recommendation:** choose one policy: either commit lockfiles for every standalone template package, or remove per-template lockfiles and document a central install/build procedure. Do not leave the folder half locked.

### 5. Per-template metadata is uneven

Lead Caravan templates have `template.manifest.json` files:

- `astro/leadcarvan/solar/template.manifest.json`
- all ten `raw-vite/leadcarvan/<slug>/template.manifest.json`

WA-AAS Astro templates do not have per-template `template.manifest.json`; their metadata lives in the central registry and `src/data/templateConfig.ts`.

**Risk:** automation has to branch by source lane. A generic starter-template loader cannot rely on one metadata shape across all 22 templates.

**Recommendation:** either add a shared per-template metadata contract for WA-AAS templates or document that WA-AAS uses `src/data/templateConfig.ts` plus `registry/wa-aas.templates.manifest.json` as the canonical pair.

### 6. Templates remain repo-coupled through design-system imports

The relative imports now resolve in this checkout, but the starter-template packages still depend on repo-local design-system files. Examples:

- `sites/_starter-template/templates/raw-vite/leadcarvan/cabinet-maker/vite.config.ts:5`
- `sites/_starter-template/templates/raw-vite/leadcarvan/cabinet-maker/src/style/theme.css:1`
- `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/astro.config.mjs:5`

Shared starter CSS is centralized correctly:

- `sites/_starter-template/templates/astro/wa-aas/cabinet-maker/src/styles/index.css:4`

**Risk:** this is fine for in-repo source templates, but it is not a self-contained export format. If a folder is copied out of the repo or deployed as a standalone nginx root without bundling, design tokens and mirrored-component aliases can break.

**Recommendation:** keep these as in-repo source templates, or add an export/build step that vendors the token CSS and generated aliases into the copied template before handing it off as standalone.

### 7. Minor copy/documentation cleanup remains

The `supplement` slug is correct, but several human-facing copied Figma names still spell it as `Suppliment`. The WA-AAS solar README also does not include the same `Folder path:` breadcrumb line as the other README files.

**Risk:** low. This does not break routing, but it weakens polish and consistency.

**Recommendation:** normalize display copy to `Supplement` and add the missing folder-path breadcrumb to `astro/wa-aas/solar/README.md`.

## Proof Collected

Static checks run:

- Enumerated `sites/_starter-template/templates` directory structure.
- Parsed all three JSON registry files successfully.
- Verified every registry `path` / `dir` target exists.
- Inventoried all 22 `package.json` files.
- Counted route/page files per Astro template.
- Checked package-name uniqueness.
- Checked lockfile presence per template.
- Checked local dependency availability; no template package has `node_modules`.
- Resolved 76 relative `shared` / `design_system` references with TypeScript extension fallback; zero missing targets.
- Searched the starter-template tree for removed Integrated Factoring and old source-root names; zero matches.

## Open Proof Gaps

- No `bun install` was run inside starter-template packages.
- No `bun run build` or `bun run check-types` was run inside any starter-template package.
- No rendered-page browser pass was run.
- No deployed/live route proof was collected.

## Recommended Next Steps

1. Fix the Lead Caravan solar `base` / URL contract.
2. Normalize WA-AAS registry metadata so `astro` and `status` are not contradictory.
3. Rename raw Vite package names to slug-specific private names.
4. Decide and apply a lockfile policy.
5. Decide whether WA-AAS needs per-template manifests or documented central-registry-only metadata.
6. Add a build-proof checklist for a representative sample: one WA-AAS Astro template, Lead Caravan Astro solar, and one raw Vite Lead Caravan template.
