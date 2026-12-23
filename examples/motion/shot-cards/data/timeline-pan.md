---
name: omniailab-motion-timeline-travel
description: Timeline horizontal pan—the camera accelerates across a horizontal scale, cards pop up and briefly pause at each tick, and the camera abruptly stops and pushes in on the final tick.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Timeline Horizontal Travel

Applicable: Changelog/milestone/history segments (an alternative way to shoot "we keep shipping"); contrasted with Vertical Scroll Hard Brake: that shot is a vertical list hard brake, this shot is horizontal time travel.
Duration: 4–5s
Energy: Medium-high (rhythmic shot of acceleration -> hard brake)

## Intent
Turn product version history into a journey along a timeline (*The Kingdom* title sequence precedent):
A three-speed variable horizontal pan featuring slow start -> sprint -> hard brake. v1.0 / v2.0 / v3.0 scale ticks sweep past sequentially.
Each passed tick triggers a card springing up from the scale line—history flashes outside the window,
then abruptly stops at "today" and pushes in. The speed itself communicates "rapid development," while the hard brake communicates "the present matters most."

## Action Phases
| Phase | Frame Range Ref | Content |
|-------|-----------------|---------|
| 1 Static | f0–12 | Empty axis + first tick holds |
| 2 Acceleration Sweep | ~f12–100 | World layer translateX piecewise ease: slow start -> sprint -> final 12% hard brake |
| 3 Card Pop-Up | During sweep | Cards pop up 6f before camera reaches the tick (spring damping ~11 with noticeable overshoot), pivoting along the bottom edge to scaleY upright |
| 4 Hard Brake & Push-In | From hard brake frame + 10f | scale 1 -> 1.28 push in on final tick (out cubic), followed by static hold ≥ 30f |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Speed Curve | Input breakpoints [0,0.15,0.88,1] -> Output [0,0.055,0.9,1] | Without a fast middle section, it lacks a "travel feel"; a completely uniform speed feels like a cheap PPT |
| Pop-Up Timing | Pops up 6f before the camera reaches the tick, reverse-calculated via camXAt | Popping up upon arrival means the audience has already missed it; too early feels like a spoiler |
| Tick Density | 3–5 major ticks + several minor tick dots | Minor ticks serve as reference points for the sense of speed; deleting them kills the speed sensation |
| Hard Brake Push-In | 1 -> 1.28 / 10f | Without a push-in, a hard brake is just "stopping"; the push-in makes it "arrival" |

## Known Pitfalls
- The demo was tuned and approved using grayscale/placeholder footage—parameters are starting points for tuning, not final combat-ready specs;
  first-time deployment requires verification against real footage.
- When the middle sprint becomes so fast that the cards blur, apply CameraMotionBlur (covers fast segment only, see #8 precedent).
- Budget static hold after the hard brake upfront: the demo's first version only had 25f (below standard), so the hard brake frame had to be moved earlier.
  —When arranging the timeline, reserve ≥ 30f for the final segment first, then work backward to map the travel.
- Each pop-up card is an information unit: in practice, display real version highlight screenshots or a single headline;
  sweep speed must ensure at least the last two cards are readable (same origin as Q6).
- Audio: A subtle tick sound for each card pop-up, and an impact sound for the hard brake (same origin as S2).

## Reference Implementation
reference-implementations/data/timeline-pan/
(TimelineTravel.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
