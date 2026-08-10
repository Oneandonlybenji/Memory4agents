# Macro Recorder Completion Checklist

Status 2026-07-01: **functional-mock** — `pages/tools/MacroRecorderPage.tsx` (899 L), live at `/tools/macro-recorder`. Recording is **simulated** (timers + toasts) — no `MediaRecorder`/input capture at all. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Implement real input capture (DOM event recording in-browser, or an extension/desktop bridge for OS-level macros).
- [ ] Implement real playback of recorded steps.
- [ ] Persist macros server-side (survive reload, shareable).
- [ ] Define the security model — replaying input is high-risk; scope what a macro may target.
- [ ] Browser smoke proof (record real actions → replay them) on the built runtime.
