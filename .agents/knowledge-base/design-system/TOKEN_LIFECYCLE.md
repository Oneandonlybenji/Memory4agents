# Token Lifecycle

## Add

1. Add stable primitive tokens to a DTCG-style `tokens/*.tokens.json` source file.
2. Include `$value`, `$type`, `$description`, and `$extensions["wa-aas"]` with `cssVariable` and `file`.
3. Run `bun --no-install --cwd design_system/base run generate:tokens`.
4. Run `bun --no-install --cwd design_system/base run check:structure`.

## Promote

Generated Figma values can be promoted only by mapping them into a stable primitive, semantic, component, or state role. Product code should not use `--roadmap-70-design-system-generated-*` names directly.

## Deprecate

1. Add `$deprecated` to the DTCG token.
2. Add `$extensions["wa-aas"].replacement` with the replacement token variable.
3. Keep the deprecated CSS variable generated until every consumer has migrated.
4. Remove the deprecated token only after search and package tests prove there are no remaining consumers.

## Remove

Token removal requires:

- No consumer references in apps, libraries, services, or packages.
- A passing design-system structure check.
- A migration note in the checklist or release notes.
