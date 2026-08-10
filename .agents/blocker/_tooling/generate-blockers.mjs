import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2];
const OUT = path.join(ROOT, '.agents/blocker');
const KB = path.join(ROOT, '.agents/knowledge-base/Scrolls/apps');
const GLOBAL = path.join(ROOT, '.agents/Scrolls/checklists');
const DRY = process.argv.includes('--dry-run');

// Same taxonomy as the hand-curated app-shell pass.
// "decision is resolved" / "owner decision" outrank the deploy keywords: a row
// saying "Promotion production-data decision is resolved" is an owner call, not
// a deploy gate, and must not be filed under "needs a deployed host".
const HUMAN = /\b(decision (is )?(resolved|pending)|owner decision|billing|credential|api[- ]key|secret|provider|vendor|purchase|domain|dns|https host|manual|first[- ]user|sign[- ]?up a|register a|stripe|resend key|rotate|soc ?2|legal review|pricing)\b/i;
const DEPLOY = /\b(deploy|deployed|public host|production|rollback|release|edge|cloudflare|tunnel|staging|canary)\b/i;
// Rows that matched a keyword but are really agent-doable code/narrative work.
const FALSE_POS = /^(Recheck verifier|Assess & close:|Verified |Confirmed |Every mechanical claim)/i;

const walk = (dir, acc = []) => {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'legacy' && e.name !== 'archive') walk(p, acc); }
    else if (e.name.endsWith('.md')) acc.push(p);
  }
  return acc;
};
const globalMatching = (pats) => !fs.existsSync(GLOBAL) ? [] :
  fs.readdirSync(GLOBAL).filter(f => f.endsWith('.md') && pats.some(p => f.toLowerCase().includes(p)))
    .map(f => path.join(GLOBAL, f));

// Owner decision 2026-08-01: finance and game are APPS, not tools. They used to
// be registered in both kinds. Their tool-capsule sources are folded into the app
// surface here so the capsule's rows are not lost, and the tools/ registration is
// dropped below. Do not re-add them to TOOL_SLUGS.
const APP_AS_TOOL = ['finance', 'game'];

const TOOLDIR = path.join(KB, 'Toolsscrolls/checklists/tools');

const SURFACES = [];
const app = (slug, lane, pats, srcPath, note, extraFiles) =>
  SURFACES.push({ kind: 'apps', slug, lane, pats, srcPath, note, extraFiles });
app('chat',             'Chatscrolls',           ['chat-app', 'chat_app'], 'apps/chat-app');
app('crm',              'CRMscrolls',            ['crm-'], 'apps/crm-app');
app('creative',         'Creativescrolls',       ['creative'], 'apps/creative-app');
app('customer-success', 'CustomerSuccessscrolls',['customer-success', 'customer_success'], 'apps/customer-success-app');
const toolCapsules = (slug) => {
  const out = [path.join(TOOLDIR, `${slug}.final.md`)];
  for (const lane of fs.existsSync(KB) ? fs.readdirSync(KB) : []) {
    const d = path.join(KB, lane, 'checklists/tools', slug);
    if (fs.existsSync(d)) out.push(...walk(d));
  }
  return out.filter((f) => fs.existsSync(f));
};
const ownedByApp = 'Registered as an **app**, not a tool (owner decision 2026-08-01). Its former `tools/` capsule sources are folded in here so no rows were lost. The capsule\'s own `Promotion owning-app decision` row *is* this decision — update it in the generated capsule rather than ticking it here.';

app('finance',          'Financescrolls',        ['finance'], 'apps/finance-app',
  ownedByApp, toolCapsules('finance'));
app('game',             'Gamescrolls',           ['game'], 'apps/game-app',
  ownedByApp, toolCapsules('game'));
app('legal',            'Legalscrolls',          ['legal'], 'apps/legal-app');
app('product',          'Productscrolls',        ['product'], 'apps/product-app');
app('project-management','PMscrolls',            ['project-management', 'project_management'], 'apps/project-management-app');
app('sandbox',          'Sandboxscrolls',        ['sandbox'], 'apps/app-shell-app/sandbox-apps',
  'Sandbox is a **sub-surface of App Shell**, not a top-level app directory. Its sources are the `Sandboxscrolls` lane and are **disjoint from App Shell\'s** (verified: zero shared source files with `shell.final.md`), so the two counts do not double-count each other.');
app('tech',             'Techscrolls',           ['tech-app', 'tech_app'], 'apps/tech-app');
app('front-end',        null,                    ['front-end', 'front_end'], 'apps/front-end',
  'There is also a **tool** named `front-end` (`../../tools/front-end/`). They are separate registrations with separate sources — this one reads the global `APPS_FRONT_END_*` checklist, the tool reads the `Toolsscrolls` tool capsule. Neither supersedes the other.');
// apps/desktop is a real app directory with no Scrolls lane of its own. Included
// deliberately so its absence of tracked work is visible rather than silent.
app('desktop',          null,                    ['desktop-media', 'desktop_media'], 'apps/desktop',
  'No dedicated Scrolls checklist lane exists for this app. An empty result here means *untracked*, not *done*.');
// apps/scripts is repo tooling, not a product surface — intentionally not registered.

const SITES = [['bookwithbenji','BOOKWITHBENJI'],['keystroke-lock','KEYSTROKE_LOCK'],['leadcaravan','LEADCARAVAN'],
  ['oneandonlybenji','ONEANDONLYBENJI'],['starter-template','STARTER_TEMPLATE'],['wa-aas','WA_AAS'],
  ['yourhvacinfo','YOURHVACINFO'],['yoursolarinfo','YOURSOLARINFO']];
for (const [slug, final] of SITES)
  SURFACES.push({ kind: 'sites', slug, finalFile: path.join(KB, 'Sitesscrolls/checklists', `${final}.final.md`),
    lanePrefix: path.join(KB, 'Sitesscrolls/checklists'), pats: [slug.replace(/-/g, '')], srcPath: `sites/${slug}` });

if (fs.existsSync(TOOLDIR))
  for (const f of fs.readdirSync(TOOLDIR).filter(f => f.endsWith('.final.md')).sort()) {
    const slug = f.replace(/\.final\.md$/, '');
    if (APP_AS_TOOL.includes(slug)) continue; // now registered as an app
    SURFACES.push({ kind: 'tools', slug, finalFile: path.join(TOOLDIR, f), pats: [slug], srcPath: `tools/${slug}`,
      note: slug === 'front-end'
        ? 'There is also an **app** named `front-end` (`../../apps/front-end/`). Separate registrations, separate sources — this one reads the `Toolsscrolls` tool capsule, the app reads the global `APPS_FRONT_END_*` checklist.'
        : undefined });
  }

const collect = (s) => {
  const files = new Set();
  if (s.lane) walk(path.join(KB, s.lane, 'checklists')).forEach(f => files.add(f));
  if (s.finalFile && fs.existsSync(s.finalFile)) files.add(s.finalFile);
  for (const f of s.extraFiles ?? []) if (fs.existsSync(f)) files.add(f);
  if (s.lanePrefix && fs.existsSync(s.lanePrefix))
    for (const f of fs.readdirSync(s.lanePrefix))
      if (f.endsWith('.md') && f.toLowerCase().includes(s.slug.replace(/-/g, ''))) files.add(path.join(s.lanePrefix, f));
  // tool-owned sub-lanes elsewhere (e.g. Shellscrolls/checklists/tools/<tool>/)
  if (s.kind === 'tools')
    for (const lane of fs.readdirSync(KB)) {
      const d = path.join(KB, lane, 'checklists/tools', s.slug);
      if (fs.existsSync(d)) walk(d).forEach(f => files.add(f));
    }
  // Tools must NOT sweep the global lane by bare name — `finance` and `game` are
  // both a tool AND an app, so a loose match pulled the *app's* checklists in and
  // reported 53/15 blockers against tools that own almost none. Restrict tools to
  // explicitly tool-scoped global files.
  if (s.kind === 'tools') {
    const slugNoDash = s.slug.replace(/-/g, '_');
    globalMatching([s.slug]).filter(f => {
      const b = path.basename(f).toLowerCase();
      return /^tool[_-]/.test(b) && (b.includes(s.slug) || b.includes(slugNoDash));
    }).forEach(f => files.add(f));
  } else {
    globalMatching(s.pats).forEach(f => files.add(f));
  }
  // never ingest another surface's derived blocker doc
  return [...files].filter(f => !f.includes('/.agents/blocker/'));
};

const extract = (files) => {
  const rows = []; const seen = new Set();
  for (const f of files) {
    let lines; try { lines = fs.readFileSync(f, 'utf8').split('\n'); } catch { continue; }
    lines.forEach((l, i) => {
      if (!/^- \[ \]/.test(l)) return;
      const text = l.replace(/^- \[ \]\s*/, '').trim();
      if (!text || FALSE_POS.test(text)) return;
      const cat = HUMAN.test(text) ? 'human/provider' : DEPLOY.test(text) ? 'deployed/public' : null;
      if (!cat) return;
      const key = text.slice(0, 110).toLowerCase();
      if (seen.has(key)) return; seen.add(key);
      rows.push({ file: path.relative(ROOT, f), line: i + 1, cat, text });
    });
  }
  return rows;
};

// Row text is copied verbatim from a source checklist, so any RELATIVE markdown
// link inside it was written for that file's location and silently breaks here.
// Defuse those to inline code, keeping the label and the path readable. Absolute
// http(s) links are left alone — they resolve from anywhere.
const defuseLinks = (t) => t.replace(
  /\[([^\]]*)\]\((?!https?:)([^)]+)\)/g,
  (_m, label, target) => `${label} (\`${target}\`)`,
);
const esc = (t) => defuseLinks(t).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const rel = (from, to) => { const r = path.relative(path.dirname(from), to); return r.startsWith('.') ? r : './' + r; };

let made = 0, totalRows = 0; const summary = [];
for (const s of SURFACES) {
  const files = collect(s);
  const rows = extract(files);
  totalRows += rows.length;
  const dir = path.join(OUT, s.kind, s.slug);
  const docPath = path.join(dir, `${s.slug.toUpperCase().replace(/-/g, '_')}_BLOCKERS.md`);
  const shellDoc = path.join(OUT, 'apps/app-shell/HUMAN_SHELL_BLOCKERS.md');
  const byCat = { 'human/provider': rows.filter(r => r.cat === 'human/provider'), 'deployed/public': rows.filter(r => r.cat === 'deployed/public') };

  const title = s.slug.replace(/(^|-)([a-z])/g, (m, a, b) => (a ? ' ' : '') + b.toUpperCase());
  let md = `# ${title} — Human Blockers (${s.kind.slice(0, -1)})\n\n`;
  md += `Generated: 2026-08-01 (first pass, machine-extracted)\n`;
  md += `Surface: \`${s.srcPath}\`\n`;
  md += `Reference doc: [app-shell human blockers](${rel(docPath, shellDoc)}) — the hand-curated model for this format\n\n`;
  md += `Open rows from this surface's checklists that look like they need a **human**:\n`;
  md += `a decision, an external credential, provider billing, a deployed host, or manual\nevidence. No agent closes these regardless of fleet size.\n\n`;
  md += `> **First-pass extraction — needs an owner review.** These rows were matched by\n`;
  md += `> keyword, then filtered for the known false-positive shapes. The App Shell\n`;
  md += `> audit found ~40% of *raw* keyword hits were not real blockers — but that was\n`;
  md += `> measured before filtering, and the dominant shapes it found (verification\n`;
  md += `> narrative, styling debt) are now stripped upfront. So **treat ~40% as an\n`;
  md += `> app-shell-derived upper bound, not a per-surface measurement** — the residual\n`;
  md += `> rate here is likely lower, and over-pruning would discard real blockers.\n`;
  md += `> **This doc owns no rows** — close each one in the source checklist cited\n`;
  md += `> beside it.\n\n`;
  if (s.note) md += `> **Scope note.** ${s.note}\n\n`;
  md += `| | Count |\n| --- | ---: |\n`;
  md += `| Needs a human / credential / provider | ${byCat['human/provider'].length} |\n`;
  md += `| Needs a deployed or public host | ${byCat['deployed/public'].length} |\n`;
  md += `| **Total candidate blockers** | **${rows.length}** |\n`;
  md += `| Checklists scanned | ${files.length} |\n\n`;

  if (!rows.length) {
    md += `## No candidate blockers found\n\n`;
    md += files.length
      ? `Scanned **${files.length}** checklist${files.length === 1 ? '' : 's'} for this surface and found no open row matching the human/provider/deploy taxonomy.\n\nThat means one of three things, and they are worth telling apart before trusting it:\n\n1. The surface genuinely has no human-gated work left.\n2. Its remaining work is all agent-closable code.\n3. Its checklists do not *describe* blockers in those terms — the likeliest case for a young or lightly-documented surface.\n\nFiles scanned are listed below.\n\n`
      : `**No checklists were found for this surface at all.** That is itself the finding: there is no tracked work here to extract blockers from. Create a checklist in the owning Scrolls lane before relying on this file.\n\n`;
  } else {
    for (const [cat, label, blurb] of [
      ['human/provider', 'Needs a human, credential, or provider', 'Decisions, external accounts, API keys, billing, and manual evidence.'],
      ['deployed/public', 'Needs a deployed or public host', 'Cannot be proven from local code — needs a real deployment.'],
    ]) {
      const list = byCat[cat];
      if (!list.length) continue;
      md += `## ${label} (${list.length})\n\n${blurb}\n\n`;
      for (const r of list) md += `- [ ] ${esc(r.text)}\n      <sub>\`${r.file}:${r.line}\`</sub>\n`;
      md += `\n`;
    }
  }

  md += `## Checklists scanned (${files.length})\n\n`;
  md += files.length ? files.map(f => `- \`${path.relative(ROOT, f)}\``).join('\n') + '\n' : `_None found._\n`;
  md += `\n## Rules\n\n`;
  md += `- Close rows in the **source checklist**, not here. This is a routing view.\n`;
  md += `- Retiring a row is not completing it — mark \`[RETIRED]\`/\`[N/A]\`, never \`[x]\`.\n`;
  md += `- Source review does not close runtime, browser, public-host, or provider rows.\n`;

  if (!DRY) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(docPath, md); }
  made++;
  summary.push({ kind: s.kind, slug: s.slug, rows: rows.length, files: files.length, doc: path.relative(ROOT, docPath) });
}

console.log(`${DRY ? '[dry-run] ' : ''}surfaces=${made} totalCandidateRows=${totalRows}`);
for (const k of ['apps', 'sites', 'tools']) {
  const g = summary.filter(s => s.kind === k);
  console.log(`\n== ${k} (${g.length}) ==`);
  for (const s of g.sort((a, b) => b.rows - a.rows))
    console.log(`  ${String(s.rows).padStart(4)} blockers  ${String(s.files).padStart(3)} files  ${s.slug}`);
}
fs.writeFileSync(process.argv[3] ?? '/tmp/blocker-summary.json', JSON.stringify(summary, null, 1));
