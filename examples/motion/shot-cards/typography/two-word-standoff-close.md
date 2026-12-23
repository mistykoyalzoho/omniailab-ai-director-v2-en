---
name: omniailab-motion-text-column-converge
description: Dual-word opposition and convergence — Left "NEW" and right characteristic words pinned to both sides of equal screen margins with hard-cut rotation and zero shrinkage throughout, sliding to center via ease-in-out only on the final word to lock into a phrase, while small text below fades in nearly as a hard cut; a closing reveal-type text card.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Dual-Word Opposition and Convergence

Applicable to: Paragraphs converging a checklist of features into a product name/slogan (format: "NEW × list of features → NEW <product name>"); keynote-style recaps, version number reveals
Duration: Rotation of 7–16f/word × 8–9 words + convergence ~36f + static pause after small text; total segment approx. 5–6s
Energy: Medium-low (mechanical rhythm, small-text specification list vibe, not a punchy "smash-text" style)

## Intent
Two words occupy the left and right sides respectively like a directory page in opposition, making the audience think it is merely rotating subtitles; only when the final word comes to a stable stop do they realize the left and right sides are actually two halves of the same sentence — the single continuous convergence retroactively frames the entire rotation sequence as a "suspense buildup." The critical point is **being pinned**: during the rotation period, the positions of the two words do not move by a single pixel, and the left and right screen margins are completely identical (actual source measurement: 412 vs 413 @1280). Any progressive shrinkage would prematurely spoil the convergence and dilute the reveal into a progress bar. Convergence is only allowed to happen once, and it must occur after the final word — this is a closing reveal, not a continuous motion effect.

## Motion Core
- The left edge of the left word and the right edge of the right word are each pinned to equal screen margins (actual source measurement: 412/413px @1280, ×1.5 → 618/1302 @1920); the right word is always right-aligned regardless of whether it becomes longer or shorter.
- Word rotation is a pure hard cut with uneven frame durations (16/12/9/8/7/8/10/12f, mechanical rhythm infused with a human touch); zero shrinkage in spacing throughout the entire rotation (precedent case: the progressively shrinking version was rejected by the user and redone).
- **Single convergence**: ~10f after the final word settles, a ~1.2s (36f) ease-in-out (cubic) continuous slide moves both words to center-freeze against the screen's centerline.
- The convergence end point is calculated based on actual monospace font steps (`0.6em + letterSpacing × character count`), allowing the two words to lock together with exactly one space, no overlap and no gaps; no stamp scaling, no secondary compensation movement.
- ~18f after freezing, italicized small text fades in almost as a hard cut (4f fast fade, zero displacement), sharing the same left margin as the entire line and the body text font size.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Screen Margin | 618px @1920 (**actual source measurement** 412/413 @1280 ×1.5) | A left-right difference >2px reads as unaligned; the margins are this card's identity, do not change them to the golden ratio. |
| Word Dwell | 7–16f uneven | Even dwell reads like a metronome; <7f is too short to read the word. |
| Convergence Trigger | Final word settled +10f (source measurement 32.4–32.7s) | If the settling period is too short, the audience slides before realizing "this word isn't changing anymore." |
| Convergence Duration | 36f ease-in-out cubic (**actual source measurement** ~1.2s continuous slide) | <24f reads as a bounce-back; >50f reads as a drag. |
| Lock-in Step | `0.6em + letterSpacing/character`, monospace font | Proportional fonts make the lock-in end point unpredictable, causing overlaps or leaking gaps. |
| Font Size | 42 @1080p (**actual source measurement** font height ~20/720) | This segment has a small-text specification list vibe; scaling up to 60+ turns it into smash-text (use Flash-Smashed Big Text instead). |
| Small Text Fade-in | Freeze +18f, 4f fast fade with zero displacement (appears directly between 34.4–34.6s in the source) | Adding a slide-in or long fade-in steals the spotlight from the convergence. |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points, not battle-tested final specifications; initial practical applications must be verified against real assets.
- Domain collision with Audio-Synchronized Text (Word Attribute Rhythm) / hard-cut-beats (Hard-Cut Rhythm): those two cards feature "rotation as content itself"; this card's core is the closing reveal of **position pinning + final convergence**, with rotation acting merely as buildup. Do not use this card if the paragraph lacks a "convergence reveal."
- Convergence is only allowed once — the progressively shrinking version (reducing one step per word cut) has been falsified by source comparison and deleted; do not resurrect it.
- Monospace font is mandatory (the demo uses SF Mono); proportional fonts make it impossible to accurately calculate the lock-in end point.
- Residual difference from the source: the moment a word changes in the source, there is a 1-frame brightness flash (giving a typewriter line-break feel); the demo is a pure hard cut. In practice, you may optionally add it back, but a flash >1f will read as a glitch.

## Reference Implementation
reference-implementations/typography/two-word-standoff-close/
(`TextColumnConverge.tsx`)
Source reference: `raycast-teams.mp4` 28–36s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
