---
name: omniailab-motion-transition-hidden-cut
description: Three hidden-cut transitions: foreground occlusion, collision reveal, and warm light leak. Hide the hard cut within 1-3 frames of maximum occlusion, impact, or brightness.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hidden-cut transitions

Applicable: When the connection between the two shots requires a "seamless scene change" or a "ceremonial screen opening" (technique card, and six-type selection of the same layer as the shot transitions)
Duration: n/a (technique card; see the parameter table for the number of frames occupied by various types, and draw it from the budget of adjacent shots)
Energy: n/a (skill card, does not occupy energy slot)

## Intent
Crossover lens A type flash-cut sibling: flash-cut Cover hard cuts with a layer of white flash,
These three styles have replaced three "eyesores" - the swept foreground card (A), the collision impact frame (B),
The light leak that climbed to the top (C). The common principle is that magic misdirection: the audience's eyes are attracted by large movements/bright lights
The hard cut was completed in the 1-3 frame that was sucked away. When I came back to my senses, the scene had changed and "no scissors were visible" throughout the process.
flash-cut is the most basic one; if you want a sense of direction, choose A, if you want a sense of ritual, choose B, and if you want temperature, choose C.

## Choose among three variants
| Variant | Method | Applicable transitions |
|----|------|----------|
| A invisible-cut Foreground occlusion invisible cut| A super-frame card is swept across the face with heavy motion blur, covering the entire screen with the blocked in-frame background A → B. The card flies out and the audience thinks it is the same shot.| A page where you want to change the scene completely without leaving a trace→Page; the main model of the fake "Yiyi take"|
| B versus-slam Collision screen opening| The left and right halves of the screen with beveled edges accelerate and collide from outside the frame. The impact frame flashes white + shakes the screen + stamps VS. The cutting point is the impact itself.| Comparison/matching semantic opening screen or chapter header (old and new solutions, dual products, before/after)|
| C light-leak-burn Warm color light leakage| Three groups of warm soft light swept diagonally along the diagonal. The light peak swallowed about 70% of the old page and then cut the new page hard. When the light faded, the new page was already in place.| I want a warm/filmy chapter transition; softer than white flash, with direction and warmth.|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A Sweep| Card 1600x1000 then scale(1.6), x from - 2200 → 2600 total 14f, bezier(0.3,0,0.7,1); the tangent point is at the sweep midpoint to fully cover the frame (demo inside f47)| The midpoint must be covered - 280..2280 fills the 1920 frame; both ends are completely out of the picture|
| A Muzzy feeling| All inclusive`<CameraMotionBlur shutterAngle={300} samples={12}>` + Card itself blur(8px) / skewX(-v·0.018°) + 4 layer manual afterimage (opacity 0.35 → 0.07, blur 14px, interval 0.55f)| Three layers of paste create a "whispering sound"; relying only on CameraMotionBlur paste is not enough to cover the window|
| A push with wind| Background ± 40px: Before cutting, A is dragged to the sweeping direction (ease-in), and after cutting, B stabilizes from the opposite side 13f (ease-out)| Selling the illusion of "the same mirror was blown away by the wind" is half the credit for the sense of tracelessness|
| B Bias seam geometry| clip-path polygon The bevel edge is about 78 ° (seam top x=1075 → seam bottom x=845); the two halves of the screen are offset from ± 1200px to ease-in(cubic) 10f in place| ease-in accelerates to give a "smashing" feeling; the vertical seam is read as PPT split screen|
| B impact three-piece set| Impact frames are sent simultaneously: white flash 0.9 → 0 total 3f + whole machine shake 12px · e ^(− t/1.6 ) about 5f closed + VS block scale 1.6 → 1 back(2.6) overshoot 6f Press out| The three items must start in the same frame, and they will disperse if they are staggered by one frame; the amplitude of the screen shake must exceed the threshold of the naked eye (perceptibility case)|
| C optical layer| 3 group radial gradient (# f6c878/ # e8a44a/ # d98a2b, diameter 1500/1950/2400px, blur 90px, mixBlendMode screen) along the upper right → lower left sweep about 70f| The light group is offset and arranged trailing along the sweeping direction to avoid the perfectly concentric "flashlight feeling"|
| C light intensity envelope| ease-in climb 27f (charge) → peak frame hidden cut → ease-out convergence 43f (residual temperature); peak stack 8% full screen warm mask + near white hot core (opacity=intensity ²)| Slow climb and fast convergence will be read as fault flashes; the thermal core only burns out near the peak|
| C dilute| Page filter at peak: contrast down 45%, brightness up 35%| This is the source of the "burn-through" feeling - the light is just stacked but not diluted, it reads as a sticker.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The C formula is the first light effect method to be put into storage after the Q4 light effect case was unblocked - strictly abiding by the three constraints of Q4:
  Single-point use (one piece at a time, no mass distribution), normal speed playback and self-test only count if it looks good,
  Light effect service cut-off point rather than decoration; mixing with flash-cut on the same film counts as two light effect hidden cuts
- The A-type cover must be fully covered: 1600x1000 cards in demo require scale(1.6) to be fully covered
  1920 frame - after changing the material size, first check frame by frame whether the tangent frame exposes the background edge.
  Expose a seam and wear the whole magic trick
- B type VS block semantics are only suitable for "contrast/confrontation" content - when there is no confrontation relationship between the two parties
  Don't use it as a general transition; remove VS and leave only the collision, it will degenerate into a diagonal seam wipe, and the semantic requirements will be reduced.
- Transitions are not superimposed (the rules are the same as camera handover): only one type is used for each seam;
  These three types are selected on the same layer as the six types, and the same type of joints on the same piece can be used in both flash-cut and C types.
- In the storyboard stage, mark each seam (written into the "Key Motion Effect" column), and the frame budget is divided from adjacent shots (R3)

## Reference implementation
reference-implementations/transition/hidden-cut-transition/
 (InvisibleCut.tsx / LightLeakBurn.tsx / VersusSlam.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
