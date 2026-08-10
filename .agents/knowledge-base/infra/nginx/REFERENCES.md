# Nginx References

These are the current known Nginx references and how to interpret them.

## Active infra references

- `infra/README.md` and `infra/networking/README.md` explicitly state that Nginx is not the active ingress path.

## Non-infra references

The remaining references are in app/UI content such as:

- `apps/tech/src/pages/tools/UbuntuServerAccessPage.tsx`

Those references appear to be example or illustrative operational UI content, not active deploy configuration.

## Interpretation rules

- A mention of `nginx` in UI, sample logs, or descriptive content does not make Nginx part of the active runtime.
- Only deploy scripts, infra docs, and checked-in service/config assets should be treated as operational source of truth for ingress ownership.
