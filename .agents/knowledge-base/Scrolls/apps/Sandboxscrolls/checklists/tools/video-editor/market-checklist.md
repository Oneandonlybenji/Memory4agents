# Video Editor Disposition Checklist

Status 2026-07-01: **legacy/superseded** — `pages/tools/VideoEditorPage.tsx` (980 L full NLE mock); `/tools/video-editor` now redirects to `/creative/studios/clip-editor`. The sandbox copy is dead code that still compiles. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Decide retire-or-port: delete the sandbox page, or extract anything the creative clip-editor lacks before deleting.
- [ ] Remove the dead import/route wiring once retired.
- [ ] Update `tool/video-editor/README.md` (currently `creative-lab`) to point at the creative studio as canonical.
- [ ] If the NLE feature set is still wanted: track render/export pipeline + persistence in a Creativescrolls checklist, not here.
