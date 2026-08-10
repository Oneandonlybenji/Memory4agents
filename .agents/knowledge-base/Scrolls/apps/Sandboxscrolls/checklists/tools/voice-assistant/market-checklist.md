# Voice Assistant Disposition Checklist

Status 2026-07-01: **stub + superseded** — `pages/tools/VoiceAssistantPage.tsx` (121 L static markup, hardcoded numbers, no interactivity); `/tools/voice-assistant` redirects to `/creative/studios/voice`. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Decide retire-or-build: the sandbox page is a static stub — delete it, or build the real assistant in the creative voice studio.
- [ ] Remove the dead import/route wiring once retired.
- [ ] Update `tool/voice-assistant/README.md` (`active` is wrong) to `superseded`/`stub` and point at the creative studio.
- [ ] If building: mic capture, STT/TTS backend, and session persistence belong in a Creativescrolls checklist.
