# Post-Copy Checklist

Use this checklist after copying the template into a live niche folder.

## Rename And Scope

- rename the copied `ZZZ Niche Template` folder to the real niche name or slug
- confirm the niche sits in the right top-level category
- choose the closest preset in `template-presets.md`
- cut unused subtrees before filling content

## Placeholder Sweep

Replace or remove these common placeholders:

- `Category / Niche`
- `YYYY-MM-DD`
- `Competitor A`
- `State Name`
- `State A`
- `Segment A`
- `Offer A`

Suggested check:

```bash
rg -n "Category / Niche|YYYY-MM-DD|Competitor A|State Name|State A|Segment A|Offer A" "apps/sandbox/src/Niches/<Your Niche>"
```

## Metadata Review

- update `last_reviewed` in the docs you keep
- confirm `source_index` paths still point to the right source file
- update `collection` only if you intentionally changed the slug pattern

## Source And Evidence Review

- fill `sources.md` before writing summary claims
- confirm the oldest or drift-prone sources first
- remove example competitors once real ones exist

## Ops Review

- cut CRM fields that do not change routing, reporting, or workflow
- update import CSV examples before anyone uses them
- remove empty state or market files that no one will maintain
- confirm the `standards-playbooks/` docs are filled if the niche is live
- confirm the `app-linkage-playbooks/` docs are filled if the niche should work across multiple sub apps
- confirm `app-linkage-playbooks/linkage-rollout-batches.md` names the real rollout order before implementation starts

## Final QA

- open every README you kept and make sure its links still work
- confirm the template still reads like a niche pack instead of a scaffold
- check that every live planning doc has a meaningful `Metrics To Watch` section
