#!/usr/bin/env python3
# ---
# name: omniailab-motion-jianying-smoke-test
# description: Smoke test: Verify whether the local Mac CapCut can open programmatically generated plain-text drafts.
# version: 2.2.1
# author: OmniAiLab
# developer: Mochiball
# agent_created: true
# Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
# Operations Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
# ---

"""Smoke test: Verify whether the local Mac CapCut can open programmatically generated plain-text drafts.

Run this first on a new machine or a new CapCut version to confirm that it opens without "content damaged", "media missing",
or "no access permission" errors before proceeding with the main feature export (references/jianying-export.md).

Generates a minimal three-track draft (6s test video synthesized via ffmpeg + library sound effect + a text overlay),
and runs through the complete mac_draft installation pipeline (macify adaptation / packaging media into Resources/ /
registry registration) -- testing the exact same path that the final film export will use.

Usage:
    .venv/bin/python smoke_test.py            # Generate + Install
    .venv/bin/python smoke_test.py --restore  # Delete test draft (including registry entries)
"""

import os
import subprocess
import sys

import pyJianYingDraft as draft
from pyJianYingDraft import trange

import mac_draft

DRAFT_NAME = "vs-smoke-test"
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
STAGING = os.path.join(HERE, "staging")
# Use in-git assets for sound effects; video does not depend on render outputs (template/out are not tracked in git), synthesized on the fly
AUDIO = os.path.join(REPO, "assets/audio/sfx/transition/air-whoosh-powerful.mp3")
TEST_CLIP = os.path.join(STAGING, "smoke-clip.mp4")


def make_clip() -> None:
    os.makedirs(STAGING, exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi",
         "-i", "testsrc2=duration=6:size=1920x1080:rate=30",
         "-pix_fmt", "yuv420p", TEST_CLIP], check=True)


def build() -> str:
    folder = draft.DraftFolder(STAGING)
    script = folder.create_draft(DRAFT_NAME, 1920, 1080, fps=30,
                                 allow_replace=True)
    script.append_track(draft.TrackSpec(draft.TrackType.video))
    script.append_track(draft.TrackSpec(draft.TrackType.audio))
    script.append_track(draft.TrackSpec(draft.TrackType.text))

    script.add_segment(draft.VideoSegment(TEST_CLIP, trange("0s", "6s")))
    mat = draft.AudioMaterial(AUDIO)
    script.add_segment(draft.AudioSegment(
        mat, draft.Timerange(1_000_000, min(mat.duration, 1_500_000)),
        volume=0.6))
    script.add_segment(draft.TextSegment(
        "SMOKE TEST Smoke Test", trange("0s", "4s"),
        style=draft.TextStyle(size=6.0, color=(0.9, 0.6, 0.2), align=1)))
    script.save()
    return os.path.join(STAGING, DRAFT_NAME)


def main() -> None:
    if "--restore" in sys.argv:
        mac_draft.uninstall(DRAFT_NAME)
        print(f"[ok] Test draft removed: {DRAFT_NAME}")
        return
    if not os.path.exists(AUDIO):
        print(f"[abort] Missing sound effect asset: {AUDIO}")
        sys.exit(1)
    make_clip()
    draft_dir = build()
    info = mac_draft.macify(draft_dir, DRAFT_NAME)
    bak = mac_draft.install(draft_dir, DRAFT_NAME, info)
    print(f"[ok] Draft installed: {info['fold_path']}")
    print(f"[ok] Registry backup: {bak}")
    print("Now open CapCut and check 'vs-smoke-test' in the draft list:")
    print("  1. Does it open normally (without 'content damaged' / 'media missing' / 'no access permission' errors)")
    print("  2. Are all three tracks (video / audio / text) present")
    print("  3. Can the text content, font size, and color be edited directly")


if __name__ == "__main__":
    main()
# ---
# © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) -- Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
