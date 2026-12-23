---
name: omniailab-motion-logo-shrink-wordmark-lockup
description: A large neon-cut ring rapidly converges into a small central solid white O with overshoot braking; the icon shifts left, letters slide in individually to complete the lockup, and an accent-color tagline closes
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Wordmark Convergence Lockup

Use cases: final brand presentation, concentrating full-frame graphic energy into a standard icon+wordmark+tagline lockup
Duration: about 4.4s (132f@30fps; convergence 0.1–1.2s · clearance 1.5–2.1s · letters 2–2.7s · tagline 3.2–3.7s)
Energy: Medium (impactful convergence within an otherwise measured settling rhythm)

## Intent
The closing stamp: a full-frame neon ring collapses into a small icon, heals its cuts, and becomes pure white (performance state to standard state), then assembles a proper brand lockup: icon shifts aside, wordmark enters, tagline closes. The audience sees the brand settle into its final identity through motion.

## Core Motion Design
- Main convergence curve: scale 5.4→1 (t=0.02–0.28, inOutCubic), adding `sin(π)*0.06` overshoot braking over t=0.26–0.37: expand 6% at arrival, then settle to convey an abrupt stop with inertia
- Healing, color change, and convergence share t=0.10–0.28: neon glow fades out, stroke switches from #dfe9ff to #fff after halfway, and a solid white O fades in; finish the three-layer crossfade during shrinkage so the settled logo is clean white
- At t=0.34–0.47 the entire icon moves left via translateX(−68px) (inOutCubic), clearing space right of center for the wordmark
- Five letters enter with `0.46 + i*0.035` stagger: opacity 0→1 + translateX 8px→0, each lasting 0.10 with outCubic
- Tagline (accent color `ACCENT`, 13px with wide tracking) fades in as one line at t=0.72–0.84, not letter by letter; keep it subordinate to the wordmark

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Convergence scale | scale 5.4→1 | Initial scale determines how far the image contracts; <3 lacks impact, >7 makes the opening blurred and out of frame |
| Braking overshoot | +6%, sine envelope 0.26–0.37 | Removing it creates a hard freeze; >10% looks gelatinous |
| Healing window | 0.10–0.28 (synchronized with convergence) | Finish healing before arrival; changing color after settling looks unprepared |
| Leftward clearance | −68px, 0.34–0.47 | Almost seamless with the first letter at 0.46; a wider gap feels like waiting |
| Letter stagger | 0.035/letter, each lasting 0.10 | 5 letters total about 0.28; for longer names, calculate `(0.7-0.46)/n` to finish before 0.7 |
| Tagline entrance | Whole-line fade at 0.72–0.84 | Deliberately not per-letter: tagline is a footnote, not the hero; set `ACCENT` to the project color |

## Known Pitfalls
- `WORDMARK` (5 letters) and tagline `BUILD. SHIP. REPEAT.` (20 characters) are placeholders; letter stagger depends on brand-name length, and the tagline should retain a similar character count to avoid overflow or excessive spacing
- The icon is an SVG ring with two arc cuts (an abstract geometric mark); when substituting a real logo, retain separate performance and standard states: one effect layer (glow/color), one clean layer, crossfaded by the same heal curve
- The −68px leftward shift is coupled to wordmark width (row positioned at `50%-40px`); adjust both when letter count changes to keep the complete lockup centered
- No loop reset is designed after the ending; use as the final outro shot. To loop, append a 1s still after t=1

## Reference Implementation
reference-implementations/outro/wordmark-lockup-resolve/
 (LogoShrinkWordmarkLockup.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
