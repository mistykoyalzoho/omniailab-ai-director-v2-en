---
name: omniailab-motion-marker-underline-title
description: After the main title settles, a marker underline quickly draws from left to right beneath the keyword—variable stroke width, rough edges, slightly upward slant following italicized letterforms, hugging the baseline.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Marker Underline

Application: Emphasizing a single keyword in a title (new/free/AI...); handwritten/human brand tone; body text annotation-style emphasis.
Duration: Starts +4-8f after the title settles, drawing takes 8-12f, total 1-1.5s.
Energy: Low (a finishing touch that doesn't steal focus from the title).

## Intent
A handwritten marker stroke suddenly appears in a printed title, using textural contrast to pull a word out of the layout—like a person circling key points on a poster with a pen. There are three critical success factors: **Fast** (8-12f in one stroke; too slow and it reads as a loading bar), **Close** (hugging the baseline; too far and it reads as a divider rather than emphasis), and **Following letterform posture** (the underline for italicized words must tilt slightly upward from left to right—slanting the wrong way is the easiest mistake to make and instantly looks fake; see known pitfalls for judgment cases).

## Motion Core
- SVG path drawing (strokeDashoffset or clip window), 8-12f from left to right, ease-out micro-tail (fast start, slightly slow finish = hand pressure).
- Stroke shape: Variable width (widest in the middle), rough edges (slight noise perturbation/rough brush texture), slightly thinner at the start and end = stroke start and finish.
- Position: Hugging the baseline (bottom offset ≈ -0.1em), center axis slightly tilted upward to follow italic letterforms.
- Timing: Starts +4-8f after the title completely settles—the underline is "emphasis after reading the title"; moving simultaneously with the title steals focus.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|---|---|---|
| Underline Duration | 10f (rhythm measured from original footage; 14f version felt a bit slow when tested) | >14f reads as a progress bar; <6f makes stroke direction invisible |
| Baseline Distance | ≈-0.1em (trimmed from -40 to -20 @ 1080p to hug letterforms) | Too far reads as a divider; touching descenders creates a mess |
| Slant | Slight upward slant from left to right (follows italics) | **Drawing backward (high left, low right) looks instantly fake** — rework judgment case |
| Stroke Width | ~0.12em in the middle, ~0.6x at ends | Equal width reads as a machine line; difference >2x reads as calligraphy |
| Roughness | Slight edge noise | Too rough reads as a glitch; completely smooth reads as a CSS border |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are a tuning starting point, not final production specs; initial production deployment requires verification against real footage.
- Overlaps in domain with Outline Growing Circle Callout (intentionally separated into two cards): that one is for general SVG drawing (icons/illustrations/any line art); this card focuses specifically on **text-emphasized** marker texture (variable width + roughness + following letterform posture). Use that card for graphic strokes.
- Slant judgment case: v1 had a high-left, low-right slant caught during review—the underline slant must follow the letterform posture; upright text gets a subtle horizontal jitter.
- Residual gap: The original footage (notion-ai.mp4) has finer, more fragmented flying-white grain at the pen tip; finer brush noise can be added in actual production.

## Reference Implementation
reference-implementations/typography/marker-underline/
(MarkerUnderlineTitle.tsx)
Original footage source: notion-ai.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
