---
name: omniailab-motion-tear-streak-transitions
description: A glitch-displace transition: 16 horizontal strips misalign and jitter across a hard cut, creating a digital-fault effect while preserving the page as a whole.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Glitch-tear transition

Applicable to: High-energy page changing: digital failure/fracture semantics; strip-level tearing where page integrity is not broken and energy is fully charged
Duration: Preface ≥ 40f + tear 17 – 24f + ending ≥ 40f, about 4.5s (135 – 140f)
Energy: High

## Intent
This card tube**strip level tear**——The page is cut into horizontal strips and moves at high speed, but the content of each piece is complete.
This is a taste demarcation drawn by repeated rulings: the broken pieces are three consecutive transitions (doom-melt vertical bars falling,
pixel-dissolve blocks turn black, facade-block blocks fly and all are eliminated), and the stripes are used to pass the level. Chunks read "Page is corrupted" and stripes read "Page is in high speed".
"Movement" - the integrity is not broken, but the energy is full. Lateral tearing: the strips are misaligned and shaken left and right +
Light and dark ghosting, grayscale dimensionality reduction of digital glitches (RGB split changes light and dark double shadows).
System failure/transient jump semantics apply.

## Variant
| Variant | Method | Use cases |
|----|------|------|
| A glitch-displace | 16 horizontal strips (outer layer cropping + inner layer full page translateY alignment), each translateX is driven by the library label h(i*31+f*7) ± 70px jitter, superimposed light and dark misalignment ghost; 58f hard cutting in jitter attenuation B page jitter 4f return| Glitch/fracture semantics; violent page break before climax|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Jitter amplitude| ± 70px (spec plus code file), the bottom pad has a complete page to prevent the bottom seam from being exposed| Peak frame banding misalignment must be obvious to the naked eye - ± 12px level cannot read tearing|
| envelope| 45 – 48f out-cubic rise → platform → 56 – 62f linear dissipation| Impact case: Diffusion out-cubic, dissipation linear|
| ghosting| ± 12px double shadow of light and dark (brightness 0.45 / invert)| RGB separated grayscale dimensionality reduction; no ghosting, just dithering, not glitch|
| Take off the mask| 62f striping, ghosting, filter all conditions uninstall straight out B| opacity 0 does not count; filter residue destroys complete stillness|
| ending| 73f is really still (≥ 40f)| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- **Strips without fragments**——All subsequent similar techniques will be used to make strips: each horizontal strip is complete,
  Never break into cubes/bricks/independent falling objects (three consecutive no cases, see intention)
- For high-energy transitions, pay attention to the energy budget for films related to whip-pan/crash——
  High-energy transitions are crowded together and dilute each other
- Hard cuts are hidden in jitter attenuation (58f cut, 62f home) - cut points are exposed on still frames
  Just lost the cover of glitch

## Reference implementation
reference-implementations/transition/tear-transition/
 (GlitchDisplace.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
