<!-- bucket 0007 -->

#### apps/app-shell-app/shell_components

### ImageWithFallback
- **Path:** `apps/app-shell-app/shell_components/image-with-fallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps to an inline base64 broken-image placeholder graphic on `onError`.
- **Props:** `ImgHTMLAttributes<HTMLImageElement>` (plus `data-slot`/`data-asset-slot` passthrough)
- **Variants/State:** local `didError` boolean state
- **Uses:** —

### InputOTP / InputOTPGroup / InputOTPSlot / InputOTPSeparator
- **Path:** `apps/app-shell-app/shell_components/input-otp.tsx`
- **Kind:** react
- **Purpose:** One-time-passcode input built on `input-otp`'s `OTPInput`, with per-slot active/caret rendering and group-level validation styling.
- **Props:** `InputOTP: ComponentProps<typeof OTPInput> & { containerClassName? }`; `InputOTPGroup: ComponentProps<"div"> & { validationState? }`; `InputOTPSlot: { index: number } & ComponentProps<"div">`; `InputOTPSeparator: ComponentProps<"div">`
- **Variants/State:** `validationState` (warning/success/error) on group; active/caret state per slot via `OTPInputContext`
- **Uses:** `input-otp`, lucide `MinusIcon`, shell `cn`/`FieldValidationState` util

### Input
- **Path:** `apps/app-shell-app/shell_components/input.tsx`
- **Kind:** react
- **Purpose:** Styled base `<input>` field with token-driven surface/border/focus styling and validation state.
- **Props:** `ComponentProps<"input"> & { validationState?: FieldValidationState }`
- **Variants/State:** `validationState` (warning/success/error)
- **Uses:** shell `cn`, `fieldValidationClasses`

### Label
- **Path:** `apps/app-shell-app/shell_components/label.tsx`
- **Kind:** react
- **Purpose:** Radix `Label` wrapper with disabled/peer-disabled styling.
- **Props:** `ComponentProps<typeof LabelPrimitive.Root>`
- **Variants/State:** —
- **Uses:** `@radix-ui/react-label`

### LaunchpadBrand (+ resolveLaunchpadHref)
- **Path:** `apps/app-shell-app/shell_components/launchpad-brand.tsx`
- **Kind:** react
- **Purpose:** Brand logo/link to `/launchpad`, animating label visibility and rewriting the href to the dev shell port (3000) when on a local non-shell port.
- **Props:** `{ href?: string; label?: string; showLabel?: boolean; theme?: "light"|"dark"; textColor?: string; style?: CSSProperties }`
- **Variants/State:** `showLabel` toggle drives width/opacity transition; local `resolvedHref` state via effect
- **Uses:** lucide `Layers`

### ChartLoadingShell / LazyChartContainer / createLazyChart
- **Path:** `apps/app-shell-app/shell_components/lazy-chart.tsx`
- **Kind:** react
- **Purpose:** Skeleton placeholder plus `next/dynamic`-based lazy loader for the shared `ChartContainer` (and a generic lazy-chart factory), avoiding SSR for chart libs.
- **Props:** `ChartLoadingShell: ComponentProps<"div">`; `LazyChartContainer: ChartContainerProps`; `createLazyChart<TProps>(loader)`
- **Variants/State:** —
- **Uses:** `next/dynamic`, shell `chart` module's `ChartContainer`

### Menubar family
- **Path:** `apps/app-shell-app/shell_components/menubar.tsx`
- **Kind:** react
- **Purpose:** Full Radix Menubar primitive wrapper set (menu, trigger, content, items, checkbox/radio items, submenu, separators, shortcuts) with design-token styling.
- **Props:** each sub-component forwards its Radix primitive's props; `MenubarItem` adds `{ inset?: boolean; variant?: "default"|"destructive" }`
- **Variants/State:** item `variant` destructive styling; open/closed data-state animations
- **Uses:** `@radix-ui/react-menubar`, lucide `CheckIcon`/`ChevronRightIcon`/`CircleIcon`

### MiniAreaChart
- **Path:** `apps/app-shell-app/shell_components/mini-area-chart.tsx`
- **Kind:** react
- **Purpose:** Hand-rolled responsive SVG multi-series area/line chart with hover tooltip and resize-observed width.
- **Props:** `{ data: DataPoint[]; series: SeriesConfig[]; labelKey: string; height?: number }`
- **Variants/State:** hover `tooltip` state, `svgWidth` via ResizeObserver
- **Uses:** —

### MiniDonut
- **Path:** `apps/app-shell-app/shell_components/mini-donut.tsx`
- **Kind:** react
- **Purpose:** Hand-rolled SVG donut chart with per-segment hover highlighting and a floating value tooltip.
- **Props:** `{ data: DonutSegment[]; width?: number; height?: number; innerRadius?: number; outerRadius?: number; paddingAngle?: number }`
- **Variants/State:** `hovered` segment index state
- **Uses:** —

### MobileKeyboardProvider / useMobileKeyboardContext
- **Path:** `apps/app-shell-app/shell_components/mobile-keyboard-provider.tsx`
- **Kind:** context/provider
- **Purpose:** Detects mobile devices/on-screen keyboard via `visualViewport`, prevents input-zoom, and scrolls focused inputs into view; exposes state/actions via context.
- **Props:** `{ children: ReactNode; adjustViewport?: boolean; scrollToInput?: boolean; preventZoom?: boolean; inputSelector?: string }`
- **Variants/State:** `isVisible`, `height`, `isMobile`, `isSupported` state; adds `platform-ios`/`platform-android`/`platform-browser` body classes
- **Uses:** —

### Modal / ConfirmDialog / EmptyState
- **Path:** `apps/app-shell-app/shell_components/modal.tsx`
- **Kind:** react
- **Purpose:** Radix-Dialog-based generic modal with title/subtitle/close button; a confirm dialog variant (danger/default); and an empty-state block (icon, title, description, optional CTA).
- **Props:** `Modal: { open; onClose; title; subtitle?; children; size?: "sm"|"md"|"lg"|"xl" }`; `ConfirmDialog: { open; onClose; onConfirm; title; message; confirmLabel?; variant?: "danger"|"default" }`; `EmptyState: { icon: ReactNode|LucideIcon; title; description; action?: {label; onClick} }`
- **Variants/State:** `Modal.size`, `ConfirmDialog.variant`
- **Uses:** `@radix-ui/react-dialog`, lucide `X`

### NavigationMenu family
- **Path:** `apps/app-shell-app/shell_components/navigation-menu.tsx`
- **Kind:** react
- **Purpose:** Radix NavigationMenu wrapper set (root/list/item/trigger/content/link/indicator/viewport) with cva trigger styling.
- **Props:** `NavigationMenu` adds `{ viewport?: boolean }`; others forward their Radix props
- **Variants/State:** open/closed motion data-states
- **Uses:** `@radix-ui/react-navigation-menu`, `class-variance-authority`, lucide `ChevronDownIcon`

### Pagination family
- **Path:** `apps/app-shell-app/shell_components/pagination.tsx`
- **Kind:** react
- **Purpose:** Pagination nav (`Pagination`, `PaginationContent/Item/Link/Previous/Next/Ellipsis`) built on the shared `Button` variants.
- **Props:** `PaginationLink: { isActive? } & Pick<ButtonProps,"size"> & ComponentProps<"a">`
- **Variants/State:** `isActive` toggles outline/ghost button variant
- **Uses:** shell `Button`/`buttonVariants`, lucide chevrons/ellipsis icons

### Popover / PopoverTrigger / PopoverContent / PopoverAnchor
- **Path:** `apps/app-shell-app/shell_components/popover.tsx`
- **Kind:** react
- **Purpose:** Thin Radix Popover wrapper set with token-styled content panel.
- **Props:** forwards Radix Popover primitive props
- **Variants/State:** —
- **Uses:** `@radix-ui/react-popover`

### PricingTable
- **Path:** `apps/app-shell-app/shell_components/pricing-table.tsx`
- **Kind:** react
- **Purpose:** Stateless responsive pricing-plan grid (cards with badge, price, feature list, CTA) driven by a `PricingPlan[]` view-model.
- **Props:** `{ plans: PricingPlan[]; selectedId?; onSelectPlan?; formatPrice?; currency?; ctaLabel? } & Omit<ComponentProps<"div">,"onSelect">`
- **Variants/State:** controlled `selectedId` selection; `plan.featured` styling
- **Uses:** shell `Badge`, `Button`, `Card*`, `@wa-aas/checkout-core/view-models` `PricingPlan` type

### Progress
- **Path:** `apps/app-shell-app/shell_components/progress.tsx`
- **Kind:** react
- **Purpose:** Radix Progress bar wrapper translating `value` into an indicator transform.
- **Props:** `ComponentProps<typeof ProgressPrimitive.Root>`
- **Variants/State:** —
- **Uses:** `@radix-ui/react-progress`

### RadioGroup / RadioGroupItem
- **Path:** `apps/app-shell-app/shell_components/radio-group.tsx`
- **Kind:** react
- **Purpose:** Radix RadioGroup wrapper with group-level validation state bridged from `aria-invalid` to `data-validation`, styled per item.
- **Props:** `RadioGroup: ComponentProps<typeof RadioGroupPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState` (warning/success/error)
- **Uses:** `@radix-ui/react-radio-group`, lucide `CircleIcon`

### ResizablePanelGroup / ResizablePanel / ResizableHandle
- **Path:** `apps/app-shell-app/shell_components/resizable.tsx`
- **Kind:** react
- **Purpose:** `react-resizable-panels` wrapper with an optional grip-handle affordance.
- **Props:** `ResizableHandle` adds `{ withHandle? }`; others forward library props
- **Variants/State:** —
- **Uses:** `react-resizable-panels`, lucide `GripVerticalIcon`

### ScrollArea / ScrollBar
- **Path:** `apps/app-shell-app/shell_components/scroll-area.tsx`
- **Kind:** react
- **Purpose:** Radix ScrollArea wrapper with a custom scrollbar/thumb.
- **Props:** `ScrollBar` adds `orientation` ("vertical"|"horizontal")
- **Variants/State:** —
- **Uses:** `@radix-ui/react-scroll-area`

### Select family
- **Path:** `apps/app-shell-app/shell_components/select.tsx`
- **Kind:** react
- **Purpose:** Radix Select wrapper set (trigger/content/item/label/separator/scroll buttons) with size and field-validation styling.
- **Props:** `SelectTrigger: { size?: "sm"|"default"; validationState? }`
- **Variants/State:** `size`, `validationState`
- **Uses:** `@radix-ui/react-select`, lucide check/chevron icons

### Separator
- **Path:** `apps/app-shell-app/shell_components/separator.tsx`
- **Kind:** react
- **Purpose:** Radix Separator wrapper (horizontal/vertical divider line).
- **Props:** `ComponentProps<typeof SeparatorPrimitive.Root>`
- **Variants/State:** `orientation`
- **Uses:** `@radix-ui/react-separator`

### Sheet family
- **Path:** `apps/app-shell-app/shell_components/sheet.tsx`
- **Kind:** react
- **Purpose:** Radix Dialog-based slide-in "sheet" panel (from any of 4 sides) with header/footer/title/description slots and optional close button.
- **Props:** `SheetContent: { showCloseButton?: boolean; side?: "top"|"right"|"bottom"|"left" } & ComponentProps<typeof SheetPrimitive.Content>`
- **Variants/State:** `side`
- **Uses:** `@radix-ui/react-dialog`, lucide `XIcon`

### Skeleton
- **Path:** `apps/app-shell-app/shell_components/skeleton.tsx`
- **Kind:** react
- **Purpose:** Generic loading-placeholder `<div>` (`.wa-skeleton` class).
- **Props:** `ComponentProps<"div">`
- **Variants/State:** —
- **Uses:** —

### Slider
- **Path:** `apps/app-shell-app/shell_components/slider.tsx`
- **Kind:** react
- **Purpose:** Radix Slider wrapper supporting single/range thumbs with validation-state coloring.
- **Props:** `ComponentProps<typeof SliderPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState`, thumb count derived from `value`/`defaultValue`
- **Uses:** `@radix-ui/react-slider`

### Toaster
- **Path:** `apps/app-shell-app/shell_components/sonner.tsx`
- **Kind:** react
- **Purpose:** `sonner` toast renderer wired to `next-themes` and token-based colors.
- **Props:** `ToasterProps`
- **Variants/State:** theme-driven (light/dark/system)
- **Uses:** `sonner`, `next-themes`

### Spinner
- **Path:** `apps/app-shell-app/shell_components/spinner.tsx`
- **Kind:** react
- **Purpose:** Loading spinner `<div role="status">` with size variants.
- **Props:** `ComponentProps<"div"> & { size?: "sm"|"md"|"lg" }`
- **Variants/State:** `size`
- **Uses:** —

### Switch
- **Path:** `apps/app-shell-app/shell_components/switch.tsx`
- **Kind:** react
- **Purpose:** Radix Switch (toggle) wrapper with validation-state styling.
- **Props:** `ComponentProps<typeof SwitchPrimitive.Root> & { validationState? }`
- **Variants/State:** `validationState`, checked/unchecked
- **Uses:** `@radix-ui/react-switch`

### Table family
- **Path:** `apps/app-shell-app/shell_components/table.tsx`
- **Kind:** react
- **Purpose:** Plain HTML `<table>` primitive set (container, header, body, footer, row, head, cell, caption) with token styling and horizontal scroll wrapper.
- **Props:** each forwards its native element's `ComponentProps`
- **Variants/State:** —
- **Uses:** —

### Tabs family
- **Path:** `apps/app-shell-app/shell_components/tabs.tsx`
- **Kind:** react
- **Purpose:** Radix Tabs wrapper (root/list/trigger/content) with token-styled pill tab list.
- **Props:** forwards Radix Tabs primitive props
- **Variants/State:** active/inactive tab data-state
- **Uses:** `@radix-ui/react-tabs`

### Textarea
- **Path:** `apps/app-shell-app/shell_components/textarea.tsx`
- **Kind:** react
- **Purpose:** Styled multi-line text field with validation state.
- **Props:** `ComponentProps<"textarea"> & { validationState? }`
- **Variants/State:** `validationState`
- **Uses:** —

### ToggleGroup / ToggleGroupItem
- **Path:** `apps/app-shell-app/shell_components/toggle-group.tsx`
- **Kind:** react
- **Purpose:** Radix ToggleGroup wrapper propagating variant/size from the group root down to items via context.
- **Props:** `VariantProps<typeof toggleVariants>` on both root and items
- **Variants/State:** `variant` ("default"|"outline"), `size`
- **Uses:** `@radix-ui/react-toggle-group`, local `toggleVariants` from `toggle.tsx`

### Toggle (+ toggleVariants)
- **Path:** `apps/app-shell-app/shell_components/toggle.tsx`
- **Kind:** react
- **Purpose:** Radix Toggle (pressed button) wrapper with cva variant/size styling.
- **Props:** `ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>`
- **Variants/State:** `variant` ("default"|"outline"), `size` ("default"|"sm"|"lg")
- **Uses:** `@radix-ui/react-toggle`, `class-variance-authority`

### Tooltip family
- **Path:** `apps/app-shell-app/shell_components/tooltip.tsx`
- **Kind:** react
- **Purpose:** Radix Tooltip wrapper set (provider auto-wrapped into `Tooltip`, trigger, content with arrow).
- **Props:** forwards Radix Tooltip primitive props
- **Variants/State:** —
- **Uses:** `@radix-ui/react-tooltip`

### workspace-loader-bar / workspace-loading-card / workspace-shell-loading
- **Path:** `apps/app-shell-app/shell_components/workspace-loader-bar.tsx`, `workspace-loading-card.tsx`, `workspace-shell-loading.tsx`
- **Kind:** react (barrel re-export)
- **Purpose:** Each file is a one-line `export * from "@wa-aas/app-shell/components/<name>"` re-export; the real implementation lives in `@wa-aas/app-shell`, not in `shell_components`.
- **Props:** n/a (barrel)
- **Variants/State:** —
- **Uses:** —

### Sidebar system (useSidebar, SidebarProvider, Sidebar, SidebarTrigger/Rail/Inset/Input/Header/Footer/Separator/Content/Group*/Menu*)
- **Path:** `apps/app-shell-app/shell_components/sidebar.tsx`
- **Kind:** react (large composite component set, ~726 lines)
- **Purpose:** Full collapsible application-sidebar system: context/provider for open/collapsed/mobile state, the sidebar shell itself (offcanvas/icon/none collapsible modes, left/right side), plus menu/group/submenu building blocks and a loading skeleton menu item.
- **Props:** `SidebarProvider: { defaultOpen?; open?; onOpenChange?; ...ComponentProps<"div"> }`; `Sidebar: { side?: "left"|"right"; variant?: "sidebar"|"floating"|"inset"; collapsible?: "offcanvas"|"icon"|"none" }`; `SidebarMenuButton`/`SidebarMenuAction` add `asChild`/`isActive`/tooltip-related props
- **Variants/State:** open/collapsed (desktop) + openMobile (via `useIsMobile`), keyboard shortcut toggle, `data-state`/`data-collapsible`/`data-variant`/`data-side` attributes throughout
- **Uses:** shell `Sheet`, `Tooltip`, `Input`, `Separator`, `Skeleton`, `Button`, internal `useIsMobile` hook

### DesignSystemMotionProvider / MotionBox / FadeIn / ScaleIn / SlideIn / Stagger / StaggerItem / RevealOnScroll / PressableMotion / LottiePrimitive / RivePrimitive (+ motion hooks/loaders)
- **Path:** `apps/app-shell-app/shell_components/motion.tsx`
- **Kind:** util-with-jsx (large motion/animation utility module, ~1397 lines)
- **Purpose:** Central design-system animation layer: wraps `motion/react` primitives with token-driven durations/easings, exposes declarative building blocks (`FadeIn`, `ScaleIn`, `SlideIn`, `Stagger`/`StaggerItem`, `RevealOnScroll`, `PressableMotion`), a `DesignSystemMotionProvider` for reduced-motion/global config, lazy loaders for optional animation libs (gsap, anime, auto-animate, lenis, react-spring, rive, use-gesture), and hooks (`useGsapAnimation`, `useGsapScrollTrigger`, `useAnimeAnimation`, `useAutoAnimate`, `useLenisScroll`).
- **Props:** varies per component/hook — declarative wrappers take `variants`/`transition`/direction/duration-key style props layered over `HTMLMotionProps`
- **Variants/State:** motion presets (fade/scale/slide-*), duration keys (instant/fast/normal/slow/scroll/reduced), easing keys (standard/in/out/emphasized), reduced-motion behavior (pause/stop/poster/hide)
- **Uses:** `motion/react` (`AnimatePresence`, `MotionConfig`, `motion`, `useInView`, `useReducedMotion`), optional dynamic imports of `gsap`, `gsap/ScrollTrigger`, and other animation libs

#### apps/app-shell-app/shell_pages

### APIDocsPage
- **Path:** `apps/app-shell-app/shell_pages/APIDocsPage.tsx`
- **Kind:** page-level
- **Purpose:** Full API-reference documentation page: searchable/categorized endpoint catalog (auth, etc.) rendered as cards/tabs with copy-to-clipboard code samples.
- **Props:** none (uses internal `useEndpointCatalog` hook + local `./api-docs-catalog` data)
- **Variants/State:** search query, selected category/tab, copied-code state
- **Uses:** `@wa-aas/ui-kit/primitives` (`Card*`, `Tabs*`, `Badge`, `Button`, `Input`, `Separator`, `Alert*`, `ScrollArea`), `@wa-aas/workspace-ui/LegacyWorkspaceLayout` `Layout`, local `appDomainApiEndpoints`/`APIEndpoint` from `./api-docs-catalog`

### AgenticWorkflowBuilderPage
- **Path:** `apps/app-shell-app/shell_pages/AgenticWorkflowBuilderPage.tsx`
- **Kind:** page-level
- **Purpose:** Visual workflow/automation builder page: node palette (triggers/actions/agents/integrations), canvas with draggable nodes and connections, per-node config sheet.
- **Props:** default export, no external props (internal `WorkflowNode`/`WorkflowConnection` state)
- **Variants/State:** node/connection arrays, selected node, drag position state, category/tab filters
- **Uses:** `@wa-aas/ui-kit/primitives` (`Card*`, `Button`, `Input`, `Label`, `Tabs*`, `Sheet*`, `Select*`, `Textarea`, `Badge`, `Switch`), many lucide icons
