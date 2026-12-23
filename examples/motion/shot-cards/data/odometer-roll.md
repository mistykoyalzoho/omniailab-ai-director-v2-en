---
name: omniailab-motion-odometer-digit-roll
description: Odometer digit roll billboard—Full-screen giant metric where each digit rolls vertically independently like a slot machine with motion blur, easing and locking sequentially from left to right, with a global darkening pulse the exact moment all lock.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Odometer Roll

Applicable to: Full-screen debut of a single trump card metric ("10x"/"99.98%" tier); division of labor with Hit Feedback Type B (damage number pop-up)—that is an element-level side dish, this is a full-screen-level main course.
Duration: Roll + sequential lock ~63f + pulse 8f + hold ≥45f, approx. 5s.
Energy: Medium-High

## Intent
The library's premier digital entrance has "score-slam" and "damage-number",
both of which are displacement-based. This card is **mechanical**: the numbers do not fly in, they are "calculated"—
each digit has an independent 0–9 roller spinning at high speed, decelerating, overshooting by half a grid, and clicking into place sequentially from left to right.
Standard syntax of Vercel Ship/Stripe Sessions metric sections. The rolling process comes with built-in suspense
(what number will it stop on?), and the sequential locking comes with its own rhythm (click, click, click, click), providing a full beat more anticipation than directly displaying the final value. Difference from VerticalTicker (backlog candidate):
It has a final value and stops sequentially, not an infinite scrolling wall.

## Motion Core
- Each digit features an overflow:hidden digit box + 0–9×2 vertical strip,
  `translateY = −(pos % 10) × line-height`, posAt(f, i) is a pure frame function.
- Digit i starts at 20+i×7f with a 16f Easing.out(cubic) deceleration to the target +0.5 lines
  **overshooting by half a grid**, then bouncing back over 6f to integer lock—the locking frame is the "click" for each digit.
- During the roll, each digit overlays 2 offset ghost copies (translateY ±line-height×0.5,
  opacity 0.25/0.12), gated by adjacent frame speed, and automatically removed upon locking—longitudinal motion blur
  is identical to Ghost Clones (countable trails, not a blur).
- Global locking frame: overall ink->#000->ink darkening pulse 8f + 1.035 micro-scale +
  fade-in of the bottom label bar—the period at the end of "total confirmation".
- Decimal points, %, and other non-numeric characters remain present throughout and do not roll.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Font Size/Font | 190px fw800 + fontVariantNumeric: tabular-nums | Non-monospaced digits jitter the whole line on every roll (same as Glitch Lock monospaced precedent). |
| Stagger | 20+i×7f start/stop, left to right | Stopping right-to-left reads as counting backward; stopping simultaneously loses the "clack-clack-clack". |
| Overshoot | +0.5 lines then bounce back over 6f | No overshoot reads as sliding to a stop, halving the mechanical feel. |
| Ghosting | 2 copies 0.25/0.12, speed-gated | 3+ copies blur into a single line at high speed (when line-height is smaller than card scene). |
| Final Pulse | Darkening + 1.035 scale 8f | Darkening only without scaling is imperceptible on 190px black text (rendered with extra weight). |
| Wrap-up | True rest ≥45f after pulse zeroes out | R1 |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not final production specs; initial deployment requires re-verification with real assets.
- Digits ≤6 (including before and after the decimal point)—each extra digit adds 7f of stagger; an 8-digit roll takes >2.5s,
  audiences won't wait; large numbers should use abbreviations (12.4M instead of 12,400,000).
- Can coexist in the same film with Hit Feedback B (damage numbers) but responsibilities must be clear: full-screen main course
  once (this card), card side dish multiple times (Type B)—having both full-screen means two main courses.
- The rolling numbers must be **the exact digits of the true value**—final value 99.98 rolls 9/9/9/8;
  mid-way random numbers will be caught by pause-generation fans as "fake rolling".
- Sound heavily relies on candidate positions: sequential lock "click" × N + final value confirmation low bass
  (sound-design §4.5); a muted version works but loses half the thrill.

## Reference Implementation
reference-implementations/data/odometer-roll/
(OdometerDigitRoll.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com)—Unauthorized copying, propagation, or secondary distribution is strictly prohibited.
