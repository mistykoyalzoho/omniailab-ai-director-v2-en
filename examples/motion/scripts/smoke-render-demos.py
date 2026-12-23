#!/usr/bin/env python3
# ---
# name: omniailab-motion-script-smoke-render-demos
# description: smoke-render-demos.py — demo rendering smoke test.
# version: 2.2.1
# author: OmniAiLab
# developer: Mochiball
# agent_created: true
# Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
# User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
# ---

"""smoke-render-demos.py — demo rendering smoke test.

Closes the "compiles but does not run" gap: existing CI only runs tsc and does not verify whether demos
actually render. This script scans all demos with duration exports (`_DURATION` / `_DUR`),
generates a temporary Root registering them all, renders each first frame, and asserts that output files are nonempty and
rendering does not crash.

Usage (from repository root):
    python3 scripts/smoke-render-demos.py [--subset a,b,c] [--list]

Prerequisites:
    - project/ has completed `npm install` (remotion 4.0.484)
    - @remotion/motion-blur used by reference-implementations/ is installed in template (installed temporarily in CI)
    - Demos requiring textures: files from reference-implementations/_textures/ have been copied to
      project/public/textures/live/ (the script copies any missing files automatically)
    - Demos requiring mp4 assets (such as clipcard-looping): skip and report, without failing

Exit codes: 0 if all pass; 1 if any demo fails rendering (failed demos are listed).
"""

import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
TEMPLATE = ROOT / 'template'
TEMPLATE_SRC = TEMPLATE / 'src'
TEXTURES_SRC = ROOT / 'demos' / '_textures'
TEXTURES_DST = TEMPLATE / 'public' / 'textures' / 'live'
DUR_PAT = re.compile(r'export const (\w+_DURATION|\w+_DUR)\s*=')

# Demos requiring real mp4 assets that cannot be generated automatically (skip and report only)
MATERIAL_REQUIRED = {'ClipCardLooping'}


def find_demos():
    """Return [(path, duration export name, component name)], sorted by path."""
    out = []
    for f in sorted((ROOT / 'demos').rglob('*.tsx')):
        src = f.read_text(encoding='utf-8')
        m = DUR_PAT.search(src)
        if not m:
            continue
        durname = m.group(1)
        stem = f.stem
        # The component export must exist (`export const <stem>`) and be a component, not a constant.
        # Match precisely with a regex to avoid false positives from filenames in comments or strings.
        if not re.search(rf'export const {re.escape(stem)}\s*:\s*React\.FC\s*=', src):
            continue
        out.append((f, durname, stem))
    return out


def write_smoke_root(demos):
    """Generate project/src/smoke-root.tsx to register every demo."""
    lines = ["import { Composition, registerRoot } from 'remotion';"]
    regs = []
    for f, durname, stem in demos:
        rel = os.path.relpath(f, TEMPLATE_SRC).replace('.tsx', '')
        lines.append(f"import {{ {stem}, {durname} }} from '{rel}';")
        regs.append(
            f'  <Composition id="{stem}" component={{{stem}}} '
            f'durationInFrames={{{durname}}} fps={{30}} width={{1920}} '
            f'height={{1080}} />'
        )
    lines.append('export const Root: React.FC = () => (<>')
    lines += regs
    lines.append('</>);')
    lines.append('registerRoot(Root);')
    (TEMPLATE_SRC / 'smoke-root.tsx').write_text('\n'.join(lines) + '\n', encoding='utf-8')


def ensure_textures():
    """Copy image textures from reference-implementations/_textures to project/public/textures/live.
    Copy images only (.png/.jpg/.webp); skip data files such as layout.json, which are
    imported into TS, not used as runtime textures."""
    if not TEXTURES_SRC.exists():
        return 0
    os.makedirs(TEXTURES_DST, exist_ok=True)
    IMG_EXT = {'.png', '.jpg', '.jpeg', '.webp'}
    copied = 0
    for f in TEXTURES_SRC.iterdir():
        if f.is_file() and f.suffix.lower() in IMG_EXT and not (TEXTURES_DST / f.name).exists():
            shutil.copy2(f, TEXTURES_DST / f.name)
            copied += 1
    return copied


def render_one(stem, out_dir):
    """Render the first frame of one demo; return (ok, output path or error message)."""
    out = out_dir / f'{stem}.png'
    r = subprocess.run(
        ['npx', 'remotion', 'still', 'src/smoke-root.tsx', stem,
         '--frame=0', str(out), '--log=error'],
        cwd=TEMPLATE,
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        return False, r.stderr[-400:]
    if not out.exists() or out.stat().st_size == 0:
        return False, 'rendered but empty output'
    return True, None


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--subset', help='Comma-separated component names; render only these')
    ap.add_argument('--list', action='store_true', help='List renderable demos only')
    args = ap.parse_args()

    demos = find_demos()
    if args.list:
        for _, _, stem in demos:
            print(stem)
        return 0

    if args.subset:
        wanted = set(args.subset.split(','))
        available = {s for _, _, s in demos}
        unknown = wanted - available
        if unknown:
            print(f'error: subset contains unknown demos: {sorted(unknown)}')
            return 1
        demos = [(f, d, s) for f, d, s in demos if s in wanted]

    # Filter out demos requiring assets
    skip = [(f, d, s) for f, d, s in demos if s in MATERIAL_REQUIRED]
    run = [(f, d, s) for f, d, s in demos if s not in MATERIAL_REQUIRED]

    print(f'Found {len(demos)} demos with duration exports; '
          f'skipped (assets required) {len(skip)}; rendering {len(run)} demos')
    if skip:
        print(f'  Skipped: {", ".join(s for _, _, s in skip)}')

    write_smoke_root(run)
    ensure_textures()

    with tempfile.TemporaryDirectory() as tmp:
        out_dir = Path(tmp)
        failed = []
        for f, durname, stem in run:
            ok, err = render_one(stem, out_dir)
            if ok:
                print(f'  ✓ {stem}')
            else:
                print(f'  ✗ {stem}: {err}')
                failed.append(stem)

    # Remove the generated smoke-root
    (TEMPLATE_SRC / 'smoke-root.tsx').unlink(missing_ok=True)

    if failed:
        print(f'\nFailed {len(failed)} demos: {failed}')
        return 1
    print(f'\nAll {len(run)} demos passed first-frame rendering ✓')
    return 0


if __name__ == '__main__':
    sys.exit(main())
# ---
# © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.

