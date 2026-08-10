# shell_pages Redistribution Strategy

**Status:** plan only — no pages moved yet. The 93 pages are marked legacy in place
(see `apps/app-shell-app/shell_pages/README.md`).
**Date:** 2026-06-10
**Source dir:** `apps/app-shell-app/shell_pages/` (93 `.tsx`, currently unwired —
no barrel, not in `route-contract.ts`, zero imports app-wide).
**Recoverable copy:** the same 93 files are committed in git history at
`apps/app-shell-next/shell_pages/`.

---

## 1. The honest reframe

The ask was "put them in all of the other apps." After reading each page, that goal
needs adjusting: **these are mostly platform / operator / dev-tooling / design-system
pages, not product-domain pages.** A uniform spread across the product workspaces would
drop DevOps consoles and component galleries into CRM, Legal, Finance, etc. where they
don't belong.

What the pile actually is, by destination:

| Destination | Pages | What it is |
| --- | ---: | --- |
| **product** (agents / AI / workflows / data-modeling) | ~19 | The real "agent product" surface |
| **sandbox** (demos, kits, meta-catalogs) | ~22 | Design-system showcases & dev-only pages |
| **admin** (shell operator workspace) | ~15 | Permissions, integrations, automations, tokens |
| **tech** (devops / infra / data platform) | ~12 | CICD, DNS, servers, IDE, API docs, pipelines |
| **shell** (auth + settings + error) | ~12 | **Already exist as real shell routes → archive, don't move** |
| **finance** | 2 | Business/stats dashboards |
| **chat** | 1 | Chat compose demo |
| **archive / delete** (deprecated redirect shims) | ~4 | CacheBust / ViewOptions redirects |
| generic dashboards (adopt as template) | ~4 | Not a single home — offer as a shared dashboard template |

**`crm`, `projects`, `success`, `creative`, `legal` receive nothing** — none of these 93
pages is specific to those domains. If those apps need pages, they should be authored
fresh, not back-filled from this legacy pile.

So the strategy is really: **route the ~34 genuinely-useful product/admin/tech/finance/chat
pages to their owning app, send ~22 demos to `sandbox`, and archive the ~16 shell
duplicates + dead redirects.**

---

## 2. Per-page disposition

> Action key: **MOVE** = relocate + wire into target app · **SANDBOX** = move to the
> sandbox/design-system surface · **ARCHIVE** = a real shell route already exists or the
> page is a dead shim — do not move, drop after confirming.

### → product  (apps/product-app)
| Page | Note |
| --- | --- |
| AgentsPage.tsx / AgentsPage2.tsx | Agents dashboard (two variants — pick one, archive the other) |
| AgentsDataMap.tsx, AgentsFieldsPage.tsx, AgentsMetricsPage.tsx, AgentsSchemaPage.tsx | Agent data/schema/metrics |
| AgenticWorkflowBuilderPage.tsx, WorkflowBuilderPage.tsx, WorkflowsOverviewPage.tsx, WorkflowLogsPage.tsx, NodeManager.tsx | Workflow builder + runtime |
| ModelsPage.tsx | AI model catalog |
| GiantStatBasePage/DataMap/MetricsPage/SchemaPage.tsx | Data-model builder template (4) |
| MasterSchemaPage.tsx, ObjectsPage.tsx | Schema / entity catalog *(could be tech — decide with owner)* |
| ContentSchemaExplorerPage.tsx | Schema browser *(could be tech)* |

### → admin  (shell operator workspace, /workspace/admin)
| Page | Note |
| --- | --- |
| PermissionsPage.tsx, RolesPage.tsx, SecurityPage.tsx | Access control |
| TokenManagementPage.tsx, TokenEyesYouPage.tsx | API tokens / a11y audit |
| HooksManagementPage.tsx, EventsManager.tsx | Webhooks / events |
| AutomationRulesPage.tsx, AutomationsManagerPage.tsx | Automations |
| IntegrationManagerPage.tsx, IntegrationsPage.tsx, IntegrationsMarketplacePage.tsx | Integrations |
| AirtableIntegrationPage.tsx, AirtableIntegrationManagerPage.tsx | Airtable connector |
| StatusPage.tsx | Service status |

### → tech  (apps/tech, /workspace/tech)
| Page | Note |
| --- | --- |
| CICDPage.tsx, DNSHandlerPage.tsx, UbuntuServerAccessPage.tsx, IDEPage.tsx | Infra consoles |
| AppSpeedPage.tsx, LiveDataDashboardPage.tsx | Perf / live data |
| APIDocsPage.tsx, ApiPage.tsx, DocsPage.tsx | API / docs |
| DataPipelinePage.tsx, DatabaseManagementPage.tsx, DatasetsPage.tsx | Data platform |

### → finance (apps/finance-app) · chat (apps/chat-app)
| Page | Target | Note |
| --- | --- | --- |
| BizDashboardPage.tsx, StatsOverviewPage.tsx | finance | Business/stats dashboards |
| DevPage.tsx | chat | Chat compose/timeline demo *(verify; may be sandbox)* |

### → sandbox / design-system  (apps/sandbox)
DesignSystemPage, IconsPage, ModalsPage, ChartsPage, CustomTabPage, ResponsiveDemoPage,
StatusDropdownExample, UtilitiesStatusDemoPage, MicroAppTemplatePage,
`_micro-app-kit/{MicroAppShell,MicroAppPanel,MicroAppToolbar,MicroAppMetricCard}`,
ExtraPagesPage, ExtraSectionsPage, Browse, Tools, PageIndexPage, SitemapPage,
UnlinkedPagesPage, AnimatedNotFoundPage.
*(The Extra/PageIndex/Sitemap/Unlinked pages are catalogs **of this very demo set** — they
become meaningless once the set is dispersed; keep only if sandbox wants a gallery index.)*

### Generic dashboards — adopt as a shared template, don't force a single home
AnalyticsOverviewPage, DashboardPage, InfoOverviewPage, BackendHomePage. Park in sandbox
as a `DashboardTemplate`; let each app copy it if useful.

### → ARCHIVE (shell already owns the real route, or dead shim)
- Auth — shell has these at `src/app/{login,sign-in,create-account,forgot-password,reset-password,confirm-email}`:
  LoginPage, SignupPage, ForgotPasswordPage, ResetPasswordPage, OAuthCallbackPage.
- Settings/account — shell owns these surfaces: SettingsPage, ProfilePage, AppearancePage,
  HelpPage, ChangelogPage, ShortKeyPage, NotFoundPage.
- Dead redirects: CacheBustRedirect, ViewOptionsRedirect, ViewOptionsPage, ViewOptionsPageNew.

---

## 3. Migration mechanics (per page)

Target app dirs (`apps/chat-app`, `apps/finance-app`, `apps/product-app`, `apps/tech`,
`apps/sandbox`) are **real, git-tracked files in this checkout** — safe to write into.
(Contrast: `libraries/platform/*` is bind-mounted from another checkout — never author
there.) Apps follow a consistent `react-router` subapp pattern, e.g. finance-app:

1. **Place the file** in the app's pages dir following its convention:
   `apps/<app>/<app>_pages/` or `apps/<app>/src/app/pages/`
   (e.g. finance uses `finance_pages/` + `finance_components/`).
2. **Normalize the export** to the app's shape. `routes.ts` lazy-imports named exports:
   ```ts
   const AgentsPage = lazy(() => import("./pages/agents").then(({ Agents }) => ({ default: Agents })));
   ```
   so rename the default-exported `XPage` to a named export the route file can pull.
3. **Register the route** in the app's `route-contract.ts` (canonical route + nav metadata
   + any legacy redirect) and add the `lazy()` entry in `src/app/routes.ts`.
4. **Port imports as-is.** Pages already import only shared libs — `@wa-aas/ui`,
   `@wa-aas/workspace-ui`, `@wa-aas/app-shell` — which every app resolves via its tsconfig
   `paths` + workspace deps. Confirm the target app's `package.json`/`tsconfig` lists each
   `@wa-aas/*` the page uses; add any missing dep before wiring.
5. **Wire into the launchpad / subapp manifest** if the page is a top-level destination
   (the `create-subapp` recipe in `.agents/knowledge-base/prompts/create-subapp.md` is the
   canonical procedure).
6. **Drop the original** from `shell_pages/` only after the target route renders.

### Boundary checks (`launch/boundaries.yml`)
- `apps/**` must not import `services/**` — these pages don't; safe.
- `apps/subapps/*/**` must not import other subapps — keep each page importing only shared
  libs, never a sibling app. Two pages reference `@wa-aas/workspace-ui/LegacyWorkspaceLayout`
  — replace with the **target app's own layout** during the move.
- Run `bun run check:repo-structure` / `check-app-service-boundaries` after each wave.

---

## 4. Sequencing (waves, lowest-risk first)

1. **Wave 0 — Archive (no app changes).** Confirm the ~16 shell-duplicate + dead-redirect
   pages, remove them from `shell_pages/`. Shrinks the pile ~17% with zero wiring.
   *Collateral:* `src/app/components/shader-tokenization.test.ts` reads
   `AnimatedNotFoundPage.tsx` by path, and `platform-ops/scripts/quality/check-app-service-boundaries.mjs`
   lists `"shell_pages"` — update both when the dir empties.
2. **Wave 1 — sandbox.** Move the ~22 demos/kits into `apps/sandbox`. Self-contained,
   no product risk; gets the biggest visual cleanup.
3. **Wave 2 — admin & tech.** Operator + devops consoles. Higher value, well-bounded.
4. **Wave 3 — product.** The agents/AI/workflow surface (~19) — the most valuable and the
   most involved (needs real routes, possibly backend wiring). Resolve the
   schema/objects → product-vs-tech question with the product owner first.
5. **Wave 4 — finance / chat / dashboards.** The 3 stragglers + the dashboard template.

Each wave: move → wire → `lint`/`check-types`/`check:repo-structure`/app-local `test` →
delete originals → re-run `memory:refresh` if structure/ownership shifted.

---

## 5. Risks & open questions

- **Two AgentsPage variants** (`AgentsPage` + `AgentsPage2`) and `ViewOptionsPage(New)` —
  pick the keeper before moving; don't carry duplicates into product.
- **`@wa-aas/workspace-ui/LegacyWorkspaceLayout`** dependency in several pages couples them
  to a "legacy" layout — swap for the destination app's layout, or these re-introduce the
  legacy surface into a clean app.
- **Backend coupling:** agents/workflow/integration pages likely expect APIs that may not
  exist in `product-app`/`tech` yet. Audit each page's data calls during Wave 2–3; a moved
  page with no backend is a dead route in a new home.
- **Deletion is irreversible from the working tree** (the new app is untracked) but every
  page is recoverable from git history at `apps/app-shell-next/shell_pages/`.
- **Decide product-vs-tech** for MasterSchema / Objects / ContentSchemaExplorer with owners.

---

## 6. Bottom line

Don't spread 93 pages evenly across the apps — most aren't product pages. **Archive ~16,
sandbox ~22, and route ~34 to product/admin/tech/finance/chat by ownership; crm, projects,
success, creative, and legal get nothing from this pile.** Work it in 5 low-risk-first
waves, wiring through each app's existing `route-contract.ts` + `routes.ts` pattern, and
keep editing inside the apps (never the bind-mounted `libraries/platform`).
