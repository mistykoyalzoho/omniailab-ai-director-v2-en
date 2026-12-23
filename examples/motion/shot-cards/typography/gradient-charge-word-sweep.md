---
name: omniailab-motion-gradient-word-sweep
description: Keywords in a black-background tagline are rapidly swept from left to right by a gradient colored light for "charging" — wavefront character glow is strongest and decays backward, fine magenta lightning connects between characters once filled, and the whole word maintains a steady-state bloom breathing.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Gradient Charge Word Sweep

Applicable to: Charging a single verb/selling point word in a tagline (Supercharged/faster/AI...); text sequences during energy climax moments; slogan frames in black-background brand films
Duration: Sweep charging ~15–20f (needs to be fast) + steady-state lightning breathing 1–2s; total segment 2.5–3.5s
Energy: High (single-word punchpoint, surrounding elements should yield)

## Intent
Only the keywords are "energized" within a full sentence of white text: a gradient colored light sweeps rapidly across the characters from left to right,
like energy injection — brightest at the moment of the sweep (wavefront wake), then decaying to a steady state;
after filling, fine connecting lightning bolts jump between characters, and the word maintains a glowing breath. Three key principles:
**Fast** (sweep charge 15–20f, slower reads like a progress bar), **Wavefront Brightest** (the newly lit characters have the strongest effect, without this gradient it's just a static gradient crop), **Restrained Glow**
(AE-style multi-layer bloom but don't let it blur into a mess; lightning must be fine and sparse as mere accents).

## Motion Core
- Gradient Fill: Keywords use dual-layer text (white/gradient color), the color layer is revealed by a mask progressing from left to right; the slanted mask edge is slightly blurred (~8% of word width)
- Wavefront Wake Brightening: An enhancement band of ~34% word width following the mask's leading edge, with glow strongest at the wavefront and decaying backward; fades out to steady state ~10f after filling completes
- Glow: 4 layers of bloom (ambient soft light + mid-halo + near-core + bright core), steady-state opacity at the 0.55–0.72 tier (actual test: 0.75–0.95 tier was reviewed as "bloom sense a bit too strong")
- Lightning: Fine connecting lightning between characters after filling, triple-stroke magenta series (outer halo 6 / middle 2.4 / bright core 1.4), mulberry32 seed randomized position flickering, sparse and sporadic (not a continuous electric arc)
- Prohibition: No trailing light points/starlight accompanying the filling process (actual test ruling: following white light points read as cheap decoration, deleted)

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Sweep Charge Duration | 15–20f | Original footage "very fast"; >28f reads as a progress bar |
| Wavefront Brightening Band | ~34% word width, wavefront brightest decaying backward | No gradient = static gradient; band too wide = whole word lights up together without "injection" feel |
| Steady-state Bloom | 4 layers opacity 0.55/0.55/0.62/0.72 | 0.75+ tier reviewed as too strong; glow layers <3 reads as solid color |
| Lightning Stroke Width | Outer 6 / Mid 2.4 / Core 1.4 @1080p | Doubling it gets reviewed as "thick"; color leans magenta (magenta 216,60,190 series) |
| Lightning Frequency | Sparse and sporadic (≤2 instances on screen simultaneously, interval >8f) | High frequency reads as arc glitch; test demo is still slightly denser than original footage |

## Known Pitfalls
- Demo was calibrated and approved on grayscale/placeholder footage — parameters are starting points for calibration, not final production settings; first real-world deployment must be verified against actual footage
- Three ruling precedents (consolidated user verbatim feedback): ① No trailing light points during filling; ② Lightning must be magenta + fine; ③ Bloom should err on the weak side rather than strong, wavefront gradient compensates for the impact
- Division of labor with text-sync-to-voice/flash-slam-headline: Those are for rhythm/slamming text; this card is for the energy semantics of word "charging", and the word must be a selling point within the sentence
- Main text outside keywords remains pure white and static — if the whole sentence moves, there is no "only it is energized" drama

## Reference Implementation
reference-implementations/typography/gradient-charge-word-sweep/
(GradientWordSweep.tsx)
Original footage source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
