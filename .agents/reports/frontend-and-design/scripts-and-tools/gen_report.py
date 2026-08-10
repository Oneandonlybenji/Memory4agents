#!/usr/bin/env python3
"""Render assets.json into the PAGE_ASSET_INDEX markdown report."""
import json, os, re, sys
from collections import defaultdict

data = json.load(open(sys.argv[1]))
DATE = "2026-07-11"

# Verified per-surface characterizations (checked against source, not guessed).
NOTES = {
  'sites/yoursolarinfo': "⚠️ **Most of the 126 \"no literal ref\" here are intentional, not dead.** "
    "`src/lib/site.mjs` → `isRealAsset()` deliberately **skips** everything under `/assets/diagrams/`, "
    "the lottie stubs, and the placeholder explainer videos (\"auto-generated stencil SVGs … NOT final art, "
    "so we skip them rather than ship wireframes\"). Only `/assets/sourced/*` plus `solar-rooftop-hero`, "
    "`social-preview`, `yoursolarinfo-logo` actually render. So this surface's assets are mostly staged "
    "placeholders awaiting real art — treat the list as an **art-backlog**, not a cleanup target.",
}
HASH_RE = re.compile(r'^[0-9a-f]{16,}\.(png|jpg|jpeg|svg|webp|gif)$', re.I)
# Imported Figma-community prototype folders — whole tree is vendored, not first-party page art.
COMMUNITY_RE = re.compile(r'^(.*?\(Community\))/')

def shorten_page(p):
    # trim common prefixes for readability
    return p

def collapse_bundle(assets):
    """Return (intentional_assets, bundle_groups). bundle_groups: dir -> count."""
    intentional, bundle = [], defaultdict(int)
    for a in assets:
        bn = os.path.basename(a)
        m = COMMUNITY_RE.match(a)
        if m:
            bundle[m.group(1)] += 1
        elif HASH_RE.match(bn):
            bundle[os.path.dirname(a)] += 1
        else:
            intentional.append(a)
    return intentional, bundle

def surface_counts(s):
    """Counts split so bundle dumps never inflate the 'no literal ref' figure."""
    intentional, bundle = collapse_bundle(s['assets'])
    bundle_total = sum(bundle.values())
    ref = s['referenced']
    int_ref = sum(1 for a in intentional if a in ref)
    int_noref = len(intentional) - int_ref
    return {'intentional': len(intentional), 'bundle': bundle_total,
            'ref': int_ref, 'noref': int_noref}

def page_list(pages, base):
    rels = []
    for p in pages:
        rp = p
        if rp.startswith(base + '/'):
            rp = rp[len(base)+1:]
        rels.append(rp)
    rels = sorted(set(rels))
    if len(rels) > 6:
        return ', '.join('`'+r+'`' for r in rels[:6]) + f' …(+{len(rels)-6})'
    return ', '.join('`'+r+'`' for r in rels)

lines = []
W = lines.append

W(f"# Page Asset Index — sites / apps / tool\n")
W(f"_Generated {DATE} · branch `leadcaravan/sites-animation-improvements`_\n")
W("A cross-reference of static/media assets (images, video, fonts, icons, lottie) that live in "
  "the standalone marketing **sites/**, the in-app product surfaces **apps/**, and the containerized "
  "microtools **tool/** — mapped to the page/layout/component/CSS files that reference them.\n")

W("## How this was built & how to read it\n")
W("- **Scanned file types (assets):** `png jpg jpeg svg webp avif gif mp4 webm woff woff2 ttf otf ico lottie`.\n")
W("- **Scanned for references (pages):** `.astro .tsx .jsx .html .vue .svelte .mdx .md .ts .mjs .js` **and stylesheets** `.css .scss .sass .less` (fonts, `background-image`, `mask` SVGs are referenced only from CSS).\n")
W("- Excluded from the walk: `node_modules`, `.next`, `dist`, `.turbo`, `build`, `out`, `.astro` (generated/vendored build output); `browser-proof/` and `scrolls/` (QA screenshots & checklist artifacts, not page assets); and template scaffolds (`_starter-template`, `micro-app-template`) whose assets are boilerplate copies, not real pages.\n")
W("- **\"No literal reference\"** ≠ definitively unused. The matcher only catches literal string references by **basename**. Assets pulled in via template strings, `import.meta.glob`, Astro `<Image>` imports, or config-driven paths won't match, and duplicate basenames within one surface are treated as one. Treat this column as *a lead to investigate*, **not** a delete-list.\n")
W("- **Vendored / imported-prototype assets** — hash-named files (`a1b2…f9.png`) and everything inside imported Figma-community prototype folders (`… (Community)/…`) — are collapsed to a per-source count instead of listed individually. These are bundler-imported, not first-party page art.\n")

# ---- Summary ----
W("\n## Summary\n")
W("_\"No literal ref\" counts **intentional** (non-bundle) assets only; hash-named bundle dumps are counted separately since they're imported by the bundler, not by string reference._\n")
W("| Area | Surfaces | Intentional assets | Referenced | No literal ref | Bundle dumps | Pages scanned |")
W("|---|--:|--:|--:|--:|--:|--:|")
totals = defaultdict(int)
for area in ('sites','apps','tool'):
    surfaces = data[area]
    a = r = n = b = pg = 0
    for s in surfaces:
        c = surface_counts(s)
        a += c['intentional']; r += c['ref']; n += c['noref']; b += c['bundle']
        pg += s['pages_scanned']
    totals['a']+=a; totals['r']+=r; totals['n']+=n; totals['b']+=b; totals['pg']+=pg; totals['s']+=len(surfaces)
    W(f"| **{area}/** | {len(surfaces)} | {a} | {r} | {n} | {b} | {pg} |")
W(f"| **Total** | **{totals['s']}** | **{totals['a']}** | **{totals['r']}** | **{totals['n']}** | **{totals['b']}** | **{totals['pg']}** |")

def render_area(area, title, intro):
    W(f"\n## {title}\n")
    W(intro + "\n")
    for s in data[area]:
        base = s['base']
        intentional, bundle = collapse_bundle(s['assets'])
        ref = s['referenced']
        noref_set = set(s['no_literal_ref'])
        ext = defaultdict(int)
        for a in intentional:
            ext[os.path.splitext(a)[1].lstrip('.').lower()] += 1
        ext_str = ' · '.join(f"{v}×{k}" for k,v in sorted(ext.items(), key=lambda x:-x[1])) or '—'
        c = surface_counts(s)
        W(f"\n### `{base}`\n")
        W(f"**{c['intentional']} intentional assets** ({ext_str}) · {c['ref']} referenced · {c['noref']} no literal ref"
          + (f" · {c['bundle']} bundle dumps" if c['bundle'] else "")
          + f" · {s['pages_scanned']} page/style files scanned\n")
        if base in NOTES:
            W(f"\n{NOTES[base]}\n")
        if bundle:
            tot = sum(bundle.values())
            W(f"\n> ⤷ plus **{tot} vendored / imported-prototype assets** collapsed from: " +
              ', '.join(f"`{os.path.relpath(d, base)}/` ({c})" for d,c in sorted(bundle.items(), key=lambda x:-x[1])) + "\n")
        if not intentional:
            W("\n_No intentional (non-bundle) asset files._\n")
            continue
        W("\n| Asset | Type | Referenced by |")
        W("|---|---|---|")
        for a in intentional:
            typ = os.path.splitext(a)[1].lstrip('.')
            rel = a[len(base)+1:] if a.startswith(base+'/') else a
            if a in ref:
                by = page_list(ref[a], base)
            else:
                by = '— _no literal ref_'
            W(f"| `{rel}` | {typ} | {by} |")

render_area('sites', 'sites/ — standalone marketing sites',
  "Astro sites served as static `dist/`; assets live in each site's `public/` (served at web root, e.g. `/assets/logo.svg`).")
render_area('apps', 'apps/ — in-app product surfaces',
  "Next.js / React app surfaces. Assets in each app's `public/` are served at the app route root.")
render_area('tool', 'tool/ — containerized microtools',
  "Each `tool/<name>` maps 1:1 to a Docker container. Many carry imported-prototype bundle assets (collapsed below).")

W("\n---\n")
W("**Regenerate** (from repo root; scripts live next to this report under `scripts-and-tools/`):\n")
W("```bash\n"
  "D=.agents/reports/frontend-and-design\n"
  "# 1. extract all asset references from source + stylesheets\n"
  "grep -rHoiE --include='*.astro' --include='*.tsx' --include='*.jsx' --include='*.html' \\\n"
  "  --include='*.vue' --include='*.svelte' --include='*.mdx' --include='*.md' --include='*.ts' \\\n"
  "  --include='*.mjs' --include='*.js' --include='*.css' --include='*.scss' --include='*.sass' --include='*.less' \\\n"
  "  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.next --exclude-dir=build \\\n"
  "  --exclude-dir=out --exclude-dir=.astro --exclude-dir=.turbo --exclude-dir=.git \\\n"
  "  -E \"[^\\\"'\\`()[:space:]]*\\.(png|jpe?g|svg|webp|avif|gif|mp4|webm|woff2?|ttf|otf|ico|lottie)\" \\\n"
  "  sites apps tool > /tmp/refs.txt\n"
  "# 2. correlate assets<->refs  3. render this markdown\n"
  "python3 $D/scripts-and-tools/scan_assets.py /tmp/refs.txt /tmp/assets.json\n"
  "python3 $D/scripts-and-tools/gen_report.py /tmp/assets.json $D/PAGE_ASSET_INDEX_2026-07-11.md\n"
  "```\n")

open(sys.argv[2],'w').write('\n'.join(lines)+'\n')
print(f"wrote {sys.argv[2]} ({len(lines)} lines)")
