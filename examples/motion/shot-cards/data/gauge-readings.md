---
name: omniailab-motion-gauge-readout-moves
description: Two Gauge Reading styles -- needle-sweep-selftest (full-arc needle sweep for ignition self-test: sweeps the full arc and drops back to the true value) and tape-scroll-fixed-pointer (tape scroll with a fixed pointer: needle stays still while the graduated scale scrolls past, complete with a sprint and brake).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Gauge Readings

Applicable: A: Dashboard opening sequence / performance metrics reveal, creating a multi-dial boot-up feel; B: Single metric major jump.
Duration: A: 4–5s / B: 4–5s
Energy: Medium-High (mechanical ritualistic style)

## Intent
Transform "reporting numbers" into physical actions of the gauges: Style A mimics a car ignition self-test -- the dial needle first "swoops" across the full arc (270°) and then settles back onto the true value, with multiple dials staggered into a wave motion that showcases the range before displaying the numbers, giving a strong sense of an opening ceremony. Style B adopts the syntax of an aircraft airspeed tape -- the needle/viewfinder is pinned dead center in the frame, while the graduated scale moves entirely from underneath. During large numerical jumps, the scale tape sprints at 45px/f with a spring brake at the end for an overshoot and recoil, embodying the principle of "the world moves, the needle stays still," turning numerical magnitude into visible displacement distance.
Division of labor with Odometer Scroll: That style features numbers rolling within a window, whereas Style B translates the scale grid lines entirely.

## Style Selection
| Style | Approach | Applicable |
|-------|----------|------------|
| A needle-sweep-selftest | Outbound needle ~12f ease-out full arc sweep, return ~20f with 5–8° overshoot and recoil to true value; multi-dial stagger of 3–5f; values pop up under the dials on the exact landing frame | Dashboard opening / system ready ritual |
| B tape-scroll-fixed-pointer | Long scale tape translate: slow climb phase -> 45px/f sprint ~25f -> spring brake overshoot and recoil to resting position; viewfinder readings refresh synchronously | Single metric major jump (performance doubled / quota increased) |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Sweep Amplitude | Full range 270° | Stopping at the true value lacks self-test ritual feel; a full arc sweep followed by a fallback is what establishes the "range display" |
| A Overshoot | Fallback with 5–8° recoil | No overshoot reads like a digital watch; overshoot represents the mass of a mechanical needle |
| A Stagger | 3–5f / dial | Dropping together reads like copy-paste; staggering creates a wave effect |
| B Sprint Speed | 45px/f (large jump phase) | Too slow reads as a uniform climb, invalidating the "world moves" effect |
| B Brake | Spring overshoot (overshoots and bounces back to rest position) | The recoil in the original design vocabulary is the source of the "thud" effect; a dead stop is a missed opportunity |
| True Static | ≥30f full lock after stopping | Needle-type elements are most ruined by tail drift |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets -- parameters are tuning starting points, not final production specs; initial production runs must be verified against real assets.
- The concurrent `ring-close-overfill` update needs a second look without notes -- circular progress styles need to be redone; don't rush to merge them as a third style.
- Style A's dial is a self-drawn SVG (arc scale + needle); when applying real dashboards in production, prioritize close-ups of existing gauge components in the page, and only rebuild if none exist.
- Audio: Style A needle sweep makes a "swoop" sound + a "click" upon landing (one for each staggered dial); Style B sprint phase features a low-frequency rolling sound, followed by a muffled "thud" for the brake.

## Reference Implementation
reference-implementations/data/gauge-readings/
(NeedleSweepSelftest.tsx / TapeScrollFixedPointer.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
