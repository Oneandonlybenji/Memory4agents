<!-- bucket 0006 -->

#### apps/app-shell-app/shell_components — design-system showcase / kitchen-sink components

### ColorPalette
- **Path:** `apps/app-shell-app/shell_components/ColorPalette.tsx`
- **Kind:** react
- **Purpose:** Renders the full brand color system (11 scales, ~110 swatches) as a click-to-copy grid.
- **Props:** `none`
- **Variants/State:** local `copiedColor` state for the "Copied!" toast.
- **Uses:** none (self-contained, inline tokens).

### ComponentShowcase
- **Path:** `apps/app-shell-app/shell_components/ComponentShowcase.tsx`
- **Kind:** react
- **Purpose:** Top-level design-system demo shell with a sticky nav switching between Buttons/Colors/Typography/Spacing/Viewports/Themes/A11y/Icons/Avatars/Full-Library views.
- **Props:** `none`
- **Variants/State:** `theme` (light/glass), `appTheme` (light/dark/system), `showSettings`, `currentView`.
- **Uses:** `Button`, `ThemeSettings`, `ColorPalette`, `AccessibilityGuide`, `TypographySystem`, `SpacingSystem`, `ThemeConfiguration`, `ViewportsGuide`, `IconLibrary`, `AvatarLibrary`, `FullLibrary`.

### FullLibrary
- **Path:** `apps/app-shell-app/shell_components/FullLibrary.tsx`
- **Kind:** react
- **Purpose:** Single-page "everything" design-system doc: hero + search + scrollspy sidebar over a canonical UI component checklist, buttons demo, and every showcase sub-section.
- **Props:** `none`
- **Variants/State:** scroll-tracked `activeSection`, `visitedSections`, `searchQuery`/`searchFocused`, Cmd/Ctrl+K focus shortcut, back-to-top visibility.
- **Uses:** `Button`, `ColorPalette`, `AccessibilityGuide`, `TypographySystem`, `SpacingSystem`, `ThemeConfiguration`, `ViewportsGuide`, `IconLibrary`, `AvatarLibrary`; internal `SectionCard`, `ComponentChecklistContent`, `ButtonsContent`.

### IconLibrary
- **Path:** `apps/app-shell-app/shell_components/IconLibrary.tsx`
- **Kind:** react
- **Purpose:** Browsable/searchable grid of all Lucide icons, auto-categorized by keyword regex, with click-to-copy JSX snippet.
- **Props:** `none`
- **Variants/State:** `searchQuery`, `selectedCategory` (20 categories), `copiedIcon`.
- **Uses:** `lucide-react` (entire icon set via `* as LucideIcons`).

### ImageWithFallback
- **Path:** `apps/app-shell-app/shell_components/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in broken-image SVG placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** `didError` local state.
- **Uses:** none.

### OnboardingMilestoneLink
- **Path:** `apps/app-shell-app/shell_components/OnboardingMilestoneLink.tsx`
- **Kind:** react
- **Purpose:** Link wrapper that reports an app onboarding milestone event on navigation.
- **Props:** `{ href: string; children: ReactNode; className?: string; style?: CSSProperties; documentNavigation?: boolean; operatingModePreference?: OperatingMode; userCohortPreference?: UserCohort; appId: ShellAppId; milestone: AppOnboardingMilestone; enabled?: boolean; primaryGoal?: string|null; task?: string|null; source: string; "aria-label"?: string }`
- **Variants/State:** `—`
- **Uses:** `SubAppTransitionLink`, `reportAppOnboardingMilestone`.

### OnboardingTooltip
- **Path:** `apps/app-shell-app/shell_components/OnboardingTooltip.tsx`
- **Kind:** react
- **Purpose:** Tooltip wrapper for onboarding hints that reports viewed/dismissed telemetry events and supports manual dismissal.
- **Props:** `{ target: OnboardingTooltipTarget; appId?: ShellAppId|null; primaryGoal?: string|null; children: ReactNode; className?: string; content?: ReactNode; side?: "top"|"right"|"bottom"|"left"; align?: "start"|"center"|"end"; disabled?: boolean }`
- **Variants/State:** `dismissed`, `viewedRef` (view-once guard).
- **Uses:** `AppShellTooltip`.

### SpacingSystem
- **Path:** `apps/app-shell-app/shell_components/SpacingSystem.tsx`
- **Kind:** react
- **Purpose:** Interactive border-radius editor (slider + presets + live preview) plus static spacing-scale table and padding/gap usage examples.
- **Props:** `none`
- **Variants/State:** `customRadius`/`selectedRadius`.
- **Uses:** none (inline tokens).

### ThemeConfiguration
- **Path:** `apps/app-shell-app/shell_components/ThemeConfiguration.tsx`
- **Kind:** react
- **Purpose:** Demonstrates base theme (light/dark) + glass-mode enhancement toggle with preview swatches and implementation code snippets.
- **Props:** `none`
- **Variants/State:** `baseTheme` (light/dark), `glassMode`.
- **Uses:** none.

### ThemeSettings
- **Path:** `apps/app-shell-app/shell_components/ThemeSettings.tsx`
- **Kind:** react
- **Purpose:** Appearance/branding settings panel: light/dark/system theme picker cards, display density select, show-avatars toggle.
- **Props:** `{ theme: "light"|"dark"|"system"; onThemeChange: (theme) => void }`
- **Variants/State:** `showAvatars`, `displayDensity`, `mobilePlatform` (declared, unused in render).
- **Uses:** none (inline SVGs).

### TypographySystem
- **Path:** `apps/app-shell-app/shell_components/TypographySystem.tsx`
- **Kind:** react
- **Purpose:** Static reference doc for the responsive type scale (H1–Body across 8 viewports), font weights, guidelines, and CSS clamp() implementation examples.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `lucide-react` (`Type`).

### ViewportsGuide
- **Path:** `apps/app-shell-app/shell_components/ViewportsGuide.tsx`
- **Kind:** react
- **Purpose:** Static reference doc for the 8-device responsive breakpoint system (watch→TV) with comparison bars, device list, and CSS/Tailwind config snippets.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `lucide-react` device icons.

### WorkspaceWelcomeCard
- **Path:** `apps/app-shell-app/shell_components/WorkspaceWelcomeCard.tsx`
- **Kind:** react
- **Purpose:** Dismissible fixed-position "setup complete" onboarding toast shown after `?onboarding=1`, linking into the target workspace.
- **Props:** `{ workspaceId?: string; onboardingGoal?: string|null }`
- **Variants/State:** `isVisible`; strips the `onboarding` query param on mount via `history.replaceState`.
- **Uses:** `getShellAppById` (routes).

#### apps/app-shell-app/shell_components — shadcn/Radix-style UI primitives

### Accordion
- **Path:** `apps/app-shell-app/shell_components/accordion.tsx`
- **Kind:** react
- **Purpose:** Radix Accordion wrapper (Root/Item/Trigger/Content) with chevron rotation animation.
- **Props:** passthrough of `@radix-ui/react-accordion` props per part.
- **Variants/State:** open/closed via Radix data-state.
- **Uses:** `@radix-ui/react-accordion`, `cn`.

### AlertDialog
- **Path:** `apps/app-shell-app/shell_components/alert-dialog.tsx`
- **Kind:** react
- **Purpose:** Radix AlertDialog wrapper (Trigger/Portal/Overlay/Content/Header/Footer/Title/Description/Action/Cancel) styled with modal design tokens.
- **Props:** passthrough of `@radix-ui/react-alert-dialog` props per part.
- **Variants/State:** open/closed animations via data-state.
- **Uses:** `@radix-ui/react-alert-dialog`, `buttonVariants`, `cn`.

### Alert
- **Path:** `apps/app-shell-app/shell_components/alert.tsx`
- **Kind:** react
- **Purpose:** Alert box (root + Title + Description) with icon-aware grid layout.
- **Props:** `React.ComponentProps<"div"> & VariantProps<typeof alertVariants>`
- **Variants/State:** `variant`: default | destructive | success | warning | info.
- **Uses:** `class-variance-authority`, `cn`.

### AspectRatio
- **Path:** `apps/app-shell-app/shell_components/aspect-ratio.tsx`
- **Kind:** react
- **Purpose:** Thin wrapper around Radix `AspectRatio.Root`.
- **Props:** passthrough of `@radix-ui/react-aspect-ratio` Root props.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-aspect-ratio`.

### AssetSlot (+ AssetAnimationSlot, AssetIconSlot, AssetLottieSlot, AssetPhotoSlot, AssetPreviewSlot, AssetVideoSlot)
- **Path:** `apps/app-shell-app/shell_components/asset-slots.tsx`
- **Kind:** react
- **Purpose:** Generic polymorphic "asset slot" marker element (`data-asset-slot`) with typed convenience wrappers per asset kind (icon/photo/video/lottie/animation/preview).
- **Props:** `AssetSlotProps<T> = { as?: T; assetSlot: AssetSlotKind; className?: string } & rest`
- **Variants/State:** `assetSlot` kind union.
- **Uses:** `cn`.

### Avatar (+ AvatarImage, AvatarFallback)
- **Path:** `apps/app-shell-app/shell_components/avatar.tsx`
- **Kind:** react
- **Purpose:** Radix Avatar wrapper with circular image/fallback slots.
- **Props:** passthrough of `@radix-ui/react-avatar` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-avatar`, `cn`.

### Badge
- **Path:** `apps/app-shell-app/shell_components/badge.tsx`
- **Kind:** react
- **Purpose:** Inline tag/badge component built on CVA with token-driven color variants.
- **Props:** `React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }`
- **Variants/State:** `variant`: default|secondary|destructive|outline|success|warning|info; `size`: sm|default|lg; `shape`: default|pill.
- **Uses:** `@radix-ui/react-slot`, `class-variance-authority`, `cn`.

### Breadcrumb (+ List, Item, Link, Page, Separator, Ellipsis)
- **Path:** `apps/app-shell-app/shell_components/breadcrumb.tsx`
- **Kind:** react
- **Purpose:** Semantic breadcrumb nav parts (`nav`/`ol`/`li`/`a`/`span`) with chevron separator and ellipsis overflow marker.
- **Props:** passthrough of native element props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-slot`, `lucide-react` (ChevronRight, MoreHorizontal), `cn`.

### Button (+ CloseButton, buttonVariants)
- **Path:** `apps/app-shell-app/shell_components/button.tsx`
- **Kind:** react
- **Purpose:** Core button component with CVA variants/sizes, optional `asChild` polymorphism, and a `loading` state that shows a spinner and sets aria-busy.
- **Props:** `React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean; loading?: boolean }`
- **Variants/State:** `variant`: default|destructive|outline|secondary|ghost|link|success|warning|info; `size`: xs|default|sm|lg|icon|icon-sm|icon-lg.
- **Uses:** `@radix-ui/react-slot`, `class-variance-authority`, `lucide-react` (Loader2Icon, XIcon), `cn`. `CloseButton` is an icon-only ghost Button preset.

### Calendar
- **Path:** `apps/app-shell-app/shell_components/calendar.tsx`
- **Kind:** react
- **Purpose:** Styled wrapper around `react-day-picker`'s `DayPicker` with token-driven classNames for nav/day/selection states.
- **Props:** `React.ComponentProps<typeof DayPicker>`
- **Variants/State:** single/range mode support via `props.mode`; today/selected/outside/disabled day states.
- **Uses:** `react-day-picker`, `buttonVariants`, `lucide-react` (ChevronLeft/Right), `cn`.

### Card (+ CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter)
- **Path:** `apps/app-shell-app/shell_components/card.tsx`
- **Kind:** react
- **Purpose:** Composable card container parts with token-driven surface/border styling.
- **Props:** `React.ComponentProps<"div">` per part.
- **Variants/State:** `—`
- **Uses:** `cn`.

### Carousel (+ CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, useCarousel)
- **Path:** `apps/app-shell-app/shell_components/carousel.tsx`
- **Kind:** react
- **Purpose:** Embla-powered carousel with keyboard arrow support and prev/next controls, exposing an `api` via context and optional `setApi` callback.
- **Props:** `{ opts?; plugins?; orientation?: "horizontal"|"vertical"; setApi?: (api) => void } & React.ComponentProps<"div">`
- **Variants/State:** `canScrollPrev`/`canScrollNext`; horizontal/vertical orientation.
- **Uses:** `embla-carousel-react`, `Button`, `lucide-react` (ArrowLeft/Right), `cn`.

### CartSummary
- **Path:** `apps/app-shell-app/shell_components/cart-summary.tsx`
- **Kind:** react
- **Purpose:** Presentational order-summary card that lists cart line items, derives the subtotal, and renders an optional footer (e.g. checkout button).
- **Props:** `{ items: CartItem[]; currency?: string; title?: string; formatPrice?: (cents, currency?) => string; onRemoveItem?: (item) => void; footer?: ReactNode } & React.ComponentProps<"div">`
- **Variants/State:** derives `totalCents` from items; empty-cart message.
- **Uses:** `Button`, `Card`/`CardHeader`/`CardContent`/`CardFooter`/`CardTitle`, `@wa-aas/checkout-core` `CartItem`, `cn`.

### Chart primitives (ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, + re-exported Recharts chart types)
- **Path:** `apps/app-shell-app/shell_components/chart.tsx`
- **Kind:** react
- **Purpose:** Recharts wrapper layer: theming via injected `<style>` CSS vars per series color, token-styled tooltip/legend content renderers, and an accessibility-layer HOC applied to all chart type exports (AreaChart, BarChart, PieChart, etc.).
- **Props:** `ChartContainerProps = { config: ChartConfig } & React.ComponentProps<"div">`; `ChartTooltipProps` extends Recharts Tooltip props.
- **Variants/State:** `indicator`: line|dot|dashed on `ChartTooltipContent`.
- **Uses:** `recharts`, `cn`.

### Checkbox
- **Path:** `apps/app-shell-app/shell_components/checkbox.tsx`
- **Kind:** react
- **Purpose:** Radix Checkbox wrapper with check-icon indicator and field validation state styling.
- **Props:** `React.ComponentProps<typeof CheckboxPrimitive.Root> & { validationState?: FieldValidationState }`
- **Variants/State:** checked/unchecked/indeterminate via Radix; `validationState`.
- **Uses:** `@radix-ui/react-checkbox`, `lucide-react` (CheckIcon), `cn`, `fieldValidationClasses`.

### CheckoutForm
- **Path:** `apps/app-shell-app/shell_components/checkout-form.tsx`
- **Kind:** react
- **Purpose:** Presentational controlled checkout form (name/email/optional note) with error/status live regions and a submit button; payment fields are slotted via `children`.
- **Props:** `CheckoutFormProps = { values: CheckoutFormValues; onValuesChange?; onSubmit?; submitting?: boolean; submitLabel?: string; error?: string|null; status?: ReactNode; showNote?: boolean; children?: ReactNode } & form props`
- **Variants/State:** `submitting` disables/labels the submit button.
- **Uses:** `Button`, `Input`, `Label`, `@wa-aas/checkout-core` `CheckoutFormValues`, `cn`.

### Collapsible (+ CollapsibleTrigger, CollapsibleContent)
- **Path:** `apps/app-shell-app/shell_components/collapsible.tsx`
- **Kind:** react
- **Purpose:** Thin Radix Collapsible wrapper.
- **Props:** passthrough of `@radix-ui/react-collapsible` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-collapsible`.

### Command (+ CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator)
- **Path:** `apps/app-shell-app/shell_components/command.tsx`
- **Kind:** react
- **Purpose:** `cmdk`-based command palette, with `CommandDialog` wrapping it in a `Dialog` for a searchable modal palette.
- **Props:** passthrough of `cmdk` `Command` primitive props per part; `CommandDialog` adds `title`/`description`.
- **Variants/State:** selected item highlighting via `data-selected`.
- **Uses:** `cmdk`, `Dialog`/`DialogContent`/`DialogHeader`/`DialogTitle`/`DialogDescription`, `lucide-react` (SearchIcon), `cn`.

### ContextMenu (+ Trigger, Group, Portal, Sub, RadioGroup, SubTrigger, SubContent, Content, Item, CheckboxItem, RadioItem, Label, Separator, Shortcut)
- **Path:** `apps/app-shell-app/shell_components/context-menu.tsx`
- **Kind:** react
- **Purpose:** Full Radix ContextMenu wrapper set mirroring DropdownMenu's structure/styling for right-click menus.
- **Props:** passthrough of `@radix-ui/react-context-menu` props per part.
- **Variants/State:** `ContextMenuItem` `variant`: default|destructive; `inset` layout flag.
- **Uses:** `@radix-ui/react-context-menu`, `lucide-react` (CheckIcon, ChevronRightIcon, CircleIcon), `cn`.

### CustomModal
- **Path:** `apps/app-shell-app/shell_components/custom-modal.tsx`
- **Kind:** react
- **Purpose:** Hand-built Radix Dialog-based modal with configurable size, optional header (title/subtitle/close button), used as an alternative to the standard `Dialog` for custom layouts.
- **Props:** `{ open: boolean; onClose: () => void; children: ReactNode; title?; subtitle?; size?: "sm"|"md"|"lg"|"xl"; showHeader?; showCloseButton?; className?; overlayClassName?; headerClassName?; bodyClassName?; closeButtonClassName? }`
- **Variants/State:** `size` controls max-width; conditional header rendering.
- **Uses:** `@radix-ui/react-dialog`, `lucide-react` (X), `cn`.

### DatePicker / DateRangePicker
- **Path:** `apps/app-shell-app/shell_components/date-picker.tsx`
- **Kind:** react
- **Purpose:** Popover-triggered single-date and date-range pickers built on `Calendar` + `Popover`, with clear button and customizable formatting.
- **Props:** `DatePickerProps = { date?; onSelect?; placeholder?; disabled?; className?; disabledDates?; clearable?; clearLabel?; formatDate?; triggerProps?; calendarProps?; popoverContentProps? }`; `DateRangePickerProps` analogous with `from`/`to`/`numberOfMonths`.
- **Variants/State:** `open` popover state; clearable action visibility.
- **Uses:** `Calendar`, `Popover`/`PopoverTrigger`/`PopoverContent`, `Button`, `date-fns`, `lucide-react` (CalendarIcon, X), `cn`.

### Dialog (+ Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description)
- **Path:** `apps/app-shell-app/shell_components/dialog.tsx`
- **Kind:** react
- **Purpose:** Radix Dialog wrapper set with token-driven modal surface styling and an optional built-in close button.
- **Props:** passthrough of `@radix-ui/react-dialog` props per part; `DialogContent` adds `showCloseButton?: boolean`.
- **Variants/State:** open/closed animations.
- **Uses:** `@radix-ui/react-dialog`, `lucide-react` (XIcon), `cn`.

### Drawer (+ Trigger, Portal, Close, Overlay, Content, Header, Footer, Title, Description)
- **Path:** `apps/app-shell-app/shell_components/drawer.tsx`
- **Kind:** react
- **Purpose:** `vaul`-based drawer wrapper supporting top/bottom/left/right directions with a drag handle.
- **Props:** passthrough of `vaul` `Drawer` primitive props per part.
- **Variants/State:** `data-vaul-drawer-direction` driven layout (top/bottom/left/right).
- **Uses:** `vaul`, `cn`.

### DropdownMenu (+ Portal, Trigger, Content, Group, Item, CheckboxItem, RadioGroup, RadioItem, Label, Separator, Shortcut, Sub, SubTrigger, SubContent)
- **Path:** `apps/app-shell-app/shell_components/dropdown-menu.tsx`
- **Kind:** react
- **Purpose:** Full Radix DropdownMenu wrapper set with token-driven menu styling.
- **Props:** passthrough of `@radix-ui/react-dropdown-menu` props per part.
- **Variants/State:** `DropdownMenuItem` `variant`: default|destructive; `inset` flag.
- **Uses:** `@radix-ui/react-dropdown-menu`, `lucide-react` (CheckIcon, ChevronRightIcon, CircleIcon), `cn`.

### Form (+ FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, useFormField)
- **Path:** `apps/app-shell-app/shell_components/form.tsx`
- **Kind:** react
- **Purpose:** `react-hook-form` integration layer providing field context, accessible label/description/message wiring, and validation-state-aware error messaging with tone icons.
- **Props:** `FormField` takes `ControllerProps`; `FormMessage` takes `{ variant?: FieldValidationState } & <p> props`.
- **Variants/State:** `FormMessage` tone: error|warning|success (RHF error always wins).
- **Uses:** `react-hook-form`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `lucide-react` (CircleAlert, CircleCheck, TriangleAlert), `Label`, `cn`.

### HoverCard (+ HoverCardTrigger, HoverCardContent)
- **Path:** `apps/app-shell-app/shell_components/hover-card.tsx`
- **Kind:** react
- **Purpose:** Radix HoverCard wrapper for popover-on-hover content.
- **Props:** passthrough of `@radix-ui/react-hover-card` props per part.
- **Variants/State:** `—`
- **Uses:** `@radix-ui/react-hover-card`, `cn`.

### ImageTooltipHotspot / ImageTooltipOverlay / BeforeAfterTooltipSlider
- **Path:** `apps/app-shell-app/shell_components/image-tooltips.tsx`
- **Kind:** react
- **Purpose:** Image annotation system: positioned tooltip "hotspot" markers over an image (`ImageTooltipOverlay`), plus a draggable/keyboard-accessible before/after comparison slider (`BeforeAfterTooltipSlider`) with its own hotspot layer.
- **Props:** `ImageTooltipOverlayProps = { src; alt; hotspots?; children?; imageClassName?; overlayClassName?; imageProps?; renderHotspot? }`; `BeforeAfterTooltipSliderProps = { before; after; hotspots?; value?; defaultValue?; onValueChange?; label?; step?; showLabels?; ...classNames }`.
- **Variants/State:** hotspot `side`/`align`/`disabled`/`delayDuration`; slider drag state (`isDragging`), controlled/uncontrolled `value`, keyboard stepping (Arrow/Home/End/PageUp/PageDown).
- **Uses:** `ImageWithFallback`, `Tooltip`/`TooltipContent`/`TooltipTrigger`, `lucide-react` (ChevronLeft/Right, Plus), `cn`.
