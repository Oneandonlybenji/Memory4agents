# Component index — `libraries`

_2 source files across 1 bucket(s); 2 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0066 -->

#### libraries/forms-react/src

### FieldRenderer
- **Path:** `libraries/forms-react/src/FieldRenderer.tsx`
- **Kind:** react
- **Purpose:** Renders a single `FieldDef` control (text/select/radio/checkbox/textarea/rating/nps) using WA-AAS design-system primitives; controlled component driven by parent-owned value/error state. Also defines two local sub-components, `RatingInput` (star-rating radio group) and `NpsInput` (0-10 NPS scale radio group).
- **Props:** `{ field: FieldDef; value: string; error?: string; onChange: (name: string, value: string) => void }`
- **Variants/State:** Switches rendering by `field.type` (text/email/phone/url/number/textarea/select/radio/checkbox/rating/nps); shows validation error message and `aria-invalid`/`validationState` styling when `error` is set.
- **Uses:** `@wa-aas/ui-kit/primitives` (Checkbox, Input, Label, RadioGroup, RadioGroupItem, Select*, Textarea); `@wa-aas/forms-schema` types.

### FormRenderer
- **Path:** `libraries/forms-react/src/FormRenderer.tsx`
- **Kind:** react
- **Purpose:** Config-driven form for app surfaces (Next.js apps, CRM previews); renders a `FormConfig` (from `@wa-aas/forms-schema`) as a grid of `FieldRenderer` fields, validates via shared `validateSubmission`, and includes an off-screen honeypot field for bot rejection.
- **Props:** `{ config: FormConfig; variantKey?: string; submitLabel?: string; onSubmit?: (values: Record<string,string>, context: { config: FormConfig; variantKey?: string }) => void | Promise<void>; className?: string }`
- **Variants/State:** Local state for `values`, `errors`, `submitting`; `variantKey` selects audience-specific field subset via `fieldsFor`. Note in JSDoc: standalone /sites/** marketing sites must use the Astro renderer instead since they can't import workspace packages.
- **Uses:** `FieldRenderer` (local), `@wa-aas/ui-kit/apps/app-shell-app/shell_components/button` (Button), `@wa-aas/forms-schema` (fieldsFor, validateSubmission).
