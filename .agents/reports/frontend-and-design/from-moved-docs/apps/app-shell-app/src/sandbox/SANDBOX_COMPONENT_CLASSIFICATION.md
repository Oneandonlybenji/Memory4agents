# Sandbox Component Classification

Inventory date: 2026-06-13.

Scope: the original 42 `.tsx` files under
`apps/app-shell-app/src/sandbox/sandbox_components`. P2 renamed the old full-SPA
`Layout.tsx` to `SandboxSpaLayout.tsx`. P3 deleted the seven high-confidence
zero-import files. P4 added three workspace-ui compatibility shims, leaving 38
current `.tsx` files in the directory. P7 deleted four remaining low-confidence
demo/status candidates after route/import audit, leaving 34 current `.tsx`
files in the directory. The scan
covered App Shell, Creative, Tech, and same-repo source roots plus direct
relative references from the sandbox SPA.

## Summary

- The live CRM tab set and responsive/dashboard helpers remain sandbox-only UI.
- The full-SPA chrome remains isolated under `SandboxSpaLayout.tsx`.
- `MobileHeader.tsx` and `UserAvatar.tsx` remain workspace-ui compatibility
  shims.
- P4 added `FilterBar.tsx`, `GrowthMetrics.tsx`, and
  `TableWithPagination.tsx` as CRM compatibility shims for shared workspace-ui
  components that legacy tab-relative imports expect under `sandbox_components`.
- Seven files had no live importer and were deleted in P3.
- Four additional mobile/status files had no App Shell route/import evidence and
  were deleted in P7.
- Primitive duplicate migrations in P2: none. The live sandbox components
  already consume `@wa-aas/ui-kit/primitives` for shared primitives.

## Component Table

| File | Classification | Evidence | Action |
| --- | --- | --- | --- |
| `ActivityTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `AppSidebar.tsx` | Legacy full-SPA chrome | `SandboxSpaLayout.tsx` lazy import | Keep isolated; do not promote to kit. |
| `ChannelsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `CommLogTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `CompaniesTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `ContactsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `CreativesTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `DeviceInfoModal.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `DocumentsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `EnhancedModal.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `ExpenseTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `ExternalTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `FilterBar.tsx` | Workspace-ui shim | CRM tab relative imports | Keep as compatibility shim; re-exports `@wa-aas/workspace-ui/FilterBar`. |
| `GlobalSearch.tsx` | Sandbox-only tool UI | `DashboardPage.tsx` and shim exports in `src/sandbox_components/` | Keep isolated. |
| `GrowthMetrics.tsx` | Workspace-ui shim | CRM tab relative imports | Keep as compatibility shim; re-exports `@wa-aas/workspace-ui/GrowthMetrics`. |
| `IdleTracker.tsx` | Sandbox-only tool UI | `DashboardPage.tsx` and shim exports in `src/sandbox_components/` | Keep isolated. |
| `IncomeTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `InternalTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `IssuesTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `KeyboardShortcuts.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `Layout.tsx` | Renamed in P2 | Direct SPA import moved to `SandboxSpaLayout.tsx` | Removed as a duplicate filename; public `Layout.tsx` remains in `src/sandbox/src/sandbox_components/`. |
| `LeadsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `MatrixTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `MeetingsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `MiscModal.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `MobileChatDemo.tsx` | Deleted in P7 | No live App Shell route/import evidence; separate Tech copy remains | Removed from `sandbox_components/`. |
| `MobileChatInput.tsx` | Deleted in P7 | Only depended on by deleted `MobileChatDemo.tsx`; separate Tech copy remains | Removed from `sandbox_components/`. |
| `MobileHeader.tsx` | Workspace shim | `SandboxSpaLayout.tsx` | Keep isolated; re-exports `@wa-aas/workspace-ui/MobileHeader`. |
| `MobileNav.tsx` | Sandbox-only tool UI | `InboxPage.tsx` and shim exports in `src/sandbox_components/` | Keep isolated. |
| `OrdersTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `PartnerAgentChat.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `PixelTrackingExample.tsx` | Deleted in P3 | No live importer found | Removed from `sandbox_components/`. |
| `PostsTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `PreloadResources.tsx` | Sandbox-only runtime support | `src/sandbox/src/app/App.tsx` | Keep isolated. |
| `PropertiesTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `ResponsiveDataTable.tsx` | Sandbox-only tool UI | `ResponsiveDemoPage.tsx` and shim exports in `src/sandbox_components/` | Keep isolated; wraps kit table primitives. |
| `SandboxHeader.tsx` | Legacy full-SPA chrome | `SandboxSpaLayout.tsx` | Keep isolated; do not promote to kit. |
| `SandboxLoadingState.tsx` | Sandbox-only loading UI | Source-inspection tests | Keep isolated until all tests and routes move to workspace loading panels. |
| `SandboxSpaLayout.tsx` | Legacy full-SPA chrome | `src/sandbox/src/app/App.tsx` | Keep isolated; renamed from `Layout.tsx` to preserve one public `Layout.tsx`. |
| `SourcesTab.tsx` | Sandbox-only tool UI | `CRMFieldsPage.tsx` | Keep isolated; already uses kit primitives. |
| `SwipeableCard.tsx` | Sandbox-only mobile helper | `ResponsiveDataTable.tsx` | Keep isolated; wraps kit `Card`. |
| `TableWithPagination.tsx` | Workspace-ui shim | CRM tab relative imports | Keep as compatibility shim; re-exports `@wa-aas/workspace-ui/TableWithPagination`. |
| `SystemStatusBar.tsx` | Deleted in P7 | No live App Shell route/import evidence; workspace-ui and Tech copies remain separate | Removed from `sandbox_components/`. |
| `TokenUsageCard.tsx` | Deleted in P7 | No live App Shell route/import evidence; separate Tech copy remains | Removed from `sandbox_components/`. |
| `UserAvatar.tsx` | Workspace shim | `AppSidebar.tsx`, `MobileNav.tsx`, `SandboxHeader.tsx` | Keep isolated; re-exports `@wa-aas/workspace-ui/UserAvatar`. |
| `chat/ChatPreferenceControls.tsx` | Deleted in P3 | Current pages import `@wa-aas/workspace-ui/chat` instead | Removed from `sandbox_components/`. |

## P3 Deleted Files

P3 removed these high-confidence zero-import files after a broad source search:

- `DeviceInfoModal.tsx`
- `EnhancedModal.tsx`
- `KeyboardShortcuts.tsx`
- `MiscModal.tsx`
- `PartnerAgentChat.tsx`
- `PixelTrackingExample.tsx`
- `chat/ChatPreferenceControls.tsx`

## P7 Deleted Files

P7 removed the remaining low-confidence mobile/status candidates after a broad
source search found no live App Shell route/import evidence:

- `MobileChatDemo.tsx`
- `MobileChatInput.tsx`
- `SystemStatusBar.tsx`
- `TokenUsageCard.tsx`

## Remaining Follow-Up Candidates

None in `apps/app-shell-app/src/sandbox/sandbox_components/` from the P3/P7
tail audit. Future sandbox cleanup should target route/SPA extraction decisions,
not more unverified zero-import deletions from this directory.
