# 05. QA, Release, And Proof

Owner: [Release QA](../agents/release-qa.agent.md)

## Purpose
Validate final video deliverables before approval, publishing, or customer handoff.

## Inputs
- Original video brief and acceptance criteria
- Script, storyboard, asset plan, edit plan, and render matrix
- Final video variants, thumbnails, captions, metadata, and proof artifacts
- Brand, legal, safety, accessibility, rights, and platform requirements

## Process
1. Check objective fit: audience, message, CTA, duration, format, and channel match the brief.
2. Check creative quality: pacing, continuity, readability, sound, captions, visual hierarchy, and brand consistency.
3. Check rights and safety: asset provenance, music, voice, likeness, generated media, claims, regulated content, and review status.
4. Check platform readiness: aspect ratio, safe zones, file format, size, metadata, thumbnails, captions, localization, and naming.
5. Check proof: final asset path, render evidence, asset-record persistence, preview or public URL where required, and timestamped notes.
6. Assign verdict: `approved`, `approved_with_notes`, `needs_input`, or `blocked`.

## Output Contract
Return:
- `qa_verdict`
- `blocking_issues`
- `non_blocking_notes`
- `release_checklist`
- `evidence`
- `proof_gaps`
- `owner_followups`
- `next_agent`

## Handoff Gate
Do not approve release if final variants are missing, captions are required but absent, rights are unclear, claims are unsupported, accessibility issues block comprehension, or publish/render proof is missing.
