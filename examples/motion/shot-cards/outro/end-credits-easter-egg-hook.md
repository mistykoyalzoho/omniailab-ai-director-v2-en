---
name: omniailab-motion-edit-hook-moves
description: logo-sting-button post-credits hook—after the ending logo freezes, abruptly insert a 12f easter egg before fading out, trailer button ending
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Post-Credits Easter Egg Hook

Applicable to: Ending wrap-up (≤1 time per film)
Duration: ~5s
Energy: Low → Instant Medium → Low

## Intent
The library's audiovisual clip managers handle "what happens on screen"; this pattern handles **the rhetoric of the timeline itself**—
The finality backtrack: Fade to black → logo fades in and freezes (audience thinks it's over) → sudden 12f UI close-up
Easter egg hard-cut insertion → cut back to the logo to wrap up, trailer button ending, leaving the final hook.
Playing with the audience's expectation that "it's already over."

## Pattern Selection
| Pattern | Approach | Applicable To |
|----|------|------|
| B logo-sting-button | Fade to black 6f → logo entrance 10f (opacity+scale 0.96→1) → freeze 30f → easter egg 12f hard-cut insertion → cut back to logo true freeze ≥60f | Ending; one more punch after the feature wraps up |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|------|--------|----------|
| Easter Egg Duration | 12f scale, containing a tick dot that only lights up on frames 4–5 (2f, conditional mounting) | Longer than 20f and it stops being a "blink" and becomes a shot |
| Easter Egg Composition | Panel translate + scale(2.4) close-up of the button row, with the translation amount pushing the sidebar completely off-screen | Revealing remnants of the old composition in the easter egg reads as a cut error |
| Pixel-level Consistency | Logo segment interpolate fully clamped to final value; logo before and after the easter egg share the same rendering branch | A 1px jump when hard-cutting back to the logo reads as jitter |
| Editing Method | Full hard-cut branch rendering (frame range returns different subtrees), no cross dissolves | Rhythm relies on cuts, not fades; any dissolve drains the momentum |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder footage—parameters are starting points for tuning, not final production specs; initial deployment requires verification with real footage
- ≤1 time per film and strictly at the end—using a button ending in the middle turns into a glitch; the audience will think the film is broken
- The easter egg content must be a new close-up never seen in the film—reusing an old shot reads as an editing mistake, not a hook; this is critical

## Reference Implementation
reference-implementations/outro/end-credits-easter-egg-hook/
(LogoStingButton.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
