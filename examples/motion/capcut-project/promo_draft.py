# ---
# name: omniailab-motion-jianying-promo-draft
# description: DemoPromo(project/ Paper and Ink Morning Brief Template demo film, 1085f @30fps)→ CapCut draft.
# version: 2.2.1
# author: OmniAiLab
# developer: Mochiball
# agent_created: true
# Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
# User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
# ---

"""DemoPromo (project/ Paper and Ink Morning Brief template demo, 1085f @30fps) -> CapCut draft.

The three timeline tables are copied verbatim from project/src/demo/Main.tsx (AIFL_SHOTS / CAPTIONS /
SFX). The base plate is a plate render (no captions or SFX):
  npx remotion render src/index.ts DemoPromo out/demo-plate.mp4 --props='{"plate":true}'

Usage:
  .venv/bin/python aifl_promo.py           # Only built to staging/
  .venv/bin/python aifl_promo.py install   # build + macify + Install in the CapCut draft library
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import pyJianYingDraft as draft
import mac_draft

FPS = 30
TOTAL_F = 1085
# The rendered film audio lags video by ~1.28 frames due to AAC encoder
# priming in the output encoding pipeline (typically 2048 samples at 48kHz; measured against demo-ref.mp4:
# click 2032 / impact 2066 samples by cross-correlation; elst does not declare trimming of leading padding; see
# sound-design.md §4.6), rather than <Audio>/Sequence.from behavior.
# Main.tsx SFX timings are uncompensated, and the final film was approved as rendered; CapCut placement = from + 1 frame best matches
# the approved audiovisual sync. Retest after changing Remotion version/codec/sample rate/container.
AUDIO_LAG_F = 1

NAME = "Paper and Ink Morning Brief-Demo"
STAGING = os.path.join(HERE, "staging")
TEMPLATE = os.path.normpath(os.path.join(HERE, "..", "template"))
PLATE = os.path.join(TEMPLATE, "out", "demo-plate.mp4")
AUDIO_DIR = os.path.join(TEMPLATE, "public", "audio")


def f2us(f: int) -> int:
    return round(f * 1_000_000 / FPS)


# ── Main.tsx AIFL_SHOTS: (Name, from frame, to frame) ────────────────────────────
SHOTS = [
    ("morning", 0, 220),
    ("card1", 220, 275),
    ("table", 275, 465),
    ("macro", 465, 565),
    ("card2", 565, 620),
    ("chart", 620, 725),
    ("cardWbr", 725, 775),
    ("wbr", 775, 885),
    ("card3", 885, 940),
    ("outro", 940, 1085),
]

# ── Main.tsx CAPTIONS: (caption text, from frame, to frame) ──────────────────────────────
CAPTIONS = [
    ("TEN LIVE PROJECTS · FOUR RESEARCHERS", 90, 130),
    ("NEW WORK LANDS ALL WEEK", 318, 362),
    ("SEARCH · FILTER · OPEN", 395, 450),
    ("EVERY QUESTION, TRACKED TO ITS EXPERIMENTS", 477, 545),
    ("THE DAILY PAPER RADAR", 633, 705),
    ("FOUR VOICES, ONE WEEKLY BRIEF", 789, 867),
]

# ── Main.tsx SFX: (from frame, File, Volume); truncate frame counts to Sequence duration ─────
SFX = [
    (127, "whoosh-big.mp3", 0.5),
    (141, "sparkle.mp3", 0.35),
    (308, "whoosh-big.mp3", 0.5),
    (388, "whoosh-big.mp3", 0.5),
    (401, "keyboard.mp3", 0.4),
    (781, "keyboard.mp3", 0.34),
    (840, "pop.mp3", 0.4),
    (845, "pop.mp3", 0.37),
    (850, "pop.mp3", 0.34),
    (855, "pop.mp3", 0.31),
    (860, "pop.mp3", 0.28),
    (865, "pop.mp3", 0.25),
    (945, "riser-cine.mp3", 0.5),
    (980, "impact-cine.mp3", 0.55),
    (1005, "sparkle.mp3", 0.3),
]


def sfx_cap_frames(from_f: int, src: str) -> int:
    # Main.tsx: keyboard lasts 24f (search typing) / 44f (weekly brief writing); other clips finish within 90f.
    if src == "keyboard.mp3":
        return 44 if from_f > 700 else 24
    return 90


# ── subtitle style(Caption.tsx → approximate CapCut conversion, Mac 11.2 Calibration coefficient) ────────────
# CSS 22px ÷ 10.8 ≈ size 2.0; color oklch(45% 0.006 82) ≈ #575552;
# vertical position bottom:72 → text center y≈995 → transform_y = 1 − 995/540 ≈ −0.84
CAPTION_STYLE = dict(
    style=draft.TextStyle(size=2.0, color=(0.341, 0.333, 0.322),
                          align=1, letter_spacing=14),
    clip_settings=draft.ClipSettings(transform_y=-0.84),
)


def build() -> str:
    assert os.path.exists(PLATE), f"Plate not found: {PLATE}(render the plate first)"
    folder = draft.DraftFolder(STAGING)
    script = folder.create_draft(NAME, 1920, 1080, fps=FPS, allow_replace=True)
    script.append_track(draft.TrackSpec(draft.TrackType.video, name="Plate"))
    script.append_track(draft.TrackSpec(draft.TrackType.text, name="Captions"))

    # Split the plate by shot: source=target over the same range; each segment supports independent retiming/reordering in CapCut.
    plate = draft.VideoMaterial(PLATE)
    for _name, f0, f1 in SHOTS:
        rng = draft.Timerange(f2us(f0), f2us(f1) - f2us(f0))
        script.add_segment(draft.VideoSegment(plate, rng, source_timerange=rng),
                           "Plate")

    for text, f0, f1 in CAPTIONS:
        rng = draft.Timerange(f2us(f0), f2us(f1) - f2us(f0))
        script.add_segment(draft.TextSegment(text, rng, **CAPTION_STYLE), "Captions")

    # SFX: CapCut forbids overlapping segments on one track -> allocate tracks greedily.
    sfx_segs = []
    for from_f, src, volume in SFX:
        mat = draft.AudioMaterial(os.path.join(AUDIO_DIR, src))
        start_f = from_f + AUDIO_LAG_F
        dur_us = min(f2us(sfx_cap_frames(from_f, src)), mat.duration,
                     f2us(TOTAL_F) - f2us(start_f))
        sfx_segs.append((f2us(start_f), dur_us, mat, volume))
    lanes, placed = [], []
    for start, dur, mat, volume in sorted(sfx_segs, key=lambda s: s[0]):
        lane = next((i for i, end in enumerate(lanes) if end <= start), len(lanes))
        if lane == len(lanes):
            lanes.append(0)
        lanes[lane] = start + dur
        placed.append((lane, start, dur, mat, volume))
    for i in range(len(lanes)):
        script.append_track(draft.TrackSpec(draft.TrackType.audio, name=f"SFX{i + 1}"))
    for lane, start, dur, mat, volume in placed:
        script.add_segment(
            draft.AudioSegment(mat, draft.Timerange(start, dur), volume=volume),
            f"SFX{lane + 1}")

    script.save()
    n_segs = len(SHOTS) + len(CAPTIONS) + len(placed)
    print(f"staging Draft created: {os.path.join(STAGING, NAME)}")
    print(f"  Tracks: Plate 1 + Captions 1 + SFX{len(lanes)}; segment: {n_segs}"
          f"(shot{len(SHOTS)} Captions{len(CAPTIONS)} SFX{len(placed)})")
    return os.path.join(STAGING, NAME)


if __name__ == "__main__":
    draft_dir = build()
    if "install" in sys.argv[1:]:
        info = mac_draft.macify(draft_dir, NAME)
        bak = mac_draft.install(draft_dir, NAME, info)
        print(f"Installed in the CapCut draft library: {NAME}(Registry backup: {bak})")
# ---
# © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying, distribution, or redistribution is prohibited.

