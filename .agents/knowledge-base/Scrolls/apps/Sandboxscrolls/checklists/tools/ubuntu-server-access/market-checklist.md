# Ubuntu Server Access Completion Checklist

Status 2026-07-01: **functional-mock (demo)** — `pages/tools/UbuntuServerAccessPage.tsx` (463 L), live at `/tools/ubuntu-server-access`. Server nodes/mounts/actions hardcoded; "run command" only appends to local history. No `tool/` doc dir exists. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Decide whether this ships at all — real remote command execution is a high-risk surface needing an explicit security review.
- [ ] If shipping: wire a real SSH/agent backend with per-user auth, allowlisted commands, and full audit logging.
- [ ] If demo-only: label it as a demo in the UI and add the missing `tool/ubuntu-server-access` doc dir stating so.
- [ ] Admin-only access proof for the route.
