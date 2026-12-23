---
name: omniailab-motion-quad-split-parallel-scenes
description: A hard cut reveals a 2 × 2 split-screen. Each quadrant runs a micro-scene (typing, push-in, word-by-word reveal, interaction chain), with key beats offset by 3–6 frames for peak information density.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Four-way split-screen

Applicable to: montage shots with "many functions happening at the same time" in the rhythm section; density peak in the middle of the trailer
Duration: About 2.1s (63f@30fps, no transitions in the whole process)
Energy: High (four parallel lines + wrong beat impact, standard BGM chorus position)

## Intent
Replace sequential presentation with parallel density: four events unfold together, but key actions land 3–6 frames apart to guide the viewer's scan. The panel content is interchangeable; the staggered timing is the technique.

## Core animation
- Four-quadrant independent scenario (the content is an example): TL mini-browser character-by-character typing + 6 tab in sequence outBack pop-in + full inQuad slow push 1 → 1.45; TR mono typing + t=0.42 – 0.54 whip push scale 1 → 2.1 (with sin envelope blur 4px); BL three words press 0.24/0.46/0.56 word by word outBack to pop in; BR five-step interactive chain (pill slide in → cursor Bezier tour → click to zoom → rewrite text → card pops up)
- **Staggered timing is essential**: TL tabs begin at 0.08 and repeat every 0.13; TR pushes in at 0.42; BL words land at 0.24/0.46/0.56; BR clicks at 0.42/0.74. Space adjacent events by 3–6 frames so something always happens, but never everywhere at once.
- Offset the two typing cursors (16-frame period versus 14-frame period + 5 phase) so they never blink in unison.
- Move the BR cursor along two quadratic Bezier segments (`qBez`); on click, use a `sin(π)` scale pulse to 0.7 and rebound.
- Alternate light and dark panel backgrounds (# c3c6cc/ # f2f1ef/ # e7e6e3/ # b8bcc3) so the grid reads without borders.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Event offset | 3–6 frames between adjacent events | Below 2 frames, events merge into one beat; above 8, the density loses impact |
| TL slow push | inQuad 1→1.45, origin 50% 78% | Quiet acceleration sustains motion and strengthens contrast with still frames; above 1.6, tab rows crop out |
| TR crash push | 0.42–0.54, scale 2.1 + peak blur 4px | The strongest accent: align with BGM; use a symmetric sin blur envelope |
| Typing speed | TXT1 25 characters / 0.02–0.95 | Keep replacement copy similar in length, or typing drifts against the other quadrants |
| BR interaction chain | Enter 0.12 → travel 0.3 → click 0.42 → type 0.46 → travel 0.62 → click 0.74 → card 0.8 | Shift downstream events when changing any step; the card's outBack entrance ends the chain |
| Background colors | Four alternating neutral-gray levels | Preserve ≥ 15% luminance difference between adjacent panels when applying brand colors |

## Known pitfalls
- Replace the four panels' content as needed (screenshots, recordings, or other animations), but **rebuild the staggered event schedule** around the new keyframes. Without it, the panels become four unrelated videos.
- 2.1s is the density limit. For 3s+, add a second round of events in each quadrant so the latter half stays active.
- Cursor blinking uses `floor(t*63)` for frame timing. Recheck the cursors' phase offset whenever dur changes.
- Avoid simultaneous typing or pop-ins across all panels. Review frame by frame: no two quadrants should have a major event on the same frame.

## Reference implementation
reference-implementations/rhythm/four-grid-parallel/
 (QuadSplitParallelScenes.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
