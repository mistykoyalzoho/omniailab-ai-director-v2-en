---
name: omniailab-motion-tension-camera-moves
description: Four expressive camera moves: bullet-time orbits a frozen moment; dutch-roll tilts the horizon; slow-push builds pressure; pull-back creates isolation. The camera conveys feeling.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Expressive camera moves

Applicable to: The language of movement of emotional nodes (shock/correction/backlog/conclusion); complementary to the "big movements of dazzling skills" of spatial decomposition of movement - these four movements are small but have strong emotions.
Duration: single type 4 – 5s; total of the whole film ≤ 2 type (each ≤ 1 times)
Energy: A high / B medium / C low voltage rise / D low voltage

## Intent
The three spatial decomposition camera movements are the high-gloss dazzling skills of "taking the page as a physical 3D"; these four movements are opposite——
The action itself is restrained, and all the energy is in the emotional semantics: A said "This moment is worth stopping to watch."
(The elements in motion are frozen, and the camera moves around for inspection); B said "The problem has been solved and the world has been righted."
(The uncomfortable feeling of hanging at an angle rolls back horizontally on the beat); C says "something is going to happen" (slow to
Unconsciously pushing closer to the accumulated tension, and releasing it through hard cutting at the top); D said "the only thing left in the end"
(After pulling back, the surrounding areas are extinguished layer by layer, and a single point is hung to wrap up the entire film). Each of the four formulas occupies an emotional grid.
It is a direct term for "what should the audience feel in this section" during the storyboarding stage.

## Choose among four variants
| Variant | Method | Use cases |
|----|------|------|
| A bullet-time-freeze-orbit freeze surround| The chart freezes halfway through its growth. The camera moves around the hovering UI plane rotateY and scans 55 °. Then it returns, and the time resumes and continues to grow.| The crowning moment of the Core data/ chart; the "stop-watch" bar|
| B dutch-roll-to-level Bevel rolling| The whole frame of the pain point segment - 10 ° The oblique angle is hanging (stack micro drift), the solution is to roll back to the level with a single overshoot.| Pain point → flipping rhythm of the plan; corrective semantics|
| C slow-push-in slow push compression| 4s uniformly accelerates and approaches 1.00 → 1.14 + gradually deepens the vignetting, and hard-cuts the bright field without transition at the tension vertex| Big numbers/accumulation before declaration; dark → bright chapter breaking point|
| D pull-back-isolation pull away and isolate| Pull back from the luminous main card, the brother cards are turned off at staggered distances, the background is dark, and the lone card hangs in the center of the dark background| The ending wraps up; the curtain call of "The whole film is just for this one number"|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A dual clock| For content animation`effFrame = f<F1 ? f : f<F2 ? F1 : F1+(f-F2)` Driver, the camera uses the real f driver| Mingmen: During the freeze period, the content must be completely still visible to the naked eye, but the camera is moving - two clocks, each taking care of its own business|
| A surround| perspective 1600 next rotateY 0 → 55 °→ 0 (two segments inOut cubic, vertex hover ~ 10f) + scale 1 → 1.12 → 1| 55 ° is the lower limit of "looking around to the side"; > 70 ° The panel becomes a piece of paper.|
| B inclined| rotate - 10 ° + ± 0.8 ° long period sinusoidal drift + 2px longitudinal drift; scale 1.15 anti-exposure| Drift is the living feeling of "uncomfortable hanging", and a purely static oblique angle is read as a composition error.|
| B rolled back| 14f ease-out overshoots 0 to + 1.2 ° → 10f recovers 0 (single overshoot does not oscillate); scale synchronizes 1.15 → 1.08| Overshoot means "righting hand strength"; oscillation more than twice is read as a spring toy|
| C push closer| `scale [0,120f]→[1.00,1.14] Easing.in(quad)` + Vignetting opacity 0 → 0.5 Same curve| The acceleration curve is the main body - the constant speed push is read as normal zoom; the amplitude > 1.2 becomes a normal push lens|
| C hard cut| Vertex frame zero transition cuts directly to the next scene; dark scene A → bright scene B, the contrast should be large| A cut is the release; adding any transition is equivalent to fully drawing the bow and then slowly releasing it.|
| D pull back| scale 2.2 → 0.62 / 110f Easing.out(cubic), origin lock main card center| The main card of the former 20f still fills the screen. There is no need to add hold for the close-up at the beginning.|
| D off| Brother cards are sorted by hypot distance, one 8f from frame 30, opacity → 0 + brightness → 0.3 within 16f; background 60 – 110f sinks into # 141414| Extinguishing from near to far = "The world collapses outward"; extinguishing out of sequence is read as a malfunction|
| D Halo| Main card double layer white box-shadow 60 – 100f fade in| The halo is the visual testimony of "it's the only one left", and it is only established in sync with the dark black|
| ending| Completely still after completing the four movements ≥ 30f| R1; D is the full stop of the film, and the stillness is enough 40f+|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The C style "not detectable in the first 2 seconds" is the design intention and not a defect - for ruling/acceptance, watch the full playback and extract the frame
  diff Minimal changes in the front segment are normal (confirmed)
- A and speed-ramp-freeze/ming-zhong-fan-kui are both time controls. Do not use the same lens together.
  (Frame remap fights with each other); A's freeze is "stop for you to see" + camera movement, speed-ramp's
  Freeze is "stop and mark" - choose semantics rather than similarity
- The B type bevel only presses the "pain point" section - the normal bevel in the whole film is MV language, which is read in the product film as the lens is not steady
- The bright scene after C-style hard cutting must be complete and readable (it takes over all the backlog of attention);
  Cutting into another bedding section equals white energy accumulation.
- D type play ends with a group photo release followed by a fight (one close and one play), choose one from the two

## Reference implementation
reference-implementations/camera/emotional-camera-moves/
 (BulletTimeFreezeOrbit.tsx / DutchRollToLevel.tsx / PullBackIsolation.tsx / SlowPushIn.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
