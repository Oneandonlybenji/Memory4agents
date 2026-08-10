# Design Pipeline Figma Research

Date: 2026-04-28

## Goal

Create a local `design-pipeline` service that accepts design requests from WA-AAS apps and prepares them for Figma through three routes:

- Figma REST API checks and metadata reads.
- Figma MCP handoff prompts for MCP-capable design workflows.
- A Figma development plugin for native canvas writes.

## Current Figma Capabilities

### REST API

The REST API is useful for reading files, nodes, metadata, and variables, and for variable operations where the account and plan support the needed scopes. It is not the best route for arbitrary native canvas creation.

Relevant docs:

- Figma file endpoints: https://developers.figma.com/docs/rest-api/file-endpoints/
- Figma variables endpoints: https://developers.figma.com/docs/rest-api/variables-endpoints/

### MCP

Figma's MCP server is intended for agentic workflows. Current docs describe design context extraction, live UI capture, and native Figma content creation or modification through supported MCP flows.

Important constraints:

- Remote MCP is the preferred setup in current Figma guidance.
- Desktop MCP has seat and plan requirements.
- MCP write behavior depends on the server/client capabilities available to the user.

Relevant docs:

- Figma MCP guide: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server

### Plugin API

The Plugin API is the most direct way to create or modify native Figma canvas content from custom code. It supports creating pages, frames, text, rectangles, local paint styles, and text styles.

The design pipeline plugin should keep network access narrow. The current development manifest blocks production network access and only allows local development payload URLs.

Relevant docs:

- Figma Plugin API: https://developers.figma.com/docs/plugins/api/figma/
- Figma plugin manifest network access: https://developers.figma.com/docs/plugins/manifest/

## Recommended Architecture

Keep `services/design-pipeline` local-first until there is a durable backend requirement.

Flow:

1. App exports a design manifest.
2. `design-pipeline validate` checks required fields and app identifiers.
3. `design-pipeline plan` writes:
   - `operation-plan.json`
   - `figma-plugin-payload.json`
   - `mcp-handoff.md`
4. `design-pipeline serve-plugin` exposes the plugin payload on localhost.
5. The Figma plugin imports the payload and creates editable frames/styles in the current file.

When the workflow needs audit history, permissions, queueing, or team-level status, `chat-gateway` should own the durable command and call this pipeline as an adapter or worker.

## Manifest Contract

The first manifest version supports:

- `requestId`
- `sourceApp`
- `intent`
- optional `figma.fileKey`, `figma.nodeId`, and `figma.targetPage`
- color and typography tokens
- frame specs with text and rectangle children
- notes for designer/agent handoff

Supported source apps:

- `app-shell`
- `chat`
- `crm`
- `creative`
- `finance`
- `projects`
- `sandbox`

## Open Questions

- Whether Figma variables should be written through REST, plugin APIs, or MCP once the target Figma plan and scopes are confirmed.
- Whether app-generated designs should always create new pages or update known nodes by ID.
- Whether the app manifest should eventually use shared UI tokens from `packages/libraries/platform/ui/tokens.css`.
- Whether `chat-gateway` should expose a first-class design command endpoint once product workflows need persistence.

## Implementation Status

Initial implementation exists in `services/design-pipeline` with:

- CLI validation and plan generation.
- Figma REST status checks.
- MCP handoff markdown output.
- Local plugin payload server.
- Figma development plugin for basic native frame/style creation.
