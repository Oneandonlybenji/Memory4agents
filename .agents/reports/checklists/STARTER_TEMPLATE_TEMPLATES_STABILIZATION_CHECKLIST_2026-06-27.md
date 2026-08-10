# Starter Template Templates Stabilization Checklist

- **Date:** 2026-06-27
- **Source report:** [`../frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md`](../frontend-and-design/STARTER_TEMPLATE_TEMPLATES_REPORT_2026-06-27.md)
- **Strategy:** [`../frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md`](../frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md)
- **Scope:** `sites/_starter-template/templates`
- **Status language:** `Open`, `Partial`, `Blocked`, `Complete`

## P0 — Contract Correctness

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Complete | Normalize Lead Caravan solar URL/base contract | Sites / Lead Caravan | `astro/leadcarvan/solar/astro.config.mjs`, `registry/leadcarvan.templates.manifest.json`, and `sites/leadcarvan/src/data/niches.ts` agree on `/templates/solar` or a deliberately documented alternative | Source diff plus `bun run build` in `sites/leadcarvan`; template build proof remains separate |
| Complete | Clarify WA-AAS registry stack/proof metadata | Sites / WA-AAS templates | Registry no longer says `astro: false` for folders under `astro/wa-aas`; stack identity and proof status are separate fields | `node sites/_starter-template/templates/registry/validate-starter-templates.mjs` |
| Complete | Rename raw Lead Caravan package names | Sites / Lead Caravan raw templates | All 10 raw Vite packages have unique private names, e.g. `@leadcaravan/raw-template-<slug>` | Validator package-name uniqueness scan: 22 package names |
| Complete | Normalize `Supplement` display copy | Content / templates | Human-facing `Suppliment` copied labels are corrected where they are not part of immutable upstream source identifiers | Stale-reference text scan with dependency/build output excluded |
| Complete | Add missing WA-AAS solar README folder breadcrumb | Docs / templates | `astro/wa-aas/solar/README.md` includes the same `Folder path:` breadcrumb pattern as peer READMEs | Source diff and validator path checks |

## P1 — Catalog Policy

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Complete | Decide lockfile policy | Sites / build tooling | Written decision says either every standalone template keeps a lockfile or none do; current mixed state is resolved | `templates/registry/template-catalog-policy.md`; strategy update |
| Complete | Apply lockfile policy across all 22 packages | Sites / build tooling | Inventory shows every package complies with the chosen policy | `find ... -name bun.lock` returns no source lockfiles |
| Complete | Decide metadata contract | Sites / template catalog | Written decision chooses shared per-template manifests or documented source-specific metadata pairs | Policy doc and strategy update |
| Complete | Apply metadata contract | Sites / template catalog | Generic discovery can identify slug, source, stack, public path, package name, and proof status for all 22 templates | 22 `template.manifest.json` files; validator passes |
| Complete | Decide source-vs-export model | Sites / template catalog | Written decision states whether templates are in-repo source only or standalone export bundles | Policy doc and strategy: in-repo source catalog first |

## P1 — Static Guardrails

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Complete | Add starter-template registry validator | Tooling / frontend-and-design | Validator parses all registries and confirms every `path` / `dir` exists | `node sites/_starter-template/templates/registry/validate-starter-templates.mjs` |
| Complete | Validate slug-folder contract | Tooling / frontend-and-design | Validator confirms registry slug matches final folder slug for every entry | Validator passes |
| Complete | Validate unique package names | Tooling / frontend-and-design | Validator fails on duplicate package names | Validator passes: 22 package names |
| Complete | Validate Astro base policy | Tooling / frontend-and-design | Validator checks Astro `base` against `/templates/<slug>` or an explicit exception list | Validator passes |
| Complete | Validate relative imports | Tooling / frontend-and-design | Validator resolves relative `shared` / `design_system` imports with TS extension fallback | Validator passes: 76 relative imports checked |
| Complete | Validate stale references stay gone | Tooling / frontend-and-design | Validator/search returns zero hits for Integrated Factoring and old template roots | Stale-reference scan returns no source hits |

## P2 — Representative Build Proof

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Complete | Build Lead Caravan Astro solar template | Sites / Lead Caravan | Install succeeds, `bun run build` succeeds, output base matches chosen public path | Proof log below |
| Complete | Build WA-AAS Astro solar reference template | Sites / WA-AAS templates | Install succeeds, `bun run build` succeeds, route/assets honor `/templates/solar` | Proof log below |
| Complete | Build one WA-AAS non-reference Astro template | Sites / WA-AAS templates | One non-solar Astro template installs and builds after registry metadata is corrected | Proof log below |
| Complete | Build one raw Vite Lead Caravan template | Sites / Lead Caravan raw templates | One raw Vite template installs and `bun run build` succeeds | Proof log below |
| Complete | Record proof artifact for each representative build | Evidence / frontend-and-design | Build commands, output directory, blocker status, and route/base notes are recorded | Checklist proof log below |

## P3 — Full Catalog Proof

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Partial | Build/check all WA-AAS Astro templates | Sites / WA-AAS templates | All 11 packages install and build; `check-types` runs where available | 2 of 11 proven: `solar`, `cabinet-maker` |
| Complete | Build Lead Caravan Astro solar | Sites / Lead Caravan | Astro solar package has current build proof after URL/base normalization | Proof log below |
| Partial | Build all raw Vite Lead Caravan templates | Sites / Lead Caravan raw templates | All 10 raw Vite packages install and build | 1 of 10 proven: `cabinet-maker` |
| Open | Run rendered smoke checks on representative outputs | QA / frontend-and-design | At least one page per stack renders with assets/styles present | Browser or static server proof |
| Open | Update registry proof statuses | Sites / template catalog | Registry status reflects actual source/build/browser proof collected | Source diff plus evidence links |

## P3 — Export/Standalone Readiness

| Status | Item | Owner lane | Acceptance criteria | Proof lane |
| --- | --- | --- | --- | --- |
| Complete | Define export contract if standalone handoff is required | Sites / template catalog | Contract lists what is copied, what is vendored, and which imports are rewritten | `templates/registry/template-catalog-policy.md` |
| Open | Prototype one exported standalone bundle | Sites / template catalog | One template builds from outside the repo-relative source path | Export/build logs |
| Complete | Decide whether cross-repo design-system imports are acceptable in source templates | Design system / sites | Decision is documented and reflected in validator exceptions or export rewrite rules | Policy doc; validator resolves repo-relative imports |

## Proof Log

Run from the repo root unless a package path is listed.

| Scope | Command | Result |
| --- | --- | --- |
| Static catalog | `node sites/_starter-template/templates/registry/validate-starter-templates.mjs` | Passed: 22 registry entries, 22 package names, 76 relative imports checked |
| Lockfile policy | `find sites/_starter-template/templates -path '*/node_modules' -prune -o -path '*/dist' -prune -o -name 'bun.lock' -print` | Passed: no source lockfiles printed |
| Stale references | `rg -n "Suppliment\|suppliment\|Integrated Factoring\|integrated-factoring\|Project - Integrated Factoring\|sites/leadcarvan/templates\|sites/wa-aas/templates\|templates/Template -\|templates/Project -" sites/_starter-template/templates --glob '!**/node_modules/**' --glob '!**/dist/**' --glob '!**/.astro/**' --glob '!**/registry/validate-starter-templates.mjs'` | Passed: no source hits |
| Lead Caravan site | `bun run build` in `sites/leadcarvan` | Passed: 82 pages generated, including `/templates/solar.html` |
| Lead Caravan Astro solar | `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save`; `bun run build`; `bun run check-types` in `templates/astro/leadcarvan/solar` | Passed: build complete, check-types 0 errors |
| WA-AAS Astro solar | `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save`; `bun run build`; `bun run check-types` in `templates/astro/wa-aas/solar` | Passed: 6 pages built, check-types 0 errors |
| WA-AAS Astro cabinet-maker | `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save`; `bun run build`; `bun run check-types` in `templates/astro/wa-aas/cabinet-maker` | Passed: 7 pages built, check-types 0 errors |
| Raw Vite cabinet-maker | `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save`; `bun run build` in `templates/raw-vite/leadcarvan/cabinet-maker` | Passed: `dist/index.html`, CSS, and JS emitted; chunk-size warning only |

## Current Static Baseline

These were already proven by the source report and should remain true after changes:

- 22 template packages exist under slug folders.
- All three registry JSON files parse.
- Every registry path resolves.
- 76 relative `shared` / `design_system` references resolve.
- No Integrated Factoring references remain in the starter-template tree.
- No old `sites/leadcarvan/templates` or `sites/wa-aas/templates` references remain in the starter-template tree.

## Suggested Verification Commands

Run from repo root unless noted.

```bash
node sites/_starter-template/templates/registry/validate-starter-templates.mjs
```

```bash
rg -n "Suppliment|suppliment|Integrated Factoring|integrated-factoring|Project - Integrated Factoring|sites/leadcarvan/templates|sites/wa-aas/templates|templates/Template -|templates/Project -" sites/_starter-template/templates --glob '!**/node_modules/**' --glob '!**/dist/**' --glob '!**/.astro/**' --glob '!**/registry/validate-starter-templates.mjs'
```

```bash
find sites/_starter-template/templates -path '*/node_modules' -prune -o -path '*/dist' -prune -o -name 'bun.lock' -print
```

Build commands should be run from the individual template folder:

```bash
BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun install --no-save
bun run build
bun run check-types
```
