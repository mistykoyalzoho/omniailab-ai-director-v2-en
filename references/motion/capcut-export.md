---
name: omniailab-motion-jianying_export
description: Workflow for exporting finished films as CapCut projects — timeline extraction, track creation, returning subtitles, speed ramping, and audio to the user for self-editing.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CapCut Export

Export the Remotion timeline as a CapCut (Chinese version) project file, allowing users to
continue editing subtitle content/font size/color, speed ramp/reorder/color grade each shot, and adjust or replace SFX and
BGM within CapCut. Intra-shot motion effects (frame-by-frame procedural rendering) exceed CapCut's asset + keyframe model and must be baked.

**Trigger Timing**: After the finished film is delivered in any mode, inform the user once as the 3rd item of the "Delivery Wrap-up" —
the finished film can be exported as a CapCut project file (to edit subtitles, speed, and audio in CapCut).
Execute this workflow upon user request; if the user explicitly asks to "export CapCut project," execute immediately without further confirmation.

**Platform Prerequisites**: Verified on CapCut Pro for Mac version 11.2 (`examples/motion/capcut-project/mac_draft.py`);
Windows version implemented via upstream support paths but not verified on physical hardware (`windows_draft.py`), perform
a smoke test before first use (see §6). CapCut will upgrade and save as encrypted after opening a plaintext draft — **one-way conversion**.
To make changes, modify the export script and reinstall (idempotent overwrite); do not attempt to read back drafts modified by CapCut.

## 1. Layering Principles: What is Editable vs. Baked

| Layer | Form in CapCut | Editability |
|---|---|---|
| Intra-shot Motion (camera/particles/3D/element-wise arrangement) | Baked into plate | Whole segment speed/color only |
| Shot Boundaries | Plate segmented by shot (same file, different source_timerange) | Speed/Reorder/Delete |
| Screen-space Subtitles/Narration | Native CapCut text tracks | Full access to content/font size/color |
| SFX / BGM | CapCut audio tracks (with volume) | Full access |
| User-specified Independent Elements (logo/counters, etc.) | Optional: PIP layers | Position/Scale/Opacity |

Branded motion moments (title placements, logo lockups, and other custom-arranged text) are baked by default — splitting them into
CapCut text will lose tuned entrance animations; split only if the user explicitly requests editability, and explain the trade-offs.

## 2. Plate Rendering

Add a `plate` inputProp to the Remotion project and render a **clean plate without subtitles, SFX, or BGM**.
Use the `getInputProps()` gateway for subtitle components (no need to pass props through layers):

```tsx
// Top of subtitle component
import { getInputProps } from 'remotion';
const { plate } = getInputProps() as { plate?: boolean };
if (plate) return null;
```

```tsx
// Unified audio gating in Root
{bgm && !plate && <Audio src={staticFile('audio/bgm.mp3')} volume={0.72} />}
{!plate && SFX.map(...)}
```

```bash
npx remotion render src/index.ts <CompId> out/plate.mp4 \
  --props='{"bgm":false,"plate":true}'
```

Compare extracted frames with the original film at the same timestamp (ffmpeg -ss) after rendering: confirm subtitles are stripped and other visuals are frame-consistent.

## 3. Timeline Data Extraction

Extract three tables from the Remotion project's constant tables (SHOTS in `theme.ts` / CAPTIONS and
SFX tables in Main.tsx). **Recalculate the beat grid precisely in Python**; do not copy the
approximate frame numbers from the comments:

```python
FPS = 30
BEAT0, BEAT_T = 0.0538, 0.47609        # Exactly consistent with theme.ts
def beatF(n): return round((BEAT0 + n * BEAT_T) * FPS)
def f2us(f): return round(f * 1_000_000 / FPS)   # Frame → Microseconds
```

- **Shot Table** `(Name, from_frame, to_frame)`: Copy SHOTS definitions (including non-integer beat
  boundaries pinned to real transients).
- **Caption Table** `(Chinese, English, from_frame, to_frame)`: Copy arguments from each shot's caption component;
  **Merge adjacent shots with identical copy into one segment** (cross-shot continuity from the original film).
- **SFX Table** `(File, Target_Beat, Peak_Seconds, Volume)`: Copy the pinned frame table from Root. CapCut plays based on
  placement position; **do not include the output audio track offset compensation from the Remotion side** (that compensates for
  encoding offsets in the Remotion render output pipeline, see sound-design §4.6, and is irrelevant to
  CapCut playback): `start_f = beatF(Beat) - round(Peak_Seconds * FPS)`.
  Explicit truncation durations for long samples (e.g., keeping reverb tails for impacts) should be copied exactly.

**Microsecond Boundary Iron Rule**: Timeranges of adjacent segments must be "start/end points rounded individually then subtracted"
(`Timerange(f2us(f0), f2us(f1) - f2us(f0))`). Rounding the start point and duration separately will produce
1µs gaps/overlaps, causing pyJianYingDraft to throw a SegmentOverlap error.

## 4. Track Construction (pyJianYingDraft 0.3.x)

Environment: `python3.11 -m venv .venv && pip install pyJianYingDraft`,
ffmpeg is required for cover frame extraction. Track construction skeleton (distilled from synapse-promo-v2 acceptance version):

```python
import pyJianYingDraft as draft

folder = draft.DraftFolder(STAGING)          # Create in staging directory first; library loading is a separate step
script = folder.create_draft(NAME, 1920, 1080, fps=FPS, allow_replace=True)
script.append_track(draft.TrackSpec(draft.TrackType.video, name="Main_Footage"))
script.append_track(draft.TrackSpec(draft.TrackType.audio, name="BGM"))
script.append_track(draft.TrackSpec(draft.TrackType.text, name="Caption_EN"))
script.append_track(draft.TrackSpec(draft.TrackType.text, name="Caption_ZH"))

# Footage Slicing: source=target for the same interval → each segment can be independently speed-ramped/rearranged in CapCut
plate = draft.VideoMaterial(PLATE)
for _name, f0, f1 in SHOTS:
    rng = draft.Timerange(f2us(f0), f2us(f1) - f2us(f0))
    script.add_segment(draft.VideoSegment(plate, rng, source_timerange=rng),
                       "Main_Footage")

# SFX: Remotion overlaps audio for auto-mixing; CapCut segments on the same track cannot overlap → use greedy track allocation
sfx_segs = []
for file, beat, peak_sec, volume in SFX:
    mat = draft.AudioMaterial(os.path.join(SFX_DIR, file))
    start_f = max(0, beatF(beat) - round(peak_sec * FPS))
    dur_us = min(f2us(Truncated_Frames), mat.duration, f2us(TOTAL_F - start_f))
    sfx_segs.append((f2us(start_f), dur_us, mat, volume))
lanes, placed = [], []
for start, dur, mat, volume in sorted(sfx_segs):
    lane = next((i for i, end in enumerate(lanes) if end <= start), len(lanes))
    if lane == len(lanes): lanes.append(0)
    lanes[lane] = start + dur
    placed.append((lane, start, dur, mat, volume))
for i in range(len(lanes)):
    script.append_track(draft.TrackSpec(draft.TrackType.audio, name=f"SFX{i+1}"))
for lane, start, dur, mat, volume in placed:
    script.add_segment(draft.AudioSegment(mat, draft.Timerange(start, dur),
                                          volume=volume), f"SFX{lane+1}")

# One BGM segment (copy volume from Root)
bgm = draft.AudioMaterial(BGM)
script.add_segment(draft.AudioSegment(
    bgm, draft.Timerange(0, min(bgm.duration, f2us(TOTAL_F))), volume=0.72),
    "BGM")

# Split bilingual captions into two tracks: a text segment can only have one font size; large Chinese and small English must be separated
for zh, en, f0, f1 in CAPTIONS:
    rng = draft.Timerange(f2us(f0), f2us(f1) - f2us(f0))
    script.add_segment(draft.TextSegment(zh, rng, **ZH_STYLE), "Subtitle ZH")
    script.add_segment(draft.TextSegment(en, rng, **EN_STYLE), "Subtitle EN")
script.save()
```

**Subtitle Style Conversion** (Calibrated on Mac 11.2):

- CapCut `TextStyle(size=...)` unit ≈ **Canvas Height Percentage**: size 15 renders
  ≈150px @1080p. CSS pixel font size ÷ 10.8 ≈ CapCut size (64px → 6.0).
- `ClipSettings(transform_y=t)` normalized by half-height, `Screen y = 540 × (1 − t)`:
  Bottom subtitle area t ≈ −0.70 (y≈915) / −0.825 (y≈985).
- Scrim background uses `TextBackground(color="#FFFFFF", alpha=0.82, round_radius=0.35)`;
  Color is a 0–1 float triplet (#2C2C2C → (0.173,)*3).
- If font is not specified, CapCut default is used; remind users they can change fonts/fine-tune in CapCut after export—font size/
  position are approximate values, converge by adjusting parameters after user feedback.

## 5. Install into CapCut Draft Library

```python
import mac_draft                      # Mac; use windows_draft for Windows
info = mac_draft.macify(draft_dir, DRAFT_NAME)   # Mac triple-pit adaptation + media packaging
bak = mac_draft.install(draft_dir, DRAFT_NAME, info)
```

Three pitfalls for Mac version (all handled by mac_draft.py, read its docstring before modifying module):
Entry filename is `draft_info.json`; meta's `draft_materials(type 0)` must register
all media (otherwise "Media Missing" pops up); Sandboxed apps can only access `~/Movies`, media must be packaged
into draft `Resources/` (otherwise "No Access Permission").

Mac version platform requires local device fingerprint (device_id, etc.), module automatically copies from
plaintext old drafts in the library. **New machines often have no plaintext old drafts, in which case macify will explicitly error out
and abort** (whether drafts without fingerprints can be loaded by CapCut is untested)—pass `donor_draft` as per error prompt
or experimentally pass `allow_missing_fingerprint=True`, and feed back test results to module comments.

Windows version: `windows_draft.install(draft_dir, DRAFT_NAME)`, no registry,
restart CapCut if the list does not refresh.

**Users must completely quit CapCut before installation** (Cmd+Q; osascript quit will be ignored by CapCut,
do not force kill). Installation script has built-in runtime detection. Uninstall: `mac_draft.uninstall(Name)`.

## 6. Acceptance

1. Script self-check: Read installed `draft_info.json` to verify track count/segment count/duration, media registration
   `os.path.exists` for each item and ensure paths are within the draft directory.
2. User-side triple check: Smooth playback of the whole sequence, SFX on beat; double-click subtitles to change text/font size/color;
   Optionally select a segment of the footage for speed ramping.
3. First-time use on a new machine/CapCut version: Run `examples/motion/capcut-project/smoke_test.py` first
   (minimal three-track draft injection) to confirm it opens without "Content Corrupted" or "Media Missing" errors before starting the final production.
4. Delivery Note: Once saved in CapCut, the draft is encrypted (one-way); to change subtitle schemes or shot segmentation,
   return to the export script, modify parameters, and reinstall.
5. **Privacy**: The platform field in Mac version drafts contains local device identifiers (device_id/
   hard_disk_id/mac_address). **Do not distribute self-contained draft directories directly to others**—
   only deliver rendered final videos externally; if you must provide an editable project, re-export it on the recipient's machine.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
