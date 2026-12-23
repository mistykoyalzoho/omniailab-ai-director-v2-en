---
name: omniailab-motion-grain-dissolve
description: The entire line of text bursts into boiling particle noise and reveals a diagonal-striped selection box, while the noise cloud rapidly condenses into a larger glowing short wordmark, with displacement decay dropping to zero and freezing in place
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Grain Dissolve

Applicable: Outro "XX. Now Live" style launch announcements; energy-aggregation shots where long-sentence information is compressed into a short brand wordmark
Duration: Approx. 2.0s (60f @ 30fps; atomization 0.26–0.56s · condensation 1.2–1.42s · freezing and falling back to outro)
Energy: Medium-high (short, one-off energy pulse, a natural outro beat-match)

## Intent
Shoot "compressing a sentence into a single word" as a physical event: the sentence first destabilizes and boils into particles (information disintegration), a selection box implies "selecting and extracting," and then all particle energy collapses inward toward the center into a larger, brighter short wordmark—what the audience reads is "it all comes down to this."

## Motion Core
- Filter chain is the sole engine: `feTurbulence` (fractalNoise, baseFrequency 0.9→1.3) + `feDisplacementMap` (scale 0→52) + `feGaussianBlur` (0→1.1px), all three driven by the same `burst` curve (t=0.13–0.28, outCubic)
- Noise "boiling" relies on `seed = floor(t*46)` to change seeds frame by frame—one new noise map per frame, particles never static
- t=0.60–0.71 cross-fade: full line of text (33px) fades out, short wordmark (54px bold) fades in, both sharing the same filter—the switch happens at peak boiling point, so the audience doesn't see the text swap
- t=0.68–0.90 `lock` curve pulls displacement scale and blur back to 0, particles "freeze" into clean glyphs
- Three-stage white glow: atomization phase 0.3 dim light → condensation peak 0.7 → falls back to 0.45 after t=0.88, `drop-shadow` radius 4–24px breathes synchronously
- Diagonal-striped selection box (45° line array + four-corner pixel checkerboard handles) emerges with the burst and is dismissed at t=0.55–0.64—exits before condensation so as not to steal focus from the subject

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| displacement scale | Peak 52 | <30 is just "slight fuzz"; >80 particles disperse until outlines are unrecognizable, "vaguely discernible" is the baseline for atomization texture |
| baseFrequency | 0.9 → +0.4 | Higher means finer particles; below 0.5 turns into large distortions rather than "sand" |
| seed frame-rate | floor(t*46), 46 times within 2s | Lowering it reveals repeating noise maps; maintain a map-refresh rate of ≥20 times/sec |
| Atomization Window | 0.13–0.28 (outCubic) | The clean text lingering in the first 0.13 is the "norm before instability"; cutting it removes contrast |
| Condensation Crossfade | 0.60–0.71 (inOutCubic) | Must complete the text swap within the most boiling segment; too early and a double-exposed text ghosting will be exposed |
| Glow Envelope | burst·0.3 + cond·0.7 − settle·0.45 | Condensation peak is the beat-matching point, hitting the BGM downbeat; do not drop to 0 at the fallback, leave a soft-light "afterglow" |

## Known Pitfalls
- When changing the wordmark copy (ACME → project short wordmark), both `<text>` lines must be modified: the full sentence format `{ XX. Now Live }` and the short wordmark XX must refer to the same object, otherwise the narrative breaks
- If the short wordmark becomes too long (>6 characters), you must synchronously reduce the 54px font size or widen the selection box `bw`, otherwise it will exceed the frame bounds after condensation, causing a visual center-of-gravity shift
- `feDisplacementMap` has poor performance on Safari; acceptable for this 2s short shot, but lengthening the duration requires actual frame-rate testing
- The dismissal of the selection box (0.55–0.64) must precede the completion of condensation (0.71)—leaving the box until after freezing reads as "selection not yet finished," inverting the semantics

## Reference Implementation
reference-implementations/outro/particle-gather-scatter/
(GrainDissolve.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
