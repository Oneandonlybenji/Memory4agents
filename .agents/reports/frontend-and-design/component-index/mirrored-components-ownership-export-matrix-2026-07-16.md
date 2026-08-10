# Mirrored Components Ownership and Export Matrix

> Baseline: 2026-07-16 · Source: `design_system/base/mirrored-components/tooling/generate-kit.mjs`

| Tier | Canonical source | Public export | Consumer wiring | Status |
|---|---|---|---|---|
| Primitives | `apps/app-shell-app/shell_components/` | `@wa-aas/ui-kit` / `@wa-aas/ui-kit/primitives` | Workspace package plus app TS paths | Active; generated mirror currently drifted |
| App Shell reusable | `apps/app-shell-app/platform/app-shell/src/components/` | Root barrel or namespaced deep path | Workspace package plus App Shell aliases | Active; generated mirror currently drifted |
| Workspace UI | `apps/app-shell-app/src/app/components/` | Root barrel/namespaced export | Host aliases required for coupled modules | Partial; ownership review required |
| Feature tier | Selected `apps/chat-app`, `apps/crm-app`, `apps/creative-app`, and related folders | `@wa-aas/ui-kit/features` | Consuming app must provide real host aliases/contracts | Partial; runtime proof required |
| Site templates | `sites/_starter-template/templates/**` | `@wa-aas/ui-kit/primitives` | `createUiKitViteAliases()` / `createUiKitAstroAliases()` | Wiring present in inspected templates |
| Compatibility | `apps/app-shell-app/platform/ui/` | `@wa-aas/ui` | Legacy consumers only | Must remain isolated and retire later |

## Consumer manifest baseline

The inspected app package manifests declare `@wa-aas/ui-kit: workspace:*` for the major app surfaces: App Shell, Chat, CRM, Customer Success, Finance, Game, Legal, Product, Project Management, Tech, and `/sites/wa-aas`.

## Current guard results

- Generator: 376 component files scanned; regenerated mirror changes tracked files.
- Ownership drift: 13 orphaned mirror files; strict mode reports 69 gaps.
- Component coverage: 57 public components registered; 5 root-barrel-only warnings remain non-blocking.
- Boundary enforcement: root `check:ui-boundaries` now invokes strict local checking; CI wiring is present through `check:ui-drift`, pending a green baseline.

## Required decisions

1. Remove or restore the 13 orphaned generated files.
2. Decide which of the 69 gaps are intentional support modules versus missing mirrored components.
3. Classify the 53 same-name implementation groups in `design_system/APP_COMPONENT_DUPLICATES.md`.
4. Add host-level smoke proof for every feature-tier consumer.

## Intentional local component variants

The strict drift guard explicitly records 24 app-local `.tsx` files as intentional local surfaces. They are route shells, app-specific tools, loading/error boundaries, chat-specific panels, or host-coupled CRM/creative interactions; they are not exported as reusable ui-kit components. The authoritative list is `INTENTIONAL_LOCAL_COMPONENTS` in `design_system/base/mirrored-components/tooling/check-drift.mjs`.

This list is a reviewed exception boundary: adding a new exception requires an ownership decision and matrix update.
