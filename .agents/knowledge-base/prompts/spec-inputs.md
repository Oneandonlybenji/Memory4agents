# Design Spec Inputs

This reference defines the inputs a design request should include so `services/creative-app/design-pipeline` can create consistent, implementation-ready project designs.

## Current Pipeline Baseline

The current manifest supports:

- `manifestVersion`, `requestId`, `sourceApp`, and `intent`
- `figma.fileKey`, `figma.nodeId`, and `figma.targetPage`
- `tokens.colors`, `tokens.typography`, `tokens.spacing`, and `tokens.radii`
- `frames` with dimensions, layout, fills, and simple children
- `components`, `assets`, and `notes`

The current Figma plugin can create:

- Paint styles from color tokens
- Text styles from typography tokens
- Frames
- Text layers
- Rectangle layers

To design projects to spec consistently, the request should carry more product, UX, design-system, content, state, and acceptance information than the plugin currently applies directly. These fields can still be stored in the manifest and used by operation plans, MCP handoffs, reviews, or future plugin versions.

## Recommended Input Groups

### 1. Project Identity

Use this to route, audit, and deduplicate design work.

Recommended fields:

- `requestId`
- `sourceApp`
- `intent`
- `project.name`
- `project.type`
- `project.owner`
- `project.status`
- `project.priority`
- `project.dueDate`
- `project.relatedRecords`

Examples for `project.type`:

- `app-screen`
- `workflow`
- `dashboard`
- `landing-page`
- `email`
- `ad-creative`
- `document`
- `component-library`

### 2. Design Objective

Use this to keep the design focused on the outcome instead of only drawing screens.

Recommended fields:

- `brief.problem`
- `brief.goal`
- `brief.audience`
- `brief.primaryUser`
- `brief.successMetric`
- `brief.nonGoals`
- `brief.decisionContext`

Required for consistent work:

- What user problem is being solved
- What the design must make easier
- How success will be judged
- What is out of scope

### 3. Product Surface

Use this to anchor the design in the app or workflow where it will live.

Recommended fields:

- `surface.product`
- `surface.area`
- `surface.route`
- `surface.platforms`
- `surface.authState`
- `surface.navigationContext`
- `surface.entryPoints`
- `surface.exitPoints`

Examples for `surface.platforms`:

- `desktop-web`
- `mobile-web`
- `tablet`
- `figma`
- `email`
- `pdf`

### 4. Users And Jobs

Use this to design for actual roles, permissions, and repeated tasks.

Recommended fields:

- `users.personas`
- `users.roles`
- `users.permissions`
- `users.jobsToBeDone`
- `users.frequency`
- `users.experienceLevel`
- `users.accessibilityNeeds`

The design should know who is using it, what they are allowed to do, and how often they will use it.

### 5. Workflow And Interactions

Use this to define behavior before visuals.

Recommended fields:

- `workflow.summary`
- `workflow.steps`
- `workflow.primaryActions`
- `workflow.secondaryActions`
- `workflow.destructiveActions`
- `workflow.navigation`
- `workflow.keyboardShortcuts`
- `workflow.confirmations`
- `workflow.undoRedo`
- `workflow.bulkActions`

Every primary frame should have a clear job, primary action, and expected next state.

### 6. Data And Content

Use this to prevent pretty but unrealistic mocks.

Recommended fields:

- `data.entities`
- `data.fields`
- `data.exampleRecords`
- `data.emptyState`
- `data.loadingState`
- `data.errorState`
- `data.permissionDeniedState`
- `data.validationRules`
- `data.sortFilterSearch`

Content fields:

- `content.headlines`
- `content.bodyCopy`
- `content.labels`
- `content.ctas`
- `content.helperText`
- `content.errorMessages`
- `content.legalCopy`
- `content.localization`

The request should include real-ish sample data, longest expected labels, empty values, error states, and permission states.

### 7. Design System

Use this to make the output consistent with existing UI.

Recommended fields:

- `designSystem.name`
- `designSystem.version`
- `designSystem.libraryFileKey`
- `designSystem.componentSets`
- `designSystem.tokens`
- `designSystem.allowedComponents`
- `designSystem.disallowedPatterns`
- `designSystem.density`
- `designSystem.theme`
- `designSystem.iconSet`
- `designSystem.stylesheetRefs`
- `designSystem.cssVariableContract`

Token groups:

- `tokens.colors`
- `tokens.typography`
- `tokens.spacing`
- `tokens.radii`
- `tokens.elevation`
- `tokens.border`
- `tokens.motion`
- `tokens.breakpoints`
- `tokens.zIndex`

For product UI, include density and component rules. For marketing surfaces, include brand, imagery, and campaign rules.

## WA-AAS Stylesheet Inputs

Design requests should reference the same stylesheet stack the apps use, not ad hoc colors copied into a manifest. The design pipeline should treat these files as the source of truth for token names, semantic roles, responsive behavior, dark mode, and accessibility defaults.

### Source Stylesheets

Shared style sources:

| Purpose | Stylesheet |
| --- | --- |
| Shared UI token bridge | `packages/libraries/platform/ui/tokens.css` |
| Base color palette | `packages/libraries/platform/app-shell/src/style/palette.css` |
| Dark color palette | `packages/libraries/platform/app-shell/src/style/dark-palette.css` |
| Brand, typography, spacing, radius, motion, surfaces, shadows | `packages/libraries/platform/app-shell/src/style/brand.css` |
| Device breakpoints and surface sizing | `packages/libraries/platform/app-shell/src/style/responsive-breakpoint-tokens.css` |
| Focus, target size, media, reduced motion, forced colors | `packages/libraries/platform/app-shell/src/style/baseline.css` |
| Heading, label, button, input typography defaults | `packages/libraries/platform/app-shell/src/style/base-typography.css` |
| Tailwind `@theme inline` semantic bridge | `packages/libraries/platform/app-shell/src/style/semantic-theme.css` |
| Workspace loading tokens | `packages/libraries/platform/app-shell/src/style/workspace-loading.css` |
| Dark mode overrides | `packages/libraries/platform/app-shell/src/style/dark-mode-overrides.css` |

App entrypoints:

| Surface | Entry stylesheet |
| --- | --- |
| App shell | `apps/app-shell-app/src/style/index.css` |
| Chat | `packages/libraries/platform/app-shell/src/style/chat/index.css` |
| Creative | `packages/libraries/platform/app-shell/src/style/creative/index.css` |
| CRM | `packages/libraries/platform/app-shell/src/style/crm/index.css` |
| Finance | `packages/libraries/platform/app-shell/src/style/finance/index.css` |
| Projects | `packages/libraries/platform/app-shell/src/style/projects/index.css` |
| Sandbox | `packages/libraries/platform/app-shell/src/style/sandbox/index.css` |

Each subapp entrypoint imports fonts, shared UI tokens, app Tailwind config, palettes, responsive tokens, brand tokens, baseline rules, base typography, semantic theme mappings, the app theme, and dark overrides. Design requests should include the intended stylesheet entrypoint so Figma output follows the right app surface.

### Manifest Fields For Stylesheets

Add these to `designSystem`:

```json
{
  "designSystem": {
    "name": "WA-AAS Product UI",
    "version": "stylesheet-stack",
    "theme": "projects",
    "density": "compact",
    "iconSet": "lucide",
    "stylesheetRefs": {
      "entrypoint": "packages/libraries/platform/app-shell/src/style/projects/index.css",
      "shared": [
        "packages/libraries/platform/ui/tokens.css",
        "packages/libraries/platform/app-shell/src/style/palette.css",
        "packages/libraries/platform/app-shell/src/style/dark-palette.css",
        "packages/libraries/platform/app-shell/src/style/brand.css",
        "packages/libraries/platform/app-shell/src/style/responsive-breakpoint-tokens.css",
        "packages/libraries/platform/app-shell/src/style/baseline.css",
        "packages/libraries/platform/app-shell/src/style/base-typography.css",
        "packages/libraries/platform/app-shell/src/style/semantic-theme.css"
      ],
      "appTheme": "packages/libraries/platform/app-shell/src/style/projects/theme.css"
    },
    "cssVariableContract": [
      "--background",
      "--foreground",
      "--card",
      "--card-foreground",
      "--popover",
      "--popover-foreground",
      "--primary",
      "--primary-foreground",
      "--secondary",
      "--secondary-foreground",
      "--muted",
      "--muted-foreground",
      "--accent",
      "--accent-foreground",
      "--destructive",
      "--destructive-foreground",
      "--border",
      "--input",
      "--input-background",
      "--switch-background",
      "--ring",
      "--radius",
      "--sidebar",
      "--sidebar-foreground",
      "--sidebar-accent",
      "--sidebar-border",
      "--status-success",
      "--status-success-soft",
      "--status-info",
      "--status-info-soft",
      "--status-warning",
      "--status-warning-soft",
      "--status-danger",
      "--status-danger-soft"
    ]
  }
}
```

### Semantic Token Contract

Use semantic variables in design specs and Figma naming. Do not bind UI specs directly to raw palette variables unless the task is specifically to update the design system.

Core semantic variables:

- Surfaces: `--background`, `--card`, `--popover`, `--muted`, `--accent`
- Text: `--foreground`, `--card-foreground`, `--popover-foreground`, `--muted-foreground`, `--accent-foreground`
- Controls: `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--input`, `--input-background`, `--switch-background`
- Structure: `--border`, `--ring`, `--radius`, `--sidebar`, `--sidebar-border`
- Status: `--status-success`, `--status-info`, `--status-warning`, `--status-danger` and their `-soft` background variants
- Charts: `--chart-1` through `--chart-5`

Shared UI component tokens from `@wa-aas/ui/tokens.css` should be used for reusable component intent:

- Surfaces: `--surface-base`, `--surface-elevated`, `--surface-overlay`, `--surface-muted`, `--surface-hover`, `--surface-selected`, `--surface-border`, `--surface-ring`
- Buttons: `--button-primary-surface`, `--button-secondary-surface`, `--button-outline-surface`, `--button-ghost-surface`, `--button-destructive-surface`, plus matching foreground, border, focus, and invalid variables
- Fields: `--field-surface`, `--field-foreground`, `--field-placeholder`, `--field-border`, `--field-focus-border`, `--field-invalid-border`
- Tags and badges: `--tag-surface`, `--tag-secondary-surface`, `--tag-outline-surface`, `--tag-destructive-surface`
- Assets and modals: `--asset-surface`, `--asset-border`, `--modal-overlay`, `--modal-surface`, `--modal-border`

### App Theme Selection

Choose theme from `surface.area` or `sourceApp`:

| `surface.area` / `sourceApp` | Theme | Entrypoint |
| --- | --- | --- |
| `app-shell` | `app-shell` | `apps/app-shell-app/src/style/index.css` |
| `chat` | `chat` | `packages/libraries/platform/app-shell/src/style/chat/index.css` |
| `creative` | `creative` | `packages/libraries/platform/app-shell/src/style/creative/index.css` |
| `crm` | `crm` | `packages/libraries/platform/app-shell/src/style/crm/index.css` |
| `finance` | `finance` | `packages/libraries/platform/app-shell/src/style/finance/index.css` |
| `projects` | `projects` | `packages/libraries/platform/app-shell/src/style/projects/index.css` |
| `sandbox` | `sandbox` | `packages/libraries/platform/app-shell/src/style/sandbox/index.css` |

Theme notes:

- CRM and Projects use a tighter `0.5rem` radius base for dense product surfaces.
- App shell, Creative, Finance, and Sandbox use `0.625rem` radius base.
- Light mode generally uses blue as the active product accent through `--secondary`, `--brand-primary`, `--ring`, or `--accent-primary`.
- Dark mode generally shifts active accents to red through dark palette variables and app theme overrides.
- Finance adds `--status-accent` and `--status-accent-soft`.
- Projects adds `--accent-primary`, `--accent-info`, `--accent-success`, `--accent-warning`, `--accent-danger`, `--accent-cyan`, and `--accent-purple`.
- Chat includes richer chat-specific surfaces and integration brand colors; use those only for chat surfaces.

### Typography And Spacing

Use the brand tokens from `brand.css`:

- Font family: `--brand-font-family-sans` with Inter/system fallback
- Base size: `--brand-font-size-base`
- Weights: `--brand-font-weight-normal`, `--brand-font-weight-medium`, `--brand-font-weight-semibold`, `--brand-font-weight-bold`, `--brand-font-weight-display`
- Line heights: `--brand-line-height-tight`, `--brand-line-height-display`, `--brand-line-height-heading`, `--brand-line-height-body`
- Spacing scale: `--brand-space-0`, `--brand-space-1`, `--brand-space-2`, `--brand-space-3`, `--brand-space-4`, `--brand-space-5`, `--brand-space-6`, `--brand-space-8`, `--brand-space-10`, `--brand-space-12`, `--brand-space-16`
- Radius scale: `--brand-radius-xs`, `--brand-radius-sm`, `--brand-radius-md`, `--brand-radius-lg`, `--brand-radius-xl`, `--brand-radius-2xl`, `--brand-radius-pill`
- Motion: `--motion-duration-fast`, `--motion-duration-base`, `--motion-duration-slow`

`base-typography.css` sets default product typography: `h1` uses `--text-2xl` with medium weight, `h2` uses `--text-xl`, `h3` uses `--text-lg`, and labels/buttons use base text with medium weight. Design requests that need marketing-scale type should state that explicitly in `content` and `layout`.

### Responsive And Accessibility Defaults

Use `responsive-breakpoint-tokens.css` for viewport specs:

- Watch: `--breakpoint-watch`
- Phone/mobile: `--breakpoint-phone` and `--breakpoint-mobile`
- Tablet: `--breakpoint-tablet`
- Desktop: `--breakpoint-desktop-small` and `--breakpoint-desktop`
- Wide desktop: `--breakpoint-desktop-regular`, `--breakpoint-desktop-large`, `--breakpoint-desktop-xlarge`

Use surface tokens for layout specs:

- `--surface-device-gutter`
- `--surface-device-gap`
- `--surface-device-radius`
- `--surface-device-target-size`
- `--surface-device-grid-columns`
- `--surface-device-content-max`
- `--surface-device-readable-max`

`baseline.css` is the default accessibility contract:

- `box-sizing: border-box`
- Media elements are block-level and max-width constrained
- Form controls inherit font
- Interactive elements use `touch-action: manipulation`
- Focus-visible gets a 3px outline plus a ring shadow from `--ring`
- Interactive controls have `min-block-size: var(--interactive-target-min)`
- Reduced motion collapses animations and transitions
- More contrast and forced-color modes get stronger outlines and borders

Design specs should not override these defaults unless the request includes a clear accessibility reason.

### Token Naming In Figma

When exporting to Figma, use these naming conventions:

- Colors: `css/semantic/background`, `css/semantic/foreground`, `css/semantic/card`, `css/status/success`, `css/status/warning`
- Component surfaces: `css/button/primary/surface`, `css/field/border`, `css/tag/outline/surface`, `css/modal/surface`
- Typography: `brand/type/heading`, `brand/type/body`, `brand/type/label`, `brand/type/caption`
- Spacing: `brand/space/1` through `brand/space/16`
- Radius: `brand/radius/sm`, `brand/radius/md`, `brand/radius/lg`, `brand/radius/pill`
- Breakpoints: `surface/breakpoint/phone`, `surface/breakpoint/tablet`, `surface/breakpoint/desktop`

Figma styles should store the semantic token names even when the current plugin resolves them to static colors for canvas creation.

## Creative App Spec Inputs

Use these fields when `sourceApp` is `creative` or `surface.area` is `creative`. They are based on the current Creative app routes, runtime data contracts, review state, stylesheet catalog, and Postgres schema.

### Creative Source Contracts

Important Creative app sources:

| Area | Source |
| --- | --- |
| Routes and IA | `apps/creative-app/src/app/route-registry.ts` |
| Campaign records | `apps/creative-app/src/app/models/campaigns.ts` |
| Campaign wizard inputs | `apps/creative-app/src/app/models/campaign-wizard.ts` |
| Creative records and previews | `apps/creative-app/src/app/data/mock-creatives.ts` |
| Marketing asset records | `apps/creative-app/src/app/data/mock-marketing-assets.ts` |
| Creative review and validation state | `apps/creative-app/src/app/features/creatives/creative-review-state.ts` |
| Template records | `apps/creative-app/src/app/models/templates.ts` |
| Runtime DTOs | `apps/creative-app/src/app/data/creative-runtime/types.ts` |
| Design tokens and stylesheet catalog | `apps/creative-app/src/app/design-system/catalog.ts` |
| Durable schema | `apps/creative-app/db/postgres-schema/010_creative_core.sql` and `apps/creative-app/db/postgres-schema/015_creative_template_expansion.sql` |

### Creative Route Context

Creative design requests should specify where the work belongs in the Creative IA:

- `creative.routeGroup`: `primary`, `content`, `channels`, `studios`, `utility`, or `sales`
- `creative.route`: target route such as `/creative/campaigns`, `/creative/audiences/builder`, `/creative/creatives/studio`, `/creative/assets`, `/creative/reporting`, or `/creative/templates`
- `creative.alphaReadiness`: `ready`, `preview`, or `hidden`
- `creative.surfaceType`: `campaign-workspace`, `audience-builder`, `creative-library`, `review-studio`, `asset-library`, `reporting`, `conversion-tracking`, `template-library`, `brand-theme`, `channel-planning`, `studio-tool`, or `utility`

Core ready/preview surfaces should be prioritized before hidden/lab routes. Hidden sales and sandbox-derived routes should include a migration note if they are being redesigned.

### Campaign Inputs

Campaign-related design requests should include:

- `creative.campaign.name`
- `creative.campaign.objective`
- `creative.campaign.status`: `draft`, `planned`, `scheduled`, `active`, `paused`, `completed`, or `cancelled`
- `creative.campaign.type`
- `creative.campaign.client`
- `creative.campaign.brand`
- `creative.campaign.project`
- `creative.campaign.priority`: `low`, `medium`, `high`, or `urgent`
- `creative.campaign.budgetType`: `daily` or `lifetime`
- `creative.campaign.budgetAmount`
- `creative.campaign.dailyBudget`
- `creative.campaign.bidStrategy`
- `creative.campaign.startDate`
- `creative.campaign.endDate`
- `creative.campaign.channels`
- `creative.campaign.placements`
- `creative.campaign.deviceTypes`
- `creative.campaign.tags`
- `creative.campaign.team`
- `creative.campaign.deliverables`
- `creative.campaign.assets`

For campaign detail or reporting screens, also include:

- `creative.performance.impressions`
- `creative.performance.clicks`
- `creative.performance.conversions`
- `creative.performance.visits`
- `creative.performance.ctr`
- `creative.performance.cpm`
- `creative.performance.roas`
- `creative.performance.videoCompletionRate`
- `creative.performance.frequency`
- `creative.performance.timeline`

### Audience Inputs

Audience and audience-builder requests should include:

- `creative.audience.name`
- `creative.audience.type`
- `creative.audience.source`
- `creative.audience.status`
- `creative.audience.sizeLabel`
- `creative.audience.sizeEstimate`
- `creative.audience.matchQuality`
- `creative.audience.description`
- `creative.audience.ageRange`
- `creative.audience.genders`
- `creative.audience.locations`
- `creative.audience.interests`
- `creative.audience.ruleGroups`
- `creative.audience.logic`: `and` or `or`
- `creative.audience.exclusions`
- `creative.audience.lookalikeSource`
- `creative.audience.forecast`
- `creative.audience.overlapAnalysis`

Audience screens need state coverage for empty rules, invalid logic, low match quality, forecast unavailable, and permission-denied editing.

### Creative And Asset Inputs

Creative library, review studio, and asset library requests should include both creative records and asset records.

Creative fields:

- `creative.creative.name`
- `creative.creative.type`: `Video`, `Display`, or `Interactive`
- `creative.creative.format`
- `creative.creative.dimensions`
- `creative.creative.duration`
- `creative.creative.status`: `Approved`, `In Review`, `Draft`, `Rejected`, or `Archived`
- `creative.creative.owner`
- `creative.creative.lastUpdated`
- `creative.creative.placements`
- `creative.creative.campaigns`
- `creative.creative.note`
- `creative.creative.preview.eyebrow`
- `creative.creative.preview.headline`
- `creative.creative.preview.body`
- `creative.creative.preview.cta`
- `creative.creative.preview.badge`
- `creative.creative.preview.layout`: `video`, `display`, or `interactive`

Asset fields:

- `creative.asset.name`
- `creative.asset.type`: `copy`, `graphics`, `video`, `sound`, `image`, or `html5`
- `creative.asset.status`: `draft`, `testing`, `approved`, `archived`, `uploading`, `transcoding`, `validating`, `ready`, or `error`
- `creative.asset.concept`
- `creative.asset.variant`
- `creative.asset.version`
- `creative.asset.owner`
- `creative.asset.createdDate`
- `creative.asset.tags`
- `creative.asset.placements`
- `creative.asset.format`
- `creative.asset.fileSize`
- `creative.asset.dimensions`
- `creative.asset.duration`
- `creative.asset.progress`
- `creative.asset.errors`
- `creative.asset.performance`

Use the existing naming pattern from Creative assets:

```text
[Concept]_[Variant]_[Type]_v[Version]
```

Review and validation fields:

- `creative.review.comments`
- `creative.review.approvalHistory`
- `creative.review.approvers`
- `creative.review.assetValidations`
- `creative.review.validationChecks`
- `creative.review.campaignAssetLinks`

Validation checks should include detected value, expected value, status, and suggestion so the design can show pass, warning, and fail states.

### Template And Content Library Inputs

Template and content-library requests should include:

- `creative.template.name`
- `creative.template.family`: `ad`, `social`, `email`, `lander`, or `content`
- `creative.template.platform`
- `creative.template.category`
- `creative.template.summary`
- `creative.template.optimizedFor`: `engagement`, `lead-gen`, `link-clicks`, `conversions`, `saves`, `viral`, or `awareness`
- `creative.template.funnelPosition`: `top-of-funnel`, `middle-of-funnel`, or `bottom-of-funnel`
- `creative.template.pixelEvents`
- `creative.template.features`
- `creative.template.sections`
- `creative.template.rating`
- `creative.template.uses`
- `creative.template.isFavorite`
- `creative.template.lastModified`

For Brand Themes, Decks, and Lead Magnets, include:

- `creative.contentLibrary.brandThemes`
- `creative.contentLibrary.deckFolders`
- `creative.contentLibrary.decks`
- `creative.contentLibrary.leadMagnetFolders`
- `creative.contentLibrary.leadMagnets`
- `creative.contentLibrary.collections`

These routes are currently outside the core alpha workflow unless product explicitly promotes them, so requests should include a product-decision note when designing them.

### Channel And Tracking Inputs

Channel planning, reporting, conversion, and pixel setup requests should include:

- `creative.channels`: email, SMS, paid ads, social posts, landing pages, link manager, UTM manager, direct mail, social account ops, or marketing
- `creative.placements`
- `creative.utm.source`
- `creative.utm.medium`
- `creative.utm.campaign`
- `creative.utm.content`
- `creative.utm.term`
- `creative.links.destinationUrl`
- `creative.links.shortUrl`
- `creative.pixel.pixelId`
- `creative.pixel.validationEvents`
- `creative.conversions.events`
- `creative.conversions.attributionWindow`
- `creative.conversions.optimizeFor`
- `creative.reporting.dailyData`
- `creative.reporting.attributionData`
- `creative.reporting.funnelStages`
- `creative.reporting.cohortMetrics`
- `creative.reporting.savedTemplates`

Tracking screens must represent active, inactive, never-fired, recently-fired, validation-pending, and validation-failed states.

### Creative Design System Inputs

Creative-specific style requests should include the Creative design-system catalog:

```json
{
  "designSystem": {
    "name": "WA-AAS Creative",
    "theme": "creative",
    "density": "compact",
    "iconSet": "lucide",
    "stylesheetRefs": {
      "entrypoint": "packages/libraries/platform/app-shell/src/style/creative/index.css",
      "appTheme": "packages/libraries/platform/app-shell/src/style/creative/theme.css",
      "sandboxBridge": "apps/creative-app/src/app/style/sandbox-design-tokens.css"
    },
    "cssVariableContract": [
      "--creative-theme-background",
      "--creative-theme-foreground",
      "--creative-theme-card",
      "--creative-theme-card-foreground",
      "--creative-theme-popover",
      "--creative-theme-popover-foreground",
      "--creative-theme-primary",
      "--creative-theme-primary-foreground",
      "--creative-theme-secondary",
      "--creative-theme-secondary-foreground",
      "--creative-theme-muted",
      "--creative-theme-muted-foreground",
      "--creative-theme-accent",
      "--creative-theme-accent-foreground",
      "--creative-theme-destructive",
      "--creative-theme-destructive-foreground",
      "--creative-theme-border",
      "--creative-theme-input-background",
      "--creative-theme-ring",
      "--creative-theme-sidebar",
      "--creative-theme-sidebar-foreground",
      "--creative-theme-brand-primary",
      "--creative-theme-brand-primary-hover",
      "--creative-theme-status-success",
      "--creative-theme-status-warning",
      "--creative-theme-status-danger",
      "--creative-theme-radius-base"
    ],
    "allowedComponents": [
      "badge",
      "button",
      "card",
      "label",
      "separator",
      "skeleton",
      "spinner",
      "calendar",
      "checkbox",
      "form",
      "input",
      "radio-group",
      "select",
      "slider",
      "switch",
      "textarea",
      "toggle",
      "tabs",
      "table",
      "progress",
      "dialog",
      "drawer",
      "dropdown-menu",
      "popover",
      "sheet",
      "tooltip",
      "asset-slots",
      "avatar",
      "carousel",
      "image-with-fallback"
    ]
  }
}
```

Creative uses `@wa-aas/ui` primitives and `lucide-react` icons. Design specs should identify icon names when the route registry already has a matching Lucide icon.

### Creative State Checklist

Every Creative design request should state which of these are in scope:

- Loading runtime snapshot
- Offline fallback data
- Empty library/list
- No campaign selected
- Draft campaign
- Scheduled campaign
- Active campaign
- Paused campaign
- Completed campaign
- Archived record
- In-review creative
- Approved creative
- Rejected creative
- Asset uploading
- Asset transcoding
- Asset validating
- Asset validation warning
- Asset validation failed
- Pixel never fired
- Pixel recently fired
- Conversion inactive
- A/B test running
- A/B test completed
- Winner selected
- Permission denied
- Hidden/lab route

### Creative Acceptance Criteria

Creative requests should not be marked implementation-ready unless:

- Target route and alpha readiness are declared.
- Campaign, audience, creative, asset, template, or reporting entity fields match the relevant Creative model.
- Required statuses and empty/error/loading states are represented.
- Asset dimensions, placements, formats, and validation checks are explicit.
- Review comments, approval history, approvers, and audit needs are represented when approvals are part of the workflow.
- Tracking and reporting screens include pixel, conversion, attribution, and metric states.
- The Creative stylesheet entrypoint and Creative CSS variable contract are referenced.
- Components map to `@wa-aas/ui` primitives or route-local Creative components.
- Handoff includes route, component names, token mapping, data contract, and test states.

### Creative Request Input Profiles

Split Creative requests into one of these five input profiles. The profile should be declared at `creative.requestType` so validation, design planning, and handoff can require the right fields without forcing every request to carry every Creative field.

Allowed request types:

- `setup`
- `new-channel`
- `new-campaign`
- `new-creative`
- `new-offer`

#### 1. Setup Input

Use this when configuring the Creative workspace, design system, brand themes, pixels, team access, default channels, or operational settings.

Minimum fields:

- `creative.requestType`: `setup`
- `creative.routeGroup`: `utility` or `content`
- `creative.route`: `/creative/brand-themes`, `/creative/team`, `/creative/pixel-setup`, `/creative/data`, or `/creative/audit-log`
- Shared design-system and developer-access setup belongs to `/tools/design-system` and `/profile?section=integrations`, not to a Creative route.
- `creative.alphaReadiness`: `ready`, `preview`, or `hidden`
- `creative.setup.workspaceName`
- `creative.setup.organizationId`
- `creative.setup.workspaceId`
- `creative.setup.brandThemes`
- `creative.setup.designTokens`
- `creative.setup.stylesheetRefs`
- `creative.setup.cssVariableContract`
- `creative.setup.teamMembers`
- `creative.setup.roles`
- `creative.setup.permissions`
- `creative.setup.defaultChannels`
- `creative.setup.pixelId`
- `creative.setup.conversionEvents`
- `creative.setup.auditRequirements`
- `designSystem.stylesheetRefs`
- `designSystem.cssVariableContract`
- `accessibility.target`
- `acceptance.mustHave`

Recommended states:

- Runtime loading
- Offline fallback
- No brand theme configured
- Token override pending
- Token override applied
- Team member pending invite
- Permission denied
- Pixel never fired
- Pixel validation failed
- Audit log empty

Design output should include:

- Workspace setup dashboard or settings surface
- Brand/theme token mapping
- Team/role management states
- Pixel/conversion readiness state
- Audit or governance trail
- Clear implementation handoff for stored preferences and token overrides

#### 2. New Channel Input

Use this when adding or designing a distribution channel such as email, SMS, paid ads, social posts, landing pages, direct mail, links, UTM, or social account ops.

Minimum fields:

- `creative.requestType`: `new-channel`
- `creative.routeGroup`: `channels`
- `creative.route`: one of `/creative/marketing`, `/creative/social-posts`, `/creative/landing-pages`, `/creative/email-lists`, `/creative/email-manager`, `/creative/sms-manager`, `/creative/link-manager`, `/creative/utm-manager`, `/creative/direct-mail`, `/creative/paid-ads`, or `/creative/social-account-ops`
- `creative.alphaReadiness`: usually `preview` unless promoted to core workflow
- `creative.channel.name`
- `creative.channel.type`
- `creative.channel.platform`
- `creative.channel.owner`
- `creative.channel.status`
- `creative.channel.supportedPlacements`
- `creative.channel.supportedFormats`
- `creative.channel.supportedDevices`
- `creative.channel.requiredAssets`
- `creative.channel.audienceRules`
- `creative.channel.trackingRequirements`
- `creative.channel.utmDefaults`
- `creative.channel.pixelEvents`
- `creative.channel.approvalRequirements`
- `creative.channel.complianceRequirements`
- `creative.channel.connectedAccounts`
- `creative.channel.publishWorkflow`
- `creative.channel.reportingMetrics`

Recommended states:

- Channel disconnected
- Channel connected
- Account auth expired
- No placements configured
- Invalid UTM defaults
- Pixel/conversion missing
- Ready to publish
- Scheduled
- Live
- Paused
- Permission denied

Design output should include:

- Channel setup or planner screen
- Placement and format matrix
- Tracking and UTM validation
- Connected account status
- Publish/schedule controls
- Reporting preview for the channel

#### 3. New Campaign Input

Use this when creating or redesigning the campaign wizard, campaign list, campaign detail, campaign budget, campaign audience, or campaign performance surfaces.

Minimum fields:

- `creative.requestType`: `new-campaign`
- `creative.routeGroup`: `primary`
- `creative.route`: `/creative/campaigns`, `/creative/campaigns/new`, or `/creative/campaigns/:id`
- `creative.alphaReadiness`: `ready` or `preview`
- `creative.campaign.name`
- `creative.campaign.objective`
- `creative.campaign.status`
- `creative.campaign.type`
- `creative.campaign.client`
- `creative.campaign.brand`
- `creative.campaign.project`
- `creative.campaign.priority`
- `creative.campaign.budgetType`
- `creative.campaign.budgetAmount`
- `creative.campaign.dailyBudget`
- `creative.campaign.bidStrategy`
- `creative.campaign.startDate`
- `creative.campaign.endDate`
- `creative.campaign.channels`
- `creative.campaign.placements`
- `creative.campaign.deviceTypes`
- `creative.campaign.audienceType`
- `creative.campaign.selectedAudiences`
- `creative.campaign.ageRange`
- `creative.campaign.genders`
- `creative.campaign.locations`
- `creative.campaign.interests`
- `creative.campaign.team`
- `creative.campaign.deliverables`
- `creative.campaign.assets`
- `creative.performance`

Recommended states:

- Draft campaign
- Planned campaign
- Scheduled campaign
- Active campaign
- Paused campaign
- Completed campaign
- Cancelled or archived campaign
- Missing budget
- Missing audience
- Missing creative
- Invalid schedule
- Over budget
- No performance data
- A/B test running
- A/B test completed

Design output should include:

- Campaign create/edit flow
- Campaign summary and KPI cards
- Budget and schedule controls
- Audience selection state
- Placement/device selection
- Asset attachment state
- Deliverables and team ownership
- Performance and A/B test panels

#### 4. New Creative Input

Use this when creating, uploading, validating, reviewing, approving, or adapting a creative asset.

Minimum fields:

- `creative.requestType`: `new-creative`
- `creative.routeGroup`: `primary`, `content`, or `studios`
- `creative.route`: `/creative/creatives`, `/creative/creatives/studio`, `/creative/assets`, `/creative/media`, `/creative/objects`, `/creative/studios/creative-builder`, or `/creative/studios/clip-editor`
- `creative.alphaReadiness`: `ready`, `preview`, or `hidden`
- `creative.creative.name`
- `creative.creative.type`: `Video`, `Display`, or `Interactive`
- `creative.creative.format`
- `creative.creative.dimensions`
- `creative.creative.duration`
- `creative.creative.status`
- `creative.creative.owner`
- `creative.creative.placements`
- `creative.creative.campaigns`
- `creative.creative.note`
- `creative.creative.preview`
- `creative.asset.name`
- `creative.asset.type`
- `creative.asset.status`
- `creative.asset.concept`
- `creative.asset.variant`
- `creative.asset.version`
- `creative.asset.format`
- `creative.asset.fileSize`
- `creative.asset.dimensions`
- `creative.asset.duration`
- `creative.asset.tags`
- `creative.asset.placements`
- `creative.review.comments`
- `creative.review.approvers`
- `creative.review.validationChecks`
- `creative.review.assetValidations`

Recommended states:

- Draft creative
- In review
- Approved
- Rejected
- Archived
- Uploading
- Transcoding
- Validating
- Ready
- Error
- Validation pass
- Validation warning
- Validation fail
- Attached to campaign
- Missing placement
- Missing dimensions

Design output should include:

- Creative detail or builder screen
- Asset upload/progress state
- Creative preview with real copy
- Placement/format validation
- Review comments and approval history
- Campaign attachment state
- Variant/version history

#### 5. New Offer Input

Use this when creating an offer, lead magnet, landing-page offer, promotion, gated content package, or funnel asset that ties creative, audience, channel, and conversion tracking together.

Minimum fields:

- `creative.requestType`: `new-offer`
- `creative.routeGroup`: `content`, `channels`, or `primary`
- `creative.route`: `/creative/lead-magnets`, `/creative/landing-pages`, `/creative/templates`, `/creative/conversions`, or `/creative/campaigns/new`
- `creative.alphaReadiness`: usually `hidden` for lead magnets unless product promotes the route; otherwise `preview` or `ready`
- `creative.offer.name`
- `creative.offer.type`: `lead-magnet`, `landing-page`, `promotion`, `template-bundle`, `content-download`, `webinar`, `trial`, `discount`, or `consultation`
- `creative.offer.valueProposition`
- `creative.offer.audience`
- `creative.offer.funnelPosition`: `top-of-funnel`, `middle-of-funnel`, or `bottom-of-funnel`
- `creative.offer.primaryCta`
- `creative.offer.secondaryCta`
- `creative.offer.formFields`
- `creative.offer.deliveryMethod`
- `creative.offer.expirationDate`
- `creative.offer.terms`
- `creative.offer.legalCopy`
- `creative.offer.claimsToSubstantiate`
- `creative.offer.channels`
- `creative.offer.placements`
- `creative.offer.linkedCampaigns`
- `creative.offer.linkedCreatives`
- `creative.offer.linkedAssets`
- `creative.offer.linkedTemplate`
- `creative.offer.conversionEvent`
- `creative.offer.pixelEvents`
- `creative.offer.utmDefaults`
- `creative.offer.successState`
- `creative.offer.followUpWorkflow`

Recommended states:

- Draft offer
- Ready for review
- Approved
- Scheduled
- Live
- Paused
- Expired
- Archived
- Form empty
- Form invalid
- Conversion not configured
- Pixel not firing
- Legal review required
- Claim substantiation missing
- Download/delivery failed
- Success/thank-you state

Design output should include:

- Offer brief and message hierarchy
- Landing or gated content layout
- Form and validation states
- CTA hierarchy
- Offer terms/legal copy
- Conversion/pixel/UTM state
- Follow-up workflow
- Campaign/channel/asset relationship summary

### Creative Profile Selection Guide

Use this decision rule before creating a design request:

| Request goal | Use request type |
| --- | --- |
| Configure Creative workspace, tokens, team, permissions, brand themes, pixels, or defaults | `setup` |
| Add a distribution surface or publishing channel | `new-channel` |
| Build or change campaign creation, list, detail, budget, audience, or performance screens | `new-campaign` |
| Create, upload, review, approve, or adapt a specific creative or asset | `new-creative` |
| Package a value proposition into a lead magnet, landing page, promotion, content download, or conversion offer | `new-offer` |

If a request spans multiple profiles, split it into separate design requests and link them with `project.relatedRecords`, `creative.linkedRequests`, or `handoff.routes`.

### 8. Layout And Responsive Rules

Use this to prevent designs that only work at one frame size.

Recommended fields:

- `layout.viewports`
- `layout.grid`
- `layout.maxWidth`
- `layout.safeAreas`
- `layout.responsiveBehavior`
- `layout.scrollBehavior`
- `layout.fixedRegions`
- `layout.minContentWidths`
- `layout.textOverflowRules`

Every request should identify desktop and mobile behavior unless the surface is explicitly single-viewport.

### 9. Components And Patterns

Use this to keep repeated UI elements reusable.

Recommended fields:

- `components.required`
- `components.variants`
- `components.states`
- `components.props`
- `components.source`
- `components.reuseExisting`

Common required states:

- `default`
- `hover`
- `focus`
- `active`
- `disabled`
- `selected`
- `loading`
- `empty`
- `error`

### 10. Assets And References

Use this to give the design real visual material and avoid vague placeholders.

Recommended fields:

- `assets.images`
- `assets.icons`
- `assets.logos`
- `assets.screenshots`
- `assets.documents`
- `assets.sourceUrls`
- `references.competitors`
- `references.inspiration`
- `references.existingScreens`
- `references.mustKeep`
- `references.mustAvoid`

Assets should include usage rights, alt text, crop rules, and whether they are final or placeholder.

### 11. Accessibility And Compliance

Use this to make quality gates explicit.

Recommended fields:

- `accessibility.target`
- `accessibility.contrastMinimum`
- `accessibility.keyboardRequired`
- `accessibility.screenReaderNotes`
- `accessibility.focusOrder`
- `accessibility.touchTargetMin`
- `accessibility.motionLimits`

Compliance fields:

- `compliance.legalCopyRequired`
- `compliance.claimsToSubstantiate`
- `compliance.privacyNotes`
- `compliance.regulatedContent`
- `compliance.approvers`

Minimum default:

- WCAG AA contrast
- Keyboard-accessible controls
- Visible focus states
- Touch targets at least 44px where touch is supported
- No legal or marketing claims without source notes

### 12. Acceptance Criteria

Use this to decide whether a design is done.

Recommended fields:

- `acceptance.mustHave`
- `acceptance.shouldHave`
- `acceptance.outOfScope`
- `acceptance.reviewChecklist`
- `acceptance.openQuestions`
- `acceptance.handoffRequirements`

Good acceptance criteria are observable:

- Each required state exists.
- Each target viewport is represented.
- Required tokens are used.
- Components are reusable or mapped to existing components.
- Content does not overflow at longest expected values.
- Accessibility checks are documented.
- Legal/compliance copy is represented where required.

### 13. Review Workflow

Use this to coordinate approvals and avoid unclear feedback loops.

Recommended fields:

- `review.designOwner`
- `review.productOwner`
- `review.engineeringOwner`
- `review.brandApprover`
- `review.legalApprover`
- `review.financeApprover`
- `review.reviewMode`
- `review.deadline`
- `review.feedbackSource`

Examples for `review.reviewMode`:

- `draft`
- `internal-review`
- `client-review`
- `implementation-ready`

### 14. Implementation Handoff

Use this to make the design buildable.

Recommended fields:

- `handoff.targetRepo`
- `handoff.framework`
- `handoff.routes`
- `handoff.componentNames`
- `handoff.tokenMapping`
- `handoff.analyticsEvents`
- `handoff.featureFlags`
- `handoff.apiContracts`
- `handoff.testCases`

The design should tell engineering what route, component, state, token, event, and data contract each major piece maps to.

## Proposed Manifest Shape

```json
{
  "manifestVersion": 1,
  "requestId": "project-dashboard-redesign",
  "sourceApp": "projects",
  "intent": "dashboard-screen",
  "project": {
    "name": "Project Dashboard",
    "type": "dashboard",
    "owner": "projects",
    "priority": "high",
    "dueDate": "2026-05-15"
  },
  "brief": {
    "problem": "Project managers cannot quickly see blocked work and next actions.",
    "goal": "Create a dashboard that makes project health, blockers, and owner actions scannable.",
    "primaryUser": "project manager",
    "successMetric": "User can identify blocked projects and next actions within 30 seconds.",
    "nonGoals": ["Budget forecasting redesign"]
  },
  "surface": {
    "product": "WA-AAS",
    "area": "projects",
    "route": "/projects",
    "platforms": ["desktop-web", "mobile-web"],
    "authState": "authenticated"
  },
  "users": {
    "roles": ["project-manager", "operations-lead"],
    "permissions": ["view-projects", "update-status"],
    "jobsToBeDone": ["review blocked projects", "assign next action", "prepare weekly update"]
  },
  "workflow": {
    "steps": ["scan health", "filter blockers", "open project", "assign next action"],
    "primaryActions": ["Open project", "Assign owner"],
    "secondaryActions": ["Filter", "Export"]
  },
  "data": {
    "entities": ["project", "task", "owner", "milestone"],
    "fields": ["status", "dueDate", "owner", "blockedReason", "nextAction"],
    "states": ["loading", "empty", "error", "permission-denied"],
    "sortFilterSearch": ["status", "owner", "dueDate"]
  },
  "designSystem": {
    "name": "WA-AAS Product UI",
    "version": "stylesheet-stack",
    "theme": "projects",
    "density": "compact",
    "iconSet": "lucide",
    "stylesheetRefs": {
      "entrypoint": "packages/libraries/platform/app-shell/src/style/projects/index.css",
      "appTheme": "packages/libraries/platform/app-shell/src/style/projects/theme.css"
    },
    "cssVariableContract": ["--background", "--foreground", "--card", "--border", "--ring", "--radius"],
    "allowedComponents": ["table", "status badge", "filter bar", "drawer", "button"]
  },
  "tokens": {
    "colors": {
      "semantic.background": "var(--background)",
      "semantic.foreground": "var(--foreground)",
      "semantic.card": "var(--card)",
      "semantic.border": "var(--border)",
      "semantic.ring": "var(--ring)",
      "status.success": "var(--status-success)",
      "status.warning": "var(--status-warning)"
    },
    "typography": {
      "heading": {
        "fontFamily": "var(--brand-font-family-sans)",
        "fontSize": "var(--text-2xl)",
        "fontWeight": "var(--font-weight-medium)",
        "lineHeight": "var(--brand-line-height-tight)"
      }
    },
    "spacing": {
      "sm": "var(--brand-space-2)",
      "md": "var(--brand-space-4)",
      "lg": "var(--brand-space-6)"
    },
    "radii": {
      "card": "var(--radius)",
      "control": "calc(var(--radius) - 2px)"
    }
  },
  "layout": {
    "viewports": [
      { "name": "desktop", "width": 1440, "height": 900 },
      { "name": "mobile", "width": 390, "height": 844 }
    ],
    "responsiveBehavior": "table becomes stacked list below 768px",
    "textOverflowRules": "truncate owner names after two lines"
  },
  "components": [
    {
      "name": "ProjectHealthTable",
      "states": ["default", "loading", "empty", "error"],
      "props": ["projects", "filters", "onAssignOwner"]
    }
  ],
  "accessibility": {
    "target": "WCAG AA",
    "keyboardRequired": true,
    "touchTargetMin": 44
  },
  "acceptance": {
    "mustHave": [
      "desktop and mobile frames",
      "loading, empty, error, and permission states",
      "blocked project filter",
      "owner assignment action"
    ],
    "handoffRequirements": ["component names", "token mapping", "responsive notes"]
  },
  "figma": {
    "fileKey": "replace-with-file-key",
    "targetPage": "WA-AAS Pipeline"
  },
  "frames": []
}
```

## Minimum Required Inputs By Project Type

### App Screen Or Dashboard

Required:

- Project identity
- Brief
- Surface and route
- Users and permissions
- Workflow actions
- Data fields and states
- Design system rules
- Viewports
- Components and states
- Accessibility target
- Acceptance criteria
- Figma target

### Marketing Or Landing Page

Required:

- Project identity
- Campaign brief
- Audience
- Offer
- Message hierarchy
- Brand tokens
- Assets and usage rights
- SEO/social preview requirements
- Form or CTA behavior
- Legal/compliance copy
- Desktop and mobile frames
- Acceptance criteria

### Creative App Surface

Required:

- `creative.requestType`: `setup`, `new-channel`, `new-campaign`, `new-creative`, or `new-offer`
- Creative route, route group, alpha readiness, and surface type
- Creative stylesheet entrypoint and Creative CSS variable contract
- Related campaign, audience, creative, asset, template, conversion, reporting, or pixel entity fields
- Statuses from the relevant Creative model
- Placements, channels, devices, dimensions, format, and duration where creative assets are involved
- Preview copy: eyebrow, headline, body, CTA, badge, and layout
- Audience rules, forecast, match quality, and overlap states when audience work is involved
- Budget, schedule, bid strategy, team, deliverables, and linked assets when campaign work is involved
- Review comments, approval history, approvers, validation checks, and audit needs when approval is involved
- Tracking state for pixel, conversion, UTM, link, attribution, and reporting surfaces
- Loading, offline fallback, empty, error, permission, draft, in-review, approved, rejected, archived, and validation-failed states as applicable
- Component mapping to `@wa-aas/ui` or route-local Creative components
- Handoff route, component names, token mapping, data contract, and test states

Profile-specific required groups:

- `setup`: workspace, brand themes, design tokens, team, roles, permissions, default channels, pixel, conversion events, audit requirements.
- `new-channel`: channel type, platform, supported placements/formats/devices, connected accounts, UTM defaults, tracking, approvals, compliance, publish workflow, reporting metrics.
- `new-campaign`: objective, budget, schedule, bid strategy, audience, channels, placements, devices, team, deliverables, linked assets, performance.
- `new-creative`: creative type, format, dimensions, duration, preview copy, asset concept/variant/version, upload/validation status, review comments, approvers.
- `new-offer`: offer type, value proposition, audience, funnel position, CTA, form fields, delivery method, terms, legal copy, claims, conversion event, follow-up workflow.

### Email Or Document

Required:

- Project identity
- Audience
- Message objective
- Content/copy
- Brand tokens
- Layout constraints
- Personalization fields
- Legal footer and unsubscribe/compliance needs
- Export target
- Acceptance criteria

### Component Library Work

Required:

- Component purpose
- Existing component source
- Props
- Variants
- States
- Token usage
- Accessibility behavior
- Responsive behavior
- Usage examples
- Do/don't guidance
- Implementation mapping

## Implemented Pipeline Enhancements

The first seven service passes are now represented in runtime commands and generated artifacts:

1. `readiness` scores whether a manifest is design-ready, review-ready, and implementation-ready.
2. Creative profile validation requires profile-specific fields for `setup`, `new-channel`, `new-campaign`, `new-creative`, and `new-offer`.
3. `write-templates` creates starter manifests for app screens, marketing pages, component library work, and all five Creative profiles.
4. `mcp-handoff.md` includes the brief, surface, workflow states, accessibility, acceptance criteria, handoff requirements, readiness gaps, and QA issues.
5. `extract-tokens` reads the WA-AAS CSS stack and groups stylesheet variables into design-token buckets.
6. `qa` runs lint-style design checks for viewport coverage, states, accessibility, analytics, color tokens, Creative request type, and empty frames.
7. The Figma plugin payload now preserves spec sections and annotations so readiness and QA context can appear directly in Figma.

## Suggested Next Pipeline Additions

Prioritize these changes next:

1. Make schema validation deeper for every spec group, including nested field types and controlled enums.
2. Teach the plugin more node types: buttons, icons, cards, tables, inputs, badges, images, variants, and component sets.
3. Add route-aware and app-aware QA rule packs so CRM, finance, projects, and Creative requests get different checks.
4. Add token diffing that reports when stylesheet-derived tokens changed from a previous extraction.
5. Add Figma library/component matching so manifests can request existing components by stable names.
