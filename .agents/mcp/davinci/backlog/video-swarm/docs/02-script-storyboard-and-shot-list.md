# 02. Script, Storyboard, And Shot List

Owner: [Script And Storyboard](../agents/script-storyboard.agent.md)

## Purpose
Turn the approved brief into an executable narrative, timed script, storyboard table, and shot list.

## Inputs
- Approved video brief
- Audience, channel, duration, CTA, and acceptance criteria
- Brand voice, messaging pillars, and claim-support requirements
- Required variants, captions, localization, and accessibility notes

## Process
1. Choose the narrative structure: direct offer, problem-solution, product proof, tutorial, announcement, testimonial, or story arc.
2. Draft a hook that matches the channel and audience intent.
3. Write the script with time ranges, voiceover, on-screen text, and CTA placement.
4. Convert the script into a storyboard table with scene intent, shot notes, visual references, text overlays, and audio notes.
5. Build a shot list that separates required footage, generated clips, stills, graphics, screen capture, and b-roll.
6. Flag unsupported claims, unclear legal language, and any line that needs owner approval.

## Output Contract
Return:
- `hook_options`
- `approved_script`
- `timing_beats`
- `storyboard_table`
- `shot_list`
- `caption_notes`
- `claim_review_flags`
- `variant_notes`
- `next_agent`

## Handoff Gate
Do not send the package to visual production until every scene has an intent, time estimate, and asset need. Use placeholders for missing facts instead of inventing claims or testimonials.
