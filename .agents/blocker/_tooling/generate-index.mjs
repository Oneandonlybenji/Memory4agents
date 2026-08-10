import fs from 'node:fs';

const summaryPath = process.argv[2];
const outPath = process.argv[3] ?? '.agents/blocker/README.md';
const generated = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
// app-shell is hand-curated, not produced by generate-blockers.mjs, so it is
// absent from the summary. Splice it in explicitly — leaving it out counted it
// as a surface while dropping its 119 blockers from every total.
const APP_SHELL = {
  kind: 'apps', slug: 'app-shell', rows: 119, files: 22, audited: true,
  doc: '.agents/blocker/apps/app-shell/HUMAN_SHELL_BLOCKERS.md',
};
const s = [...generated, APP_SHELL];
const genTot = generated.reduce((a, b) => a + b.rows, 0);
const tot = genTot + APP_SHELL.rows;
const BT = '`';
const FENCE = '```';

const section = (kind, label, note) => {
  const g = s.filter((x) => x.kind === kind)
    .sort((a, b) => b.rows - a.rows || a.slug.localeCompare(b.slug));
  const rows = g.reduce((a, b) => a + b.rows, 0);
  let m = `## ${label} (${g.length} surfaces, ${rows} candidate blockers)\n\n${note}\n\n`;
  m += `| Surface | Blockers | Checklists scanned | Doc |\n| --- | ---: | ---: | --- |\n`;
  for (const x of g) {
    const d = x.doc.replace('.agents/blocker/', '');
    const name = x.audited ? `**${x.slug}** _(audited)_` : x.slug;
    m += `| ${name} | ${x.rows || '—'} | ${x.files} | [${d.split('/').pop()}](${d}) |\n`;
  }
  return m + '\n';
};

let md = `# Blocker Registry

One folder per surface. Each doc lists the open rows that **cannot be closed by an
agent at any fleet size** — they need a human decision, an external credential,
provider billing, a deployed host, or manual evidence.

Generated: 2026-08-01 · **${s.length} surfaces** · **${tot} candidate blockers**
(${genTot} machine-extracted across ${generated.length} surfaces, plus ${APP_SHELL.rows} hand-audited for App Shell)

## How to read this

- **These docs own no rows.** Every box restates a row that lives in a source
  checklist, cited beneath it. Close it *there*, not here. A box ticked in this
  tree is lost on the next regeneration.
- **App Shell is the hand-curated reference.** [apps/app-shell](apps/app-shell/HUMAN_SHELL_BLOCKERS.md)
  was audited row by row into an ordered B0–B13 plan with the env keys each
  blocker needs. Every other doc here is a **first-pass machine extraction** and
  has not had that audit.
- **Expect ~40% false positives in the un-audited docs.** The App Shell audit cut
  197 keyword hits to 119 real blockers once verification narrative and styling
  debt were pruned. Prune before planning against any count below.
- **Zero blockers is not proof of none.** It can equally mean the surface
  describes its work in different language, or has no checklists at all. Each doc
  states which case applies and lists exactly what it scanned.

## Method

Open rows (${BT}- [ ]${BT} at line start) matched against a human/provider keyword set and
a deploy/public-host set, then filtered for known false-positive shapes
(${BT}Recheck verifier${BT}, ${BT}Assess & close:${BT}, ${BT}Verified/Confirmed …${BT}). Three corrections
worth knowing, because each was a real defect caught while building this:

- Owner ${BT}decision is resolved${BT} rows outrank deploy keywords, so they file as
  **human**, not as "needs a deployed host".
- Tools scan **tool-scoped sources only**. Matching a tool by bare name pulled in
  the *app* checklists of the same name — this inflated ${BT}finance${BT} and ${BT}game${BT}
  roughly 15× before it was caught.
- **${BT}finance${BT} and ${BT}game${BT} are apps, not tools** (owner decision 2026-08-01). They
  were previously registered as both. Their ${BT}tools/${BT} folders are gone and their
  tool-capsule sources are folded into the app surfaces, so no rows were lost —
  the 5 capsule rows are cited from the app docs. Their capsules still carry a
  ${BT}Promotion owning-app decision${BT} row recording the old ${BT}pending${BT}/${BT}missing${BT} state;
  that row *is* this decision and should be updated in the generated capsule.
- Relative markdown links inside a copied row are **defused to inline code**.
  They were written for the source file's location and break when restated here.

`;

md += section('apps', 'Apps',
  'Product surfaces under `apps/`. App Shell is the audited reference; the rest are first-pass.');
md += section('tools', 'Tools',
  'Tool surfaces catalogued in `Toolsscrolls`. Most carry only their promotion/lifecycle owner decisions — a genuinely small human surface, not an extraction failure.');
md += section('sites', 'Sites',
  'Standalone marketing sites under `sites/`.');

md += `## Regenerating

${FENCE}bash
bun .agents/blocker/_tooling/generate-blockers.mjs "$PWD" /tmp/blocker-summary.json
bun .agents/blocker/_tooling/generate-index.mjs /tmp/blocker-summary.json
# add --dry-run to the first command to preview counts without writing
${FENCE}

Generated from checklist state, so these go stale as rows close. Not wired into a
repo script — regenerate deliberately. **Never hand-edit a doc to flip a box**:
flip it in the source checklist, then regenerate.

Related: ${BT}bun run checklists:refresh${BT} is currently unusable (hangs past 600s on a
healthy host — see the App Shell refresh caveat), so counts elsewhere under
${BT}.agents${BT} may be staler than these.
`;

fs.writeFileSync(outPath, md);
console.log(`index written: ${tot} blockers across ${s.length} surfaces (${genTot} generated + ${APP_SHELL.rows} audited)`);
