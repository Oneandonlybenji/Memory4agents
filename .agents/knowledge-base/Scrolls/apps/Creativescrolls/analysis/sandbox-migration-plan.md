# Creative App Sandbox Migration Plan

## Goal

Pull the highest-signal creative and marketing structures out of the sandbox and into the production-capable `creative-app` without dragging over sandbox-only scaffolding.

The live creative app already has stronger versions of several sandbox pages. The main gap is not page count, it is data-model richness and taxonomy depth.

## Summary

### Pull Next

1. Template family taxonomy
2. Social/ad template metadata
3. Richer campaign schema
4. Optional email campaign operations surface

### Do Not Pull Wholesale

1. Sandbox asset domain catalogs under `pages/assets/*`
2. The full sandbox design-system page
3. Generic sandbox marketing shell wrappers

## Source To Destination Map

### Templates Library

- Sandbox source:
  - [apps/sandbox/src/pages/templates/TemplatesLibraryPage.tsx](../../../../apps/sandbox/src/pages/templates/TemplatesLibraryPage.tsx)
  - [apps/sandbox/src/pages/templates/AdTemplatesPage.tsx](../../../../apps/sandbox/src/pages/templates/AdTemplatesPage.tsx)
  - [apps/sandbox/src/pages/templates/ContentTemplatesPage.tsx](../../../../apps/sandbox/src/pages/templates/ContentTemplatesPage.tsx)
  - [apps/sandbox/src/pages/templates/SocialTemplatesPage.tsx](../../../../apps/sandbox/src/pages/templates/SocialTemplatesPage.tsx)
- Creative destination:
  - [apps/creative-app/src/app/pages/TemplatesPage.tsx](../../../../apps/creative-app/src/app/pages/TemplatesPage.tsx)
  - new model file recommended:
    [apps/creative-app/src/app/models/templates.ts](../../../../apps/creative-app/src/app/models/templates.ts)
  - new data adapter recommended:
    [apps/creative-app/src/app/data/mock-templates.ts](../../../../apps/creative-app/src/app/data/mock-templates.ts)

### Campaign Schema

- Sandbox source:
  - [apps/sandbox/src/pages/marketing/CampaignsPage.tsx](../../../../apps/sandbox/src/pages/marketing/CampaignsPage.tsx)
- Creative destination:
  - [apps/creative-app/src/app/pages/CampaignsPage.tsx](../../../../apps/creative-app/src/app/pages/CampaignsPage.tsx)
  - [apps/creative-app/src/app/components/CampaignDetail.tsx](../../../../apps/creative-app/src/app/components/CampaignDetail.tsx)
  - current seed:
    [apps/creative-app/src/app/data/mock-campaigns.ts](../../../../apps/creative-app/src/app/data/mock-campaigns.ts)
  - new model file recommended:
    [apps/creative-app/src/app/models/campaigns.ts](../../../../apps/creative-app/src/app/models/campaigns.ts)

### Swipe File

- Sandbox source:
  - [apps/sandbox/src/pages/marketing/SwipeFilePage.tsx](../../../../apps/sandbox/src/pages/marketing/SwipeFilePage.tsx)
- Creative destination:
  - [apps/creative-app/src/app/pages/SwipeFilePage.tsx](../../../../apps/creative-app/src/app/pages/SwipeFilePage.tsx)
  - current seed:
    [apps/creative-app/src/app/data/mock-swipe-file.ts](../../../../apps/creative-app/src/app/data/mock-swipe-file.ts)

Status:
- already migrated conceptually
- no major sandbox pull needed beyond selective metadata ideas

### Objects / Brand Library

- Sandbox source:
  - [apps/sandbox/src/pages/marketing/ObjectsPage.tsx](../../../../apps/sandbox/src/pages/marketing/ObjectsPage.tsx)
- Creative destination:
  - [apps/creative-app/src/app/pages/ObjectsPage.tsx](../../../../apps/creative-app/src/app/pages/ObjectsPage.tsx)
  - current seed:
    [apps/creative-app/src/app/data/creative-objects.json](../../../../apps/creative-app/src/app/data/creative-objects.json)

Status:
- already migrated with a better curation layer

### Reporting

- Sandbox source:
  - sandbox marketing reporting-adjacent patterns are thinner than live creative
- Creative destination:
  - [apps/creative-app/src/app/pages/ReportingPage.tsx](../../../../apps/creative-app/src/app/pages/ReportingPage.tsx)
  - current seed:
    [apps/creative-app/src/app/data/mock-reporting.ts](../../../../apps/creative-app/src/app/data/mock-reporting.ts)

Status:
- already beyond sandbox

### Email Campaign Operations

- Sandbox source:
  - [apps/sandbox/src/pages/marketing/EmailManagerPage.tsx](../../../../apps/sandbox/src/pages/marketing/EmailManagerPage.tsx)
- Creative destination:
  - new page recommended:
    `apps/creative-app/src/app/pages/EmailCampaignsPage.tsx`
  - new model file recommended:
    `apps/creative-app/src/app/models/email-campaigns.ts`
  - route addition target:
    [apps/creative-app/src/app/routes.tsx](../../../../apps/creative-app/src/app/routes.tsx)

Status:
- not present in live creative today
- worth adding only if creative owns outbound campaign execution artifacts

## Data Model Additions

### 1. Template Model

Current live state:
- `TemplatesPage.tsx` uses a local in-file `ContentTemplate`
- type is limited to `Blog | Email | Social | Video | PR | Content`

Recommended shared model:

```ts
type TemplateFamily = "ad" | "social" | "email" | "lander" | "content";

type TemplateOptimizationGoal =
  | "engagement"
  | "lead-gen"
  | "link-clicks"
  | "conversions"
  | "saves"
  | "viral"
  | "awareness";

type TemplateFunnelPosition =
  | "top-of-funnel"
  | "middle-of-funnel"
  | "bottom-of-funnel";

interface CreativeTemplateRecord {
  id: string;
  name: string;
  family: TemplateFamily;
  platform?: string | null;
  category: string;
  summary: string;
  uses: number;
  rating: number;
  engagement?: number | null;
  optimizedFor?: TemplateOptimizationGoal | null;
  funnelPosition?: TemplateFunnelPosition | null;
  pixelEvents?: string[];
  features?: string[];
  sections?: string[];
  thumbnailToken?: string | null;
  lastModified?: string | null;
  isFavorite?: boolean;
}
```

Why:
- it captures the useful metadata from sandbox social/ad templates
- it lets `TemplatesPage` become a true library instead of a flat content list

### 2. Campaign Model

Current live state:
- [mock-campaigns.ts](../../../../apps/creative-app/src/app/data/mock-campaigns.ts) is too flat
- it is sufficient for a table, but not for detail views, planning, or work management

Recommended shared model:

```ts
type CreativeCampaignStatus =
  | "draft"
  | "planned"
  | "active"
  | "paused"
  | "completed"
  | "cancelled"
  | "scheduled";

interface CreativeCampaignTeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
}

interface CreativeCampaignDeliverable {
  id: string;
  name: string;
  type: string;
  status: "pending" | "in-progress" | "review" | "completed";
  dueDate: string | null;
  assigneeId?: string | null;
}

interface CreativeCampaignAssetRef {
  id: string;
  name: string;
  type: "post" | "ad" | "page" | "email" | "media";
  status: "draft" | "approved" | "live";
  url?: string | null;
}

interface CreativeCampaignRecord {
  id: string;
  name: string;
  description: string;
  status: CreativeCampaignStatus;
  objective: string;
  type?: string | null;
  client?: string | null;
  brand?: string | null;
  project?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  budget?: number | null;
  spent?: number | null;
  progress?: number | null;
  priority?: "low" | "medium" | "high" | "urgent" | null;
  channels: string[];
  tags: string[];
  team: CreativeCampaignTeamMember[];
  deliverables: CreativeCampaignDeliverable[];
  assets: CreativeCampaignAssetRef[];
}
```

Why:
- it is the cleanest lift from sandbox that improves both `CampaignsPage` and `CampaignDetail`
- it also matches what reporting, assets, and templates already imply

### 3. Email Campaign Model

Recommended only if creative should own outbound campaign operations:

```ts
interface CreativeEmailCampaignRecord {
  id: string;
  name: string;
  subject: string;
  status: "draft" | "scheduled" | "sending" | "sent" | "paused";
  recipients: number;
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
  unsubscribed: number;
  scheduledFor?: string | null;
  createdAt: string;
  template?: string | null;
  list?: string | null;
}
```

Why:
- this is one of the few sandbox models that is already operationally useful
- it would connect cleanly to the Mailgun work already in the backend

## UI Pages To Update First

### Pass 1

1. [TemplatesPage.tsx](../../../../apps/creative-app/src/app/pages/TemplatesPage.tsx)
   - replace local in-file template type with shared model
   - add family filters: `All`, `Ads`, `Social`, `Email`, `Landers`, `Content`
   - expose sandbox fields like `optimizedFor` and `funnelPosition`
2. [CampaignsPage.tsx](../../../../apps/creative-app/src/app/pages/CampaignsPage.tsx)
   - move to shared campaign model
   - add `brand`, `channels`, `priority`, and `tag` visibility
3. [CampaignDetail.tsx](../../../../apps/creative-app/src/app/components/CampaignDetail.tsx)
   - add campaign team, deliverables, and linked asset blocks

### Pass 2

1. Add `Email Campaigns` page if creative should own outbound execution
2. Add template family counts and grouped library sections
3. Add template-to-campaign linking so campaigns reference reusable template ids instead of only freeform names

## Recommended Implementation Order

1. Add `models/templates.ts` and `data/mock-templates.ts`
2. Rebuild `TemplatesPage.tsx` around the shared template model
3. Add `models/campaigns.ts`
4. Expand `mock-campaigns.ts` into the richer campaign shape
5. Update `CampaignsPage.tsx`
6. Update `CampaignDetail.tsx`
7. Decide whether `EmailCampaignsPage.tsx` belongs in creative now or later

## Production Readiness Notes

- Template and campaign model work is safe to pull now because it improves the live app without coupling to new backend endpoints.
- Email campaign operations should be gated on product ownership:
  - if `creative-app` is responsible for outbound campaign creation and performance review, pull it in
  - if email execution belongs under CRM or a separate messaging workspace, only reuse the model ideas
- Swipe file, reporting, objects, and asset library should not be rebuilt from sandbox; the live creative app is already stronger there.

## Suggested Next Build Pass

If continuing immediately, the best next implementation pass is:

1. create a shared `CreativeTemplateRecord` model
2. migrate `TemplatesPage.tsx` to sandbox-style families and metadata
3. create a shared `CreativeCampaignRecord` model
4. migrate `CampaignsPage.tsx` and `CampaignDetail.tsx` to the richer campaign schema
