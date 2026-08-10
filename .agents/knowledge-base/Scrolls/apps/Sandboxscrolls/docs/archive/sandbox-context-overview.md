# Wa-aas Application - Complete Context Overview

**Last Updated:** November 15, 2025  
**Version:** 1.1  
**Purpose:** Comprehensive reference for AI coding agents and developers

---

## Table of Contents

1. [Application Overview](#application-overview)
2. [Tech Stack & Architecture](#tech-stack--architecture)
3. [Core Systems & Features](#core-systems--features)
4. [Database & Backend](#database--backend)
5. [Authentication & User Management](#authentication--user-management)
6. [Design System & Theming](#design-system--theming)
7. [Navigation & Routing](#navigation--routing)
8. [Key File Structure](#key-file-structure)
9. [Recent Implementations](#recent-implementations)
10. [Development Patterns & Conventions](#development-patterns--conventions)
11. [Integration Ecosystem](#integration-ecosystem)
12. [Important Notes for AI Agents](#important-notes-for-ai-agents)
13. [Coding Agent Rules Documentation](#coding-agent-rules-documentation)

---

## Application Overview

### What is Wa-aas?

**Wa-aas** is a comprehensive marketing management application that serves as an all-in-one platform for managing:
- Social media posts and campaigns
- Paid advertising across multiple platforms
- Landing pages and web presence
- Email lists and communication
- CRM and customer relationships
- Product catalog and inventory
- Team management and collaboration
- Financial operations
- Automation and workflows
- AI-powered agents and tools

### Primary Use Cases

1. **Marketing Management** - Social posts, paid ads, landing pages, email campaigns
2. **CRM System** - Contacts, companies, properties, deals, pipelines
3. **Product Management** - Catalog, inventory, pricing, suppliers, orders
4. **Sales Operations** - Team accountability, data pipeline, research tools
5. **Financial Management** - Income, expenses, invoices, accounts receivable/payable
6. **Team Collaboration** - Real-time chat (Ably), meetings, task management
7. **Automation** - 300+ automations across 14 categories
8. **Analytics & Reporting** - Dashboards, metrics, charts, ROI tracking

### Key Differentiators

- **Multi-Backend RAID System** - Airtable + Xano for redundancy and failover
- **Dual-Mode Architecture** - Frontend mode (public-facing) and Backend mode (admin)
- **Ethereal Design System** - Purple, pink, and blue color palette
- **Comprehensive Integration** - 22+ third-party services (Meta, Google, Stripe, OpenAI, etc.)
- **AI-Powered Features** - GPT-4, Claude integration for content generation and automation
- **Real-time Collaboration** - Ably-powered team chat and presence tracking

---

## Tech Stack & Architecture

### Frontend Framework

- **React 18** with TypeScript
- **React Router** for client-side routing
- **Vite** as build tool and dev server

### UI & Styling

- **Tailwind CSS v4.0** - Utility-first CSS framework
- **shadcn/ui** - Component library (40+ components in `/components/ui`)
- **Lucide React** - Icon library
- **Custom Design System** - `/styles/globals.css` with ethereal color tokens

### State Management

- **React Context API**
  - `ThemeContext` - Light/dark mode, color schemes
  - `AblyContext` - Real-time messaging
  - `AppModeContext` - Frontend/Backend mode switching
  - `MobileKeyboardProvider` - Mobile keyboard handling

### Backend & Database

- **Primary Database:** Airtable
  - Main backend for CRUD operations
  - Social posts, paid ads, landing pages
  - CRM data (contacts, companies, deals)
  - Product catalog and inventory

- **Secondary Database:** Xano
  - Redundancy and failover
  - RAID configuration with health monitoring
  - Priority-based routing
  - Automatic sync and recovery

- **Authentication Database:** Supabase
  - User authentication
  - Row-level security
  - Real-time subscriptions
  - OAuth integration (5 providers)

### Real-time Communication

- **Ably** - Team chat, notifications, presence tracking
- **Channels:** team-chat, notifications, presence
- **Features:** Message history, typing indicators, user presence

### Key Libraries

```json
{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "tailwindcss": "^4.0",
  "lucide-react": "latest",
  "recharts": "^2.x",
  "react-hook-form": "7.55.0",
  "motion/react": "latest",
  "sonner": "2.0.3",
  "ably": "^1.x"
}
```

### Animation

- **Motion (formerly Framer Motion)** - `import { motion } from 'motion/react'`
- **GSAP** - Advanced animations and timelines
- **Tailwind Transitions** - Simple hover and state changes

### Charts & Data Visualization

- **Recharts** - Line, bar, pie, area charts
- **Custom Timeline Charts** - Sales data, metrics tracking
- **Dashboard Widgets** - KPI cards, sparklines, progress indicators

---

## Core Systems & Features

### 1. CRM System (Fully Interactive)

**Location:** `/pages/crm/`, `/pages/ContactsPage.tsx`, `/pages/CompaniesPage.tsx`

**Entities:**
- **Contacts** - Individual people with full CRUD
- **Companies** - Business entities
- **Properties** - Real estate or physical assets
- **Deals** - Sales opportunities and pipeline
- **Sources** - Lead sources and attribution
- **Regions** - Geographic territories

**Features:**
- Custom fields management (`/pages/crm/CRMFieldsPage.tsx`)
- Metrics tracking (`/pages/crm/CRMMetricsPage.tsx`)
- Schema visualization (`/pages/crm/CRMSchemaPage.tsx`)
- Relationship mapping between entities
- Activity timeline and notes
- Deal pipeline with stages
- Lead scoring and qualification

**Type Definitions:** `/types/crm.ts` (if exists)

---

### 2. Product System

**Location:** `/pages/product/`, `/pages/ProductManagementPage.tsx`

**Components:**
- **Product Catalog** - SKUs, descriptions, images
- **Inventory Management** - Stock levels, warehouses, tracking
- **Pricing** - Base prices, discounts, promotions
- **Categories** - Product taxonomy and organization
- **Suppliers** - Vendor management
- **Orders** - Order processing and fulfillment
- **Reviews** - Customer feedback and ratings
- **Payment Processor** - Stripe integration
- **Lending** - Financing options

**Advanced Features:**
- Multi-location inventory (warehouses, retail, factories)
- SKU information pages with detailed specs
- Shipment tracking
- Supplier performance metrics
- Product schema customization

**Type Definitions:** `/types/product.ts` (if exists)

---

### 3. Agents System

**Location:** `/pages/tech/objects/`

**Purpose:** Manage AI agents and human agents/employees

**Entities:**
- **Agent Directory** - All agents (AI and human)
- **Agent Performance** - Metrics, KPIs, goals
- **Agent Teams** - Team structure and hierarchy
- **Agent Schedules** - Availability and shifts
- **Agent Commissions** - Compensation tracking
- **Agent Training** - Onboarding and skill development
- **Agent Quality** - QA scores and reviews
- **Agent Availability** - Real-time status

**Features:**
- Custom fields (`AgentsFieldsPage.tsx`)
- Performance metrics (`AgentsMetricsPage.tsx`)
- Schema management (`AgentsSchemaPage.tsx`)

---

### 4. Marketing Management

**Location:** `/pages/marketing/`, `/pages/manager/`

**Core Features:**

#### Social Posts Manager
- **Path:** `/manager/post`
- Create, edit, schedule social media posts
- Multi-platform support (Facebook, Instagram, LinkedIn, Twitter)
- Content calendar view
- Performance tracking

#### Paid Ads Manager
- **Path:** `/manager/ads`
- Campaign management across platforms
- Ad creative editor
- Budget tracking and optimization
- Conversion tracking with pixels
- ROI analytics

#### Landing Pages Manager (Lander Manager)
- **Path:** `/manager/lander`
- **Type Definitions:** `/types/lander.ts`
- **Data Source:** `/lib/sitemap-to-landers.ts` (37 pages mapped)
- Page performance metrics
- Pixel tracking (Meta, Google, TikTok, LinkedIn)
- Search and filter functionality
- Conversion rate tracking
- A/B testing capabilities

#### Email Lists Manager
- **Path:** `/manager/list`
- List management and segmentation
- Subscriber import/export
- Engagement metrics
- GDPR compliance tools

**Supporting Pages:**
- `/pages/SocialPostsPage.tsx` - View all social posts
- `/pages/PaidAdsPage.tsx` - View all paid ads
- `/pages/LandingPagesPage.tsx` - View all landing pages
- `/pages/EmailListsPage.tsx` - View all email lists
- `/pages/marketing/UTMManagerPage.tsx` - UTM parameter tracking
- `/pages/marketing/CampaignsPage.tsx` - Campaign overview
- `/pages/marketing/SMSManagerPage.tsx` - SMS campaigns
- `/pages/marketing/EmailManagerPage.tsx` - Email campaigns

---

### 5. Dashboard System

**Location:** `/pages/dashboard/`

**Available Dashboards:**
1. **Biz Dashboard** (`/dashboard/biz`) - Business overview
2. **Offers Dashboard** (`/dashboard/offers`) - Product offers and promotions
3. **Finance Dashboard** (`/dashboard/finance`) - Financial KPIs
4. **Marketing Dashboard** (`/dashboard/marketing`) - Marketing metrics
5. **Sales Dashboard** (`/dashboard/sales`) - Sales performance
6. **Counter Surveillance Dashboard** (`/dashboard/counter-surveillance`) - Security monitoring
7. **Team Dashboard** (`/dashboard/team`) - Team performance
8. **Product Dashboard** (`/dashboard/product`) - Product metrics
9. **Client Success Dashboard** (`/dashboard/client-success`) - Customer success
10. **Live Data Dashboard** (`/dashboard/live-data`) - Real-time data
11. **Client Dashboard** (`/dashboard/client`) - Client-facing view

**Common Widgets:**
- KPI cards with trend indicators
- Timeline charts (Recharts)
- Progress bars and gauges
- Recent activity feeds
- Quick action buttons
- Data tables with sorting/filtering

---

### 6. Automation System

**Location:** `/pages/automation/`

**Components:**
1. **Workflows Overview** (`/automation/workflows`) - All automation workflows
2. **Workflow Builder** (`/automation/builder`) - Visual workflow creator
3. **Agentic Workflow Builder** (`/automation/agentic-builder`) - AI-powered workflows
4. **Automation Rules** (`/automation/rules`) - Rule engine
5. **Workflow Logs** (`/automation/logs`) - Execution history
6. **Automations Manager** (`/automation/manager`) - 300+ automations across 14 categories

**Automation Categories:**
- Marketing automation
- Sales automation
- Customer service
- Data sync and ETL
- Notifications and alerts
- Report generation
- Task assignment
- Lead routing
- Email sequences
- Social media posting
- Inventory updates
- Financial workflows
- HR processes
- Compliance checks

---

### 7. Analytics System

**Location:** `/pages/analytics/`

**Pages:**
1. **Analytics Overview** (`/analytics/overview`) - Main analytics hub
2. **Campaign Analytics** (`/analytics/campaigns`) - Campaign performance
3. **Content Analytics** (`/analytics/content`) - Content effectiveness
4. **ROI Analytics** (`/analytics/roi`) - Return on investment tracking

**Integrations:**
- Google Analytics (GA4)
- Mixpanel
- Custom event tracking
- Conversion funnels
- Attribution modeling

---

### 8. Team Chat System

**Technology:** Ably real-time messaging

**Features:**
- Real-time messaging
- User presence (online/offline/away)
- Typing indicators
- Message history
- File attachments
- @mentions
- Channel-based organization
- Direct messages
- Read receipts

**Implementation:**
- Context: `/contexts/AblyContext.tsx`
- Components: Chat UI components (location varies)
- Channels: `team-chat`, `notifications`, `presence`

---

### 9. Finance Management

**Location:** `/pages/finance/`

**Modules:**
1. **Finance Overview** (`/finance`) - Financial dashboard
2. **Income** (`/income`) - Revenue tracking
3. **Invoices** (`/invoices`) - Invoice management
   - Invoice Customizer (`/invoice-customizer`) - Design invoices
4. **Expenses** (`/expenses`) - Expense tracking
5. **Card Management** (`/card-management`) - Credit card management
6. **Bank Accounts** (`/bank-accounts`) - Bank account management
7. **Accounts Receivable** (`/accounts-receivable`) - AR tracking
8. **Accounts Payable** (`/accounts-payable`) - AP tracking

**Integrations:**
- Stripe - Payment processing
- PayPal - Alternative payments
- QuickBooks (potential)
- Xero (potential)

---

### 10. Sales Management

**Location:** `/pages/sales/`

**Features:**
1. **Sales Overview** (`/sales`) - Main sales hub
2. **Management Overview** (`/sales/management`) - Sales management
3. **Sales Map** (`/sales/map`) - Geographic visualization
4. **Team Accountability** (`/sales/accountability`) - Team performance
5. **Data Pipeline** (`/sales/pipeline`) - Lead and deal pipeline
6. **Sales Data Map** (`/sales-data-map`) - Data visualization

**Research Tools:**
- **Company Research** (`/research/company`) - Company intelligence
- **Property Research** (`/research/property`) - Property data
- **Market Research** (`/research/market`) - Market analysis
- **Customer Research** (`/research/customer`) - Customer insights
- **Competitive Research** (`/research/competitive`) - Competitor analysis
- **Region Research** (`/research/region`) - Regional data

**Data Verification:**
- Data pipeline with verification tools
- Duplicate detection
- Data quality scoring
- Auto-enrichment

---

### 11. ToDo Manager with RAID Backend

**Location:** `/pages/activity/ToDoPage.tsx`

**Backend Architecture:**
- **Multi-backend RAID system** using Airtable + Xano
- **RAID Configurations:**
  - RAID 0 (Striping) - Performance
  - RAID 1 (Mirroring) - Redundancy
  - RAID 5 (Striping with Parity) - Balance
  - RAID 10 (Mirroring + Striping) - High performance + redundancy

**Features:**
- Backend health monitoring
- Automatic failover
- Priority-based routing
- Sync status tracking
- Manual backend switching
- Setup instructions for both backends
- Performance metrics

**Components:**
- RAID config selector
- Backend status indicators
- Sync tools
- Health monitoring dashboard

---

### 12. Integration Manager (NEW)

**Location:** `/pages/tech/IntegrationManagerPage.tsx`

**Purpose:** Central hub for managing all API keys and third-party integrations

**Type Definitions:** `/types/integration.ts`
- `IntegrationStatus`: Active, Inactive, Error, Pending
- `IntegrationCategory`: Database, Marketing, Payment, Communication, Analytics, AI, Automation, Social Media, Development, Storage
- `NeedLevel`: Critical, High, Medium, Low
- `DifficultyLevel`: Easy, Medium, Hard, Expert

**Data Source:** `/lib/integrations-data.ts` (22 integrations)

**Managed Integrations:**

**Critical Database:**
- Airtable (Primary backend)
- Xano (Secondary backend)
- Supabase (Auth database)

**Communication:**
- Ably (Team chat)
- Twilio (SMS)
- SendGrid (Email)

**Social Media:**
- Meta Business (Facebook/Instagram)
- TikTok Ads
- LinkedIn Ads

**Marketing:**
- Google Ads
- Mailchimp
- HubSpot

**Payment:**
- Stripe (Primary)
- PayPal (Alternative)

**AI:**
- OpenAI (GPT-4)
- Anthropic Claude

**Automation:**
- Zapier
- Make (Integromat)

**Analytics:**
- Google Analytics
- Mixpanel

**Storage & CDN:**
- AWS S3
- Cloudflare

**Features:**
- Grid and Table views
- Search and filter by status, category, need level
- Credential management (API keys, passwords, URLs)
- Use case documentation
- API call tracking
- Cost tracking
- Rate limit monitoring
- Last sync timestamps
- Documentation links
- Edit and update credentials
- Health status indicators

---

## Database & Backend

### Primary Backend: Airtable

**Connection:**
- API Key stored in environment variables
- Base ID and Table IDs configured per feature
- REST API integration

**Tables:**
- Social Posts
- Paid Ads
- Landing Pages
- Email Lists
- Contacts
- Companies
- Properties
- Deals
- Products
- Orders
- Team Members
- Tasks/ToDos

**Features:**
- Rich field types (attachments, links, multi-select)
- Views and filters
- Webhooks for real-time updates
- Collaboration features
- Attachments for images/files

### Secondary Backend: Xano

**Connection:**
- API endpoint URL
- Authentication token
- Custom functions available

**Purpose:**
- Redundancy for critical data
- Failover when Airtable is unavailable
- Custom backend logic
- Data transformation
- Rate limit avoidance

**Sync Strategy:**
- Periodic sync between Airtable and Xano
- Conflict resolution (last-write-wins or manual)
- Priority routing based on health checks

### Authentication: Supabase

**Features:**
- Email/password authentication
- OAuth providers (5 total):
  - Google
  - GitHub
  - Facebook
  - Twitter
  - LinkedIn
- Magic link authentication
- JWT tokens
- Row-level security (RLS)
- User metadata storage

**Tables:**
- Users (auth.users)
- User profiles
- Sessions
- API tokens

### Database Management Page

**Location:** `/pages/tech/DatabaseManagementPage.tsx`

**Features:**
- View all backend connections
- Health monitoring
- Sync status
- Configuration management
- Migration tools
- Backup and restore

---

## Authentication & User Management

### OAuth Providers (5)

1. **Google** - Primary OAuth provider
2. **GitHub** - Developer-friendly
3. **Facebook** - Social integration
4. **Twitter** - Social integration
5. **LinkedIn** - Professional network

### Authentication Flow

1. User clicks OAuth provider button
2. Redirect to provider's consent screen
3. Provider redirects back with code
4. Exchange code for token at `/oauth/callback`
5. Create/update user in Supabase
6. Store JWT in localStorage
7. Redirect to app

### Protected Routes

- Most routes require authentication
- Public routes: `/`, `/landing`, `/login`, `/signup`, `/features`, `/pricing`
- Auth check in Layout component
- Redirect to `/login` if not authenticated

### User Context

- User data stored in Context (if implemented)
- Access user info across components
- Logout functionality
- Profile management at `/user-info`

---

## Design System & Theming

### Color Palette (Ethereal Aesthetic)

**Primary Colors:**
- Purple: `#9333EA` (purple-600), `#A855F7` (purple-500)
- Pink: `#EC4899` (pink-500), `#F472B6` (pink-400)
- Blue: `#3B82F6` (blue-500), `#60A5FA` (blue-400)

**Gradients:**
```css
bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500
bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10
```

**Neutral Colors:**
- Gray scale for text and backgrounds
- Dark mode support with appropriate contrasts

### Typography

**Tokens in `/styles/globals.css`:**
- Font size defaults per HTML element (h1-h6, p, etc.)
- Line height defaults
- Font weight defaults
- **DO NOT use Tailwind text size classes** (`text-2xl`, `font-bold`, etc.) unless specifically requested

**Font Family:**
- System fonts: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`
- Monospace for code: `ui-monospace, SFMono-Regular, ...`

### Component Library: shadcn/ui

**Location:** `/components/ui/`

**Available Components (40+):**
- `accordion.tsx` - Collapsible sections
- `alert-dialog.tsx` - Modal dialogs for confirmations
- `alert.tsx` - Notification messages
- `avatar.tsx` - User avatars with fallback
- `badge.tsx` - Status badges and labels
- `button.tsx` - Primary, secondary, outline, ghost variants
- `calendar.tsx` - Date picker
- `card.tsx` - Container with header/footer
- `carousel.tsx` - Image/content carousel
- `chart.tsx` - Recharts wrapper
- `checkbox.tsx` - Form checkbox
- `dialog.tsx` - Modal dialogs
- `dropdown-menu.tsx` - Context menus
- `form.tsx` - React Hook Form integration
- `input.tsx` - Text input fields
- `label.tsx` - Form labels
- `select.tsx` - Dropdown select
- `table.tsx` - Data tables
- `tabs.tsx` - Tab navigation
- `textarea.tsx` - Multi-line text input
- `toast.tsx` / `sonner.tsx` - Toast notifications
- `sidebar.tsx` - App sidebar component

**Import Pattern:**
```tsx
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
```

**DO NOT:**
- Create custom versions of shadcn components
- Modify shadcn components unless absolutely necessary
- Add new files to `/components/ui/` (reserved for shadcn only)

### Icons: Lucide React

**Usage:**
```tsx
import { Search, User, Settings, ChevronRight } from 'lucide-react';

<Search className="h-4 w-4 text-muted-foreground" />
```

**Common Icons:**
- Navigation: `Menu`, `ChevronRight`, `ChevronDown`, `ArrowLeft`
- Actions: `Plus`, `Edit`, `Trash2`, `Save`, `X`, `Check`
- Status: `CheckCircle2`, `XCircle`, `AlertCircle`, `Info`
- Features: `Search`, `Filter`, `Settings`, `User`, `Bell`

### Dark Mode

**Implementation:**
- `ThemeContext` manages theme state
- Tailwind `dark:` variant for dark mode styles
- System preference detection
- Manual toggle in UI
- Persistent in localStorage

**Usage:**
```tsx
<div className="bg-white dark:bg-gray-900">
  <p className="text-gray-900 dark:text-gray-100">Content</p>
</div>
```

---

## Navigation & Routing

### App Mode System

**Context:** `/contexts/AppModeContext.tsx`

**Modes:**
1. **Frontend Mode** - Public-facing pages
2. **Backend Mode** - Admin/management interface

**Mode Switching:**
- Toggle in UI (header or sidebar)
- Persistent in localStorage
- Different home pages per mode:
  - Frontend: `FrontendHomePage.tsx` (3-header system)
  - Backend: `BackendHomePage.tsx` (dashboard)

**Conditional Rendering:**
```tsx
const { mode } = useAppMode();

{mode === 'frontend' ? <FrontendComponent /> : <BackendComponent />}
```

### Frontend (3-Header System)

**Components:**
1. **Top Navigation Bar** - Logo, main menu, CTA buttons
2. **Secondary Header** - Breadcrumbs, search, notifications
3. **Tertiary Header** - Page-specific actions, filters

**Purpose:** Public-facing marketing site features

### Backend (Admin Interface)

**Layout:** Hierarchical sidebar navigation

**Structure:**
- Workspaces (collapsible sections)
- Categories within workspaces
- Sub-navigation for deep hierarchies

### Sidebar Navigation

**Component:** `/components/AppSidebar.tsx`

**Hierarchy:**

1. **Core**
   - Dashboard
   - Inbox
   - Meetings
   - Schedule

2. **Sales**
   - Overview
   - Management
   - Accountability
   - Pipeline
   - Research (submenu)

3. **Marketing**
   - Campaigns
   - Social Posts
   - Paid Ads
   - Landing Pages
   - Email Lists
   - UTM Manager
   - Design System
   - CMS

4. **Product**
   - Catalog
   - Inventory
   - Pricing
   - Suppliers
   - Orders

5. **CRM**
   - Contacts
   - Companies
   - Properties
   - Deals
   - Sources
   - Regions
   - CRM Fields/Metrics/Schema

6. **Finance**
   - Overview
   - Income
   - Expenses
   - Invoices
   - Bank Accounts
   - AR/AP

7. **Team**
   - Team Management
   - Recruiting
   - Onboarding
   - Roles
   - Time Log
   - Benefits

8. **Managers**
   - Ads Manager
   - Lander Manager
   - Post Manager
   - List Manager

9. **Editors**
   - Assets Overview
   - Ads Editor
   - Lander Editor
   - Post Editor
   - Knowledge Base Editor

10. **Analytics**
    - Overview
    - Campaigns
    - Content
    - ROI

11. **Automation**
    - Workflows
    - Builder
    - Agentic Builder
    - Rules
    - Logs
    - Manager

12. **Templates**
    - Library
    - Ads
    - Landers
    - Content
    - Products

13. **Tools**
    - Voice Assistant
    - AI Studio
    - MetaHuman Studio
    - Screen Recording
    - Macro Recorder
    - Crypto Analyzer
    - Housing Analyzer

14. **Tech & Development**
    - CI/CD
    - Tech Debt
    - Unlinked Pages
    - Page Index
    - App Speed
    - Master Schema
    - API Docs
    - Token Management
    - Database Management
    - **Integration Manager** (NEW)
    - IDE
    - Hooks Management

15. **Agents**
    - Directory
    - Performance
    - Teams
    - Schedules
    - Quality
    - Training

16. **Settings**
    - General Settings
    - Integrations
    - View Options

### Routing

**Router:** React Router v6

**Route Pattern:**
```tsx
<Route path="/manager/lander" element={<LanderManagerPage />} />
```

**Navigation:**
```tsx
import { Link, useNavigate } from 'react-router-dom';

<Link to="/manager/lander">Lander Manager</Link>

const navigate = useNavigate();
navigate('/manager/lander');
```

**Protected Routes:**
- Wrapped in authentication check
- Redirect to `/login` if not authenticated

**Lazy Loading:**
- Some routes use `React.lazy()` and `Suspense`
- Improves initial load performance

**Prefetching:**
- Related routes prefetched on navigation
- Uses `requestIdleCallback` for non-blocking

---

## Key File Structure

```
/wa-aas/
├── public/                          # Static assets
├── src/
│   ├── App.tsx                      # Main app component with routing
│   ├── main.tsx                     # App entry point
│   │
│   ├── components/                  # React components
│   │   ├── ui/                      # shadcn/ui components (40+)
│   │   ├── figma/                   # Figma import helpers
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Layout.tsx               # Main layout wrapper
│   │   ├── AppSidebar.tsx           # Sidebar navigation
│   │   ├── ErrorBoundary.tsx        # Error handling
│   │   ├── PageLoader.tsx           # Loading states
│   │   └── PixelLoader.tsx          # Tracking pixels
│   │
│   ├── pages/                       # Page components
│   │   ├── auth/                    # Authentication pages
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── OAuthCallbackPage.tsx
│   │   │   └── ...
│   │   ├── core/                    # Core pages
│   │   │   ├── HomePage.tsx
│   │   │   ├── BackendHomePage.tsx
│   │   │   ├── FrontendHomePage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── LandingPage.tsx
│   │   │   └── ...
│   │   ├── dashboard/               # Dashboard pages (11)
│   │   │   ├── BizDashboardPage.tsx
│   │   │   ├── MarketingDashboardPage.tsx
│   │   │   └── ...
│   │   ├── crm/                     # CRM system
│   │   │   ├── CRMFieldsPage.tsx
│   │   │   ├── CRMMetricsPage.tsx
│   │   │   └── CRMSchemaPage.tsx
│   │   ├── product/                 # Product system
│   │   │   ├── ProductFieldsPage.tsx
│   │   │   ├── ProductMetricsPage.tsx
│   │   │   └── ...
│   │   ├── marketing/               # Marketing pages
│   │   │   ├── CampaignsPage.tsx
│   │   │   ├── UTMManagerPage.tsx
│   │   │   ├── SMSManagerPage.tsx
│   │   │   └── ...
│   │   ├── manager/                 # Manager pages
│   │   │   ├── AdsManagerPage.tsx
│   │   │   ├── LanderManagerPage.tsx
│   │   │   ├── PostManagerPage.tsx
│   │   │   └── ListManagerPage.tsx
│   │   ├── editor/                  # Editor pages
│   │   │   ├── AdsEditorPage.tsx
│   │   │   ├── LanderEditorPage.tsx
│   │   │   └── ...
│   │   ├── analytics/               # Analytics pages
│   │   │   ├── AnalyticsOverviewPage.tsx
│   │   │   ├── CampaignAnalyticsPage.tsx
│   │   │   └── ...
│   │   ├── automation/              # Automation pages
│   │   │   ├── WorkflowsOverviewPage.tsx
│   │   │   ├── WorkflowBuilderPage.tsx
│   │   │   ├── AutomationsManagerPage.tsx
│   │   │   └── ...
│   │   ├── sales/                   # Sales pages
│   │   │   ├── SalesPage.tsx
│   │   │   ├── ManagementOverviewPage.tsx
│   │   │   ├── DataPipelinePage.tsx
│   │   │   └── ...
│   │   ├── tech/                    # Tech pages
│   │   │   ├── UnlinkedPagesPage.tsx
│   │   │   ├── DatabaseManagementPage.tsx
│   │   │   ├── IntegrationManagerPage.tsx  # NEW
│   │   │   ├── TokenManagementPage.tsx
│   │   │   ├── objects/             # Agent system
│   │   │   │   ├── AgentDirectoryPage.tsx
│   │   │   │   ├── agents/
│   │   │   │   │   ├── AgentsFieldsPage.tsx
│   │   │   │   │   └── ...
│   │   │   │   └── ...
│   │   │   └── ...
│   │   ├── activity/                # Activity pages
│   │   │   └── ToDoPage.tsx         # RAID backend system
│   │   └── ...                      # Many more pages
│   │
│   ├── contexts/                    # React contexts
│   │   ├── ThemeContext.tsx         # Theme management
│   │   ├── AblyContext.tsx          # Real-time messaging
│   │   ├── AppModeContext.tsx       # Frontend/Backend mode
│   │   └── ...
│   │
│   ├── lib/                         # Utility libraries
│   │   ├── sitemap-to-landers.ts    # Lander mapping data (37 pages)
│   │   ├── integrations-data.ts     # Integration data (22 integrations)
│   │   ├── route-loader.ts          # Route prefetching
│   │   └── ...
│   │
│   ├── types/                       # TypeScript types
│   │   ├── lander.ts                # Lander types
│   │   ├── integration.ts           # Integration types
│   │   └── ...
│   │
│   ├── styles/                      # Global styles
│   │   └── globals.css              # Tailwind + custom tokens
│   │
│   └── hooks/                       # Custom React hooks (if exists)
│
├── .env                             # Environment variables
├── .env.example                     # Env template
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── tailwind.config.js               # Tailwind v4 config
├── vite.config.ts                   # Vite configuration
└── CONTEXT_OVERVIEW.md              # This file
```

---

## Recent Implementations

### 1. Multi-Backend RAID System (Latest)

**Date:** November 14, 2025  
**Location:** `/pages/activity/ToDoPage.tsx`

**Features:**
- Integrated Xano as secondary database alongside Airtable
- RAID configuration options (RAID 0, 1, 5, 10)
- Backend health monitoring with status indicators
- Automatic failover on backend failure
- Manual backend switching capability
- Synchronization tools between Airtable and Xano
- Setup instructions for both backends
- Priority-based routing
- Performance metrics and API call tracking

**Impact:**
- Increased reliability and uptime
- Data redundancy
- Load balancing capabilities
- Graceful degradation

---

### 2. Lander Manager Sitemap Integration

**Date:** November 14, 2025  
**Files Created:**
- `/lib/sitemap-to-landers.ts`
- `/types/lander.ts`

**Updated:**
- `/pages/manager/LanderManagerPage.tsx`

**Achievement:**
- Mapped all 37 pages from sitemap to Lander Manager
- Added performance metrics for each landing page
- Implemented search and filter functionality
- Added pixel tracking (Meta, Google, TikTok, LinkedIn)
- Fixed circular import issues causing `useSearchParams` errors
- Grid and table view modes

---

### 3. Integration Manager (Just Completed)

**Date:** November 14, 2025  
**Files Created:**
- `/types/integration.ts`
- `/lib/integrations-data.ts`
- `/pages/tech/IntegrationManagerPage.tsx`

**Features:**
- Central hub for managing 22+ third-party integrations
- Credential management (API keys, passwords, URLs)
- Rating systems:
  - Need Level (Critical, High, Medium, Low)
  - Difficulty Level (Easy, Medium, Hard, Expert)
- Status monitoring (Active, Inactive, Error, Pending)
- Category filtering (10 categories)
- Use case documentation
- API call tracking and cost monitoring
- Grid and table views
- Edit and update functionality
- Documentation links

**Integrations Included:**
- Databases: Airtable, Xano, Supabase
- Communication: Ably, Twilio, SendGrid
- Social Media: Meta, TikTok, LinkedIn
- Marketing: Google Ads, Mailchimp, HubSpot
- Payment: Stripe, PayPal
- AI: OpenAI, Claude
- Automation: Zapier, Make
- Analytics: Google Analytics, Mixpanel
- Storage: AWS S3, Cloudflare

---

### 4. Team Chat with Ably

**Date:** Earlier implementation  
**Context:** `/contexts/AblyContext.tsx`

**Features:**
- Real-time messaging
- User presence tracking
- Typing indicators
- Message history
- Channel-based communication
- Direct messages
- @mentions support

---

### 5. Authentication with 5 OAuth Providers

**Date:** Earlier implementation  
**Location:** `/pages/auth/`

**Providers:**
1. Google
2. GitHub
3. Facebook
4. Twitter
5. LinkedIn

**Features:**
- Email/password authentication
- OAuth callback handling
- JWT token management
- Protected route system
- Password reset flow

---

### 6. Comprehensive CRM System

**Date:** Earlier implementation  
**Location:** `/pages/crm/`, `/pages/Contacts*.tsx`

**Achievement:**
- Fully interactive CRUD operations
- Custom fields management
- Metrics and reporting
- Schema visualization
- Relationship mapping
- Activity timelines

---

### 7. Automations Manager

**Date:** Earlier implementation  
**Location:** `/pages/automation/AutomationsManagerPage.tsx`

**Achievement:**
- 300+ automations across 14 categories
- Visual workflow builder
- Agentic AI workflow builder
- Rule engine
- Execution logs and monitoring

---

### 8. Product System

**Date:** Earlier implementation  
**Location:** `/pages/product/`

**Components:**
- Complete product catalog
- Inventory management (multi-location)
- Pricing and promotions
- Supplier management
- Order processing
- Review management
- Payment processor integration

---

### 9. Ethereal Design System

**Date:** Initial implementation  
**Location:** `/styles/globals.css`

**Features:**
- Purple, pink, blue color palette
- Custom CSS tokens
- Dark mode support
- Typography system
- Consistent spacing and sizing

---

### 10. Frontend 3-Header System

**Date:** Recent implementation  
**Location:** `/pages/core/FrontendHomePage.tsx`

**Structure:**
1. Top navigation with logo and menu
2. Secondary header with breadcrumbs
3. Tertiary header with page actions

**Purpose:** Public-facing marketing pages

---

## Development Patterns & Conventions

### Code Style

**TypeScript:**
- Use TypeScript for all new files
- Define interfaces for props and data structures
- Avoid `any` type
- Use type inference where possible

**React:**
- Functional components with hooks
- Use `useState`, `useEffect`, `useContext`
- Custom hooks for reusable logic
- Avoid class components

**Naming Conventions:**
- Components: PascalCase (`LanderManagerPage.tsx`)
- Files: kebab-case or PascalCase for components
- Variables/functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Types/Interfaces: PascalCase

### Component Structure

**Typical Page Component:**
```tsx
import { useState } from 'react';
import { Layout } from '../../components/Layout';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Search, Plus } from 'lucide-react';

export default function PageName() {
  const [data, setData] = useState([]);
  
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl">Page Title</h1>
            <p className="text-muted-foreground">Description</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add New
          </Button>
        </div>
        
        {/* Content */}
        <Card className="p-6">
          {/* Main content */}
        </Card>
      </div>
    </Layout>
  );
}
```

### State Management

**Local State:**
```tsx
const [items, setItems] = useState<Item[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

**Context (Global State):**
```tsx
import { useTheme } from '../../contexts/ThemeContext';
import { useAppMode } from '../../contexts/AppModeContext';

const { theme, toggleTheme } = useTheme();
const { mode, setMode } = useAppMode();
```

### Data Fetching Pattern

```tsx
useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/endpoint');
      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

### Forms

**Use React Hook Form:**
```tsx
import { useForm } from 'react-hook-form@7.55.0';

const { register, handleSubmit, formState: { errors } } = useForm();

const onSubmit = (data) => {
  console.log(data);
};

<form onSubmit={handleSubmit(onSubmit)}>
  <Input {...register('name', { required: true })} />
  {errors.name && <span>Required</span>}
</form>
```

### Notifications

**Use Sonner (Toast):**
```tsx
import { toast } from 'sonner@2.0.3';

toast.success('Success message');
toast.error('Error message');
toast.info('Info message');
toast.warning('Warning message');
```

### Styling Guidelines

**DO:**
- Use Tailwind utility classes
- Use `className` prop
- Use `space-y-*` for vertical spacing
- Use `gap-*` for flex/grid gaps
- Use `text-muted-foreground` for secondary text
- Use responsive modifiers (`md:`, `lg:`)
- Use dark mode classes (`dark:bg-gray-900`)

**DO NOT:**
- Use inline styles (except for dynamic values)
- Use Tailwind font size classes (`text-xl`, `text-2xl`) unless specifically requested
- Use Tailwind font weight classes (`font-bold`) unless specifically requested
- Override shadcn component styles unnecessarily

### Image Handling

**For User-Uploaded or Dynamic Images:**
```tsx
import { ImageWithFallback } from './components/figma/ImageWithFallback';

<ImageWithFallback
  src={imageUrl}
  alt="Description"
  className="w-full h-48 object-cover"
/>
```

**For Static Assets:**
```tsx
<img src="/logo.png" alt="Logo" />
```

### Icons

**Import Lucide Icons:**
```tsx
import { Search, User, Settings } from 'lucide-react';

<Search className="h-4 w-4 text-muted-foreground" />
```

**Common Sizes:**
- Small: `h-4 w-4` (16px)
- Medium: `h-5 w-5` (20px)
- Large: `h-6 w-6` (24px)

### Animation

**Tailwind Transitions:**
```tsx
<div className="transition-all duration-300 hover:scale-105">
  Hover me
</div>
```

**Motion (Framer Motion):**
```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
>
  Content
</motion.div>
```

### Modals/Dialogs

**Use shadcn Dialog:**
```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './components/ui/dialog';

const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

### Tables

**Use shadcn Table:**
```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {items.map(item => (
      <TableRow key={item.id}>
        <TableCell>{item.name}</TableCell>
        <TableCell>{item.status}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

### Filters and Search

**Common Pattern:**
```tsx
const [searchTerm, setSearchTerm] = useState('');
const [statusFilter, setStatusFilter] = useState('all');

const filteredItems = items.filter(item => {
  const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
  return matchesSearch && matchesStatus;
});
```

### Grid vs. Table View Toggle

**Common Pattern (see LanderManager, IntegrationManager):**
```tsx
const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

<Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'table')}>
  <TabsList>
    <TabsTrigger value="grid">Grid</TabsTrigger>
    <TabsTrigger value="table">Table</TabsTrigger>
  </TabsList>
</Tabs>

{viewMode === 'grid' && <GridView items={items} />}
{viewMode === 'table' && <TableView items={items} />}
```

---

## Integration Ecosystem

### Current Integrations (22 Total)

#### Critical Database (3)
1. **Airtable** - Primary database
2. **Xano** - Secondary database (RAID)
3. **Supabase** - Authentication

#### Communication (3)
4. **Ably** - Real-time chat
5. **Twilio** - SMS
6. **SendGrid** - Email

#### Social Media (3)
7. **Meta Business** - Facebook/Instagram ads
8. **TikTok Ads** - TikTok advertising
9. **LinkedIn Ads** - B2B advertising

#### Marketing (3)
10. **Google Ads** - PPC campaigns
11. **Mailchimp** - Email marketing (Pending)
12. **HubSpot** - CRM marketing (Error)

#### Payment (2)
13. **Stripe** - Primary payment processor
14. **PayPal** - Alternative payments

#### AI (2)
15. **OpenAI** - GPT-4, content generation
16. **Anthropic Claude** - Advanced AI tasks

#### Automation (2)
17. **Zapier** - Workflow automation
18. **Make (Integromat)** - Visual automation (Inactive)

#### Analytics (2)
19. **Google Analytics** - Web analytics
20. **Mixpanel** - Product analytics

#### Storage & Development (2)
21. **AWS S3** - Cloud storage
22. **Cloudflare** - CDN and security

### Integration Manager Features

- **Credential Storage:** API keys, secrets, tokens, URLs
- **Status Monitoring:** Active, Inactive, Error, Pending
- **Need Level Rating:** Critical, High, Medium, Low
- **Difficulty Rating:** Easy, Medium, Hard, Expert
- **Use Case Documentation:** Purpose and implementation notes
- **Metrics Tracking:** API calls, costs, rate limits
- **Health Checks:** Last sync, uptime monitoring

### Adding New Integrations

**Steps:**
1. Add integration data to `/lib/integrations-data.ts`
2. Define credentials structure
3. Set need level and difficulty
4. Document use case
5. Add to Integration Manager UI
6. Implement API calls in relevant pages
7. Add error handling and retry logic

---

## Important Notes for AI Agents

### Critical Rules

1. **DO NOT modify `/components/ui/` files** - These are shadcn components and should not be edited
2. **DO NOT use font size/weight Tailwind classes** unless specifically requested - Typography is defined in `/styles/globals.css`
3. **DO use ImageWithFallback component** for all user-uploaded images - Import from `/components/figma/ImageWithFallback`
4. **DO use exact library versions** when specified (e.g., `react-hook-form@7.55.0`, `sonner@2.0.3`)
5. **DO maintain color palette** - Purple, pink, blue only (ethereal aesthetic)
6. **DO follow existing patterns** - Look at LanderManager or IntegrationManager for examples
7. **DO use TypeScript** - Define types and interfaces
8. **DO handle errors** - Try/catch blocks, error states, toast notifications
9. **DO make responsive** - Use Tailwind responsive modifiers
10. **DO support dark mode** - Use `dark:` variant classes

### Common Pitfalls to Avoid

❌ Creating new files in `/components/ui/`  
❌ Using `text-xl`, `font-bold` without user request  
❌ Hardcoding image URLs (use unsplash_tool)  
❌ Importing wrong library versions  
❌ Breaking existing design system colors  
❌ Forgetting to add routes to App.tsx  
❌ Not adding pages to sidebar navigation  
❌ Using class components instead of functional  
❌ Inline styles instead of Tailwind  
❌ Not handling loading/error states  

### Best Practices

✅ Check existing implementations before creating new patterns  
✅ Reuse components and utilities  
✅ Keep components focused and small  
✅ Use context for global state  
✅ Implement proper loading states  
✅ Add error boundaries  
✅ Use semantic HTML  
✅ Add accessibility attributes (aria-*)  
✅ Test responsive behavior  
✅ Document complex logic  

### File Creation Checklist

When creating a new feature/page:

- [ ] Create page component in appropriate `/pages/` subdirectory
- [ ] Create type definitions in `/types/` if needed
- [ ] Create data/utility files in `/lib/` if needed
- [ ] Add route to `/App.tsx`
- [ ] Add to sidebar in `/components/AppSidebar.tsx`
- [ ] Add to sitemap in `/pages/core/SitemapPage.tsx`
- [ ] Follow existing patterns (LanderManager, IntegrationManager)
- [ ] Implement grid/table views if displaying lists
- [ ] Add search and filter functionality
- [ ] Include metrics/statistics cards
- [ ] Support CRUD operations if applicable
- [ ] Add loading and error states
- [ ] Use proper TypeScript types
- [ ] Test dark mode appearance
- [ ] Verify responsive design

### Understanding the Codebase

**To understand a feature:**
1. Check `/pages/` for the UI implementation
2. Check `/types/` for data structures
3. Check `/lib/` for data and utilities
4. Check `/components/` for reusable UI components
5. Check `/contexts/` for global state
6. Check `/App.tsx` for routing

**To add a similar feature:**
1. Find the most similar existing feature (e.g., LanderManager for list-based pages)
2. Copy the structure and patterns
3. Adapt data types and API calls
4. Follow the same UI/UX patterns
5. Add proper navigation and routing

### Testing Considerations

**Manual Testing:**
- Test all CRUD operations
- Test filters and search
- Test view mode toggles (grid/table)
- Test modals and dialogs
- Test form validation
- Test error scenarios
- Test loading states
- Test dark mode
- Test responsive layouts (mobile, tablet, desktop)
- Test keyboard navigation

**Edge Cases:**
- Empty states (no data)
- Error states (API failures)
- Loading states (pending requests)
- Long text/names (overflow handling)
- Many items (pagination/virtualization)
- Network failures (offline mode)

### Environment Variables

**Required:**
```
VITE_AIRTABLE_API_KEY=pat***
VITE_AIRTABLE_BASE_ID=app***
VITE_XANO_API_KEY=xno***
VITE_XANO_BASE_URL=https://***
VITE_SUPABASE_URL=https://***
VITE_SUPABASE_ANON_KEY=eyJ***
VITE_ABLY_API_KEY=***
```

**Optional (per integration):**
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_***
VITE_OPENAI_API_KEY=sk-***
VITE_GOOGLE_ADS_CLIENT_ID=***
VITE_META_APP_ID=***
```

### Performance Considerations

**Optimization Techniques:**
- Lazy load routes with React.lazy()
- Prefetch related routes
- Memoize expensive computations (useMemo)
- Debounce search inputs
- Paginate large lists
- Virtualize very long lists
- Optimize images (lazy loading, srcset)
- Code splitting by route
- Bundle size monitoring

### Security Considerations

**Best Practices:**
- Never commit API keys or secrets
- Use environment variables for sensitive data
- Validate user inputs
- Sanitize data before display
- Use HTTPS for all API calls
- Implement rate limiting on API calls
- Use CORS properly
- Implement CSRF protection
- Use secure authentication (JWT, OAuth)
- Hash/mask sensitive data in UI

### Accessibility

**WCAG Guidelines:**
- Use semantic HTML elements
- Add alt text to images
- Use aria-labels for icon buttons
- Ensure keyboard navigation works
- Maintain proper heading hierarchy
- Use sufficient color contrast
- Don't rely solely on color for information
- Provide focus indicators
- Support screen readers

---

## Coding Agent Rules Documentation

The Wa-aas project includes comprehensive safety rules and guidelines for AI coding agents working on the codebase. These rules are essential for maintaining code quality, security, and consistency across the application.

### Available Formats

The coding agent rules are available in **three formats** to ensure compatibility with different AI agent systems and documentation tools:

1. **YAML Format** - `/CODING_AGENT_RULES.yaml`
   - Human-readable structured data format
   - Ideal for most AI agent systems
   - Easy to parse and update
   - Commonly used in CI/CD pipelines

2. **XML Format** - `/CODING_AGENT_RULES.xml`
   - Hierarchical XML structure with detailed comments
   - Excellent for documentation generation tools
   - Compatible with enterprise systems
   - CDATA sections for code examples

3. **TOML Format** - `/CODING_AGENT_RULES.toml` ✨ **NEW**
   - Modern configuration file format
   - Clean and minimal syntax
   - Better readability than YAML for complex structures
   - Native support for data types
   - Popular in Rust and modern tooling ecosystems

### Why Three Formats?

Different AI agent systems, IDEs, and development tools have varying preferences for configuration formats:

- **YAML**: Default choice for most modern tools (GitHub Actions, Kubernetes, Docker Compose)
- **XML**: Required for legacy systems, enterprise documentation generators, and XML-based toolchains
- **TOML**: Preferred by newer tools, Rust ecosystem, and config-first applications (Cargo, pip, etc.)

All three formats contain the **same comprehensive rules** covering:

### Rule Categories

1. **Protected Files & Directories**
   - Critical files that must never be modified
   - Authentication and security modules
   - Backend integration services
   - RAID failover systems
   - Core contexts and routing

2. **Safe Work Zones**
   - UI components (can modify)
   - Pages and features (approved for changes)
   - Utilities and helpers
   - Clear exceptions noted

3. **Security Guidelines**
   - API key handling (NEVER hardcode)
   - User data protection
   - Authentication patterns
   - Database access rules
   - External service integration

4. **Coding Standards**
   - TypeScript requirements
   - React patterns (functional components, hooks)
   - Styling guidelines (Tailwind CSS, ethereal palette)
   - State management patterns
   - Import conventions

5. **Feature-Specific Rules**
   - Sidebar navigation
   - App mode switching (Frontend/Backend)
   - Theming system
   - Animations (GSAP)
   - Team chat (Ably)
   - CRM system
   - Automations (300+ rules)

6. **Testing & Validation**
   - Pre-modification checks
   - Post-modification validation
   - Common validation rules

7. **Common Task Patterns**
   - Adding new pages
   - Creating sidebar links
   - Building UI components
   - Adding feature modules
   - Styling updates

8. **Forbidden Actions**
   - Critical severity (NEVER do)
   - High severity (dangerous)
   - Medium severity (bad practices)

9. **Error Handling Patterns**
   - API call error handling
   - Component error boundaries
   - Validation errors

10. **Workspace-Specific Rules**
    - CRM workspace
    - Operations workspace
    - Analytics workspace
    - Automation workspace
    - Frontend/Backend workspaces

### How AI Agents Should Use These Rules

**Before starting any task:**
1. Read the appropriate coding rules file (YAML, XML, or TOML)
2. Identify which protected files/directories are involved
3. Check if the task falls within safe work zones
4. Review feature-specific rules if applicable
5. Understand security implications

**During development:**
1. Follow coding standards for TypeScript and React
2. Use existing patterns and services
3. Never bypass security or authentication
4. Maintain the ethereal design system
5. Test in both Frontend and Backend modes

**Before committing:**
1. Run validation checks
2. Verify no TypeScript errors
3. Check for hardcoded secrets
4. Test responsive design
5. Verify accessibility

### Integration with Development Workflow

The coding agent rules complement this `CONTEXT_OVERVIEW.md` document:

- **CONTEXT_OVERVIEW.md** - "What" the application does (architecture, features, structure)
- **CODING_AGENT_RULES** - "How" to safely modify the application (safety rules, patterns, guidelines)

Together, these documents provide comprehensive guidance for both human developers and AI coding agents.

### Keeping Rules Updated

When significant changes are made to the codebase:

1. Update all three rule files simultaneously (YAML, XML, TOML)
2. Increment version numbers
3. Update "Last Updated" timestamps
4. Document new protected files or patterns
5. Add new workspace-specific rules if needed

### Quick Reference

**Protected Categories:**
- 🔒 Authentication & Security
- 🔒 Backend Integration (Airtable, Xano, Ably)
- 🔒 RAID System
- 🔒 Core Contexts
- 🔒 Environment Variables

**Safe to Modify:**
- ✅ UI Components (except auth/security)
- ✅ Pages (except auth/admin)
- ✅ Features
- ✅ Utilities (except encryption/security)

**Always Remember:**
- Never hardcode API keys
- Never modify authentication logic
- Never bypass security middleware
- Always use existing service patterns
- Always maintain the ethereal color palette (purple, pink, blue)
- Always test in both modes (Frontend/Backend)

---

## Appendix: Full Page List

### Authentication (6 pages)
- `/login` - Login page
- `/signup` - Signup page
- `/get-started` - Onboarding
- `/forgot-password` - Password recovery
- `/reset-password` - Password reset
- `/oauth/callback` - OAuth redirect handler

### Core (12+ pages)
- `/` - Conditional home (Frontend or Backend)
- `/landing` - Landing page
- `/home` - Home page
- `/inbox` - Inbox/messages
- `/meetings` - Calendar and meetings
- `/dashboard` - Main dashboard
- `/schedule` - Scheduling
- `/features` - Feature showcase
- `/pricing` - Pricing plans
- `/user-info` - User profile

### Dashboards (11 pages)
- `/dashboard/biz` - Business dashboard
- `/dashboard/offers` - Offers dashboard
- `/dashboard/finance` - Finance dashboard
- `/dashboard/marketing` - Marketing dashboard
- `/dashboard/sales` - Sales dashboard
- `/dashboard/counter-surveillance` - Security dashboard
- `/dashboard/team` - Team dashboard
- `/dashboard/product` - Product dashboard
- `/dashboard/client-success` - CS dashboard
- `/dashboard/live-data` - Live data dashboard
- `/dashboard/client` - Client dashboard

### Sales (10+ pages)
- `/sales` - Sales overview
- `/sales/management` - Sales management
- `/sales/map` - Sales territory map
- `/sales/accountability` - Team accountability
- `/sales/pipeline` - Data pipeline
- `/sales-data-map` - Data visualization
- `/research/overview` - Research hub
- `/research/company` - Company research
- `/research/property` - Property research
- `/research/market` - Market research
- `/research/customer` - Customer research
- `/research/competitive` - Competitive research
- `/research/region` - Region research

### Marketing (15+ pages)
- `/social-posts` - Social posts list
- `/paid-ads` - Paid ads list
- `/landing-pages` - Landing pages list
- `/email-lists` - Email lists
- `/cms` - Content management
- `/media` - Media library
- `/promotions` - Promotions
- `/campaigns` - Campaigns
- `/swipe-file` - Swipe file
- `/marketing/appearance` - Appearance settings
- `/marketing/design-system` - Design system
- `/marketing/charts` - Charts library
- `/marketing/utm-manager` - UTM parameters
- `/marketing/direct-mail` - Direct mail
- `/marketing/sms-manager` - SMS campaigns
- `/marketing/email-manager` - Email campaigns

### CRM (15+ pages)
- `/contacts` - Contacts list
- `/contact-information` - Contact details
- `/companies` - Companies list
- `/company-information` - Company details
- `/properties` - Properties list
- `/property-information` - Property details
- `/deals` - Deals list
- `/deal-information` - Deal details
- `/sources` - Lead sources
- `/sources-information` - Source details
- `/regions` - Regions/territories
- `/region-information` - Region details
- `/crm` - CRM fields
- `/crm/metrics` - CRM metrics
- `/crm/schema` - CRM schema

### Product (20+ pages)
- `/product` - Product fields
- `/product/metrics` - Product metrics
- `/product/schema` - Product schema
- `/product/management` - Product management
- `/product/catalog` - Product catalog
- `/product/inventory` - Inventory
- `/product/pricing` - Pricing
- `/product/categories` - Categories
- `/product/suppliers` - Suppliers
- `/product/orders` - Orders
- `/product/review-management` - Review management
- `/product/reviews` - Reviews
- `/product/payment-processor` - Payment processor
- `/product/lending` - Lending
- `/product/sku/:id` - SKU details
- `/product/catalog-info/:id` - Catalog details
- `/offers` - Offers
- `/offers/biz-model` - Business model
- `/offers/projects` - Projects
- `/shipment/:id` - Shipment details
- `/retail-location/:id` - Retail location
- `/warehouse/:id` - Warehouse details
- `/factory/:id` - Factory details

### Finance (9 pages)
- `/finance` - Finance overview
- `/income` - Income tracking
- `/invoices` - Invoices list
- `/invoice-customizer` - Invoice designer
- `/expenses` - Expenses tracking
- `/card-management` - Credit cards
- `/bank-accounts` - Bank accounts
- `/accounts-receivable` - AR
- `/accounts-payable` - AP

### Team & HR (10+ pages)
- `/team` - Team management
- `/recruiting` - Recruiting
- `/onboarding` - Onboarding
- `/offboarding` - Offboarding
- `/labor` - Labor management
- `/roles` - Roles and permissions
- `/time-log` - Time tracking
- `/activity-log` - Activity log
- `/benefits` - Benefits
- `/salespeople` - Sales people
- `/managers` - Managers
- `/salesperson-information` - Salesperson details
- `/manager-information` - Manager details

### Managers (4 pages)
- `/manager/ads` - Ads manager
- `/manager/lander` - Lander manager (37 landers)
- `/manager/post` - Post manager
- `/manager/list` - List manager

### Editors (7 pages)
- `/editor/assets` - Assets overview
- `/editor/ads` - Ads editor
- `/editor/lander` - Lander editor
- `/editor/post` - Post editor
- `/editor/list` - List editor
- `/editor/knowledge-base` - Knowledge base editor
- `/editor/communication-matrix` - Communication matrix editor

### Analytics (4 pages)
- `/analytics/overview` - Analytics overview
- `/analytics/campaigns` - Campaign analytics
- `/analytics/content` - Content analytics
- `/analytics/roi` - ROI analytics

### Automation (6 pages)
- `/automation/workflows` - Workflows overview
- `/automation/builder` - Workflow builder
- `/automation/agentic-builder` - Agentic workflow builder
- `/automation/rules` - Automation rules
- `/automation/logs` - Workflow logs
- `/automation/manager` - Automations manager (300+)

### Templates (7 pages)
- `/templates/library` - Templates library
- `/templates/ads` - Ad templates
- `/templates/landers` - Lander templates
- `/templates/content` - Content templates
- `/templates/products` - Product templates
- `/templates/social` - Social templates
- `/templates/lists` - List templates

### Tools (12+ pages)
- `/tools/voice-assistant` - Voice assistant
- `/tools/ai-studio` - AI studio
- `/tools/metahuman-studio` - MetaHuman studio
- `/tools/screen-recording` - Screen recording
- `/tools/short-key` - Keyboard shortcuts
- `/tools/social-accounts` - Social accounts
- `/tools/macro-recorder` - Macro recorder
- `/tools/crypto-analyzer` - Crypto analyzer
- `/tools/housing-analyzer` - Housing analyzer
- `/tools/dev` - Dev tools
- `/currency-commodities` - Currency & commodities

### Tech & Development (11 pages)
- `/tech/cicd` - CI/CD
- `/tech/debt` - Tech debt
- `/tech/unlinked` - Unlinked pages
- `/tech/page-index` - Page index
- `/tech/app-speed` - App speed
- `/tech/master-schema` - Master schema
- `/tech/api-docs` - API documentation
- `/tech/token-management` - Token management
- `/tech/database-management` - Database management
- `/tech/integration-manager` - **Integration manager (NEW)**
- `/tech/ide` - IDE
- `/hooks-management` - Hooks management

### Agents (10 pages)
- `/agents-main` - Agents fields
- `/agents/metrics` - Agents metrics
- `/agents/schema` - Agents schema
- `/agents` - Agents list (operations)
- `/agents/directory` - Agent directory
- `/agents/performance` - Agent performance
- `/agents/teams` - Agent teams
- `/agents/schedules` - Agent schedules
- `/agents/commissions` - Agent commissions
- `/agents/training` - Agent training
- `/agents/quality` - Agent quality
- `/agents/availability` - Agent availability

### Other Systems (9 pages)
- `/activity/todo` - ToDo manager (RAID backend)
- `/tasks` - Tasks
- `/task-log` - Task log
- `/library` - Library
- `/contracts` - Contracts
- `/contract-builder` - Contract builder
- `/contract-preview` - Contract preview
- `/compliance` - Compliance
- `/intellectual-property` - IP management

### Project Management (6 pages)
- `/project-manager` - Project manager
- `/project-manager/metrics` - PM metrics
- `/project-manager/schema` - PM schema
- `/data-room` - Data room
- `/data-room/metrics` - Data room metrics
- `/data-room/schema` - Data room schema

### Giant Stat Base (3 pages)
- `/giant-stat-base` - Stat base
- `/giant-stat-base/metrics` - Metrics
- `/giant-stat-base/schema` - Schema

### Settings & Config (3 pages)
- `/settings` - Settings
- `/integrations` - Integrations page
- `/view-options` - View options
- `/integrations/airtable` - Airtable integration

### Footer Pages (15 pages)
- `/changelog` - Changelog
- `/about` - About
- `/careers` - Careers
- `/blog` - Blog
- `/press` - Press
- `/docs` - Documentation
- `/help` - Help center
- `/community` - Community
- `/privacy` - Privacy policy
- `/terms` - Terms of service
- `/security` - Security
- `/status` - Status page
- `/sitemap` - Sitemap
- `/api` - API docs
- `/cookies` - Cookies policy

### Landers (1+ pages)
- `/landers/marketing-automation` - Marketing automation lander

### Development (3 pages)
- `/extra-sections` - Extra sections
- `/responsive-demo` - Responsive demo
- `/hooks-management` - Hooks management

### Fallback
- `/404` - Not found page
- `/*` - Redirect to home

**Total: 300+ pages**

---

## Conclusion

This document serves as the **complete context** for the Wa-aas application. It contains:

✅ Full application overview and purpose  
✅ Complete tech stack and architecture  
✅ All major systems and features  
✅ Database and backend configuration  
✅ Authentication and security  
✅ Design system and theming  
✅ Navigation and routing structure  
✅ Comprehensive file structure  
✅ Recent implementations and updates  
✅ Development patterns and conventions  
✅ Integration ecosystem (22 services)  
✅ Important notes for AI coding agents  
✅ Complete page list (300+ pages)  

**For AI Agents:**  
Use this document as your primary reference when working on Wa-aas. Always check existing patterns before creating new implementations. Follow the conventions outlined here to maintain consistency across the codebase.

**For Developers:**  
This document provides a high-level understanding of the entire application architecture and can serve as onboarding material for new team members.

---

**Maintained by:** AI Development Team  
**For:** Wa-aas Marketing Management Platform  
**Last Updated:** November 15, 2025
