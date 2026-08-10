<!-- bucket 0045 -->

#### apps/finance-app/src/app/ (routes, compat, error boundaries)

### SubAppPage
- **Path:** `apps/finance-app/src/app/[[...path]]/page.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js catch-all route entry that mounts the finance app's client root (force-dynamic).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `ClientRoot`

### Layout (sandbox-layout)
- **Path:** `apps/finance-app/src/app/compat/sandbox-layout.tsx`
- **Kind:** react
- **Purpose:** Compat shim wrapping children in `MigratedPageFrame` for legacy sandbox-page imports.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** —
- **Uses:** `MigratedPageFrame`

### ThemeProvider / useTheme (sandbox-theme-context)
- **Path:** `apps/finance-app/src/app/compat/sandbox-theme-context.tsx`
- **Kind:** context/provider
- **Purpose:** No-op compat theme context (always dark, all setters are noops) so legacy sandbox components compile without real theme wiring.
- **Props:** `ThemeProvider: { children: ReactNode }`
- **Variants/State:** Fixed `theme: "dark"`, `glassMode: false`.
- **Uses:** —

### UserAvatar (sandbox-user-avatar)
- **Path:** `apps/finance-app/src/app/compat/sandbox-user-avatar.tsx`
- **Kind:** react
- **Purpose:** Renders a user avatar with image-or-initials fallback, sized via a preset scale.
- **Props:** `{ user?: { name?; initials?; color?; avatar? } | null; size?: "xs"|"sm"|"md"|"default"|"lg"|"xl"; className?: string }`
- **Variants/State:** size presets xs–xl.
- **Uses:** `Avatar`, `AvatarFallback`, `AvatarImage` (ui-kit)

### AppError (error.next)
- **Path:** `apps/finance-app/src/app/error.next.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route error boundary showing a message and a "Try again" reset button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### GlobalError
- **Path:** `apps/finance-app/src/app/global-error.tsx`
- **Kind:** page-level
- **Purpose:** Next.js root-level error boundary rendering a full `<html>/<body>` fallback with retry button.
- **Props:** `{ error: Error; reset: () => void }`
- **Variants/State:** —
- **Uses:** —

### RootLayout (layout.next)
- **Path:** `apps/finance-app/src/app/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout; injects finance workspace theme bootstrap script and global CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `WorkspaceThemeBootstrapScript`

### FinanceToastBridge
- **Path:** `apps/finance-app/src/app/notifications/finance-toast-bridge.tsx`
- **Kind:** react
- **Purpose:** Listens for a `finance:toast` window CustomEvent and renders a bottom-right transient toast message for 3s.
- **Props:** `none`
- **Variants/State:** local `message` state.
- **Uses:** —

#### apps/finance-app/src/app/finance_components/ (core shell, contexts, kit)

### App
- **Path:** `apps/finance-app/src/app/finance_components/App.tsx`
- **Kind:** react
- **Purpose:** Top-level finance SPA shell: builds the react-router router, syncs theme state, and wraps routes in current-user provider with loading/error fallbacks plus a global toast bridge.
- **Props:** `none`
- **Variants/State:** `router` state (built async), theme sync via storage/custom events.
- **Uses:** `RouterProvider`, `FinanceCurrentUserProvider`, `FinanceToastBridge`, `WorkspaceShellLoadingLayout`, `FinanceRouteErrorState`, `FinanceWorkspaceLoadingPanel`, `MotionConfig`

### BankAccountModal
- **Path:** `apps/finance-app/src/app/finance_components/BankAccountModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for a bank account (bank name, type, numbers, balances, fees, notes) with tabbed form and toast on save.
- **Props:** `{ open: boolean; onOpenChange: (open: boolean) => void; account?: BankAccount; onSave: (account: Partial<BankAccount>) => void }`
- **Variants/State:** create vs edit mode; accountType checking/savings/business/credit_line; status active/frozen/closed.
- **Uses:** `Dialog*`, `Tabs*`, `Select*`, `Badge`, `Switch`, `Input`, `Textarea`, `Label`, `Button` (ui-kit), `toast`

### BillModal
- **Path:** `apps/finance-app/src/app/finance_components/BillModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for a bill including line items.
- **Props:** `{ open, onOpenChange, bill?: Bill, onSave: (bill: Partial<Bill>) => void }`
- **Variants/State:** create/edit mode.
- **Uses:** ui-kit Dialog/form primitives

### CardModal
- **Path:** `apps/finance-app/src/app/finance_components/CardModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for a payment card record.
- **Props:** `{ open, onOpenChange, card?: CardData, onSave: (card: Partial<CardData>) => void }`
- **Variants/State:** create/edit mode.
- **Uses:** ui-kit Dialog/form primitives

### ExpenseModal
- **Path:** `apps/finance-app/src/app/finance_components/ExpenseModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for an expense record.
- **Props:** `{ open, onOpenChange, expense?: Expense, onSave: (expense: Partial<Expense>) => void }`
- **Variants/State:** create/edit mode.
- **Uses:** ui-kit Dialog/form primitives

### FinanceHeader
- **Path:** `apps/finance-app/src/app/finance_components/FinanceHeader.tsx`
- **Kind:** react
- **Purpose:** Top workspace header: mobile brand/menu, page title with workspace breadcrumb, snapshot/offline status badges, theme toggle, search trigger, date-range control, and notifications panel (locally owns notif-panel open state).
- **Props:** `{ pageTitle: string; workspaceLabel: string; isNotYetImplemented: boolean; pendingCount: number; snapshotStatusLabel: string | null; isOffline: boolean; snapshotStale: boolean; alerts: FinanceAlertRecord[]; theme: AppTheme; onThemeToggle: () => void; onOpenMobileSidebar: () => void; onOpenCommandPalette: () => void }`
- **Variants/State:** notifications panel open/closed (local).
- **Uses:** `Badge`, `LaunchpadBrand` (ui-kit), `DateRangeSelector`, lucide icons

### FinancePageKit
- **Path:** `apps/finance-app/src/app/finance_components/FinancePageKit.tsx`
- **Kind:** react
- **Purpose:** Shared page-composition primitives for finance route pages: page wrapper, header, actions row, grid, filter bar, table scroll wrapper, KPI grid/card, search field.
- **Props:** Each sub-component spreads `className`/motion props; `FinanceKpiCard`/`FinanceKpiGrid`/`FinanceSearchField` take their own typed props (title/value/etc.).
- **Variants/State:** —
- **Uses:** motion (`HTMLMotionProps`)

### FinanceRouteLoadingState / FinanceWorkspaceLoadingScreen / FinanceWorkspaceLoadingPanel
- **Path:** `apps/finance-app/src/app/finance_components/FinanceRouteLoadingState.tsx`
- **Kind:** react
- **Purpose:** Defines the finance workspace loading theme/config and renders route-level and full-workspace loading skeleton states.
- **Props:** `FinanceRouteLoadingState` takes a title/config-driven prop set; others take none.
- **Variants/State:** —
- **Uses:** workspace route loading theme utilities

### IncomeModal
- **Path:** `apps/finance-app/src/app/finance_components/IncomeModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for an income record.
- **Props:** `{ open, onOpenChange, income?: Income, onSave: (income: Partial<Income>) => void }`
- **Variants/State:** create/edit mode.
- **Uses:** ui-kit Dialog/form primitives

### InvoiceModal
- **Path:** `apps/finance-app/src/app/finance_components/InvoiceModal.tsx`
- **Kind:** react
- **Purpose:** Add/edit dialog for an invoice including line items.
- **Props:** `{ open, onOpenChange, invoice?: Invoice, onSave: (invoice: Partial<Invoice>) => void }`
- **Variants/State:** create/edit mode.
- **Uses:** ui-kit Dialog/form primitives

### MerchantDetailPanel
- **Path:** `apps/finance-app/src/app/finance_components/MerchantDetailPanel.tsx`
- **Kind:** react
- **Purpose:** Detail panel showing a merchant's profile/status information.
- **Props:** object with merchant identifiers/data (destructured).
- **Variants/State:** —
- **Uses:** ui-kit primitives

### MerchantDisputesPanel
- **Path:** `apps/finance-app/src/app/finance_components/MerchantDisputesPanel.tsx`
- **Kind:** react
- **Purpose:** Lists chargeback/dispute records for a merchant.
- **Props:** `{ merchantId: string }`
- **Variants/State:** —
- **Uses:** ui-kit primitives

### MerchantFeeSchedulePanel
- **Path:** `apps/finance-app/src/app/finance_components/MerchantFeeSchedulePanel.tsx`
- **Kind:** react
- **Purpose:** Displays a merchant's processing fee schedule.
- **Props:** `{ merchantId: string }`
- **Variants/State:** —
- **Uses:** ui-kit primitives

### MerchantOnboardingWizard
- **Path:** `apps/finance-app/src/app/finance_components/MerchantOnboardingWizard.tsx`
- **Kind:** react
- **Purpose:** Multi-step wizard for onboarding a new merchant (business info form and subsequent steps).
- **Props:** object with open/onOpenChange/onComplete-style callbacks (destructured at call site).
- **Variants/State:** multi-step wizard state via `emptyBusinessForm()` initializer.
- **Uses:** ui-kit Dialog/form primitives

### MerchantPayoutsPanel
- **Path:** `apps/finance-app/src/app/finance_components/MerchantPayoutsPanel.tsx`
- **Kind:** react
- **Purpose:** Lists payout history for a merchant.
- **Props:** `{ merchantId: string }`
- **Variants/State:** —
- **Uses:** ui-kit primitives

### MerchantRiskBadge
- **Path:** `apps/finance-app/src/app/finance_components/MerchantRiskBadge.tsx`
- **Kind:** react
- **Purpose:** Small badge indicating a merchant's risk level.
- **Props:** `{ merchantId: string }`
- **Variants/State:** risk-level tone.
- **Uses:** `Badge` (ui-kit)

### ProcessorComparisonModal
- **Path:** `apps/finance-app/src/app/finance_components/ProcessorComparisonModal.tsx`
- **Kind:** react
- **Purpose:** Dialog comparing payment processor options (fees, features) for merchant setup decisions.
- **Props:** object incl. `open`, `onOpenChange`, processor list/selection callbacks.
- **Variants/State:** —
- **Uses:** ui-kit Dialog primitives

### animations (PageTransition, StaggerContainer, StaggerItem, AnimatedCard, CountUp, CurrencyCountUp, FadeInView, AnimatedRow, PressableButton, AnimatedBadge)
- **Path:** `apps/finance-app/src/app/finance_components/animations.tsx`
- **Kind:** react
- **Purpose:** Shared motion primitives for the finance app: page transitions, staggered list/item reveal, animated cards/rows/badges, numeric count-up (plain and currency), fade-in-on-view, and pressable button feedback.
- **Props:** each takes `children`/`className` plus animation-specific props (e.g. `CountUp` takes a target value).
- **Variants/State:** —
- **Uses:** `motion/react`

### FinanceCommandPalette
- **Path:** `apps/finance-app/src/app/finance_components/command-palette.tsx`
- **Kind:** react
- **Purpose:** Cmd-K style command palette for quick navigation/actions within the finance app.
- **Props:** object with open/onOpenChange and command-source props.
- **Variants/State:** search/filter state.
- **Uses:** ui-kit primitives

### FinanceCurrentUserProvider / useFinanceCurrentUser
- **Path:** `apps/finance-app/src/app/finance_components/current-user.tsx`
- **Kind:** context/provider
- **Purpose:** Fetches and provides the current finance user/session, with configurable loading and error fallback renderers.
- **Props:** `{ children; loadingFallback?: ReactNode; errorFallback?: (props: { error; retry }) => ReactNode }`
- **Variants/State:** query loading/error/data states.
- **Uses:** —

### DateRangeProvider / useDateRange / DATE_RANGE_PRESETS / getMonthsForPreset / includeForecast / isDateInRange / getRangeDescription
- **Path:** `apps/finance-app/src/app/finance_components/date-range-context.tsx`
- **Kind:** context/provider
- **Purpose:** Provides the finance app's selected date-range preset (with helper functions to resolve months/forecast-inclusion/date-membership/label) app-wide.
- **Props:** `DateRangeProvider: { children: ReactNode }`
- **Variants/State:** preset-driven date ranges.
- **Uses:** —

### DateRangeSelector / DateRangePills
- **Path:** `apps/finance-app/src/app/finance_components/date-range-selector.tsx`
- **Kind:** react
- **Purpose:** UI controls (dropdown selector and pill row) to pick/display the active date-range preset.
- **Props:** `DateRangeSelector: { compact?: boolean }`; `DateRangePills: none`
- **Variants/State:** compact mode.
- **Uses:** `useDateRange`

### FinanceWorkspaceProvider / useFinanceWorkspace
- **Path:** `apps/finance-app/src/app/finance_components/finance-workspace-context.tsx`
- **Kind:** context/provider
- **Purpose:** Provides shared finance workspace-level state/config to descendant components.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### RootLayout (finance_components/layout.next)
- **Path:** `apps/finance-app/src/app/finance_components/layout.next.tsx`
- **Kind:** layout
- **Purpose:** Alternate Next.js root layout variant (no theme bootstrap script) loading finance workspace CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** —

### loading (re-export)
- **Path:** `apps/finance-app/src/app/finance_components/loading.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Thin re-export shim pointing component-dir imports at the canonical Next route loader (`src/app/loading.next`).
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —

### MigratedPageFrame
- **Path:** `apps/finance-app/src/app/finance_components/migrated-page-frame.tsx`
- **Kind:** react
- **Purpose:** Simple wrapper div applying `finance-surface finance-migrated-page` classes around children.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### Overview
- **Path:** `apps/finance-app/src/app/finance_components/overview.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper re-rendering the `Dashboard` page component under the `Overview` name.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Dashboard`

### Layout (finance_components/layout)
- **Path:** `apps/finance-app/src/app/finance_components/layout.tsx`
- **Kind:** layout
- **Purpose:** Main finance workspace shell: sidebar nav (dashboard, expenses, income, bank accounts, cards, bills, invoices, approvals, merchants, reports), header, mobile nav overlay, theme handling, department chat panel, hotkey help overlay, and route `Outlet`.
- **Props:** `none` (reads router/location context).
- **Variants/State:** sidebar collapsed/expanded, mobile nav open, theme light/dark, offline/live status.
- **Uses:** `DepartmentChatPanel`, `ShortcutHelpOverlay`, `useHotkey`, `LaunchpadBrand`, `useMobileNavigationOverlay`, `useFinanceOverview`, `useFinanceRuntimeStatus`, lucide icons, `NavLink`/`Outlet` (react-router)

### FinanceRouteLoadingState / FinanceWorkspaceLoadingScreen / FinanceWorkspaceLoadingPanel / FinanceRouteErrorState / FinanceRouteRuntimeStateNotice / FinanceEmptyState
- **Path:** `apps/finance-app/src/app/finance_components/route-data-state.tsx`
- **Kind:** react
- **Purpose:** Shared route-level UI states for finance pages: loading skeletons, error panel with retry, runtime status notice (offline/stale snapshot), and empty-state placeholder.
- **Props:** `FinanceRouteErrorState: { title: string; error: string; onRetry: () => void }`; others take title/config-style props or none.
- **Variants/State:** —
- **Uses:** —

### VendorDetailPanel
- **Path:** `apps/finance-app/src/app/finance_components/vendors/VendorDetailPanel.tsx`
- **Kind:** react
- **Purpose:** Detail panel showing a vendor's profile and related financial info.
- **Props:** object with vendor identifiers/data (destructured).
- **Variants/State:** —
- **Uses:** ui-kit primitives

#### apps/finance-app/src/app/pages/

### Approvals
- **Path:** `apps/finance-app/src/app/pages/approvals.tsx`
- **Kind:** page-level
- **Purpose:** Route page listing pending expense approvals with approve/reject actions, status tinting, empty/loading/error states.
- **Props:** `none`
- **Variants/State:** status tone (approved/rejected/info), offline write-guard notice.
- **Uses:** `FinancePage`/`FinancePageHeader`/`FinancePageActions`/`FinanceGrid`/`FinanceFilterBar`/`FinanceKpiCard` (FinancePageKit), `FadeInView`/`StaggerContainer`/`StaggerItem` (animations), `FinanceEmptyState`/`FinanceRouteErrorState`/`FinanceRouteLoadingState`, `ShellWriteActionNotice`, `useShellWriteActionGuard`, `Badge`/`Button`/`Card*` (ui-kit)

### BankAccounts
- **Path:** `apps/finance-app/src/app/pages/bank-accounts.tsx`
- **Kind:** page-level
- **Purpose:** Route page listing bank accounts with balances, pagination, masked account numbers, country flags, and date-range filtering.
- **Props:** `none`
- **Variants/State:** paginated list (`BANK_ACCOUNTS_PER_PAGE`), date-range filter.
- **Uses:** `FinanceKpiCard`/`FinancePage`/`FinancePageActions`/`FinancePageHeader`/`FinanceSearchField`/`FinanceTableScroll` (FinancePageKit), `StaggerContainer`/`StaggerItem`/`FadeInView`, `DateRangePills`, `useDateRange`, `FinanceEmptyState`/`FinanceRouteErrorState`/`FinanceRouteLoadingState`, `Card`/`CardContent`/`Badge` (ui-kit)
