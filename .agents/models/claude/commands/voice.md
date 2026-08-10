---
description: Capture and transcribe one microphone command, then run it as the current instruction
argument-hint: "[optional duration seconds]"
allowed-tools: Bash(bun --no-install scripts/tools/voice-command.mjs *), Read
---

Capture a voice command for this agent session: **$ARGUMENTS**

Use the repo-owned helper so PulseAudio, transcript files, and prompt handoff are
handled consistently:

1. Pick the target from the current runtime:
   - Codex: `codex`
   - Claude Code: `claude`
2. If `$ARGUMENTS` contains a positive number, use it as the recording duration
   in seconds. Otherwise use the helper default.
3. Run:

```bash
bun --no-install scripts/tools/voice-command.mjs capture --target <codex|claude> --duration <seconds> --json
```

4. Parse the JSON result, read the transcript from `transcriptPath` if needed,
   and briefly restate the transcript before acting on it.
5. Treat the transcript as the user's latest command. If the wording appears
   mis-transcribed, ambiguous, credential-sensitive, or destructive, ask for
   confirmation first. Otherwise carry it out normally and report verification.

If capture or transcription fails, run:

```bash
bun --no-install scripts/tools/voice-command.mjs doctor --json
```

Report the missing recorder/transcriber dependency and the exact command that
failed. Do not claim microphone proof unless a live capture actually completed.

Local setup notes:

- Set `PULSE_SOURCE` when the default PulseAudio source is not the intended mic.
- Set `VOICE_TRANSCRIBE_COMMAND` for a local transcriber. The template may use
  `{audio}`, `{transcript}`, and `{runDir}`; placeholders are shell-quoted by
  the helper.
- Set `VOICE_WHISPER_CPP_MODEL` to use `whisper-cli` or `main` from whisper.cpp.
- Captured audio is written under `/tmp/wa-aas-voice-command-*` and deleted by
  default unless `--keep-audio` is used.
- This command produces text instructions only; it does not grant additional
  backend command-execution permissions.
