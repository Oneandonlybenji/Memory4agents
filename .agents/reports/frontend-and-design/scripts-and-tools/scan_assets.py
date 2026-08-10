#!/usr/bin/env python3
"""Cross-reference assets<->pages. Assets via os.walk; references from grep output (refs.txt).
Usage: scan_assets.py refs.txt out.json"""
import os, sys, json
from collections import defaultdict

ROOT = os.getcwd()
REFS = sys.argv[1]
OUT  = sys.argv[2]

ASSET_EXTS = {'.png','.jpg','.jpeg','.svg','.webp','.avif','.gif','.mp4','.webm',
              '.woff','.woff2','.ttf','.otf','.ico','.lottie'}
SKIP_DIRS  = {'node_modules','.next','dist','.turbo','.git','.astro','coverage','build','out',
              'browser-proof','scrolls'}  # QA screenshots / checklist artifacts, not page assets

def walk(base):
    for dp, dns, fns in os.walk(base):
        dns[:] = [d for d in dns if d not in SKIP_DIRS]
        for f in fns:
            yield os.path.join(dp, f)

# Template/scaffold surfaces: generators, not real pages. Recorded as a note, not indexed.
SKIP_SURFACES = {'micro-app-template'}
def is_scaffold(name):
    return name.startswith('_') or name in SKIP_SURFACES

def surface_of(relpath):
    parts = relpath.split('/')
    if len(parts) >= 2 and parts[0] in ('sites','apps','tool'):
        return parts[0], parts[1]
    return None, None

# 1) enumerate asset files, grouped by (area, surface)
assets_by_surface = defaultdict(list)        # (area,name) -> [relpath...]
basename_index = defaultdict(lambda: defaultdict(list))  # (area,name) -> basename -> [relpath...]
for area in ('sites','apps','tool'):
    base = os.path.join(ROOT, area)
    if not os.path.isdir(base): continue
    for p in walk(base):
        if os.path.splitext(p)[1].lower() in ASSET_EXTS:
            rel = os.path.relpath(p, ROOT)
            a, n = surface_of(rel)
            if a is None or is_scaffold(n): continue
            assets_by_surface[(a,n)].append(rel)
            basename_index[(a,n)][os.path.basename(rel)].append(rel)

# 2) parse refs.txt: "path:matchtext"
referenced = defaultdict(set)   # asset_relpath -> set(page_relpath)
pages_seen = defaultdict(set)   # (area,name) -> set(page_relpath)
with open(REFS, errors='ignore') as fh:
    for line in fh:
        line = line.rstrip('\n')
        if ':' not in line: continue
        path, match = line.split(':', 1)
        if '/scrolls/' in path or '/browser-proof/' in path: continue
        a, n = surface_of(path)
        if a is None or is_scaffold(n): continue
        pages_seen[(a,n)].add(path)
        bn = os.path.basename(match.split('?')[0].split('#')[0].strip())
        for cand in basename_index[(a,n)].get(bn, []):
            referenced[cand].add(path)

# 3) build output
def ext_counts(assets):
    c = defaultdict(int)
    for a in assets: c[os.path.splitext(a)[1].lower().lstrip('.')] += 1
    return dict(sorted(c.items(), key=lambda x:-x[1]))

out = {'sites': [], 'apps': [], 'tool': []}
for (area, name), assets in sorted(assets_by_surface.items()):
    assets = sorted(assets)
    ref = {a: sorted(referenced[a]) for a in assets if a in referenced}
    no_ref = [a for a in assets if a not in referenced]
    out[area].append({
        'name': name, 'base': f'{area}/{name}',
        'asset_count': len(assets),
        'assets': assets,
        'pages_scanned': len(pages_seen[(area,name)]),
        'referenced': ref,
        'no_literal_ref': no_ref,
        'ext_counts': ext_counts(assets),
    })

json.dump(out, open(OUT,'w'))
for area in ('sites','apps','tool'):
    print(f"\n=== {area.upper()} ===")
    for s in out[area]:
        print(f"{s['name']:30} assets={s['asset_count']:4} referenced={len(s['referenced']):4} "
              f"no_ref={len(s['no_literal_ref']):4} ref-files={s['pages_scanned']:4} {s['ext_counts']}")
