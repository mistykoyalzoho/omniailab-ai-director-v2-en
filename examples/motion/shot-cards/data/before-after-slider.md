---
name: omniailab-motion-before-after-slider-scrub
description: Before/after slider: overlay both versions; the divider makes a fast sweep followed by a slow scan, revealing the new version as it passes
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Before/After Slider

Use cases: before/after demonstrations of AI enhancement/optimization/restructuring, explained in one shot
Duration: 4–5s
Energy: Medium (fast sweep supplies the hit, slow scan provides reading time)

## Intent
Standard comparison language for an AI imaging product launch: overlay the same frame's "before" (low-contrast gray)
with "after" (the clear version). A vertical divider with a circular handle whips from the left to 70%
(with overshoot), pauses for a beat, then scans back at roughly 1/5 the speed so viewers can read the
difference. **The fast-sweep/slow-scan speed contrast creates the rhythm**: the fast sweep announces change,
and the slow scan demonstrates what changed.

## Action Phases
| Phase | Frame reference | Content |
|------|------|------|
| 1 Hold | f0–14 | Divider at 8%; almost the entire frame shows "before" |
| 2 Fast sweep | 12f | 8%→76% (out cubic) with overshoot |
| 3 Rebound | 12f | 76%→70% |
| 4 Pause | ~18f | Let the audience read the after image |
| 5 Slow scan | ~48f | 70%→40%, demonstrating the difference again |
| 6 Hold | Final ≥40f | Completely still |

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Speed ratio | Fast sweep 12f vs slow scan 48f, about 5:1 | Ratios <3:1 lack perceptible rhythmic contrast |
| Reveal | after layer clip-path inset right edge follows divider x | Misalignment between divider and reveal edge breaks the illusion |
| Handle | Circular handle + velocity-difference-driven scaleX stretch (peak 1.18), returning automatically to 1 at rest | Stretch gives the whipped handle a sense of weight |
| before treatment | Low-contrast gray overlay | An excessively ugly before image disparages the product; make the weakness credible (real old version/unoptimized state) |
| Corner labels | Put BEFORE/AFTER labels inside the content area | Demo precedent: the first version overlapped the sidebar/avatar |

## Known Pitfalls
- The demo was tuned using grayscale/placeholder assets; parameters are starting points, not final production settings,
  validate against real assets on the first production use
- Both versions must share layout and camera position; different layouts read as separate pages and invalidate the comparison
  (same constraint as theme switching)
- Use real screenshots for both before/after in production (Q1): before must show old data injected or the
  feature's actual state; do not fabricate an intentionally ugly before image
- End the slow sweep at 40% rather than 0%, leaving some after image visible in the hold so the result remains on screen
- Sound: a whoosh on the fast sweep + light tick on rebound; silence or very faint friction on the slow sweep (S4)

## Reference Implementation
reference-implementations/data/before-after-slider/
 (BeforeAfterSliderScrub.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
