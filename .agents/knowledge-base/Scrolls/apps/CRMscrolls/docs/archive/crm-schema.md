# CRM Schema Reference

This document is the schema reference for the CRM app at `apps/crm-tool`.

Scope:

- All source payload objects in `src/app/models/airtable-dtos.ts`
- All core CRM objects used by the retained production slice
- All exported feature-model objects under `src/app/models/**`
- Derived CRM objects from `src/app/logic/crmDataTransforms.ts`

Conventions:

- `DTO` means backend snapshot payload shape
- `Derived` means frontend-normalized object built from DTOs
- `Feature-only` means a frontend model used by a non-MVP route or tool

Postgres implementation:

- A first-pass tenant-aware Postgres schema now exists in [V33__create_crm_schema.sql](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/resources/db/migration/V33__create_crm_schema.sql).
- Core CRM entities and retained production objects are modeled as first-class tables.
- Airtable-style cross-record refs are stored in `crm_record_refs` so the current snapshot relationship graph can be imported without losing link metadata.
- Wider feature families that are still mock-backed in the frontend are represented by dedicated tables with `jsonb` payload columns for nested editor/analytics state.
- `/backend/crm` now reads from Postgres snapshots through [PostgresCrmFrontendRepository.kt](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt) and [CrmFrontendReadService.kt](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmFrontendReadService.kt).
- Runtime Airtable cache persistence and Airtable fallback reads have been removed from the backend.

Important naming collisions:

- `Property` exists in `src/app/models/properties.ts` and `src/app/models/property-decks.ts`
- `Contact` exists in `src/app/models/contacts.ts` and `src/app/models/crm/contacts.ts`

## Core Relationship Map

```mermaid
erDiagram
  AirtableCrmDataDTO ||--|| AirtableCountDTO : contains
  AirtableCrmDataDTO ||--o{ AirtableContactDTO : contacts
  AirtableCrmDataDTO ||--o{ AirtableCompanyDTO : companies
  AirtableCrmDataDTO ||--o{ AirtablePropertyDTO : properties
  AirtableCrmDataDTO ||--o{ AirtableLocationDTO : locations
  AirtableCrmDataDTO ||--o{ AirtableSourceDTO : sources
  AirtableCrmDataDTO ||--o{ AirtableOfferDTO : offers
  AirtableCrmDataDTO ||--o{ AirtableNicheDTO : niches
  AirtableCrmDataDTO ||--o{ AirtableResearchDTO : research
  AirtableCrmDataDTO ||--o{ AirtableJobDTO : jobs
  AirtableCrmDataDTO ||--o{ AirtableAgreementDTO : agreements

  AirtableContactDTO }o--o{ AirtableCompanyDTO : companies
  AirtableContactDTO }o--o{ AirtablePropertyDTO : properties
  AirtableContactDTO }o--o{ AirtableOfferDTO : offers
  AirtableContactDTO }o--o{ AirtableSourceDTO : sources

  AirtableCompanyDTO }o--o{ AirtableLocationDTO : locations
  AirtableCompanyDTO }o--o{ AirtableSourceDTO : sources
  AirtableCompanyDTO }o--o{ AirtableJobDTO : jobs

  AirtablePropertyDTO }o--o{ AirtableLocationDTO : locations
  AirtablePropertyDTO }o--o{ AirtableSourceDTO : sources

  Contact }o--|| Company : customFields.companies
  Contact }o--o{ Tag : tags
  Contact }o--o{ ContactList : lists
  Company ||--o{ Contact : derived_association
  Property ||--o{ Contact : contactIds
```

## Backend Snapshot Schema

Source of truth:

- `src/app/models/airtable-dtos.ts`
- `src/app/models/contacts.ts`
- `src/app/models/companies.ts`
- `src/app/models/properties.ts`
- `src/app/models/offers.ts`
- `src/app/models/niches.ts`

### AirtableCrmDataDTO

Top-level CRM snapshot returned by `/backend/crm`.

```ts
type AirtableCrmDataDTO = {
  generatedAt: string
  snapshotVersion: string
  source: string
  counts: AirtableCountDTO
  contacts: AirtableContactDTO[]
  companies: AirtableCompanyDTO[]
  properties: AirtablePropertyDTO[]
  locations: AirtableLocationDTO[]
  sources: AirtableSourceDTO[]
  offers: AirtableOfferDTO[]
  niches: AirtableNicheDTO[]
  research: AirtableResearchDTO[]
  jobs: AirtableJobDTO[]
  agreements: AirtableAgreementDTO[]
}
```

### AirtableRefDTO

Shared relation stub used across payload collections.

```ts
type AirtableRefDTO = {
  id: string
  type: string
  label: string
  status?: string | null
  subtitle?: string | null
  url?: string | null
}
```

### AirtableCountDTO

```ts
type AirtableCountDTO = {
  contacts: number
  companies: number
  properties: number
  locations: number
  sources: number
  offers: number
  niches: number
  research: number
  jobs: number
  agreements: number
  units: number
  channels: number
}
```

### AirtableContactDTO

```ts
type AirtableContactDTO = {
  id: string
  externalId?: string | null
  displayName: string
  firstName?: string | null
  lastName?: string | null
  title?: string | null
  email?: string | null
  phone?: string | null
  companyName?: string | null
  companies: AirtableRefDTO[]
  sources: AirtableRefDTO[]
  properties: AirtableRefDTO[]
  offers: AirtableRefDTO[]
  createdAt?: string | null
  updatedAt?: string | null
  tags: string[]
  status?: string | null
  lifecycleStatus?: string | null
  salesStage?: string | null
  outreachStage?: string | null
  leadScore?: number | null
  social: AirtableContactSocialDTO
  url?: string | null
}

type AirtableContactSocialDTO = {
  facebook?: string | null
  xChatLink?: string | null
  whatsappChatLink?: string | null
  telegramChatLink?: string | null
  messengerChatLink?: string | null
}
```

### AirtableCompanyDTO

```ts
type AirtableCompanyDTO = {
  id: string
  name: string
  firmType?: string | null
  industry?: string | null
  stage?: string | null
  website?: string | null
  secondaryWebsite?: string | null
  hq?: string | null
  address?: string | null
  yearFounded?: string | null
  employeeCount?: string | null
  assetsUnderManagement?: string | null
  investmentRegion?: string | null
  areaOfInvestment?: string | null
  about?: string | null
  overview?: string | null
  notes?: string | null
  contacts: AirtableRefDTO[]
  locations: AirtableRefDTO[]
  sources: AirtableRefDTO[]
  jobs: AirtableRefDTO[]
  clients: AirtableRefDTO[]
  url?: string | null
}
```

### AirtablePropertyDTO

```ts
type AirtablePropertyDTO = {
  id: string
  streetAddress?: string | null
  type?: string | null
  status?: string | null
  address?: string | null
  locationName?: string | null
  occupancy?: string | null
  occupancyLabel?: string | null
  notes?: string | null
  locations: AirtableRefDTO[]
  contacts: AirtableRefDTO[]
  clients: AirtableRefDTO[]
  sources: AirtableRefDTO[]
  units: AirtableRefDTO[]
  url?: string | null
}
```

### AirtableLocationDTO

```ts
type AirtableLocationDTO = {
  id: string
  externalId?: string | null
  name: string
  type?: string | null
  label?: string | null
  status?: string | null
  enhancedStatus?: string | null
  address?: string | null
  createdAt?: string | null
  lastActivityAt?: string | null
  properties: AirtableRefDTO[]
  companies: AirtableRefDTO[]
  contacts: AirtableRefDTO[]
  clients: AirtableRefDTO[]
  totalContactsLinked?: number | null
  totalClientsLinked?: number | null
  totalDealsLinked?: number | null
  totalPropertiesLinked?: number | null
  url?: string | null
}
```

### AirtableSourceDTO

```ts
type AirtableSourceDTO = {
  id: string
  name: string
  type?: string | null
  status?: string | null
  action?: string | null
  nicheStatus?: string | null
  link?: string | null
  latestDealStage?: string | null
  activeOfferNames?: string | null
  dateLastUpdated?: string | null
  companies: AirtableRefDTO[]
  contacts: AirtableRefDTO[]
  properties: AirtableRefDTO[]
  offers: AirtableRefDTO[]
  jobs: AirtableRefDTO[]
  totalPostsLinked?: number | null
  totalContactsLinked?: number | null
  totalOffersLinked?: number | null
  totalLinkedDeals?: number | null
  docsSent?: number | null
  docsSigned?: number | null
}
```

### AirtableOfferDTO

```ts
type AirtableOfferDTO = {
  id: string
  externalId?: string | null
  name: string
  type?: string | null
  status?: string | null
  paymentMethod?: string | null
  performanceType?: string | null
  deliveryType?: string | null
  deliveryApproach?: string | null
  support: string[]
  templateStage?: string | null
  owner?: string | null
  primaryOutcome?: string | null
  details?: string | null
  price?: string | null
  compensationAmount?: string | null
  research: AirtableRefDTO[]
  contacts: AirtableRefDTO[]
  locations: AirtableRefDTO[]
  sources: AirtableRefDTO[]
  agreements: AirtableRefDTO[]
  deals: AirtableRefDTO[]
  createdAt?: string | null
  updatedAt?: string | null
}
```

### AirtableNicheDTO

```ts
type AirtableNicheDTO = {
  id: string
  name: string
  status?: string | null
  createdAt?: string | null
  updatedAt?: string | null
  reportingIds: string[]
  reportingCount: number
  offers: AirtableRefDTO[]
  offerCount: number
  deals: AirtableRefDTO[]
  dealCount: number
  sources: AirtableRefDTO[]
  sourceCount: number
  clients: AirtableRefDTO[]
  clientCount: number
  channels: AirtableRefDTO[]
  channelCount: number
}
```

### AirtableResearchDTO, AirtableJobDTO, AirtableAgreementDTO

```ts
type AirtableResearchDTO = {
  id: string
  title: string
  targetType?: string | null
  status?: string | null
  label?: string | null
  notes?: string | null
  swipeFile?: string | null
  accountLink?: string | null
  adLibraryLink?: string | null
  results?: number | null
  industry?: string | null
  revenue?: string | null
  role?: string | null
  background?: string | null
  whyTheyNeed?: string | null
  goalsAndChallenges?: string | null
  services?: string | null
  offers: AirtableRefDTO[]
  clients: AirtableRefDTO[]
}

type AirtableJobDTO = {
  id: string
  name: string
  title?: string | null
  jobType?: string | null
  status?: string | null
  link?: string | null
  openToRemote?: string | null
  employmentType?: string | null
  salaryRange?: string | null
  postDate?: string | null
  description?: string | null
  locationTags: string[]
  sources: AirtableRefDTO[]
  companies: AirtableRefDTO[]
}

type AirtableAgreementDTO = {
  id: string
  title: string
  documentType?: string | null
  status?: string | null
  link?: string | null
  folder?: string | null
  directory?: string | null
  sop?: string | null
  companies: AirtableRefDTO[]
  offers: AirtableRefDTO[]
}
```

## Derived CRM Schema

Source of truth:

- `src/app/logic/crmDataTransforms.ts`
- `src/app/models/contacts.ts`
- `src/app/models/companies.ts`
- `src/app/models/properties.ts`
- `src/app/models/lists.ts`
- `src/app/models/tags.ts`
- `src/app/models/segments.ts`

### Contact

```ts
type Contact = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  smsOptIn: boolean
  tags: string[]
  lists: string[]
  status: "subscribed" | "unsubscribed" | "bounced"
  source: string
  createdAt: string
  lastActivity: string
  engagementScore: number
  leadScore: number
  predictedLTV: number
  churnRisk: "low" | "medium" | "high"
  customFields: Record<string, unknown>
  activity: ActivityEvent[]
  channel: "email" | "email_sms" | "sms"
}

type ActivityEvent = {
  id: string
  type:
    | "email_opened" | "email_clicked" | "tag_added" | "tag_removed"
    | "list_added" | "list_removed" | "form_submitted" | "page_visited"
    | "sms_sent" | "status_changed" | "note_added" | "imported"
  description: string
  timestamp: string
  meta?: Record<string, string>
}

type ContactCompanyRef = {
  id: string | null
  name: string | null
}
```

Derived behavior:

- `customFields.companies` carries company refs used by company association helpers
- `lists` is currently derived from contact source labels
- `activity` is currently seeded with at least one sync event

### Company

```ts
type Company = {
  id: string
  name: string
  domain: string
  industry: string
  size: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001+"
  annualRevenue: number
  planTier: string
  website: string
  phone: string
  address: string
  tags: string[]
  contactCount: number
  avgEngagement: number
  avgLeadScore: number
  totalLTV: number
  status: "customer" | "prospect" | "churned" | "partner"
  owner: string
  createdAt: string
  updatedAt: string
  notes: string
}
```

### Property

```ts
type Property = {
  id: string
  name: string
  street: string
  city: string
  state: string
  zip: string
  type: "residential" | "commercial" | "industrial" | "mixed-use"
  status: "active" | "vacant" | "pending" | "archived"
  contactCount: number
  lastVerified: string
  createdAt: string
  notes: string
  fullAddress: string
  contactIds: string[]
}
```

### Tag, ContactList, Segment, Saved Views

```ts
type Tag = {
  id: string
  name: string
  color: string
  contactCount: number
  createdAt: string
}

type ContactList = {
  id: string
  name: string
  description: string
  contactCount: number
  createdAt: string
  updatedAt: string
  type: "static" | "dynamic"
  color: string
  growthRate: number
  overlapsWith?: { listId: string; count: number }[]
}

type Segment = {
  id: string
  name: string
  description: string
  contactCount: number
  rules: SegmentRuleGroup
  createdAt: string
  updatedAt: string
}

type SegmentRuleGroup = {
  logic: "AND" | "OR"
  conditions: (SegmentRule | SegmentRuleGroup)[]
}

type SegmentRule = {
  field: string
  operator: string
  value: string
}

type ContactSavedView = {
  id: string
  name: string
  filters: {
    search: string
    status: string
    tags: string[]
    source: string
    scoreRange: [number, number]
  }
}

type SavedView = ContactSavedView
```

### CRM Analytics-Derived Objects

```ts
type RfmSegment = {
  name: string
  count: number
  pct: number
  color: string
  description: string
}

type PredictiveInsight = {
  label: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  icon: "alert" | "dollar" | "clock" | "chart"
}
```

## Feature Model Inventory

The objects below are the complete exported model inventory under `src/app/models/**`. For exact field-level source of truth, use the referenced file.

### Admin Models

- `src/app/models/admin/ai-review.ts`
  - `AIReviewResult`
- `src/app/models/admin/analytics.ts`
  - `AnalyticsData`
- `src/app/models/admin/notifications.ts`
  - `Notification`

### Core CRM Models

- `src/app/models/contacts.ts`
  - `ActivityEvent`
  - `Contact`
  - `ContactCompanyRef`
  - `ContactSavedView`
  - `AirtableContactSocialDTO`
  - `AirtableContactDTO`
- `src/app/models/companies.ts`
  - `Company`
  - `AirtableCompanyDTO`
- `src/app/models/properties.ts`
  - `Property`
  - `AirtablePropertyDTO`
- `src/app/models/lists.ts`
  - `ContactList`
- `src/app/models/tags.ts`
  - `Tag`
- `src/app/models/segments.ts`
  - `Segment`
  - `SegmentRuleGroup`
  - `SegmentRule`
- `src/app/models/niches.ts`
  - `Niche`
  - `AirtableNicheDTO`
- `src/app/models/offers.ts`
  - `OfferType`
  - `OfferStatus`
  - `Offer`
  - `OfferRecord`
  - `AirtableOfferDTO`

### Backend Snapshot / Airtable Aggregation

- `src/app/models/airtable-dtos.ts`
  - `AirtableRefDTO`
  - `AirtableCountDTO`
  - `AirtableLocationDTO`
  - `AirtableSourceDTO`
  - `AirtableResearchDTO`
  - `AirtableJobDTO`
  - `AirtableAgreementDTO`
  - `AirtableCrmDataDTO`

### Accounts, Billing, Integrations

- `src/app/models/accounts.ts`
  - `Account`
- `src/app/models/payment-links.ts`
  - `PaymentLink`
- `src/app/models/integrations.ts`
  - `ApiKey`
  - `Integration`
- `src/app/models/settings.ts`
  - `CustomProperty`
  - `LeadScoringRule`
  - `Webhook`
  - `SettingsWebhookEvent`
- `src/app/models/suppression.ts`
  - `SuppressedContact`
- `src/app/models/data-enrichment.ts`
  - `EnrichmentProvider`
  - `EnrichmentRule`

### Calendars, Forms, Growth

- `src/app/models/calendar.ts`
  - `AvailabilitySlot`
  - `CalendarOwnerScope`
  - `CalendarBooking`
- `src/app/models/forms-and-surveys.ts`
  - `FormSurvey`
- `src/app/models/growth-tools.ts`
  - `GrowthTool`

### Automation / Workflow Builder

- `src/app/models/automations.ts`
  - `Automation`
  - `AutomationStep`
  - `AutomationTemplate`
  - `WorkflowInsight`
- `src/app/models/workflow-builder-models.ts`
  - `StepTypeCategory`
  - `StepTypeOption`
  - `LayoutNode`
  - `DropTarget`
  - `Connector`
  - `HistoryEntry`
  - `TriggerCategory`
  - `TriggerCategoryOption`
  - `TriggerTypeOption`
  - `CategoryLabelOption`
  - `DelayPreset`
  - `ConditionFieldOption`
  - `OperatorOption`
  - `ContactFieldOption`
  - `PageVisitPatternExample`
  - `InactivityActivityOption`
  - `WorkflowValueOption`
  - `WorkflowValueDescriptionOption`
  - `WorkflowValueIconOption`
  - `VariableCategory`
  - `VariableCategoryOption`
  - `VariableItem`
  - `HFModelTask`
  - `HFModel`
  - `TrendPoint`
  - `TrendSeries`
  - `AnalyticsLike`
  - `ThroughputThresholds`
  - `StepAnalyticsBase`
  - `EmailAnalytics`
  - `SmsAnalytics`
  - `PushAnalytics`
  - `InAppAnalytics`
  - `DelayAnalytics`
  - `WaitEventAnalytics`
  - `ConditionAnalytics`
  - `AbSplitAnalytics`
  - `ActionAnalytics`
  - `WebhookAnalytics`
  - `McpAnalytics`
  - `AiAnalytics`
  - `GoalAnalytics`
  - `NotifyAnalytics`
  - `DetailedStepAnalytics`
  - `NodeMetricRule`
  - `WorkflowBuilderProps`

### Company Research / Deal Tracking

- `src/app/models/company-research.ts`
  - `DealStage`
  - `DealType`
  - `DDStatus`
  - `FinancialMetrics`
  - `DealStructure`
  - `DueDiligence`
  - `Synergy`
  - `KeyContact`
  - `RiskFlag`
  - `ComparableTransaction`
  - `IntegrationMilestone`
  - `DealMilestone`
  - `CompanyTarget`

### CRM Document / Template Models

- `src/app/models/crm/clause-library.ts`
  - `Clause`
- `src/app/models/crm/contacts.ts`
  - `Contact`
- `src/app/models/crm/templates.ts`
  - `TemplateVariable`
  - `Template`
- `src/app/models/crm/renewals.ts`
  - `Renewal`
- `src/app/models/documents/documents.ts`
  - `DocumentStatus`
  - `SigningOrder`
  - `Recipient`
  - `DocumentVersion`
  - `AuditEvent`
  - `Comment`
  - `Obligation`
  - `ViewerAnalytics`
  - `PricingItem`
  - `PricingTable`
  - `CRMDeal`
  - `Document`
  - `Folder`
  - `TeamMember`

### Decks

- `src/app/models/decks/decks-list.ts`
  - `DeckStatus`
  - `DeckSharedUser`
  - `Deck`
  - `DeckFolder`
  - `DeckSortKey`
  - `DeckSortDir`
  - `DeckListViewMode`
- `src/app/models/decks/deck-detail.ts`
  - `DeckDetailTabId`
  - `DeckDetailTabItem`
  - `DeckDetailSlideType`
  - `DeckSlideSummary`
  - `DeckDailyViewStat`
  - `DeckViewerBreakdownItem`
  - `DeckSlideEngagementItem`
  - `DeckActivityLogItem`
  - `DeckSharedRecipientRole`
  - `DeckSharedRecipientStatus`
  - `DeckSharedRecipient`
- `src/app/models/decks/deck-creation.ts`
  - `ElementType`
  - `SlideElement`
  - `Slide`
  - `DeckTheme`
  - `HistoryState`
- `src/app/models/decks/deck-categories.ts`
  - `DeckCategory`
  - `DeckCategoriesViewMode`

### Lead Magnets

- `src/app/models/lead-magnets/lead-magnets.ts`
  - `MagnetStatus`
  - `LeadMagnet`
  - `MagnetFolder`
  - `MagnetType`
- `src/app/models/lead-magnets/lead-magnet-editor.ts`
  - `BlockType`
  - `ContentBlock`
  - `MagnetSection`
- `src/app/models/lead-magnets/subtypes/lm-ebooks.ts`
  - `Chapter`
  - `EbookTemplate`
- `src/app/models/lead-magnets/subtypes/lm-checklists.ts`
  - `CheckItem`
  - `ChecklistTemplate`
- `src/app/models/lead-magnets/subtypes/lm-templates.ts`
  - `TemplateFile`
  - `TemplatePack`
- `src/app/models/lead-magnets/subtypes/lm-toolkits.ts`
  - `ToolkitResource`
  - `ToolkitTemplate`
- `src/app/models/lead-magnets/subtypes/lm-webinars.ts`
  - `WebinarSlide`
  - `WebinarTemplate`
- `src/app/models/lead-magnets/subtypes/lm-whitepapers.ts`
  - `Section`
  - `WhitepaperTemplate`

### Media / Sales Collateral

- `src/app/models/media-kits.ts`
  - `MediaKitRateCardItem`
  - `MediaKitViewHistoryPoint`
  - `MediaKit`
  - `SocialPlatform`
  - `BrandAsset`
- `src/app/models/pitch-decks.ts`
  - `PitchDeckInvestor`
  - `PitchDeckVersion`
  - `PitchDeckSlideView`
  - `PitchDeck`
  - `FinancialModel`
  - `ComplianceBadge`
  - `DataRoomFile`
- `src/app/models/property-decks.ts`
  - `PropertyAgent`
  - `PropertyComp`
  - `PropertyLead`
  - `PropertyViewAnalyticsPoint`
  - `Property`
  - `PropertyDeckTemplate`
- `src/app/models/vsl-templates.ts`
  - `ScriptBlock`
  - `VSLAnalyticsPoint`
  - `VSLTemplate`
  - `VSLABTest`
- `src/app/models/webinar-kits.ts`
  - `WebinarAnalyticsPoint`
  - `WebinarEmail`
  - `WebinarPoll`
  - `WebinarKit`
  - `EngagementTool`
  - `WebinarAttendee`

### Research / Comparison / Scripting

- `src/app/models/research-template.ts`
  - `ResearchStatus`
  - `ResearchEntry`
- `src/app/models/compare.ts`
  - `CompareDiffType`
  - `CompareDiffEntry`
  - `CompareVersionSummary`
- `src/app/models/scripts.ts`
  - `ScriptMeetingType`
  - `ScriptDifficulty`
  - `ScriptSectionRecord`
  - `ScriptObjectionRecord`
  - `ScriptRecord`
  - `ScriptSectionScoreRecord`
  - `ScriptPracticeSessionRecord`
  - `ScriptNicheRecord`
  - `ScriptTemplate`

### Branding / Notifications

- `src/app/models/brand-themes.ts`
  - `Theme`
  - `FontPairing`
- `src/app/models/notifications.ts`
  - `NotificationItemType`
  - `NotificationItem`

## Recommended Schema Boundaries

If you want to formalize this into database or API contracts, the cleanest split is:

- `snapshot/*`
  - Raw Airtable DTOs and collection refs
- `crm/*`
  - Normalized `Contact`, `Company`, `Property`, `Tag`, `ContactList`, `Segment`
- `crm-analytics/*`
  - `RfmSegment`, `PredictiveInsight`, workflow analytics types
- `feature/*`
  - Non-MVP feature-specific frontend objects such as decks, lead magnets, documents, webinars, media kits, and research tooling

## Next Useful Follow-Ups

- Convert this schema doc into JSON Schema or OpenAPI components for the retained production slice
- Add backend ownership notes per object
- Mark which objects are real backend-backed versus mock/frontend-only
- Split this into `core-crm-schema.md` and `feature-model-inventory.md` if you want a shorter production-facing version
