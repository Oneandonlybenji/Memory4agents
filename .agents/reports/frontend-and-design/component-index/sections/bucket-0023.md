<!-- bucket 0023 -->

#### apps/app-shell-app/src/sandbox/src/pages/tools

### AIStudioPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AIStudioPage.tsx`
- **Kind:** react
- **Purpose:** Sandbox micro-app for an "AI Studio" prompt/model playground — lets a user pick from a list of AI models (GPT-4, Claude, Gemini, DALL-E, etc.) and generate content from a prompt.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `prompt`, `selectedModel`, `generatedContent` local state; wraps content in `Layout` unless `noLayout`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Textarea`, `Input`, `Label`, `Select` (ui-kit primitives), lucide icons.

### AirtableCrmSyncPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableCrmSyncPage.tsx`
- **Kind:** react
- **Purpose:** Micro-app that reviews entity/field mapping between a legacy Airtable base and the CRM schema prior to a one-way sync.
- **Props:** `none` (page component, no props)
- **Variants/State:** static `manifest` (MicroAppManifest, stage "idea"); `entityMappings`/`FieldMapping` local data; uses `useMemo`/`useState`.
- **Uses:** `MicroAppPanel`, `MicroAppShell`, `MicroAppToolbar` (`_micro-app-kit`), `Badge`, react-router `Link`.

### AirtableIntakePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/AirtableIntakePage.tsx`
- **Kind:** react
- **Purpose:** Micro-app visualizing the Airtable intake pipeline (base → tables → metadata → agent artifacts) as staged status.
- **Props:** `none`
- **Variants/State:** `StageStatus` ('done'|'planned'); `IntakeRun`/`PipelineStage` local data; `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell components, `Badge`, react-router `Link`.

### CameraPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CameraPage.tsx`
- **Kind:** react
- **Purpose:** Large sandbox camera/recording tool page with capture controls, settings tabs, mobile adaptation, and gallery-style output.
- **Props:** likely `{ noLayout?: boolean }` (follows page convention); large file (1527 lines).
- **Variants/State:** uses `useState`/`useRef`/`useEffect`, `useIsMobile` hook for responsive variant.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Slider`, `Switch`, `Tabs`, `ScrollArea`, `Select`, many lucide icons (Camera, Video, Aperture, etc.).

### CharactersPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CharactersPage.tsx`
- **Kind:** react
- **Purpose:** Digital-human/avatar character picker tool for creating photorealistic characters for video/presentations.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `selectedModel` state; static `models` list (professional/casual/custom avatars).
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Input`, `Label`, `Select`, lucide icons (User, Users, Sparkles…).

### CreativeBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CreativeBuilderPage.tsx`
- **Kind:** react
- **Purpose:** Node-based creative/visual pipeline builder (nodes + connections graph) for compositing media assets.
- **Props:** none evident from head (page-level component).
- **Variants/State:** `Node`/`Connection` graph state via `useState`/`useRef`/`useCallback`.
- **Uses:** `Card`, `Button`, `Input`, `Label`, `Select`, `Tabs`, many lucide icons (Layers, Palette, Blend, Move, Zoom…).

### CurrencyCommoditiesDeskPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/CurrencyCommoditiesDeskPage.tsx`
- **Kind:** react
- **Purpose:** Finance-operator micro-app tracking FX/crypto/commodity watchlist entries with triage status in one dashboard.
- **Props:** `none`
- **Variants/State:** `WatchlistType`/`TypeFilter`/`TriageStatus` unions; `manifest` (stage "prototype"); `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Tabs`, `Textarea`, lucide icons.

### DevPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/DevPage.tsx`
- **Kind:** react
- **Purpose:** Developer-tool sandbox page embedding a chat composer/timeline (AI-assisted dev chat) alongside code/settings panels.
- **Props:** page-level, no explicit props shown in head.
- **Variants/State:** uses `useChatComposer`/`useChatPreferences` local hooks; `useState`.
- **Uses:** `MessageComposer`, `MessageTimeline`, `ThreadHeader` (`@wa-aas/workspace-ui/chat`), `Button`, `Card`, `Input`, `Badge`, `ScrollArea`, `Tabs`, `Select`, `Sheet`, `Label`, `Separator`.

### DirectMailPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/DirectMailPage.tsx`
- **Kind:** react
- **Purpose:** Direct-mail campaign management tool — create/track mail pieces, recipients, spend, and delivery status.
- **Props:** page-level, `noLayout` convention likely.
- **Variants/State:** `useState`; heavy use of Dialog/Progress for campaign workflow.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Separator`, `Switch`, `ScrollArea`, lucide icons (Mail, Package, Truck, Printer…).

### EventManagementPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/EventManagementPage.tsx`
- **Kind:** react
- **Purpose:** Micro-app describing/launching the standalone local Event Management tool (tasks/vendors/venues/budgets/attendees) via a serve command.
- **Props:** `none`
- **Variants/State:** `manifest` (stage "pilot"); `eventTables` local data; `useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, lucide icons (Database, Server, Terminal…).

### HiringSignalMonitorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx`
- **Kind:** react
- **Purpose:** Monitoring dashboard for company hiring signals (job postings, alerts) to surface prospecting opportunities.
- **Props:** page-level.
- **Variants/State:** `useMemo`/`useState`; uses `toPublicAssetPath` for sandbox asset resolution.
- **Uses:** `Badge`, `Button`, `Card`, `Input`, `Label`, `Progress`, `Select`, `Tabs`, many lucide icons (Radar, ShieldCheck, Bell…).

### LeadScoring
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/LeadScoring.tsx`
- **Kind:** react
- **Purpose:** Lead-scoring rules engine tool — define scoring rules (demographic/behavioral/engagement/firmographic) and view scored leads.
- **Props:** page-level, default export.
- **Variants/State:** `ScoringRule`/`Lead` interfaces; `useState`.
- **Uses:** `Card` family, `Button`, `Badge`, `Progress`, `Input`, `Label`, `Textarea`, `Switch`, `Select`, `Dialog`, lucide icons.

### MacroRecorderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MacroRecorderPage.tsx`
- **Kind:** react
- **Purpose:** UI-automation macro recorder tool — record/play/edit mouse+keyboard macros.
- **Props:** page-level.
- **Variants/State:** `useState`; record/play/pause/stop controls.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Switch`, `ScrollArea`, `Separator`, `Slider`, lucide icons (Bot, MousePointer, Keyboard, Repeat…).

### MetaHumanStudioPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MetaHumanStudioPage.tsx`
- **Kind:** react
- **Purpose:** Near-duplicate of CharactersPage — avatar customization studio ("Characters" heading), likely an earlier/alt naming for the same feature.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `selectedModel` state; same `models` list as CharactersPage.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Tabs`, `Input`, `Label`, `Select`, lucide icons.

### MicroAppTemplatePage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/MicroAppTemplatePage.tsx`
- **Kind:** react | util-with-jsx
- **Purpose:** Meta-tool that scaffolds a new micro-app: generates PascalCase/kebab-case/route names from user input and previews the resulting code.
- **Props:** page-level; uses `useSearchParams`.
- **Variants/State:** `useEffect`/`useMemo`/`useState`; helper functions `toPascalCase`, `toKebabCase`, `toRoutePath`.
- **Uses:** `Button`, `Badge`, `Card`, `Input`, `Tabs`, lucide icons (LayoutTemplate, Wrench, Code2…).

### PrototypeLibraryPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/PrototypeLibraryPage.tsx`
- **Kind:** react
- **Purpose:** Browsable index of archived Figma/community prototype buckets, with search/filter to find promotion candidates.
- **Props:** `none`
- **Variants/State:** `KindFilter` ('all'|'prototype'|'app'); `manifest` (stage "prototype"); `useMemo`/`useState`; `matchesQuery` filter helper.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Select`, `Tabs`, local `prototype-library-index` data.

### ResponsiveQaLabPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ResponsiveQaLabPage.tsx`
- **Kind:** react
- **Purpose:** QA checklist tool for tracking responsive-breakpoint checks across devices/orientations.
- **Props:** `none`
- **Variants/State:** `CheckStatus` ('draft'|'next'|'ready'), `Orientation`; `manifest` (stage "prototype"); `useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, lucide icons (Monitor, Smartphone, Tablet…).

### ScreenRecordingPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ScreenRecordingPage.tsx`
- **Kind:** react
- **Purpose:** Screen/webcam recording tool with device selection, mic/camera toggles, and recording controls.
- **Props:** page-level.
- **Variants/State:** `useState`/`useRef`/`useCallback`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Progress`, `Separator`, `Switch`, `Label`, `Tabs`, `Select`, `Alert`, lucide icons (Mic, Chrome, Share2…).

### ShortKeyPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/ShortKeyPage.tsx`
- **Kind:** react
- **Purpose:** Keyboard-shortcut manager/recorder tool — define, edit, and test custom hotkeys.
- **Props:** page-level.
- **Variants/State:** `useState`/`useCallback`/`useEffect`/`useRef`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Switch`, `Label`, `Input`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Alert`, `ScrollArea`, lucide icons (Keyboard, Command, Workflow…).

### SocialAccountsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/SocialAccountsPage.tsx`
- **Kind:** react
- **Purpose:** Social-media account manager tool — connect/monitor accounts across platforms (Facebook, Instagram, Twitter, LinkedIn, YouTube).
- **Props:** page-level.
- **Variants/State:** `useState`.
- **Uses:** `Layout`, `Card` family, `Button`, `Badge`, `Input`, `Label`, `Textarea`, `Tabs`, `Select`, `Dialog`, `Progress`, `Switch`, `ScrollArea`, `Separator`, lucide icons (Chrome, Shield, Network, Lock…).

### TokenEyesYouPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/TokenEyesYouPage.tsx`
- **Kind:** react
- **Purpose:** Accessibility/design-token audit viewer — shows WCAG findings from the latest report against a target route/project size.
- **Props:** `none` evident.
- **Variants/State:** `ProjectSize` union; `useEffect`/`useMemo`/`useState`.
- **Uses:** `_micro-app-kit` shell, `Badge`, `Input`, `Label`, `Progress`, `Tabs`, `toAppHref`, `wcag-latest-report-summary` types/data.

### Tools
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/Tools.tsx`
- **Kind:** react
- **Purpose:** Top-level tools catalog/index page — lists and filters migration groups of sandbox tools with search and collapsible sections.
- **Props:** page-level (route component).
- **Variants/State:** `MigrationMode`/`MigrationFilterMode`; `useDeferredValue`/`useEffect`/`useMemo`/`useState`; `useHaptics`, `useLocalStorage` hooks.
- **Uses:** `ToolsCatalogLoader` (`@wa-aas/workspace-ui`), `Badge`, `Collapsible`, `Input`, `sandbox-route-catalog` data, lucide icons.

### TriggerLinks
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/TriggerLinks.tsx`
- **Kind:** react
- **Purpose:** Short-link / trigger-link manager — create trackable short URLs that fire triggers, with click analytics.
- **Props:** `none` (default export function component)
- **Variants/State:** `links` state (`TriggerLink[]`, status active/paused/expired).
- **Uses:** `Card` family, `Button`, `Badge`, `Input`, `Label`, `Checkbox`, `Select`, `Dialog`, sandbox `toast`, lucide icons (Link2, BarChart3…).

### UbuntuServerAccessPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx`
- **Kind:** react
- **Purpose:** Server-fleet dashboard tool showing Ubuntu server nodes (region, IP, status, uptime) with remote-access actions.
- **Props:** page-level.
- **Variants/State:** `ServerNode` type ('Live'|'Busy'|'Standby'); `useMemo`/`useState`.
- **Uses:** `Layout`, `Alert`, `Badge`, `Button`, `Card` family, `Input`, `Progress`, `ScrollArea`, `Separator`, `Tabs`, sandbox `toast`, lucide icons (Server, Cloud, Cpu, Wifi…).

### UtilitiesStatusDemoPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/UtilitiesStatusDemoPage.tsx`
- **Kind:** react
- **Purpose:** Demo page listing utility tools with status/priority dropdowns to showcase the shared status/priority UI components.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** `tools` state (`UtilityTool[]`) driving `StatusDropdown`/`PriorityDropdown`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `StatusDropdown`, `PriorityDropdown` (`@wa-aas/workspace-ui`), lucide icons.

### VideoEditorPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/VideoEditorPage.tsx`
- **Kind:** react
- **Purpose:** Video editing tool with timeline, trim/scissors controls, effects, and export options.
- **Props:** page-level.
- **Variants/State:** `useState`/`useRef`/`useEffect`.
- **Uses:** `Layout`, `Card`, `Button`, `Badge`, `Slider`, `Switch`, `Label`, `Tabs`, `ScrollArea`, `Input`, `Select`, lucide icons (Scissors, Film, Music, Wand2…).

### VoiceAssistantPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/VoiceAssistantPage.tsx`
- **Kind:** react
- **Purpose:** AI voice-assistant demo page showing stat cards (voice commands count etc.) and a voice bot widget.
- **Props:** `{ noLayout?: boolean }`
- **Variants/State:** none beyond static content.
- **Uses:** `Layout`, `VoiceBot` (`@wa-aas/workspace-ui`), `Card`, lucide icons (Mic, Sparkles, MessageSquare, Activity).

### WorldBuilderPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/WorldBuilderPage.tsx`
- **Kind:** react
- **Purpose:** Fictional-world/story-building tool — manage characters, locations, and lore entries for creative writing.
- **Props:** page-level.
- **Variants/State:** `Character` interface; `useState`.
- **Uses:** `Card` family, `Button`, `Input`, `Label`, `Textarea`, `Badge`, `Tabs`, `ScrollArea`, `Select`, lucide icons (Globe, Map, BookOpen, Building, Trees…).

#### apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit

### MicroAppMetricCard
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppMetricCard.tsx`
- **Kind:** react
- **Purpose:** Renders a single metric tile (label/value/detail/icon with tone) used across micro-app dashboards.
- **Props:** `{ metric: MicroAppMetric }`
- **Variants/State:** tone via `metric.tone` (`data-tone` attribute), optional icon/detail.
- **Uses:** `MicroAppMetric` type from `./types`.

### MicroAppPanel
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppPanel.tsx`
- **Kind:** react
- **Purpose:** Generic titled panel section wrapper for micro-app content areas.
- **Props:** `{ title: string; description?: string; children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### MicroAppShell
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppShell.tsx`
- **Kind:** react | layout
- **Purpose:** Standard page shell for every micro-app: renders manifest name/problem, stage/market-ready badges, optional actions and metrics row, and wraps children.
- **Props:** `{ manifest: MicroAppManifest; eyebrow?: string; children: ReactNode; actions?: MicroAppAction[]; metrics?: MicroAppMetric[] }`
- **Variants/State:** `eyebrow` default `'Micro app'`; badge variant depends on `manifest.marketReady`.
- **Uses:** `Badge`, `Button` (ui-kit), local `MicroAppAction`/`MicroAppManifest`/`MicroAppMetric` types.

### MicroAppToolbar
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/tools/_micro-app-kit/MicroAppToolbar.tsx`
- **Kind:** react
- **Purpose:** Toolbar row layout splitting a primary slot and an actions slot for micro-app pages.
- **Props:** `{ primary?: ReactNode; actions?: ReactNode }`
- **Variants/State:** —
- **Uses:** —

#### apps/app-shell-app/src/sandbox/src/pages/traffic

### CollectionPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/CollectionPage.tsx`
- **Kind:** react
- **Purpose:** Marketing "resource collection"/lead-magnet landing page listing downloadable resources (ebooks, videos, templates) with a header/footer.
- **Props:** page-level (default export presumed from file naming).
- **Variants/State:** `useState`/`useEffect`.
- **Uses:** `Button`, `Card` family, `Badge`, `ImageWithFallback`, `LandingHeader`, `Footer` (`@wa-aas/workspace-ui`), many lucide icons.

### ProductsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/ProductsPage.tsx`
- **Kind:** react
- **Purpose:** Marketing product-listing landing page with testimonials, pricing/accordion FAQ, and animated sections.
- **Props:** page-level.
- **Variants/State:** `useState`/`useEffect`; `motion/react` for animation.
- **Uses:** `Button`, `Card`, `Badge`, `ImageWithFallback`, `LandingHeader`, `Footer`, `Avatar`, `Input`, `Accordion`, `toPublicAssetPath`, lucide icons.

### VSLPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/VSLPage.tsx`
- **Kind:** react
- **Purpose:** Video Sales Letter landing page — hero video player, headline, and social-proof stat cards.
- **Props:** `none` (default export function component)
- **Variants/State:** static stats array mapped to `Card`s.
- **Uses:** `Button`, `Card`, lucide icons (Play, CheckCircle, Clock, Users).

### WebinarPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/traffic/WebinarPage.tsx`
- **Kind:** react
- **Purpose:** Webinar registration landing page with upcoming session list and a registration form.
- **Props:** `none`
- **Variants/State:** static `upcomingSessions` array.
- **Uses:** `Button`, `Input`, `Card`, `Badge`, lucide icons (Calendar, Video, CheckCircle…).

#### apps/app-shell-app/src/sandbox/src/pages/workload

### WorkloadAgentsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadAgentsPage.tsx`
- **Kind:** react
- **Purpose:** Dashboard listing automation/AI agents with status, success rate, and processing stats, with search.
- **Props:** none (`const WorkloadAgentsPage = () => ...`).
- **Variants/State:** `searchTerm` state; `Agent` type with type/status unions.
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Progress`, lucide icons (Bot, Zap, Activity…).

### WorkloadMeetingsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadMeetingsPage.tsx`
- **Kind:** react
- **Purpose:** Meetings list/dashboard tool showing scheduled meetings with type/status and search.
- **Props:** none.
- **Variants/State:** `searchTerm` state; `Meeting` type (virtual/in-person/hybrid, upcoming/in-progress/completed/cancelled).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, lucide icons (Calendar, Video, MapPin…).

### WorkloadProjectsPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadProjectsPage.tsx`
- **Kind:** react
- **Purpose:** Projects dashboard tool listing projects with progress, priority, and due dates.
- **Props:** none.
- **Variants/State:** `searchTerm` state; `Project` type (status active/on-hold/completed, priority low/medium/high).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Progress`, lucide icons (Briefcase, Target…).

### WorkloadTeamPage
- **Path:** `apps/app-shell-app/src/sandbox/src/pages/workload/WorkloadTeamPage.tsx`
- **Kind:** react
- **Purpose:** Team roster dashboard tool showing members with workload, tasks completed, and active projects, with entity-filter search.
- **Props:** none.
- **Variants/State:** uses `useEntityFilter` hook (`@wa-aas/app-shell`); `TeamMember` type (available/busy/away/offline).
- **Uses:** `Card` family, `Button`, `Input`, `Badge`, `Avatar`, `Progress`, lucide icons (Users, Mail, Phone, Briefcase…).
