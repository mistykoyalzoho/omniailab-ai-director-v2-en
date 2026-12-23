---
name: omniailab-motion-scroll-brake-moves
description: Scroll Brake Dual Formats—changelog-scroll-brake basic (high-speed long-scroll exponential deceleration precise stop + target lift) and brake-reticle-lock combo (hard brake frame simultaneous reticle lock-on)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Scroll Brake

Applicable to: changelog/release history/long list paragraphs ("Shipping constantly, today's drop is the biggest"); use B for a harder impact at the stop point.
Duration: A 4–5s / B 5s
Energy: High start, medium settle (speed contrast type)

## Intent
Linear changelog video syntax: A full year's release logs stream by at high speed as a long scroll (blurring into a color band), decelerating exponentially to a precise, abrupt stop on today's release item, which lifts off the surface to highlight while the rest recede into darkness—the density conveys "constant shipping," while the hard stop says "today's drop is the biggest."
B is a combinatorial variant: on the hard braking frame, **simultaneously**, four L-bracket reticles fly in from off-screen to lock onto the target entry point—the "thud" of the brake and the "click" of the lock-on resonate on the exact same frame (combinatorial key: reticle launch frame = list initial stop frame, staggering them degrades the effect into two disjointed moves).

## Format Selection
| Format | Approach | Applicable When |
|--------|----------|-----------------|
| A changelog-scroll-brake | translateY swipe ~2400px (out exp exponential deceleration ~50f), blur driven by inter-frame displacement difference (0–6px auto zeroed); stop row scale 1.03 lift + drop shadow + 3px stroke, remaining rows opacity fade to 0.38 | Changelog paragraph basic format |
| B brake-reticle-lock | Three-stage scroll: sin-in acceleration → cubic-out hard deceleration overshooting by +30px → spring-back settling; blur = v × 0.12 capped at 24px; reticles fly in from ±620/±320 off-screen with `Easing.back(2.4)` to lock on, highlight completed within 6f, label pops up with `back(2.6)` | Highlight segments where the stop point requires a stronger punch |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Deceleration Curve | A pure out-exp; B adds "overshoot 30px spring-back" | Uniform scrolling reads like a marquee; B's overshoot spring-back is the source of the "thud" |
| Blur Drive | Inter-frame displacement difference `|p(f)-p(f-1)|` × coefficient | Manually keyed blur will inevitably misalign with speed; differential method locks frames (mode is abstracted into `components/helpers/motion.ts velocityAt`) |
| Row Height Rhythm | 72/94/116 three-tier staggering | Equal-height rows scrolling at high speed result in a rhythm-less color band |
| Stop Position | Target row stops at the vertical center of the frame | Stopping off-center reads as an error |
| B Resonance Frame | Reticle mount launch frame = list initial stop frame (strictly simultaneous) | Combinatorial key; drifting by more than 2f causes the effect to fall apart |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are a tuning starting point, not final specs for production; initial live deployment must be verified against real assets.
- Division of labor with Timeline Horizontal Pan: This card uses vertical list hard braking to stop at the "newest," while that card uses horizontal timeline travel to review "history"—when using both in the same film, stagger them sequentially and use each $\le 1$ time.
- Entry content in the high-speed section does not need to be genuinely readable text—it will blur into a color band anyway, placeholder gray blocks suffice; the stop-point entry must feature publication-grade real content (Q10).
- Fading remaining rows to 0.38 after stopping is a composition choice: do not fade to 0 (context disappears).
- Audio: Low-frequency riser pad during the high-speed section, with an impact sound on the hard brake; for B, layer an additional "click" sound on the lock-on frame (same frame as the impact, different audio channel).

## Reference Implementation
reference-implementations/data/long-scroll-hard-stop/
(BrakeReticleLock.tsx / ChangelogScrollBrake.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
