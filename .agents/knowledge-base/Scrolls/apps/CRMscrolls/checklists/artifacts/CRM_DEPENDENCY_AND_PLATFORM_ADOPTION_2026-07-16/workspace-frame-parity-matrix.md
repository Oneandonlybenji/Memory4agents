# CRM Workspace Frame Parity Matrix

Date: 2026-07-16

| Capability | Previous CRM owner | Target owner | Classification | Implementation proof |
| --- | --- | --- | --- | --- |
| Desktop expanded navigation | `crm_components/Sidebar.tsx` | `WorkspaceSidebar` through `WorkspaceAppFrame` | Shared platform | CRM passes `crmWorkspaceFrameSections`. |
| Desktop collapse state | CRM `useState` plus local storage helpers | `WorkspaceAppFrame` | Shared platform | CRM passes `collapseStorageKey="crm:sidebar:collapsed"`. |
| Desktop `mod+b` | CRM sidebar listener/hook | `WorkspaceAppFrame` optional hotkey capability | Shared platform | CRM passes app-scoped, explicitly enabled `collapseHotkey`. |
| Nested sections and groups | CRM sidebar components | `WorkspaceSidebar.navSections` | Shared platform | Frame forwards nested sections, accordion state, and section navigation. |
| Active-route matching | CRM navigation helpers | Shared nav item `match` functions | CRM composition on shared platform | Adapter preserves each CRM item's `match` and `end` behavior. |
| Preview/deferred badges | CRM sidebar | Shared nav item badge slot | CRM composition on shared platform | Adapter supplies the CRM maturity label and hint. |
| Footer utilities | CRM sidebar | `WorkspaceSidebar.footerNavItems` | Shared platform | CRM passes live notification/settings items. |
| Mobile overlay, backdrop, escape, and focus restoration | CRM sidebar | `WorkspaceAppFrame` plus `useMobileNavigationOverlay` | Shared platform | The frame owns open/close state and closes on route changes. |
| CRM command-bar header | `CrmHeader` | `WorkspaceAppFrame.renderHeader` | CRM-specific composition | Existing CRM header is rendered through the supported frame slot. |
| Route scroll reset and focus | CRM layout | CRM composition through frame content ref | CRM-specific composition | The frame exposes the scroll-content ref, tab index, and accessible label. |
| Mobile bottom navigation | `MobileBottomNav` | CRM local | CRM-specific composition | Kept outside the shared frame because its workspace-specific primary/more model is not reusable across apps. |
| Department chat | CRM layout | CRM local mount beside shared frame | CRM-specific composition | `DepartmentChatPanel department="crm"` remains mounted once. |

## Remaining local behavior

- `CrmHeader` remains local because its integration/data-source chips, date
  range, CRM command trigger, and theme action are CRM-specific. The reusable
  capability is the frame's header render slot.
- `MobileBottomNav` remains local because its primary workspace selection and
  "More workspaces" dialog are derived from the CRM route taxonomy. The shared
  frame continues to own the mobile sidebar overlay.
- Route-change scroll reset and focus placement remain in CRM because they
  announce CRM page labels and operate on the CRM route outlet. The shared
  frame only exposes the accessible scroll container.
