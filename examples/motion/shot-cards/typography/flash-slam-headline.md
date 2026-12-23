---
name: omniailab-motion-cel-flash-stomp
description: Solid background flash stomp typography—large words dropping beat by beat like tilted stamps filling the screen, with the background layer flickering between two solid colors for several frames the moment each word lands while the text remains rock-solid; anime finishing move title card UI translation
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Stomp Typography with Cel Flash

Applicable to: High-energy segments with slogans or triplets ("SHIP / FASTER / TODAY" style); rhythmic text card, complementary to Text Syncs to Sound (where text moves itself, while this features text stomp + background flash)
Duration: ~30f per word × number of words + ending ≥45f; ~4.8s for three words
Energy: High

## Intent
Stomp typography used alone only carries weight; solid background flashing (anime background flash—the background alternates colors when the finishing move name appears) used alone is just flashing. Welding them together makes the combination work: the landing frame where the word slams down is precisely the triggering frame for the background flash, featuring a **stable subject and a flashing background**—the audience stares at the text while the entire world trembles in their peripheral vision. The impact comes from the peripheral field of view rather than subject shaking. This is the exact opposite approach to screen shake: screen shakes move the subject, whereas this card shakes the world. Three words progress beat by beat, with the final word doubling the flash + a label bar wrapping up, cutting a single slogan into three stamping blows.

## Motion Design Core
- ~30f per word, hard cut with no transition; entrance 6f scale 1.18→0.98→1
  (Easing.out(poly(5)), 2% overshoot) + alternating rotation +2.5°/−2.5°/0°
  —The tilted angle is half of a "stamp," whereas all-zero angles read as a slideshow.
- **Layer separation between the background flash and the text is critical**: starting at the landing frame, the background color alternates between G.bg(#ececea) and deepened gray #cfcfca every 2f for a total of 6f, while the text remains independently on the upper layer, completely motionless
  —Flashing deepened gray on a white background rather than flashing white (precedent).
- Final word doubled: 8f flash + dark tone expanded to #c4c4c0 + bottom label bar fading in over 14f on the same frame
  —The final strike must be louder than the preceding two.
- Zero crossfade between words; frame-locked throughout.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Word Duration | ~30f/word, 3–4 words | <22f means words cannot be read; 5+ words reads as rap subtitles (use karaoke instead) |
| Stomp Drop | 6f scale 1.18→1 + 2% overshoot | Amplitude >1.3 causes the viewer to perceive a "shrink animation" before the "stomp" |
| Tilt Angle | ±2.5° alternating, final word returns to 0° | Continuously tilting in the same direction reads as a layout error |
| Background Flash | 2f alternating × 6f; final word 8f + contrast expansion | Flash >10f reads as background glitch; 1f alternation at 30fps fails to register color differences |
| Label Bar | Fades in over 14f starting on the exact frame the final word flash ends | Appearing before the final flash ends will cause it to be swallowed by the flash |
| Ending | True stillness ≥45f after the final word lands | R1; double-heavy hold |

## Known Pitfalls
- The demo was tuned and validated on grayscale/placeholder footage—parameters are tuning starting points, not finalized production specs; initial production runs must verify against real footage.
- **Heavy sound dependency**: Each word stomp requires a kick sound effect, and the background flash must align with the drum beats (sound-design §4.5)—a silent version reads like a fast-flipping PPT; this card is written specifically for musical segments.
- No content elements of any kind are allowed in the background flash layer (no logos or textures)—what flashes must be "air"; having objects flash turns it into a content glitch (same as the drop-blackout "black screen with nothing" precedent).
- Distinction from standalone background-cel-flash (keyword resident with background-only flash): the words in this card change while the beats progress; the resident version is its static subset and does not warrant a separate card.
- Shares the same energy tier and "cut + beat" nature as Hard Cut Rhythm A (progressive hard-cut chain); choose only one per film; maximum of ≤1 instance of this card per film (P4).
- Production brand color version: the two background flash colors must use brand color pairs (such as accent color × deep ink), and the contrast must be ≥ the gray difference of the demo's #ececea/#cfcfca, otherwise a white flash will fall flat.

## Reference Implementation
reference-implementations/typography/flash-slam-headline/
(CelFlashStomp.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com)—Unauthorized copying, propagation, or secondary distribution is strictly prohibited.
