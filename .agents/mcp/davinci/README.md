# DaVinci Resolve MCP

Notes for the `davinci-resolve` MCP server (controls Resolve via its Scripting API).

Verified live on 2026-08-02:

- DaVinci Resolve **Studio 21.0.3.7**
- MCP server **2.66.0** (upstream latest at the time: 2.69.3)

Tools are exposed as `mcp__davinci-resolve__*` and are deferred — load schemas with
ToolSearch before calling. `resolve_control` is the app-level entry point
(`launch`, `get_version`, `open_page`, `api_truth`, `job_status`, …); it auto-launches
Resolve if it isn't running.

## Related existing docs

- `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-mcp-and-api-report-2026-07-16.md`
- `.agents/mcp/davinci/backlog/from-reports/davinci-resolve-scripting-api-report.md`
- `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/davinci/`
