<!-- bucket 0139 -->

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app

### App
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Root entry that renders the `Dashboard` component; no other logic.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `Dashboard`

### AIModelPerformance
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/AIModelPerformance.tsx`
- **Kind:** react
- **Purpose:** Card list ranking AI models (OpenAI, Anthropic, Gemini, Meta AI, etc.) by visibility/presence score with trend indicators.
- **Props:** `none`
- **Variants/State:** static mocked `models` array; up/down/flat trend icons
- **Uses:** `Card`, `Progress`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### CompetitorRanking
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/CompetitorRanking.tsx`
- **Kind:** react
- **Purpose:** Ranked list of competitor brands with score/trend/"isYou" highlighting.
- **Props:** `none`
- **Variants/State:** static mocked `competitors` array; up/down trend
- **Uses:** `Card`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### Dashboard
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/Dashboard.tsx`
- **Kind:** react
- **Purpose:** Top-level app shell with sidebar nav (Dashboard/Reports/Prompts/Optimize/Intelligence/Sentiment/Citations/etc.) and page routing via local state.
- **Props:** `none`
- **Variants/State:** `useState` for active nav item; renders one of 10 page components
- **Uses:** `Separator`, all `*Page` components (DashboardPage, ReportsPage, PromptsPage, OptimizePage, IntelligencePage, SentimentPage, CitationsPage, CrawlersPage, LLMTrafficPage, IntegrationsPage), lucide-react icons

### MetricsChart
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/MetricsChart.tsx`
- **Kind:** react
- **Purpose:** Tabbed line-chart card showing visibility/presence and mentions/citations trends over 7 days.
- **Props:** `none`
- **Variants/State:** `Tabs` local state (visibility vs mentions view); mocked time-series data
- **Uses:** `Card`, `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent`, `LineChart`/`Line`/`XAxis`/`YAxis`/`CartesianGrid`/`ChartTooltip`/`ResponsiveContainer` (shell chart wrapper)

### ModelPerformanceGrid
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ModelPerformanceGrid.tsx`
- **Kind:** react
- **Purpose:** Grid/card variant of AI model performance ranking (OpenAI, Claude, Gemini, etc.) with visibility/presence/trend.
- **Props:** `none`
- **Variants/State:** static mocked `models` array
- **Uses:** `Card`, `Progress`, `Badge`, `Button` (@wa-aas/ui-kit/primitives), lucide-react icons

### OptimizationChart
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationChart.tsx`
- **Kind:** react
- **Purpose:** Card showing a site optimization score with circular progress and a critical/warning/passing issue breakdown.
- **Props:** `none`
- **Variants/State:** hardcoded `score = 74`; issue severity buckets
- **Uses:** `Card`, `Progress`, `Badge`, `Button`, lucide-react icons

### OptimizationDonut
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationDonut.tsx`
- **Kind:** react
- **Purpose:** Donut-chart variant of the optimization score card (passing/warnings/critical breakdown) using a pie chart.
- **Props:** `none`
- **Variants/State:** hardcoded `score = 74`
- **Uses:** `Card`, `Badge`, `Button`, `PieChart`/`Pie`/`Cell`/`ResponsiveContainer`/`ChartTooltip` (shell chart wrapper), lucide-react icons

### TopPerformingPrompts
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/TopPerformingPrompts.tsx`
- **Kind:** react
- **Purpose:** Card listing top-performing prompts with score, mention count, growth %, and status badge (trending/rising).
- **Props:** `none`
- **Variants/State:** static mocked `prompts` array
- **Uses:** `Card`, `Progress`, `Badge`, `Button`, lucide-react icons

### ImageWithFallback
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** `<img>` wrapper that swaps in a built-in base64 SVG placeholder on load error.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>`
- **Variants/State:** local `didError` state toggled by `onError`
- **Uses:** —

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages

### CitationsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CitationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Table/search page listing citing domains with DR, PA, sentiment, visibility, and first-seen date.
- **Props:** `none`
- **Variants/State:** static mocked `citationsData`; search/filter UI (uncontrolled)
- **Uses:** `Card`, `Badge`, `Button`, `Input`, `Table` family, lucide-react icons

### CrawlersPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CrawlersPage.tsx`
- **Kind:** page-level
- **Purpose:** Bar-chart + table page showing crawler bot activity (Bytespider, ClaudeBot, GPTBot, etc.) and most-crawled pages.
- **Props:** `none`
- **Variants/State:** static mocked `crawlActivityData`, `mostCrawledPages`
- **Uses:** `Card`, `Badge`, `Button`, `Table` family, `BarChart`/`Bar`/`XAxis`/`YAxis`/`CartesianGrid`/`ChartTooltip`/`ResponsiveContainer`/`Legend` (shell chart), lucide-react icons

### DashboardPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/DashboardPage.tsx`
- **Kind:** page-level
- **Purpose:** Main dashboard landing page composing metric cards + charts (MetricsChart, OptimizationDonut, ModelPerformanceGrid, TopPerformingPrompts, CompetitorRanking).
- **Props:** `none`
- **Variants/State:** static `metrics` array
- **Uses:** `Badge`, `Button`, `Card`, `MetricsChart`, `OptimizationDonut`, `ModelPerformanceGrid`, `TopPerformingPrompts`, `CompetitorRanking`, lucide-react icons

### IntegrationsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntegrationsPage.tsx`
- **Kind:** page-level
- **Purpose:** Simple grid of integration cards (API, Looker Studio, etc.) with icon/description/CTA.
- **Props:** `none`
- **Variants/State:** static `integrations` array
- **Uses:** `Card`, `Button`, lucide-react icons

### IntelligencePage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntelligencePage.tsx`
- **Kind:** page-level
- **Purpose:** Tabbed competitive-intelligence page with mention/rank charts and tables comparing brand vs competitors.
- **Props:** `none`
- **Variants/State:** `Tabs` local state; static `totalMentionsData`, `averageRankData`
- **Uses:** `Card`, `Badge`, `Button`, `Tabs` family, `Table` family, `BarChart`/`LineChart`/etc. (shell chart), lucide-react icons

### LLMTrafficPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/LLMTrafficPage.tsx`
- **Kind:** page-level
- **Purpose:** Area-chart + table page showing traffic volume by LLM source (ChatGPT, Claude, Gemini, Perplexity, Other).
- **Props:** `none`
- **Variants/State:** static `llmTrafficData`, `topLLMsData`
- **Uses:** `Card`, `Badge`, `Button`, `Table` family, `AreaChart`/`Area`/etc. (shell chart), lucide-react icons

### OptimizePage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/OptimizePage.tsx`
- **Kind:** page-level
- **Purpose:** Site optimization checklist/report page with tabs, progress bars, and an accordion of fixable issues.
- **Props:** `none`
- **Variants/State:** `Tabs` local state; `Accordion` expand/collapse
- **Uses:** `Card`, `Button`, `Badge`, `Progress`, `Tabs` family, `Accordion` family, lucide-react icons

### PromptsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/PromptsPage.tsx`
- **Kind:** page-level
- **Purpose:** Prompt-management table page (list/search/filter prompts, toggle active state, view visibility/presence/run stats).
- **Props:** `none`
- **Variants/State:** `useState` for search/selection; static `promptsData`; `Switch`/`Checkbox` per-row toggles
- **Uses:** `Card`, `Button`, `Badge`, `Table` family, `Checkbox`, `Switch`, `Progress`, `Input`, lucide-react icons

### ReportsPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/ReportsPage.tsx`
- **Kind:** page-level
- **Purpose:** Historical reports table (date, visibility, presence, mentions, rank) with download/filter actions.
- **Props:** `none`
- **Variants/State:** static `reportData`
- **Uses:** `Card`, `Button`, `Badge`, `Table` family, lucide-react icons

### SentimentPage
- **Path:** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/pages/SentimentPage.tsx`
- **Kind:** page-level
- **Purpose:** Sentiment analytics page with area chart (positive/neutral/negative over time) and radar chart by category (Trust, Innovation, Value, ...).
- **Props:** `none`
- **Variants/State:** static `sentimentOverTimeData`, `sentimentByCategoryData`
- **Uses:** `Card`, `Badge`, `Button`, `AreaChart`/`RadarChart`/etc. (shell chart), lucide-react icons

#### tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui

Note: every file in this directory is a one-line shim `export * from "@wa-aas/ui-kit/primitives";` (no local implementation) — listed tersely.

- **accordion** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/accordion.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **alert-dialog** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/alert-dialog.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **alert** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/alert.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **aspect-ratio** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/aspect-ratio.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **avatar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/avatar.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **badge** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/badge.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **breadcrumb** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/breadcrumb.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **button** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/button.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **calendar** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/calendar.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **card** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/card.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **carousel** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/carousel.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **chart** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/chart.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **checkbox** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/checkbox.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **collapsible** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/collapsible.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **command** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/command.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **context-menu** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/context-menu.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **dialog** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/dialog.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **drawer** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/drawer.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **dropdown-menu** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/dropdown-menu.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
- **form** `tool/shell-apps/admin-dashboard/AI - Traffic/src/app/components/ui/form.tsx` — re-export shim to ui-kit primitives _(mirror/variant copy)_
