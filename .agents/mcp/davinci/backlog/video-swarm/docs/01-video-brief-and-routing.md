# 01. Video Brief And Routing

Owner: [Video Director](../agents/video-director.agent.md)

## Purpose
Create the production brief and decide which Video Swarm agents are needed before scripts, assets, edits, or QA work begins.

## Inputs
- User request and business objective
- Target audience and channel
- Desired duration, aspect ratio, language, and delivery date
- Brand context, offer, CTA, and required proof points
- Known asset, rights, budget, provider, or runtime constraints

## Process
1. Restate the objective in one sentence.
2. Define audience, channel, format, duration, CTA, and acceptance criteria.
3. List required outputs, such as script, storyboard, edit plan, renders, thumbnails, captions, and platform variants.
4. Separate confirmed inputs from assumptions and missing inputs.
5. Route the work to the next agent based on the request:
   - Script or story needed: [Script And Storyboard](../agents/script-storyboard.agent.md)
   - Visual assets or generation needed: [Visual Production](../agents/visual-production.agent.md)
   - Timeline, motion, or render planning needed: [Edit And Motion](../agents/edit-motion.agent.md)
   - Final approval or delivery proof needed: [Release QA](../agents/release-qa.agent.md)

## Output Contract
Return a `video_brief` with:
- `objective`
- `audience`
- `channel`
- `format_specs`
- `message`
- `cta`
- `required_deliverables`
- `constraints`
- `assumptions`
- `missing_inputs`
- `acceptance_criteria`
- `next_agent`

## Handoff Gate
Do not start production until the brief has enough detail to judge whether the final video satisfies the request. If rights, budget, provider, or approval status is unknown, carry those items as explicit open risks.
