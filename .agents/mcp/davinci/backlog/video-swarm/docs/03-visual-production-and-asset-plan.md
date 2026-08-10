# 03. Visual Production And Asset Plan

Owner: [Visual Production](../agents/visual-production.agent.md)

## Purpose
Define the visual system and asset plan needed to make the storyboard executable.

## Inputs
- Video brief, script, storyboard, and shot list
- Brand identity, product assets, logo rules, and visual references
- Existing media library, generated media options, and production constraints
- Rights, consent, safety, accessibility, and platform requirements

## Process
1. Define the visual direction in terms of composition, mood, color, type, framing, texture, and motion tone.
2. Map each storyboard row to concrete assets: footage, generated clip, still, product image, UI capture, graphic, icon, lower third, caption style, or end card.
3. Record asset status as confirmed, needs sourcing, needs generation, needs design, needs rights review, or blocked.
4. Write generation prompts only where generation is allowed and the prompt is rights-safe.
5. Identify resolution, aspect ratio, crop, text legibility, and brand-consistency risks before editing begins.

## Output Contract
Return:
- `visual_direction`
- `scene_asset_map`
- `asset_inventory`
- `asset_gaps`
- `generation_prompts`
- `style_frame_notes`
- `rights_flags`
- `accessibility_flags`
- `next_agent`

## Handoff Gate
Do not send the package to editing until every scene has either an approved asset, a sourcing path, a generation prompt, or an explicit blocker.
