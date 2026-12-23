---
name: omniailab-motion-montage-rhythm-moves
description: Three montage rhythms: drop-blackout-slam builds through black into an impact; wright-triple-cut delivers three percussive close-ups; domino-cascade triggers a chain of entrances.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Montage rhythm

Applicable to: Sequence-level rhythm design: accumulating burst (A), process sketch (B), opening chain (C); complementary to the hard cut beat (cut point arrangement) - these three styles manage the "breathing shape of the paragraph"
Duration: A 4.3s / B 4.3s / C 5s
Energy: High

## Intent
Hard-cut rhythm. Regardless of how to arrange the intervals between cutting points, these three styles help create a larger rhythmic narrative:
A is "Silence is accumulating power" - drop The previous beat was completely black and silent, and the whole beat was held until it was loud enough to explode.
(EDM performance blackout convention), used for the second before the climax of the whole film; B is the "three consecutive processes"
——Three super close-up clicks (click/toggle/flip), and the third sound throws back to the panorama
The result is bright, Edgar Wright formula cuts "operation is very simple" into muscle memory; C is "momentum transfer"
——When the title hits the ground, it shakes up the card, and when the card hits the ground, it hits the sidebar. The entrance of each element is determined by the previous one.
Triggered by impact, the Rube Goldberg formula turns the entry of one page of content into a chain reaction.

## Choose among three variants
| Variant | Method | Use cases |
|----|------|------|
| A drop-blackout-slam Black field charge| During normal playback, one frame cuts to pure black and dead silence 12f, and then the main visual screen shakes + a bright ring hits| The only shot before the climax of the whole film; the appearance of the release slogan/big characters|
| B wright-triple-cut Three consecutive close-ups| Three 10f super close-ups and hard cuts (each "quiet 4- moving 3- quiet 3"), the third sound throws back the panoramic bright result| "Operation process" sketch: three-step setup, one-click completion of narrative|
| C domino-cascade chain entry| The title falls → the shock wave bounces up the card column → the last card hits the sidebar and enters the field, and the direction of momentum is transferred step by step| A narrative version of the opening full-page entrance; replacing the straightforward step-by-step fade-in|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A foreshadowing| The previous scene has slight scale breathing 1.0 ↔ 1.02 + beats flashing every 12f| You must first let "the film play normally" be perceived, and then there will be a gap if it is blacked out|
| A black field| One frame straight cut to pure black (# 0c0c0c), 12f**completely nothing** | Mingmen: Putting anything (logo/ shimmer) in the black field will release pressure - dead silence is the accumulation of energy|
| A Explosion| Main vision scale 1.35 → 1.0 (5f out cubic) + 10px shake screen exp(-t/2.5) 12f dry + bright ring 80 → 900px 16f dissipate| Three things exploded in the same frame; the screen shook t ≥ 14 and was forced to zero to remain still.|
| B close-up structure| Each 10f: static 4f + action 3f + static 3f; action p < 0.5 binary value jump is guaranteed to be simple| The action 3f is the physical duration of "click"; stretching it to 6f is a normal interactive animation|
| B Unified composition| Three close-ups with the same sense of magnification, with the subject in the center of the screen| The composition jumps around and is read as three pieces of material that are pieced together, and the rhythm is scattered.|
| B throw back| 6f whip (Easing.poly(5) out) + 2 layer fault frame copy (opacity 0.35/0.18) simulation blur| The "result" of the swing back to the falling point must be brightened and flooded - the answer of three consecutive clicks must be lit.|
| C Momentum Chain| Each level startFrame = impact frame of the previous level; the initial velocity direction inherits the previous impact direction| Mingmen: vertical smash → vertical bomb → (the end card is crooked 3 ° gives the horizontal direction) → horizontal slide, if the direction has no source, the "chain" is read as a coincidence|
| C impact vibration| 4f attenuation sequence [A,- 0.6A, 0.3A,- 0.12A, 0], two amplitude 10/6px decreases| Decreasing amplitude represents energy loss; two shocks of equal amplitude are read as repeated playback|
| C card bounce| In order, 5f each bomb 60px parabola 12f| The 40px/3f interval cannot be read clearly at normal speed (this batch of real rendering is overcoded)|
| ending| After A explodes ≥ 50f / B After throwing back ≥ 45f / C After the whole chain settles ≥ 50f is really still| All three moves are heavy punches, hold is given twice as much as usual (same as beat-cut B case)|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- A style full film ≤ 1 times and must be dubbed. design: The audio in the same frame of the black scene is also muted, and the audio in the same frame explodes with sonic boom.
  (sound-design § 4.5) - The silent version of the black scene reads as the player is stuck at the 12 frame
- The screen shake and hit feedback of A, the vibration of C and the internal vibration of domino all belong to the shake screen family.
  The same lens can only have one source
- B style three close-ups 10f/ fast rhythm is the design intention (verified to be readable), but the close-up content is replaced by
  If the operation after the real UI is complicated (not a single glance), pull it to 12 – 14f
- B style throwback and shot transitions E style mirror throwback has the same technical roots - B's whip is an in-lens finisher
  It's not a transition, don't follow B with E (continuous throws are read as dizzy)
- C The chain can be up to three levels (title → card → sidebar); audiences above level four cannot follow the causal chain.
  Later entries will degenerate back to ordinary staggered timing.

## Reference implementation
reference-implementations/rhythm/montage-rhythm/
 (DominoCascade.tsx / DropBlackoutSlam.tsx / WrightTripleCut.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
