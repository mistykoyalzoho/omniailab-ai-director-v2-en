---
name: omniailab-motion-music_beat_sync
description: Beat-sync methodology for strongly rhythmic music — fitting BPM and a phase grid, locating drum hits, writing the timeline in beat numbers, and back-testing cut-point error after rendering.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Music Beat Sync

For a film driven by a strongly rhythmic BGM, **every transition and key motion effect must land on the beat**. This document gives a complete, reproducible process from
"receiving a track" to "cut-point error ≤3 frames in the final cut". Field test: a
70s, 18-shot, 131.97 BPM promo with heavy drums was produced with this method, and the post-render back-test showed every cut point
within ≤2.2f of error (perception threshold ≈3f).

## Contents

- When to use
- Measuring the beat grid
- Drum-hit classification and energy structure
- Grid acceptance and deliverables
- Laying out the timeline in beat numbers
- Post-render back-test
- Tool notes

## 0. When to use

In Stage 0, first check whether the user has already specified the music.
- Already chosen → follow this document: analyze the rhythm first, then anchor every cut/motion effect in the storyboard to a beat number
- Not chosen → BGM selection moves to Stage 6 (see gong-zuo-liu.md); for now the motion timeline follows
  the pacing of the content, without forcing beat sync

**Iron rule: music first.** Do not design the storyboard until the grid has passed acceptance; when durations don't fit, change
timing parameters, never cut or alter the user's copy. Record all moments as floating-point seconds throughout the analysis; **conversion to frames happens
only at the final step, when entering Remotion** (rounding early lets error snowball through the pipeline).

## 1. Measuring the beat grid (do not trust beat_track's tempo scalar)

Run a one-off script with `uv run --with librosa --with scipy --python 3.11`:

```python
import numpy as np, librosa

y, sr = librosa.load("bgm.mp3", sr=None, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, tightness=400, units="time")

# Key step: fit an evenly spaced grid to the beat sequence by least squares to get the true BPM and phase.
# The tempo scalar returned by beat_track can be off by 2%+ (measured 129.2 vs. true 131.97),
# but the beat-time sequence it outputs is good — fit a line t_i = t0 + i*T over the whole sequence:
i = np.arange(len(beats))
A = np.vstack([i, np.ones_like(i)]).T
(T, t0), *_ = np.linalg.lstsq(A, beats, rcond=None)
bpm = 60.0 / T
residual = beats - (t0 + i * T)
print(f"BPM={bpm:.2f}  t0={t0:.4f}s  T={T:.5f}s  residual ±{np.abs(residual).max()*1000:.0f}ms")
```

Acceptance criterion: residual ≤ ±15ms (within half a frame) means the track has machine drums and the grid is trustworthy;
a large residual means there are tempo-change sections that need piecewise fitting.

**Always check for half-/double-time ambiguity**: beat detection often jumps between 2x/0.5x (70 BPM reported as
140). The test is not how it sounds but the drum-hit data in the next section — with the correct grid, kicks should
land mostly on whole beats; if half the kicks land on the beat and half on the half-beat, the grid is most likely twice too fast.
Score the three candidates 0.5x/1x/2x using the metrics in §3 and pick the one with the highest coverage.

**For complex tracks, separate the drum stem first**: arrangements heavy in vocals/bass bury the drum attacks,
and both beat_track and onset detection will drift. Lightweight option: `librosa.effects.hpss` to extract the percussive
component; heavyweight option: Demucs to separate the full drum track (see §6). After that, do all drum-hit detection on the
drum stem, not on the full mix.

## 2. Drum-hit classification and energy structure (deciding what gets pinned to which beat)

### 2a. Three-class transient detection

Different drum elements drive different kinds of motion effects; measure each band separately (on the drum stem or the hpss
percussive component):

| Class | Band | Motion effect it drives |
|------|------|-----------|
| kick | 40–160 Hz | impact / slam / snap-shrink — the beat where the frame "gets hit" |
| snare | 150–500 Hz body + 1–3 kHz crack (both required) | replace / flash cut / composition switch — the beat that "moves on to the next thing" |
| hihat | 6–14 kHz | micro-motion density — micro-motion can be dense where the hihat is dense, and must pull back where it is sparse |

```python
from scipy.signal import butter, sosfilt
def band_env(y, sr, lo, hi):
    sos = butter(4, [lo, hi], btype="band", fs=sr, output="sos")
    env = librosa.onset.onset_strength(y=sosfilt(sos, y), sr=sr)
    return env, librosa.times_like(env, sr=sr)

kick_env, times = band_env(y, sr, 40, 160)
# List the env energy at each whole-beat position and sort to find the strongest hits:
for n in range(int((times[-1]-t0)/T)):
    t = t0 + n*T
    e = kick_env[np.argmin(np.abs(times - t))]
    # Record (beat number n, energy e); take the top few as "big slam candidate beats"
```

Archive the hits as a list of `{t seconds, s strength, k class}`, and draw from it by class when designing the storyboard.

**The hit table is a candidate pool, not a trigger list.** Not every detected kick should get a visual
impact — in drum-heavy tracks (tech-house and the like) there is a kick on almost every beat, and executing a "hit" on every beat
just means "the camera shakes to the rhythm" (an actual user complaint; see aesthetic-rules R4).
The kick→impact mapping is used only to select the strongest hits of §2b from the pool (2–3 in the whole film);
all other kicks serve only as **timing** references for cuts and element-level motion, and do not drive frame amplitude.

### 2b. RMS energy curve and structure table

Pull the energy curve for the whole track with `librosa.feature.rms`, and combine it with drum-hit density to find section boundaries.
Produce two things for the design spec:

- **Music structure table**: from which beat the energy is at full, and at which beats the breakdowns/silent sections fall —
  the storyboard's energy curve should hug it (a breakdown is a natural structural slot for a brand breathing moment);
  high-energy shots can run several layers of motion in parallel, low-energy shots pull back to 1–2 layers
- **List of strongest-hit beat numbers**: the 2–3 biggest slams of the film (opening/climax/outro)
  must be pinned to these beats

**Common pitfall (learned the hard way)**: the biggest slam was pinned to b52.5 (between two beats) while the strongest
kick was on the whole beat b52; the post-render back-test showed a +5.75f offset. In drum-heavy tracks the accents are almost always on
whole beats; a half-beat pin must be backed by env data, never by ear.

## 3. Grid acceptance and deliverables (accept first, storyboard second)

Align each candidate grid (including 0.5x/1x/2x) to the nearest real drum transient and compute four metrics:

| Metric | Meaning | Threshold |
|------|------|------|
| match | share of grid beats that hit a real transient | ≥98% |
| mean_abs_ms | mean absolute alignment error | <10ms |
| drift | slope of a linear regression of residual vs. time (drift) | <5ms cumulative over the track |
| First-beat validity | whether beat 0 of the grid lands on a real musical attack | required |

Pick the winning grid by score, and record **all candidates and the reason for the winner** in the analysis deliverables.
When unsure, synthesize a click track for each candidate grid and lay it over the original track to listen, but the final decision is
made by the metrics, not by ear.

The analysis deliverables are archived with the project (they are the audit trail for every cut point):

```text
analysis/
  beat_data.json    # bpm, t0, T, beats[], hits[{t,s,k}], rms[], sections[]
  grid_drift.json   # match/error/drift for each candidate grid, plus the reason for the winner
  click_*.wav       # candidate click tracks (optional, for listening review)
```

Moments in `beat_data.json` are always floating-point seconds, never pre-rounded; downstream code depends only on
the field names `bpm / beats / hits / rms / sections`.

## 4. Write the timeline in beat numbers, not frame numbers

In the Remotion project, turn the grid into constants and express every shot boundary/motion keyframe with `beatF()`:

```ts
export const FPS = 30;
export const SOURCE_BEAT0 = 0.2244;  // t0 from source-music analysis, in seconds, matching beat_data.json
export const BEAT_INT = 0.45465;     // T, in seconds
export const OUTPUT_AUDIO_OFFSET_SEC = 0; // fill in the measured value once the post-render back-test confirms an output audio offset (§5b)
export const beatT = (n: number) =>
  SOURCE_BEAT0 + OUTPUT_AUDIO_OFFSET_SEC + n * BEAT_INT;           // beat → seconds
export const beatF = (n: number) => Math.round(beatT(n) * FPS);    // beat → frame

export const SHOTS = {
  s0_open:  { from: 0,        to: beatF(8) },
  s1_slam:  { from: beatF(8), to: beatF(16) },
  // ...every shot boundary is beatF(whole beat); motion inside a shot uses local beats:
};
export const localBeat = (shot: {from: number}, n: number) => beatF(n) - shot.from;
```

Benefits: when changing tracks/sections, change two constants and the whole film re-times; the SFX frame-pin table is also written as `beatF(n)`,
sharing a single source of truth with the picture so they never drift apart. Source analysis values and render offset are booked separately:
`SOURCE_BEAT0` is the audit ground truth and never changes; output offset goes only into `OUTPUT_AUDIO_OFFSET_SEC`.

**Anchor binding rules** (which use the grid, which use real transients):

- Dense regular cuts (a cut every beat/every two beats) → use the winning grid's `beatF(n)`
- Sparse accents, isolated freeze frames → **pin to the real transient**, not to an interpolated grid point (tiny grid drift
  in sparse passages gets amplified by a single accent into a perceptible offset)
- End freeze frame → the last real transient + RMS silence confirmation (so it isn't pinned to the decay tail)
- Video assets/SFX are aligned by their **internal peak**, not by the file head:
  `footage start = target beat time − (peak time − trim offset)`; locate the peak with the audio energy
  envelope or FFmpeg frame difference

Design rules:
- Shot durations are counted in beats (4/8 beats per shot); accelerating passages may use half-beat/quarter-beat steps
  (e.g. converging with CUT_BEATS = [48, 49.5, 50.5, 51, 51.25])
- Stepping shots with one action per beat (list item by item, mosaic tile by tile) map directly to beat numbers
- When the BGM drums are already dense, keep SFX restrained: pin only actions unique to the picture, give big slams to just 2–3 spots,
  and leave the rest to the BGM drums
- **Full-frame impacts have a hard cap** (full-frame scale pump / screen shake / flash frame / negative frame and any other
  instantaneous impact acting on the whole frame or the camera layer): ≤3 in the whole film, one-to-one with the §2b strongest-hit
  list, with ≥16 beats between any two adjacent ones; beat-pump bursts (riso-beat-pump
  etc.) ≤4 beats per use and ≤1 use in the whole film, followed by a full hold (each card's stated values are the floor).
  The counting unit is **one use of a technique** (one application of one card = one slot); cards with
  multiple internal flash frames (multi-flash/strobe/multi-blade cut chains) are not counted again per frame — their internal
  structure is governed by each card's own parameter table and usage cap
- **Beat-synced motion lands on the hero element layer by default** (card/title/number); the full frame and the camera layer
  do not join per-beat motion by default; "one action per beat" means content stepping (list item by item / mosaic
  tile by tile), not amplitude pulses of the frame
- Structural motion (deformation/camera/pose) uses continuous per-frame functions; impact events (appear/replace/
  flash/snap-shrink) switch on and off at the chosen frame. Several motion layers hitting the same frame form an accent; to
  stagger them, offset by only 1–2 frames and only as a design intention, never as an accidental misalignment from rounding

## 5. Post-render back-test (closed loop, mandatory)

### 5a. Report the two kinds of error separately; never conflate them

- **Audio ground-truth error**: the distance between the designed cut time in seconds and the real transient in seconds; this validates
  the analysis pipeline. Thresholds: mean <5ms, all within ±33ms, 90% within ±15ms
- **Visual quantization error**: the rounding error introduced by converting seconds to the nearest renderable frame; this validates whether
  the frame rate is high enough. It is exactly the error of the `beatF()` rounding step; record it per anchor

The upper bound of nearest-frame rounding error is set by FPS: ±16.7ms at 30fps, ±8.3ms at 60fps,
±4.2ms at 120fps. **Do not claim <5ms visual accuracy for a 30fps deliverable**;
when the quantization error report exceeds tolerance, raise the frame rate rather than altering the audio analysis.

### 5b. Extract the audio track from the rendered film and back-test

```bash
ffmpeg -i out/promo.mp4 -vn -acodec pcm_s16le /tmp/render-audio.wav
```

Re-run the Step 1 grid fit on the rendered audio track (measure the BGM from the video, not from the source file —
that way audio encoding/alignment offsets are validated too), then compare one by one:
**designed cut-point frame number vs. frame number of the nearest measured beat**, and output an error table.

| Verdict | Error |
|------|------|
| Pass | ≤3f (perception threshold) |
| Ideal | ≤1.5f |
| Must fix | any cut point >3f |

Send any out-of-tolerance pin back to Step 4 to change the beat number or frame offset, re-render and re-measure, until the whole table passes.

**For a systematic same-direction offset, check the output audio offset first; do not hand-fix points one by one.** If the error table shows a
uniform same-direction offset (every cut consistently +N frames), the root cause is almost always an audio-track offset in the render output chain
(encoding/muxing steps such as AAC encoder priming, typically ≈1.28f at 48kHz;
see sound-design §4.6 for the mechanism and measurement method), not a beat-analysis error. Diagnosis: measure the offset by
normalized cross-correlation between the original BGM file and the rendered audio track. Fix: **put the output offset
in its own constant; never write it back into the source analysis value** — t0 in `beat_data.json` is the analysis ground truth
and audit baseline for the source music, and mixing in the render offset causes double
compensation when the codec changes or the track is re-analyzed. Book them separately in code:

```ts
export const SOURCE_BEAT0 = 0.2244;        // t0 from source-music analysis, matches beat_data.json, never mixed with render offset
export const OUTPUT_AUDIO_OFFSET_SEC = 0.0427; // output audio-track offset, measured on the render pipeline (sound-design §4.6)
export const beatT = (n: number) => SOURCE_BEAT0 + OUTPUT_AUDIO_OFFSET_SEC + n * BEAT_INT;
```

All cut points across the film snap back into place at once via `beatT`; **do not hand-edit beat numbers anchor by anchor**; compensation on the SFX side
uses the same constant from sound-design §4.6. The visual harm of this kind of misalignment goes beyond "inaccurate":
when an impact frame is 2–3 frames off, viewers can't hear that it follows the drums, and well-designed beat-synced motion reads as random jitter.

## 6. Tool notes

- librosa is not in the system python: `uv run --with librosa --with scipy --python 3.11 script.py`
- beat_track drifts on tracks that are vocal-only or have complex arrangements: first separate the percussive component with `librosa.effects.hpss`
  and measure that; if it's still not clean, bring in Demucs to separate the drum track —
  `uvx --from demucs demucs --two-stems=drums -n htdemucs bgm.mp3 -o analysis/`,
  then run all of §1/§2 on `drums.wav`
- BPM unstable (cross-validate with several methods): madmom's RNN+DBN and Essentia's
  RhythmExtractor2013 can serve as second and third votes besides librosa; when the three disagree,
  go back to §3 and vote by transient coverage — don't guess
- Variable-tempo tracks (DJ transitions, accelerando): first confirm the tempo-change points with a librosa local tempogram
  (≈5s window), then fit piecewise by energy section, each section with its own t0/T

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Copying, distribution or redistribution without authorization is prohibited.
