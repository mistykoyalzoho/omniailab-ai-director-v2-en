---
name: omniailab-motion-white-flash-logo-simplify-cut
description: A flowing, liquid-gradient wordmark blooms into a white flash; a flat version resolves on white and holds. One flash transforms dimensional texture into a flat graphic.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# White-flash logo simplification

Suitable for: ending brand paragraphs (gorgeous interpretation → clean makeup); transition shots when the mood switches from showing off skills to officially announcing
Duration: Approximately 3.6s (108f@30fps; Standing streamer 0 – 1.2s · Whitening 1.2 – 1.5s · Flat frame 1.7 – 2.7s)
Energy: Medium to high (a pulsating accent, with static fields before and after)

## Intent
First make it gorgeous (six-color liquid gradient literally flows and soft light sweeps), and then use a white flash to "purify" it into a flat three-color wordmark - what the audience reads is "the performance is over, this is its official image." Dimensionality reduction is rhetoric: cutting from perceptual texture to rational identification.

## Core animation
- Liquid layer: six-color gradient`background-size:320%`, `backgroundPosition = t*100%` The whole process flows slowly; a piece of 220 × 120 radial soft light (blur 6px + screen mixed) moves horizontally with t ± 30px for highlight sweep
- Whiten t=0.34 – 0.42 (inQuad speeds up) and the white layer is fully covered; give the liquid layer one in the same window`sin(π)` Pulse: blur 0 → 5px + brightness 1 → 2.2 - a frame of "overexposure burn-through"
- After the white layer rushes in**keep going**, the second half is all white background
- Flat word mark t=0.48 – 0.74 fade in + scale 0.96 → 1 (outCubic), the word color is a three-segment linear gradient (`GRAD_A/B/C` Constant, replaceable by project)
- The soft light layer goes out simultaneously with whitening (`1-flashK`), does not remain on the white background

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| whiten window| 0.34–0.42(inQuad) | Conversion 0.29s@3.6s - Whitening must be "fast forward and slow but not backward"; using outQuad will make it appear that the white light is floating in.|
| overexposure pulse| blur 5px + brightness × 2.2, sin envelope| If you cut off the pulse, it will be washed out like pure editing; > 8px blur The liquid characters are completely blurred, but you can't tell "it's burning"|
| flat entry| 0.48–0.74, scale 0.96→1 | The white screen silence with the whiteout interval 0.06 is the breathing position; it is too short and the audience has no time to "clear the screen"|
| Liquid flow rate| backgroundPosition t*100% | When dur is stretched, the flow rate automatically slows down. Only when the static period reaches 1s or above can the flow feel be readable.|
| Font size| Liquid 62px / Flat 58px| The flat version with a slightly smaller size is a hint of "settling and closing"; the same number will be read as changing the skin but not the person.|
| gradient constant| `GRAD_A/B/C`(Block top definition)| Change to the three colors of the project brand to complete the collection; the six colors of the liquid layer are generally retained (it is a "performance" not a brand)|

## Known pitfalls
- The white layer is "maintained after rushing in", instead of flashing back to black - the background color of the second half is white. If the next shot is a dark scene, another transition needs to be made, or the white background at the end of this card can be reused for a straight cut.
- `WORDMARK` The constant is a placeholder word mark (5 letters). When changing to a longer word, you need to synchronize the abbreviation and letter-spacing, and both layers (liquid/flat) must be changed.
- Whitening with SFX is a required option (impact/whoosh-bright type). Silent white flashing is read as material frame loss.
- It is expected that the soft light layer of mix-blend-mode:screen is not visible on a white background. Do not adjust it after whitening.

## Reference implementation
reference-implementations/transition/white-flash-collapse-outro/
 (WhiteFlashLogoSimplifyCut.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
