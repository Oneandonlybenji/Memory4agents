---
title: "Tools Catalog — Legacy Snapshot"
description: "Historical assistant-facing snapshot of the former sandbox tool catalog; repo-root tool/ is current."
category: "meta"
status: "legacy"
indexable: false
last_reviewed: "2026-07-24"
---

# Tools Catalog — Legacy Snapshot

This is a historical, plain-English snapshot of the former sandbox tool catalog.
It is retained for assistant context, not as a current inventory. Current tool
product docs, provenance, and runtime wiring live under repo-root
[`tool/`](../../tool/). This is distinct from the dev/ops CLI + bun-script
inventory, which is generated in
[`.agents/Scrolls/indexes/TOOLS_INDEX.md`](../Scrolls/indexes/TOOLS_INDEX.md).

- **Source of truth:** repo-root [`tool/`](../../tool/).
- **Snapshot scope (2026-07-11):** 26 tools + 2 scaffolds (`_template`, `micro-app-template`).
- Each tool has its own `README.md` in its folder — linked below.

## At a glance

| Tool | Status | What it does |
| --- | --- | --- |
| [Agent Builder](agent-builder/README.md) | active | Compose advanced multi-node automations with logic, integrations, and agentic execution |
| [AI Studio](ai-studio/README.md) | active | One multimodal interface for generating text, image, video, and audio |
| [Camera](camera/README.md) | active | Quick photo/video capture with in-tool review for downstream editing |
| [Characters](characters/README.md) | active | Design, tune, and export reusable digital character profiles |
| [Creative Builder](creative-builder/README.md) | active | Node + canvas builder for reusable creative flows and systems |
| [Crypto Analyzer](crypto-analyzer/README.md) | active | Crypto market dashboard: scanner signals, alerts, trend analytics |
| [Currency & Commodities](currency-commodities/README.md) | active | Cross-asset monitor for currencies, crypto, and commodities |
| [Currency & Commodities Desk](currency-commodities-desk/README.md) | starter | Operator "desk" reframe of the currency-commodities route |
| [Dev](dev/README.md) | active | AI-assisted dual-mode (code + preview) development workspace |
| [Finance](finance/README.md) | active | Market intelligence + scenario/risk analysis tooling |
| [Hiring Signal Monitor](hiring-signal-monitor/README.md) | prototype | Agentic discovery + monitoring of companies actively hiring (ATS-first) |
| [Housing Analyzer](housing-analyzer/README.md) | active | Housing market performance, trend, and cost analysis |
| [Lead Scoring](lead-scoring/README.md) | active | Weighted rule-based lead prioritization for sales follow-up |
| [Macro Recorder](macro-recorder/README.md) | active | Record manual UI sequences → replayable automation scripts |
| [MetaHuman Studio](metahuman-studio/README.md) | active | Build cinematic-quality controllable digital humans |
| [Responsive QA Lab](responsive-qa-lab/README.md) | starter | Check a layout at the current viewport and log what needs to change |
| [Screen Recording](screen-recording/README.md) | active | Screen + webcam + audio capture studio with session controls |
| [Short Key](short-key/README.md) | active | Registry for reusable shortcut commands |
| [Social Accounts](social-accounts/README.md) | active | Manage connected social profiles, multi-login contexts, safety controls |
| [tokeneyesyou.com](tokeneyesyou-com/README.md) | prototype | WCAG audit-runner UI wrapped around `run-wcag-audit.mjs` |
| [Trigger Links](trigger-links/README.md) | active | Trackable URLs tied to events, clicks, and conversions |
| [Utilities Status](utilities-status/README.md) | active | Triage view for utility records, priorities, and request load |
| [Video Editor](video-editor/README.md) | creative-lab | Timeline video editor (now owned by Creative at `/creative/studios/clip-editor`) |
| [Voice Assistant](voice-assistant/README.md) | active | Run in-app actions/workflows via natural-language speech |
| [Workflow Builder](workflow-builder/README.md) | active | Trigger/action graph builder for routine automation |
| [World Builder](world-builder/README.md) | active | Author fictional worlds: characters, props, locations, arcs |
| [_template](_template/README.md) | scaffold | New-micro-app README template (not a tool) |
| [Micro App Template](micro-app-template/README.md) | scaffold | Generator/scaffold for a new sandbox micro-app (not a tool) |

---

## Content & media creation

### [AI Studio](ai-studio/README.md) · active
One multimodal interface for generating text, image, video, and audio content with consistent controls and quality settings.
- Per-modality generation tabs with model/preset selection
- Prompt / tone / style / audience / language controls
- Review-and-refine loops; save or route to creative and automation pipelines

### [Camera](camera/README.md) · active
Quick capture tool for photos and video with immediate in-tool review, aimed at grabbing media for editing and generation workflows.
- Photo and video capture modes with front/back switch
- Flash / focus / exposure controls
- Gallery-style media browser for reuse

### [Characters](characters/README.md) · active
Design, tune, and export reusable digital character profiles (appearance, animation, voice) for story, media, and automation contexts.
- Build character presets with appearance/style attributes
- Configure animation, expression, and voice behavior
- Save / duplicate / version profiles with reusable IDs

### [Creative Builder](creative-builder/README.md) · active
Combines node libraries with a flexible pan/zoom canvas to design reusable creative flows and systems.
- Node library with favorites
- Add / configure / connect nodes on canvas
- Execute flows and export/save versioned outputs

### [MetaHuman Studio](metahuman-studio/README.md) · active
Constructs cinematic-quality digital humans with fine-grained controllable appearance and performance settings.
- Fine-grained physical appearance configuration
- Expression/animation and voice/demeanor setup
- Side-by-side live preview with export of character-ready assets

### [Screen Recording](screen-recording/README.md) · active
A recording studio for guided capture sessions of screen, webcam, and audio with configurable quality and session-state controls.
- Live preview and timer with start/pause/resume/stop
- Layered input capture (system audio, mic, webcam)
- Mode/quality/bitrate/format/storage selectors plus session history and export

### [Video Editor](video-editor/README.md) · creative-lab
Timeline-based video editor, now **owned by the Creative app** at `/creative/studios/clip-editor` (legacy `/tools/video-editor` redirects there). A richer standalone workbench package is being hardened under the Creative roadmap.
- Clip timeline with tracks and select/razor/move tool modes
- Media browser and effect/audio inspector tabs
- Standalone workbench: versioned timeline model, validation, render graph, build/test commands

### [World Builder](world-builder/README.md) · active
Authors and organizes fictional worlds with characters, props, locations, and narrative arcs through tabbed content groups.
- World metadata management with tabs for characters/sets/props/storylines
- Interconnected story objects and resource links
- Persistent, reusable world libraries with versioning

---

## Automation & workflows

### [Agent Builder](agent-builder/README.md) · active
Extends workflow composition with richer node types and agentic execution patterns, letting operators compose advanced multi-node automations with logic and integrations.
- Trigger / action / agent / integration / logic node libraries
- Per-node config side panel
- Execute/save multi-path flows with integrated test simulation

### [Workflow Builder](workflow-builder/README.md) · active
A configurable trigger/action environment using graph-based composition for routine automation and operational playbooks.
- Trigger and action panes with node-graph assembly
- Save / test / execute workflows
- Integration routing and modular composition

### [Macro Recorder](macro-recorder/README.md) · active
Captures manual UI interaction sequences and converts them into reusable, replayable automation scripts.
- Start/stop recording with captured action timeline
- Save named scripts with run history
- Playback/test with timing and sensitivity tuning

### [Short Key](short-key/README.md) · active
A command registry for defining and managing reusable shortcut commands for fast, repeatable action execution.
- Add/edit/remove and enable/disable shortcut definitions
- Search/filter and categorize command lists
- Usage metrics and execution history tracking

### [Voice Assistant](voice-assistant/README.md) · active
Runs in-app actions and workflows through natural-language speech input, transcribing speech into structured intents.
- Session-based voice capture with transcription to intents
- Routes recognized commands to workflow builders / utility modules
- Multilingual support with action status/result display

### [Trigger Links](trigger-links/README.md) · active
Creates trackable URLs tied to events, clicks, and conversion workflows with campaign event context.
- Create links with campaign metadata
- Track clicks / conversions / event timestamps
- Open-copy distribution actions and analytics drill-down

---

## Market & finance intelligence

### [Finance](finance/README.md) · active
Market intelligence and data tooling for portfolio-aware analysis and risk-aware scenario checks.
- Market signal dashboards and comparisons
- Scenario planning / interpretation views
- Ingestion source routing with risk-posture framing and export

### [Crypto Analyzer](crypto-analyzer/README.md) · active
A dashboard for crypto market monitoring that combines scanner signals, alert rules, and trend analytics for quick signal checks.
- Scanner view for market movement
- Alert threshold configuration and management
- Analytical breakdown by instrument/timeframe with export

### [Currency & Commodities](currency-commodities/README.md) · active
A cross-asset market monitoring page for tracking currencies, crypto, and commodities with watchlists and conversion checks.
- Tabs for currencies / crypto / commodities / converter / watchlist
- Live-like rate and trend cards
- Price conversion workflows and watchlist management

### [Currency & Commodities Desk](currency-commodities-desk/README.md) · starter
A sandbox micro-app starter extracted from the `/currency-commodities` route, reframing it as a focused operator "desk" for scanning moves, converting exposure, and updating a watchlist.
- Obvious conversion workflow
- Top movers across FX / crypto / commodities in one pass
- Lightweight watchlist before real finance data

### [Housing Analyzer](housing-analyzer/README.md) · active
Assesses housing market performance, trend movement, and cost changes through unified market/trend/cost/alert views.
- Multi-tab analysis across markets / trends / costs
- Alert configuration for market-condition shifts
- Period snapshot comparisons and share-ready summaries

---

## Sales & operations

### [Lead Scoring](lead-scoring/README.md) · active
Transforms lead attributes into prioritized scores using configurable weighted rule sets, for focused sales follow-up.
- Lead list views with score/source metadata
- Weighted rule builder
- Score distribution analytics with export/handoff

### [Hiring Signal Monitor](hiring-signal-monitor/README.md) · prototype
An agentic tool (design/architecture spec) that discovers companies actively hiring, identifies open positions, and monitors career sites for new, changed, and closed jobs using an ATS-first approach.
- ATS-first source adapters (Greenhouse / Lever / Ashby / SmartRecruiters / Workable / iCIMS) plus aggregator APIs
- Normalized job schema with dedupe and change detection
- Compliance-aware polling (robots.txt, rate limits, no scraping of restricted sources)

### [Social Accounts](social-accounts/README.md) · active
Centralizes connected social profiles, multi-login contexts, and operational safety controls.
- Manage account list and connection states
- Multi-login profile and proxy/safety configuration
- Per-account activity/health metrics monitoring

### [Utilities Status](utilities-status/README.md) · active
A triage view for tracking utility-related records, priorities, request load, and operational status.
- Status/priority filtering
- Request volume and performance metrics
- Category grouping with item history and action-state management

---

## Developer & QA

### [Dev](dev/README.md) · active
An AI-assisted dual-mode code and preview workspace for fast development iterations with assistant feedback loops.
- Prompt-driven code generation
- Toggle between source view and preview
- Save / refresh / publish controls with domain/messaging module hooks

### [tokeneyesyou.com](tokeneyesyou-com/README.md) · prototype
A WCAG audit-runner micro-app UI wrapped around `scripts/quality/run-wcag-audit.mjs`, letting a frontend operator prepare an audit run, confirm route coverage, and review a starter queue shaped like the script's Markdown/JSON output.
- Project-size preset selection
- Generates a copyable Bun audit command
- Starter finding queue from Markdown/JSON reports (backend persistence/filtering is later work)

### [Responsive QA Lab](responsive-qa-lab/README.md) · starter
A sandbox micro-app starter (extracted from `/responsive-demo`) giving an operator one job: check a layout at the current viewport and log what needs to change.
- Live viewport / orientation / breakpoint state visible
- Concise QA checklist with copyable notes
- Local-first output

---

## Scaffolds (not tools)

### [_template](_template/README.md) · scaffold
Scaffold README for creating a new sandbox micro-app; provides placeholder sections (market hypothesis, primary user/action, success metric) to define a focused single-workflow prototype. Built on the shared Micro App Kit shell; seeded-data-first single-workflow scope.

### [Micro App Template](micro-app-template/README.md) · scaffold
Generator/scaffold that turns an idea into a focused sandbox micro-app with a reusable shell, route registration, route metadata, a mini-repo manifest, README, and market checklist. Emits route snippets, `manifest.json`, README, and market-checklist starters using the `_micro-app-kit` shell.

---

## Maintenance

- Do not update current tool status here; edit repo-root [`tool/`](../../tool/).
- No active generator owns this snapshot. The legacy
  `scripts/quality/sync-tool-readmes.mjs` targets removed source trees and must
  not be used for `.agents/tool/`.
- Reconcile or retire snapshot entries deliberately after preserving unique
  context.
- For the dev/ops CLI + bun-script tools (a different sense of "tool"), see the auto-generated [`TOOLS_INDEX.md`](../Scrolls/indexes/TOOLS_INDEX.md) instead of this file.
