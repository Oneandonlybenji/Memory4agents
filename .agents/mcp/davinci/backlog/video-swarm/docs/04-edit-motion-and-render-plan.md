# 04. Edit, Motion, And Render Plan

Owner: [Edit And Motion](../agents/edit-motion.agent.md)

## Purpose
Convert the script, storyboard, and asset plan into a timeline, motion system, audio plan, caption plan, and render matrix.

## Inputs
- Approved brief, script, storyboard, and visual production package
- Available source media, generated clips, stills, graphics, captions, music, and voiceover
- Channel specs, aspect ratios, duration targets, and delivery formats
- Known Creative video-editor and render pipeline constraints

## Process
1. Build a timeline plan with clip order, scene duration, transitions, captions, audio notes, and CTA placement.
2. Define motion rules for titles, lower thirds, product moments, emphasis beats, transitions, and end cards.
3. Specify audio handling: voiceover, music, effects, silence, mix targets, and caption timing.
4. Define render variants by channel, aspect ratio, resolution, format, bitrate, safe zones, poster image, filename, and destination.
5. Mark proof needs separately for local preview, render completion, asset-record persistence, and public delivery.

## Output Contract
Return:
- `timeline_plan`
- `motion_system`
- `audio_mix_plan`
- `caption_plan`
- `render_variant_matrix`
- `thumbnail_or_poster_plan`
- `proof_needed`
- `known_limits`
- `next_agent`

## Handoff Gate
Do not send the package to QA until every requested variant has a render target and proof expectation. Do not mark a render complete without an actual output asset and evidence path.
