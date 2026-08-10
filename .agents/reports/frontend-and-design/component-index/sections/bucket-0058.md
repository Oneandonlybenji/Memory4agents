<!-- bucket 0058 -->

#### apps/tech-app/tech_components

### PixelTrackingExample
- **Path:** `apps/tech-app/tech_components/PixelTrackingExample.tsx`
- **Kind:** react
- **Purpose:** Demo/reference component with buttons that fire example pixel-tracking events (add to cart, purchase, lead, signup, video view, app download) via `usePixelTracking`, plus a code-usage snippet.
- **Props:** `none`
- **Variants/State:** — (no local state; wires button onClicks to tracking hook callbacks)
- **Uses:** `usePixelTracking` (./PixelLoader), `Button`, `Card`/`CardContent`/`CardDescription`/`CardHeader`/`CardTitle` (@wa-aas/ui-kit/primitives)

### PostsTab
- **Path:** `apps/tech-app/tech_components/PostsTab.tsx`
- **Kind:** react
- **Purpose:** Social-media posts management tab: searchable/filterable, paginated table of mock posts with a collapsible "add post" field form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen (collapsible), activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Textarea`/`Select`/`Collapsible`

### PreloadResources
- **Path:** `apps/tech-app/tech_components/PreloadResources.tsx`
- **Kind:** react (utility, renders null)
- **Purpose:** Route-prefetching/preconnect side-effect component; prefetches likely next routes based on current pathname via `requestIdleCallback` and preconnects to font domains. Renders nothing.
- **Props:** `none`
- **Variants/State:** none (effect-only, keyed off `location.pathname`)
- **Uses:** `useLocation` (react-router-dom), `toSandboxRouteHref` (../src/lib/route-loader)

### PropertiesTab
- **Path:** `apps/tech-app/tech_components/PropertiesTab.tsx`
- **Kind:** react
- **Purpose:** Custom-field-properties management tab: searchable/filterable paginated table of mock properties with a collapsible add-property form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen, activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Select`/`Collapsible`

### ResponsiveDataTable
- **Path:** `apps/tech-app/tech_components/ResponsiveDataTable.tsx`
- **Kind:** react (generic)
- **Purpose:** Generic responsive data table: renders swipeable cards on mobile and a full sortable/searchable/paginated table with CSV export on desktop/tablet.
- **Props:** `{ data: T[]; columns: Column<T>[]; title?: string; searchable?: boolean; filterable?: boolean; exportable?: boolean; onRowClick?: (item: T) => void; onEdit?: (item: T) => void; onDelete?: (item: T) => void; renderMobileCard?: (item: T) => ReactNode }`
- **Variants/State:** mobile vs desktop layout via `useBreakpoint`; search term (debounced), sort key/order (persisted to localStorage), pagination state
- **Uses:** `SwipeableCard`, ui-kit `Table*`, `Input`, `Button`, `Badge`, `Card*`, `Select*`; hooks `useBreakpoint`, `useDebounce`, `useLocalStorage`

### SandboxLoadingState (exports `SandboxRouteLoadingState`)
- **Path:** `apps/tech-app/tech_components/SandboxLoadingState.tsx`
- **Kind:** react
- **Purpose:** Tech-app-themed wrapper around the shared `WorkspaceRouteLoadingState` shell component; builds route-loading config/items (section, route, status) from the current pathname's sandbox route metadata.
- **Props:** `{ pathname: string; title?: string; description?: string; items?: WorkspaceLoadingItem[]; compact?: boolean; headingLevel?: 1 | 2 | 3 }`
- **Variants/State:** `compact` display mode; `headingLevel` for heading semantics
- **Uses:** `WorkspaceRouteLoadingState` (@wa-aas/app-shell/components/route-loading-panels), `getSandboxRouteMeta` (../src/lib/routeMeta)

### SwipeableCard
- **Path:** `apps/tech-app/tech_components/SwipeableCard.tsx`
- **Kind:** react
- **Purpose:** Card wrapper supporting swipe gestures (left = delete, right = favorite) with visual swipe-direction indicators, plus desktop hover action buttons (favorite/edit/archive/delete).
- **Props:** `{ children: ReactNode; onEdit?: () => void; onDelete?: () => void; onArchive?: () => void; onFavorite?: () => void; className?: string }`
- **Variants/State:** uses `useSwipe` hook for drag direction/distance; transform-based swipe animation
- **Uses:** `Card`, `cn` (@wa-aas/ui-kit/primitives), `useSwipe` hook, lucide icons (Trash2, Edit, Archive, Star)

### SystemStatusBar
- **Path:** `apps/tech-app/tech_components/SystemStatusBar.tsx`
- **Kind:** react
- **Purpose:** Compact status bar showing online/offline network state, battery level (mobile/tablet only), and device type, each with a detail tooltip.
- **Props:** `none`
- **Variants/State:** derives online/network/battery/device state from `useOnline`, `useNetworkState`, `useBattery`, `useDeviceDetect` hooks
- **Uses:** ui-kit `Badge`, `Tooltip`/`TooltipContent`/`TooltipProvider`/`TooltipTrigger`, lucide icons (Wifi, Battery, Smartphone, etc.)

### TokenUsageCard
- **Path:** `apps/tech-app/tech_components/TokenUsageCard.tsx`
- **Kind:** react
- **Purpose:** Displays AI token usage/cost stats for a given integration or provider (total cost, tokens, success rate) with a compact summary mode and empty-state fallback; links to token management page.
- **Props:** `{ integration?: string; provider?: string; compact?: boolean }`
- **Variants/State:** three render modes — empty/no-data, compact, and full detail — driven by `useTokenTracking` stats
- **Uses:** ui-kit `Card*`, `Button`, `Progress`, `useTokenTracking` hook, `useNavigate` (react-router-dom)

### SourcesTab
- **Path:** `apps/tech-app/tech_components/SourcesTab.tsx`
- **Kind:** react
- **Purpose:** Lead-sources management tab: searchable/filterable paginated table of mock marketing sources (type, platform, leads, cost-per-lead) with a collapsible add-source form and growth metrics.
- **Props:** `{ onEditClick?: (type: string, item: any) => void }`
- **Variants/State:** local state for page, perPage, detailsOpen, activeFilters; memoized via `memo`
- **Uses:** `TableWithPagination`, `FilterBar`, `GrowthMetrics`, `useFilters` hook, ui-kit `Card`/`Badge`/`Button`/`Input`/`Label`/`Textarea`/`Select`/`Collapsible`

### automation-workspace-components (multi-export module)
- **Path:** `apps/tech-app/tech_components/automation-workspace-components.tsx`
- **Kind:** react (barrel of related components/constants)
- **Purpose:** Shared building blocks for the automations/workflow builder UI: status/trigger icon-label maps, mini flow previews, charts (performance, throughput, step-type/trigger distribution), health badges/summary, stat cards with trend, an automation detail panel, and a template gallery.
- **Props:** varies per export — key ones: `MiniFlowPreview({ steps })`, `ConversionFunnel({ entered, completed })`, `MiniSparkline({...})`, `HealthBadge({ health })`, `PerformanceChart({ automations })`, `ThroughputTimeline({ automations })`, `StatCardWithTrend({...})`, `HealthSummaryPanel({...})`, `StepTypeDistribution({ automations })`, `TriggerDistribution({ automations })`, `AutomationDetail({...})`, `TemplateGallery({...})`
- **Variants/State:** `AutomationDetail`/`TemplateGallery` hold local UI state (e.g. selection/expansion); charts driven by Recharts primitives
- **Uses:** Recharts (`Area`, `Bar`, `CartesianGrid`, `Cell`, `ResponsiveContainer`, `ChartTooltip`, `XAxis`, `YAxis` via @wa-aas/ui-kit chart wrapper), lucide icons, `analyzeWorkflow`/`countAutomationSteps` (../logic/automationWorkspace), `createAutomationTrendData` (../utils/mock-helpers-automations), `Automation`/`AutomationStep`/`AutomationTemplate`/`WorkflowInsight` types (../models/automations)

#### apps/tech-app/tech_components/chat

### ChatPreferenceControls
- **Path:** `apps/tech-app/tech_components/chat/ChatPreferenceControls.tsx`
- **Kind:** react
- **Purpose:** Settings form for chat display/behavior preferences — message density, bubble style, avatars, timestamps, typing indicators, read receipts, grouping, threading, enter-to-send, animations, spell check.
- **Props:** `{ settings: ChatPreferenceSettings; onSettingChange: <K extends keyof ChatPreferenceSettings>(key: K, value: ChatPreferenceSettings[K]) => void; disabled?: boolean; error?: string | null }`
- **Variants/State:** controlled entirely by parent-provided `settings`/`onSettingChange`; shows an inline error alert when `error` is set
- **Uses:** ui-kit `Alert`/`AlertDescription`, `Label`, `Select*`, `Separator`, `Switch`, `ChatPreferenceSettings` type (../../src/lib/userPreferences)
