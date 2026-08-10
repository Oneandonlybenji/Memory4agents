# CRM Sitemap And Wireframes

## Purpose

Translate the CRM redesign brief into a concrete information architecture and low-fidelity dashboard wireframes that can guide implementation.

This document is a follow-on to:

- [crm-redesign-brief.md](crm-redesign-brief.md)

This is intentionally low fidelity. It is meant to define:

- workspace structure
- primary and secondary navigation
- page grouping
- dashboard content hierarchy
- mobile versus desktop behavior

Not:

- final visual styling
- exact copy
- production metric names
- pixel-perfect spacing

## Navigation Model

Use a workspace-based navigation model.

Top-level workspaces:

1. Home
2. People
3. Pipeline
4. Growth
5. Content
6. Ops

Global utilities:

- search / command palette
- notifications
- profile / user menu
- theme toggle
- settings

## Desktop Sitemap

### Home

Purpose:

- daily command center
- urgent alerts
- personal queue
- sync health
- recent changes

Navigation:

- Dashboard
- Activity Feed
- Sync Status

Notes:

- `Dashboard` should be the default entry point
- `Activity Feed` and `Sync Status` can be panels first and routes later if needed

### People

Purpose:

- core relationship and record management

Navigation:

- Contacts
- Companies
- Accounts
- Properties

Details:

- Contact Detail
- Company Detail
- Account Detail
- Property Detail

### Pipeline

Purpose:

- offer and revenue pipeline management

Navigation:

- Offers
- Niches
- Sales Dashboard

Details:

- Offer Detail

### Growth

Purpose:

- audience growth, segmentation, and automation

Navigation:

- Lists
- Segments
- Tags
- Suppression
- Forms & Surveys
- Calendars
- Automations
- Payment Links

### Content

Purpose:

- documents and enablement asset management

Navigation:

- Documents
- Decks
- Scripts
- Lead Magnets

Details:

- Document Detail
- Document Editor
- Deck Detail
- Deck Editor
- Lead Magnet Detail
- Lead Magnet Editor

### Ops

Purpose:

- system administration, insights, and supporting operations

Navigation:

- Integrations
- Data Enrichment
- Research
- Analytics
- AI Review
- Notifications
- Brand Themes
- Settings

Research local navigation:

- Companies
- Users
- Teams
- Competitors
- Customers
- Market
- Counter Surveillance
- Property
- Investors

## Mobile Sitemap

Bottom navigation should expose the most common daily workflows directly.

Bottom nav:

1. Home
2. People
3. Pipeline
4. Growth
5. More

`More` sheet:

- Content
- Ops
- Notifications
- Settings
- Search
- Profile

Local page navigation should handle deeper module-level movement.

Examples:

- `People` opens tabs or segmented controls for `Contacts`, `Companies`, `Accounts`, `Properties`
- `Content` routes can use local tabs for `Documents`, `Decks`, `Scripts`, `Lead Magnets`
- `Ops` routes can use local tabs or sectional menus depending on density

## Route Rationalization

The current app should be regrouped like this.

### Existing to proposed

#### Home

- `/`
- `/dashboard`

#### People

- `/contacts`
- `/contacts/:contactId`
- `/companies`
- `/companies/:companyId`
- `/accounts`
- `/properties`
- `/properties/:propertyId`

#### Pipeline

- `/offers`
- `/offers/:offerId`
- `/niches`
- `/sales-dashboard`

#### Growth

- current list views now embedded in `/offers?tab=lists`
- `/segments`
- `/tags`
- `/suppression`
- `/forms`
- `/calendars`
- `/automations`
- `/payment-links`

#### Content

- `/documents`
- `/documents/*`
- `/decks`
- `/decks/*`
- `/scripts`
- `/lead-magnets`
- `/lead-magnets/*`

#### Ops

- `/integrations`
- `/enrichment`
- `/research/*`
- `/admin/analytics`
- `/ai-review`
- `/notifications`
- `/admin/brand-themes`
- `/settings`

## Sidebar Wireframe

### Desktop expanded

```text
+--------------------------------------------------------------+
| CRM                                                          |
| Search                                                       |
+--------------------------------------------------------------+
| Home                                                         |
| > Dashboard                                                  |
|   Activity Feed                                              |
|   Sync Status                                                |
|                                                              |
| People                                                       |
|   Contacts                                                   |
|   Companies                                                  |
|   Accounts                                                   |
|   Properties                                                 |
|                                                              |
| Pipeline                                                     |
|   Offers                                                     |
|   Niches                                                     |
|   Sales Dashboard                                            |
|                                                              |
| Growth                                                       |
|   Lists                                                      |
|   Segments                                                   |
|   Tags                                                       |
|   Suppression                                                |
|   Forms & Surveys                                            |
|   Calendars                                                  |
|   Automations                                                |
|   Payment Links                                              |
|                                                              |
| Content                                                      |
|   Documents                                                  |
|   Decks                                                      |
|   Scripts                                                    |
|   Lead Magnets                                               |
|                                                              |
| Ops                                                          |
|   Integrations                                               |
|   Data Enrichment                                            |
|   Research                                                   |
|   Analytics                                                  |
|   AI Review                                                  |
|   Notifications                                              |
|   Brand Themes                                               |
|   Settings                                                   |
+--------------------------------------------------------------+
| Notifications   Theme   Profile                              |
+--------------------------------------------------------------+
```

### Desktop collapsed

```text
+------+
| CRM  |
+------+
| H    |
| P    |
| Pi   |
| G    |
| C    |
| O    |
+------+
| N T  |
+------+
```

Legend:

- `H` = Home
- `P` = People
- `Pi` = Pipeline
- `G` = Growth
- `C` = Content
- `O` = Ops
- `N` = Notifications
- `T` = Theme

## Dashboard Wireframes

### Desktop dashboard

### Goal

The dashboard should prioritize actionability and trust.

Hierarchy:

1. what needs attention now
2. key KPIs
3. core operational chart
4. owner queue
5. recent changes and system health
6. optional intelligence panels

### Desktop layout

```text
+----------------------------------------------------------------------------------------------------+
| CRM > Dashboard                                         [Date Range] [Search] [Notifications]      |
+----------------------------------------------------------------------------------------------------+
| Dashboard                                                                                          |
| Daily command center for pipeline, audience, and system health                                     |
+----------------------------------------------------------------------------------------------------+
| ALERT STRIP                                                                                        |
| [3 sync errors] [12 documents expiring] [8 high-risk contacts] [4 offers stalled]                |
+----------------------------------------------------------------------------------------------------+
| KPI STRIP                                                                                          |
| [Active Contacts] [Engaged Contacts] [Open Offers] [Pipeline Value] [Active Automations]          |
| [Pending Signatures]                                                                               |
+---------------------------------------------------------------+------------------------------------+
| PIPELINE / GROWTH TREND                                       | NEEDS ATTENTION                    |
|                                                               |                                    |
| [Primary chart with timeframe toggle]                         | 1. Contact records missing owner   |
| [legend]                                                      | 2. High churn risk accounts        |
|                                                               | 3. Offers with no activity         |
|                                                               | 4. Documents awaiting signature    |
|                                                               | [View all]                         |
+--------------------------------------+------------------------+------------------------------------+
| RECENT ACTIVITY                      | SYNC HEALTH            | OWNER QUEUE                        |
|                                      |                        |                                    |
| New contacts                         | CRM backend live       | Tasks assigned to me               |
| Tag changes                          | Integrations 2 issues  | Today                              |
| Document events                      | Last sync 9:42 AM      | This week                          |
| Automation activity                  | [Reconnect]            | [Open work queue]                  |
+--------------------------------------+------------------------+------------------------------------+
| OPTIONAL INTELLIGENCE                                                                           |
| [AI Insights] [RFM Summary] [Top Sources]                                                      |
+----------------------------------------------------------------------------------------------------+
```

### Desktop panel behavior

#### Alert strip

Each alert pill should:

- show count
- use semantic severity
- deep-link into a filtered list or task screen

#### KPI strip

Each card should include:

- label
- primary metric
- one supporting line
- click action

Avoid:

- multiple unrelated metrics inside one card
- decorative trend arrows without context

#### Needs attention

This is the highest-value panel after the KPI strip.

Entries should be actionable and rank-ordered by urgency.

Examples:

- `12 contacts missing owner`
- `8 high-risk contacts with no follow-up in 14 days`
- `4 documents expiring this week`
- `2 integrations failing sync`

#### Recent activity

Use concise, real event rows:

- event
- entity
- actor or source
- timestamp

Keep this scrollable if needed.

#### Sync health

Always show:

- app mode: live or offline
- last sync timestamp
- count of failing integrations or degraded jobs
- reconnect action if relevant

### Mobile dashboard

### Layout

```text
+--------------------------------------+
| Dashboard          [Bell] [Search]   |
| Daily command center                 |
+--------------------------------------+
| ALERTS                               |
| [3 sync errors]                      |
| [12 docs expiring]                   |
| [8 high-risk contacts]               |
+--------------------------------------+
| KPI CAROUSEL / STACK                 |
| [Active Contacts]                    |
| [Open Offers]                        |
| [Pipeline Value]                     |
| [Pending Signatures]                 |
+--------------------------------------+
| NEEDS ATTENTION                      |
| 1. Missing owners                    |
| 2. High-risk contacts                |
| 3. Stalled offers                    |
| [View all]                           |
+--------------------------------------+
| PRIMARY TREND                        |
| [chart]                              |
+--------------------------------------+
| RECENT ACTIVITY                      |
| [rows]                               |
+--------------------------------------+
| SYSTEM HEALTH                        |
| Backend live                         |
| Integrations 2 issues                |
| Last sync 9:42 AM                    |
+--------------------------------------+
| AI / RFM / SOURCES                   |
| [collapsible panels]                 |
+--------------------------------------+
| Home | People | Pipeline | Growth | More |
+--------------------------------------+
```

### Mobile behavior rules

- Alerts stack vertically
- KPI cards can horizontally scroll or use a 2-column grid
- The primary chart stays above secondary intelligence
- System health must not be hidden behind desktop-only affordances
- `More` should never be required for core daily action from the dashboard

## Page Wireframes

### Standard index page

Use for:

- Contacts
- Companies
- Properties
- Documents
- Decks
- Lead Magnets

```text
+----------------------------------------------------------------------------------------------------+
| CRM > People > Contacts                                                       [Export] [New]      |
+----------------------------------------------------------------------------------------------------+
| Contacts                                                                                           |
| Manage records, ownership, status, and outreach readiness                                          |
+----------------------------------------------------------------------------------------------------+
| KPI STRIP                                                                                          |
| [Total] [Subscribed] [Unassigned] [High Risk] [Recently Added]                                     |
+----------------------------------------------------------------------------------------------------+
| FILTER BAR                                                                                         |
| [Search] [Owner] [Status] [Tags] [Saved View] [Sort] [Density]                                     |
+----------------------------------------------------------------------------------------------------+
| TABLE / GRID                                                                                        |
| [rows]                                                                                              |
| [bulk actions]                                                                                      |
+----------------------------------------------------------------------------------------------------+
| Pagination                                                                                          |
+----------------------------------------------------------------------------------------------------+
```

### Standard detail page

Use for:

- Contact Detail
- Company Detail
- Property Detail
- Offer Detail

```text
+----------------------------------------------------------------------------------------------------+
| Back to Contacts                                                                                    |
| CRM > People > Contacts > Emma Smith                                                               |
+----------------------------------------------------------------------------------------------------+
| Emma Smith                              [Status Badge] [Channel Badge] [Edit] [Message] [More]    |
| Company | Owner | Lead Score | Last Activity | Next Step                                           |
+----------------------------------------------------------------------------------------------------+
| Tabs: [Overview] [Activity] [Related] [Notes]                                                      |
+---------------------------------------------------------------+------------------------------------+
| MAIN CONTENT                                                  | SIDE PANEL                         |
|                                                               |                                    |
| Overview cards                                                | Associated company                 |
| Engagement timeline                                           | Lists                              |
| Recent activity                                               | Tags                               |
| Notes                                                         | Similar / related records          |
+---------------------------------------------------------------+------------------------------------+
```

### Content inventory page

Use for:

- Documents
- Decks
- Lead Magnets

```text
+----------------------------------------------------------------------------------------------------+
| CRM > Content > Documents                                                     [Templates] [New]    |
+----------------------------------------------------------------------------------------------------+
| Documents                                                                                          |
| Track templates, activity, and signature workflow                                                  |
+----------------------------------------------------------------------------------------------------+
| KPI STRIP                                                                                          |
| [Draft] [Awaiting Signature] [Completed] [Expiring Soon] [Total Value]                             |
+----------------------------------------------------------------------------------------------------+
| LOCAL CONTENT NAV                                                                                  |
| [Library] [Templates] [Renewals] [Compare] [Analytics]                                             |
+----------------------------------------------------------------------------------------------------+
| FILTER BAR                                                                                         |
| [Search] [Status] [Folder] [Tag] [Sort] [View: Table/Grid]                                         |
+----------------------------------------------------------------------------------------------------+
| TABLE / GRID                                                                                        |
| [rows/cards]                                                                                        |
+----------------------------------------------------------------------------------------------------+
```

## Recommended Labels

Use labels based on user tasks rather than internal categorization.

Preferred:

- Home
- People
- Pipeline
- Growth
- Content
- Ops

Avoid as top-level categories:

- Resources
- System
- CRM
- Content mixed with list-management and automation

Those labels are too abstract or too overloaded.

## First-Pass Implementation Sequence

### Step 1

Implement the new workspace grouping in the sidebar and mobile nav without rewriting every page.

### Step 2

Replace the current dashboard layout with the new hierarchy:

- alerts
- KPI strip
- primary chart
- needs attention
- recent activity
- sync health

### Step 3

Introduce shared page wrappers:

- `CrmPageHeader`
- `CrmFilterBar`
- `CrmStatStrip`
- `CrmSectionCard`
- `CrmDataTable`

### Step 4

Migrate these pages first:

1. Contacts
2. Companies
3. Documents

### Step 5

Split `ListsPage` into separate focused surfaces:

- Lists
- Offers
- Niches
- People summaries where still needed

## Decisions Needed Before High-Fidelity Design

1. Should `Lists` live under Growth or remain adjacent to Offers in Pipeline?
2. Should `Sales Dashboard` stay under Pipeline or move under Home as a role-based destination?
3. Should `Research` remain inside CRM long term, or should Ops eventually become its own shell app?
4. Which metrics are trusted enough to power the first dashboard release?
5. Which pages are truly primary on mobile?

## Deliverables After This Document

The next design artifacts should be:

1. high-fidelity sidebar and mobile nav comps
2. high-fidelity dashboard comp
3. component inventory for the CRM page kit
4. route-by-route migration checklist
