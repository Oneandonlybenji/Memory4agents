# WA-AAS — Modals, Panels & Pop-ups Index

> Index of every overlay-class UI component in the monorepo: modals, dialogs, sheets,
> drawers, panels, popovers, tooltips, toasts/notifications, menus, command palettes,
> and custom overlays. Generated from a read-only sweep of `libraries/`, `apps/**`, and
> `design_system/`. No files were modified.
>
> **Dedup policy:** each component is listed once at its canonical source. Vendored
> copies in app-local `platform/` mirrors and standalone sub-projects are summarized in
> the [Vendored / Mirrored](#vendored--mirrored-primitive-sets-not-canonical) section,
> not re-enumerated.

## How to read this

- **Reusable primitives** live in `libraries/platform/ui`, `app-shell`, `workspace-ui`,
  and `public-ui` — build new overlays on these, don't hand-roll.
- **Feature instances** live under `apps/**` — most wrap the shared `@wa-aas/ui` Dialog /
  Sheet / Drawer / Popover primitives; a handful are custom (noted inline).
- Every `@wa-aas/ui` primitive is a Radix / vaul / cmdk / sonner wrapper with
  `data-slot` attributes.

---

## 1. `@wa-aas/ui` — shared primitive library

Canonical source: `libraries/platform/ui/src/`. Consumed everywhere.

| Component(s) | File | Category | Built on |
|---|---|---|---|
| `Dialog*` (Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description) | `dialog.tsx` | Dialog | `@radix-ui/react-dialog` |
| `Modal` | `modal.tsx` | Modal | Radix Dialog; props `open/onClose/title/subtitle/size` |
| `CustomModal` | `custom-modal.tsx` | Modal | Radix Dialog; configurable header/close/overlay |
| `AlertDialog*` (+ Action, Cancel) | `alert-dialog.tsx` | Dialog (destructive confirm) | `@radix-ui/react-alert-dialog` |
| `Sheet*` (Content takes `side`) | `sheet.tsx` | Sheet / side panel | Radix Dialog restyled |
| `Drawer*` | `drawer.tsx` | Drawer | `vaul` |
| `Popover*` (+ Anchor) | `popover.tsx` | Popover | `@radix-ui/react-popover` |
| `HoverCard*` | `hover-card.tsx` | Hover popover | `@radix-ui/react-hover-card` |
| `Tooltip*` (Provider, Trigger, Content) | `tooltip.tsx` | Tooltip | `@radix-ui/react-tooltip` |
| `ImageTooltipHotspot`, `ImageTooltips` | `image-tooltips.tsx` | Hotspot tooltip | custom over `Tooltip` |
| `Toaster` | `sonner.tsx` | Toast | `sonner` + `next-themes`; bottom-right, richColors |
| `DropdownMenu*` | `dropdown-menu.tsx` | Dropdown menu | `@radix-ui/react-dropdown-menu` |
| `ContextMenu*` | `context-menu.tsx` | Context menu | `@radix-ui/react-context-menu` |
| `Command*` + `CommandDialog` | `command.tsx` | Command palette | `cmdk` (CommandDialog wraps `Dialog`) |

---

## 2. `@wa-aas/app-shell`

Canonical source: `libraries/platform/app-shell/src/`.

| Component / contract | File | Category | Notes |
|---|---|---|---|
| `AppShellTooltip` | `components/app-shell-tooltip.tsx` | Tooltip | Reusable tooltip API for shell consumers |
| `WorkspaceCommandPalette` | `components/workspace-command-palette.tsx` | Command palette | Wraps `CommandDialog` |
| Route loading panels (`WorkspaceRouteLoadingPanel`, `CreativeWorkspaceLoadingPanel`, `CreativeWorkspaceErrorPanel`, …) | `components/route-loading-panels.tsx` | Loading overlay / panel | Full-screen + panel states |
| `ShellNotificationContract` | `notifications/shellNotificationContract.ts` | Notification contract | Placements: `toast/banner/inbox/status`; tones info/success/warning/error/loading |
| `useMobileNavigationOverlay` | `hooks/useMobileNavigationOverlay.ts` | Overlay focus-trap hook | Returns `containerRef` |

---

## 3. `@wa-aas/workspace-ui`

Canonical source: `libraries/platform/workspace-ui/src/`. The domain-modal warehouse.

**Toast / notification / popup**

| Component | File | Category |
|---|---|---|
| `toast`, `SandboxToaster` | `notifications/sandbox-toast.tsx` | Toast (sonner) |
| `NotificationDrawer` | `NotificationDrawer.tsx` | Drawer |
| `LeadMagnetPopup` | `LeadMagnetPopup.tsx` | Popup (scroll/time trigger) |
| `CookiesBanner` | `CookiesBanner.tsx` | Banner → opens CookiesModal |
| `CookiesModal` | `CookiesModal.tsx` | Modal (custom card) |

**Dialogs / quick-views / dropdowns**

| Component | File | Category |
|---|---|---|
| `TeamMemberDialog` | `TeamMemberDialog.tsx` | Dialog |
| `TaskQuickView` | `TaskQuickView.tsx` | Modal + Popover |
| `ColorPickerModal` | `ColorPickerModal.tsx` | Modal |
| `CRMEditModal` | `CRMEditModal.tsx` | Modal |
| `PriorityDropdown` | `PriorityDropdown.tsx` | Dropdown menu |
| `StatusDropdown` | `StatusDropdown.tsx` | Dropdown menu |

**Domain modals (all wrap `@wa-aas/ui` Dialog)** — one file each under `workspace-ui/src/`:

`AirtableConfigModal`, `AssetsModal`, `AssetEditorModal`, `BankAccountModal`, `BillModal`,
`CardModal`, `ClientModal`, `ContactModal`, `CouponModal`, `DataEventModal`,
`DeviceInfoModal`, `EpicModal`, `EventModal`, `ExpenseModal`, `IncomeModal`,
`InvoiceModal`, `KeypadModal`, `LocationModal`, `PixelTrackingDetailsModal`,
`ProcessorComparisonModal`, `ProductModal`, `ProjectModal`, `SOPModal`,
`SoftwareComparisonModal`, `TaskModal`, `TaskRequiredAssetsModal`,
`TemplatePreviewModal`, `TimeLogModal`.

---

## 4. `libraries/platform/public-ui`

| Component | File | Category |
|---|---|---|
| `LanderCookieConsentBanner` | `src/LanderCookieConsentBanner.tsx` | Banner (public landers) |

---

## 5. App-specific instances

### `apps/app-shell-app`
| Component | File | Category |
|---|---|---|
| `OnboardingTooltip` | `shell_components/OnboardingTooltip.tsx` | Tooltip (analytics) |
| `CompanySettingsPanel` | `src/app/components/backend/CompanySettingsPanel.tsx` | Panel (Dialog) |
| `TeamSecurityPanel` | `src/app/components/backend/TeamSecurityPanel.tsx` | Panel (Dialog) |
| `CheckoutProviderPanel` (router) + `AuthorizeNet`/`Paddle`/`Sezzle`/`Square`/`Whop` `CheckoutPanel` | `src/app/components/checkout/*` | Panel (lazy-loaded) |
| `ModalsPage` | `shell_pages/ModalsPage.tsx` | Showcase page (not a component) |

### `apps/crm-tool`
| Component | File | Category |
|---|---|---|
| `CrmTooltip` | `crm_components/CrmTooltip.tsx` | Tooltip |
| `CrmRechartsTooltip` | `crm_components/CrmRechartsTooltip.tsx` | Chart tooltip |
| `NotificationCenter` | `crm_components/NotificationCenter.tsx` | Notification panel |
| `toast`, `CrmToaster` | `src/app/notifications/crm-toast.tsx` | Toast (sonner) |
| `NicheDetailModal` | `src/features/offers/pages/NicheDetailModal.tsx` | Modal |
| `CrmRecordEditModals` | `src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx` | Modal (composite) |
| `CrmRecordWorkspacePanel` | `src/features/people/pages/detail-workspace/CrmRecordWorkspacePanel.tsx` | Panel |

### `apps/chat-app` (most overlay-dense)
| Component | File | Category |
|---|---|---|
| `useAccessibleOverlay` | `src/app/hooks/useAccessibleOverlay.ts` | Overlay focus-trap hook |
| `SlideOutPanel` | `chat_components/SlideOutPanel.tsx` | Slide-out panel (`role=dialog`, motion) |
| `CallTranscriptModal` | `chat_components/CallTranscriptModal.tsx` | Modal (custom) |
| `FileAttachmentModal` | `chat_components/FileAttachmentModal.tsx` | Modal (custom) |
| `EntityDrawer` | `src/features/crm/shared/components/EntityDrawer.tsx` | Drawer (generic) |
| `CrmEntityPanelShell` | `src/features/crm/shared/components/CrmEntityPanelShell.tsx` | Drawer panel |
| `Company`/`Contact`/`Location`/`Offer`/`Property`/`Unit` `DrawerContent` | `src/features/crm/**` | Drawer content |
| `InboxMeetingDialog`, `InboxResearchDialog` | `chat_pages/*` | Dialog |
| `OpenCrmDetailsDialog` | `chat_components/OpenCrmDetailsDialog.tsx` | Dialog |
| `ChatTooltip` | `chat_components/ChatTooltip.tsx` | Tooltip |
| `toast`, `ChatToaster` | `src/app/notifications/chat-toast.tsx` | Toast (sonner) |

> Plus ~23 side-by-side content `*Panel` components in `chat_components/` (AssistantPanel,
> ContactInfoPanel, InboxPanel, ResearchPanel, SettingsPanel, …) — layout panes, **not**
> focusable overlays.

### `apps/finance-app`
| Component | File | Category |
|---|---|---|
| `VendorDetailPanel` | `src/app/finance_components/vendors/VendorDetailPanel.tsx` | Slide-over (`role=dialog`) |
| `BankAccountModal`, `BillModal`, `CardModal`, `ExpenseModal`, `IncomeModal`, `InvoiceModal`, `ProcessorComparisonModal` | `src/app/finance_components/*` | Modal (Dialog) |
| `FinanceToastBridge` | `src/app/notifications/finance-toast-bridge.tsx` | Toast (custom DOM-event bridge, **not** sonner) |

### `apps/creative-app`
| Component | File | Category |
|---|---|---|
| `AssetDetailPanel` | `creative_components/asset_components/AssetDetailPanel.tsx` | Sheet |
| `CreativeDetailSheet` | `creative_components/creative_components/CreativeDetailSheet.tsx` | Sheet |
| `CreatePostModal` | `src/app/features/marketing-content/components/create-post-modal.tsx` | Modal |
| `ExportReportModal` | `src/app/features/reporting/components/ExportReportModal.tsx` | Modal |
| `CreativeDetailModal` | `src/app/features/roadmap-creative/components/CreativeDetailModal.tsx` | Modal (custom) |
| `KeyboardShortcutsHelp` | `src/app/features/landing-page-builder/components/builder/KeyboardShortcutsHelp.tsx` | Modal |
| `CreativeActionMenu` | `creative_components/creative_components/CreativeActionMenu.tsx` | Dropdown menu |
| `toast`, `CreativeToaster` | `creative_components/creative-toast.tsx` | Toast (sonner) |

### `apps/project-management`
| Component | File | Category |
|---|---|---|
| `TaskCreatePanel` | `src/app/project_mangement_components/TaskCreatePanel.tsx` | Side panel |
| `TaskDetailPanel` | `src/app/project_mangement_components/TaskDetailPanel.tsx` | Side panel (`role=dialog`) |
| `WorkflowTestRunPanel` | `src/app/project_mangement_components/workflows/WorkflowTestRunPanel.tsx` | Side panel |

### `apps/customer-success`
| Component | File | Category |
|---|---|---|
| `CreateAccountDialog`, `EditAccountDialog`, `LogActivityDialog` | `src/app/customer_succes_components/*` | Dialog |
| `SandboxToasterCompat` | `src/app/pages/SandboxToasterCompat.tsx` | Toast shim (returns null) |

### `apps/legal-app`
| Component | File | Category |
|---|---|---|
| `toast`, `legalToast`, `LegalToaster` | `legal_components/legal-toast.tsx` | Toast (sonner) |

### `apps/product-app`
| Component | File | Category |
|---|---|---|
| `CommentsPanel` | `product_components/offer-management/CommentsPanel.tsx` | Side panel |
| `NotificationsPanel` | `product_components/offer-management/NotificationsPanel.tsx` | Notification panel (raw JSX, no `@wa-aas/ui`) |

### `apps/sandbox`
| Component | File | Category |
|---|---|---|
| `InboxMeetingDialog`, `InboxResearchDialog` | `src/pages/inbox/*` | Dialog |
| `InboxMobileShell` | `src/pages/inbox/InboxMobileShell.tsx` | Sheet (mobile, left+right) |
| `toast`, `SandboxToaster` | `src/notifications/sandbox-toast.tsx` | Toast (sonner) |

### `apps/tech`
| Component | File | Category |
|---|---|---|
| `EnhancedModal` | `tech_components/EnhancedModal.tsx` | Modal (pinch-to-fullscreen + haptics) |
| `MiscModal` | `tech_components/MiscModal.tsx` | Modal (multi-tab) |
| `DeviceInfoModal` | `tech_components/DeviceInfoModal.tsx` | Modal |
| `GlobalSearch` | `tech_components/GlobalSearch.tsx` | Dialog + Command |
| `KeyboardShortcuts` | `tech_components/KeyboardShortcuts.tsx` | Dialog (`?` key) |
| `toast`, `SandboxToaster` | `src/notifications/sandbox-toast.tsx` | Toast (sonner) |

### `apps/game` (standalone sub-projects)
| Component | File | Category |
|---|---|---|
| `BidDialog` | `Game - Auction/src/components/BidDialog.tsx` | Dialog |
| `GuildOverlay`, `GuildOverlayNew`, `MapOverlay` | `Game - game/src/components/*` | Overlay |
| `GameOverPopup` | `Genshin Impact TCG (Community)/src/app/components/GameOverPopup.tsx` | Popup |

---

## Vendored / mirrored primitive sets (not canonical)

Physical copies of `@wa-aas/ui` / `@wa-aas/workspace-ui`. **Edits to the canonical
library do not propagate here** — treat as a maintenance hazard.

| Location | What's copied |
|---|---|
| `apps/app-shell-app/shell_components/` | Full `@wa-aas/ui` overlay set (verified identical) |
| `apps/*/platform/ui/src/`, `apps/*/platform/workspace-ui/src/` | Per-app platform mirrors |
| `apps/game/game/*/src/components/ui/` | dialog, drawer, alert-dialog, popover, sheet, tooltip |
| `apps/sandbox/sandbox-apps/*/src/app/components/ui/` | Full overlay set (10+ sub-apps) |
| `apps/customer-success/Active/wa-aas/templates/*/src/app/components/ui/` | Full overlay set |
| `apps/product-app/templates/*/src/app/components/ui/` | Full overlay set |
| `apps/creative-app/.../Creative Manager Plugin - Figma/src/app/components/ui/` | Full overlay set |

---

## Notes & observations

- **`design_system/`** holds only tokens (CSS vars / JSON) — **no overlay components**.
- **Toast pattern is duplicated per app:** crm, chat, creative, legal, sandbox, tech each
  ship a near-identical sonner wrapper (`toast` object + `*Toaster`) with the same
  `--toast-surface/-border/-foreground` CSS-var theming. `finance-app` diverges with a
  custom `window` `"finance:toast"` DOM-event bridge; `customer-success` ships a null
  shim. Candidate for consolidation into `@wa-aas/ui`.
- **Custom (non-Radix) overlays** rely on the `useAccessibleOverlay` /
  `useMobileNavigationOverlay` focus-trap hooks: `SlideOutPanel`, `CallTranscriptModal`,
  `FileAttachmentModal` (chat), `VendorDetailPanel` (finance), `CreativeDetailModal`
  (creative). These re-implement what `@wa-aas/ui` Dialog/Sheet already provide.
- **"Panel" is overloaded:** some are true overlays (`role=dialog`/slide-over —
  TaskDetailPanel, VendorDetailPanel, SlideOutPanel), most chat `*Panel`s are static
  layout panes. Category column disambiguates.
