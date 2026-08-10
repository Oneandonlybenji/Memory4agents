export const meta = {
  name: 'cross-cutting-change',
  description: 'Plan + implement a feature spanning schema, backend, and UI, then verify and adversarially review.',
  whenToUse: 'One feature needing a new table/domain model + a backend endpoint + a UI surface, in the WA-AAS monorepo.',
  phases: [
    { title: 'Plan', detail: 'repo-orchestrator: locate owning modules, emit acceptance criteria', model: 'opus' },
    { title: 'Schema', detail: 'schema-migrator: table/domain/contract + regenerate models', model: 'opus' },
    { title: 'Build', detail: 'backend-builder (services/**, opus) ∥ frontend-builder (apps/**, sonnet) against the contract', model: 'opus' },
    { title: 'Verify', detail: 'qa-verifier: checks against the acceptance criteria', model: 'sonnet' },
    { title: 'Review', detail: 'adversarial pass over the working-tree diff', model: 'opus' },
  ],
}

// --- Input: a one-line feature brief, passed as Workflow `args` ---
const brief =
  (typeof args === 'string' && args.trim()) ? args.trim()
  : (args && typeof args.brief === 'string') ? args.brief.trim()
  : null

if (!brief) {
  log('No feature brief provided. Invoke with args: "<feature description>" (e.g. a new table + endpoint + UI).')
  return { error: 'missing-brief' }
}

// --- Structured handoff shapes (force clean returns between phases) ---
const PLAN_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    summary: { type: 'string' },
    modules: { type: 'array', items: { type: 'string' } },
    schema_work: { type: 'string' },
    backend_work: { type: 'string' },
    frontend_work: { type: 'string' },
    acceptance_criteria: { type: 'array', items: { type: 'string' } },
  },
  required: ['summary', 'schema_work', 'backend_work', 'frontend_work', 'acceptance_criteria'],
}
const RESULT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    files_changed: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string' },
    residual_risk: { type: 'string' },
  },
  required: ['files_changed', 'notes'],
}
const VERIFY_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    passed: { type: 'boolean' },
    ran: { type: 'array', items: { type: 'string' } },
    failures: { type: 'string' },
  },
  required: ['passed', 'ran'],
}
const REVIEW_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    boundary_ok: { type: 'boolean' },
    findings: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false,
        properties: { severity: { type: 'string' }, file: { type: 'string' }, issue: { type: 'string' } },
        required: ['severity', 'issue'],
      },
    },
  },
  required: ['boundary_ok', 'findings'],
}

const criteria = (p) => p.acceptance_criteria.map((c) => `- ${c}`).join('\n')

// --- Phase 1: Plan (read-only; emits acceptance criteria) ---
phase('Plan')
const plan = await agent(
  `Plan a cross-cutting feature in the WA-AAS Bun + Turborepo monorepo. Do NOT write code.\n\n` +
  `Feature brief:\n${brief}\n\n` +
  `Locate owning modules/paths via module-catalog.yml and .agents/MEMORY.md. Split the work into: ` +
  `schema/data-model + contract, backend endpoint, UI surface. Emit explicit, checkable acceptance ` +
  `criteria (definition of done) covering boundaries (apps/** ⊥ services/**, pure domains/**, subapp ` +
  `isolation), types, and tests.`,
  { agentType: 'repo-orchestrator', model: 'opus', phase: 'Plan', schema: PLAN_SCHEMA },
)
log(`Plan: ${plan.summary}`)

// --- Phase 2: Schema first (produces the contract both builders depend on) ---
phase('Schema')
const schemaResult = await agent(
  `Implement the schema/data-model and contract for this feature, then regenerate dependent Kotlin/TS ` +
  `models. Keep domains/** pure; never hand-edit generated output; update module-catalog.yml if a module ` +
  `is added.\n\nFeature brief:\n${brief}\n\nSchema work from the plan:\n${plan.schema_work}\n\n` +
  `Acceptance criteria:\n${criteria(plan)}`,
  { agentType: 'schema-migrator', model: 'opus', phase: 'Schema', schema: RESULT_SCHEMA },
)
log(`Schema: ${schemaResult.files_changed.length} files changed`)

// --- Phase 3: Build backend ∥ frontend. services/** and apps/** are disjoint by boundaries.yml,
//     so parallel edits cannot collide on the same files — no worktree isolation needed. ---
phase('Build')
const [backendResult, frontendResult] = await parallel([
  () => agent(
    `Implement the backend endpoint against the contract the schema step just produced. Never let ` +
    `apps/** import services/**; reuse generated clients/contracts; add/update tests.\n\n` +
    `Feature brief:\n${brief}\n\nBackend work from the plan:\n${plan.backend_work}\n\n` +
    `Contract/schema changes just made:\n${schemaResult.notes}\n\nAcceptance criteria:\n${criteria(plan)}`,
    { agentType: 'backend-builder', model: 'opus', phase: 'Build', label: 'build:backend', schema: RESULT_SCHEMA },
  ),
  () => agent(
    `Implement the UI surface against the contract the schema step just produced. Work under apps/**; ` +
    `never import services/** or another subapp; use @wa-aas/design-system-base tokens and @wa-aas/ui ` +
    `components; add tests; verify a11y + dark-mode states.\n\n` +
    `Feature brief:\n${brief}\n\nFrontend work from the plan:\n${plan.frontend_work}\n\n` +
    `Contract/schema changes just made:\n${schemaResult.notes}\n\nAcceptance criteria:\n${criteria(plan)}`,
    { agentType: 'frontend-builder', model: 'sonnet', phase: 'Build', label: 'build:frontend', schema: RESULT_SCHEMA },
  ),
])

const filesChanged = [
  ...schemaResult.files_changed,
  ...(backendResult?.files_changed ?? []),
  ...(frontendResult?.files_changed ?? []),
]
if (!backendResult) log('⚠️ backend-builder returned no result (skipped or errored).')
if (!frontendResult) log('⚠️ frontend-builder returned no result (skipped or errored).')

// --- Phase 4: Verify against the acceptance criteria (gate, no edits) ---
phase('Verify')
const verify = await agent(
  `You are the verification gate. Run the smallest relevant checks for the changed areas, widening for ` +
  `shared architecture/contracts/routing. Confirm the acceptance criteria hold; report exactly what ran ` +
  `and what passed/failed. Do not edit files.\n\nAcceptance criteria:\n${criteria(plan)}\n\n` +
  `Files changed:\n${filesChanged.map((f) => `- ${f}`).join('\n')}`,
  { agentType: 'qa-verifier', model: 'sonnet', phase: 'Verify', schema: VERIFY_SCHEMA },
)
log(verify.passed ? 'qa: PASSED' : `qa: FAILED — ${verify.failures ?? 'see report'}`)

// --- Phase 5: Adversarial review of the diff (correctness + boundaries) ---
phase('Review')
const review = await agent(
  `Adversarially review the working-tree diff for this feature. Inspect it with git (e.g. \`git diff\`). ` +
  `Hunt for correctness bugs and boundary violations: apps/** ⊥ services/**, pure domains/**, subapp ` +
  `isolation, generated-vs-hand-written drift. Report findings with severity (include uncertain ones); ` +
  `set boundary_ok=false if any boundary is crossed.\n\nFeature brief:\n${brief}`,
  { agentType: 'general-purpose', model: 'opus', phase: 'Review', schema: REVIEW_SCHEMA },
)

return {
  brief,
  acceptance_criteria: plan.acceptance_criteria,
  files_changed: filesChanged,
  qa: verify,
  review,
  passed: Boolean(verify.passed && review.boundary_ok),
  next_steps:
    'This workflow edits the working tree but does not commit. Before committing, run /code-review and ' +
    '/security-review in the main loop for a full adversarial + secrets pass. Require qa.passed && ' +
    'review.boundary_ok, and resolve every review finding.',
}
