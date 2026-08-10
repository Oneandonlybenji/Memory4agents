# Pending Action Loading Contract

Status: Active shared contract as of 2026-07-17.

Applies to: submit, save, resend, publish, simulate, refresh, upload, import, export, sync, and other work owned by one control or local region.

## Required Behavior

| Concern | Contract |
| --- | --- |
| Stable action name | Keep the original visible label while pending, or expose an equivalent accessible name. A decorative loader icon must be `aria-hidden`. |
| Busy ownership | Put `aria-busy` on the initiating control or the smallest region whose content is being replaced. Do not mark the whole document busy for local work. |
| Duplicate activation | Disable or otherwise deduplicate the initiating action while its operation is pending. Do not disable a safe Cancel action. |
| Motion | Use `wa-loader-icon` or `Spinner`; both become static under `prefers-reduced-motion: reduce` and remain visible in forced-colors mode. |
| Measurable work | Use real progress from the operation for uploads, imports, and exports. Never animate a fabricated percentage. |
| Terminal success | Clear pending state and render the successful content or confirmation. |
| Terminal failure | Clear pending state and place an error or retry action next to the initiating control or owning region. Do not leave an indefinite spinner behind the error. |
| Cancellation | Clear pending state when cancellation completes, preserve a truthful cancellation result, and leave safe controls usable. |
| Navigation and cleanup | Clear or ignore obsolete pending updates on navigation and component unmount. Abort the underlying request when the operation supports cancellation. |

## Shared Button Pattern

Use the canonical `Button` loading prop for a control-local mutation:

```tsx
<Button type="submit" loading={isSaving}>
  Save changes
</Button>
```

The shared implementation preserves `Save changes`, applies owner-scoped `aria-busy`, prevents duplicate activation, and renders a decorative `wa-loader-icon` with static reduced-motion and forced-colors behavior.

Render failure and retry beside that button:

```tsx
<div aria-live="polite">
  <Button type="submit" loading={isSaving}>Save changes</Button>
  {saveError ? <p role="alert">Save failed. Try again.</p> : null}
</div>
```

## Region Pattern

For content replacement, keep the region mounted and scope status to it:

```tsx
<section aria-busy={isRefreshing || undefined} aria-labelledby="results-heading">
  <h2 id="results-heading">Results</h2>
  {isRefreshing ? <Spinner aria-label="Refreshing results" /> : <Results />}
</section>
```

Use a compact route panel or content-shaped skeleton only when a meaningful region is being replaced. A local mutation must not replace the full page with an app-entry loader.
