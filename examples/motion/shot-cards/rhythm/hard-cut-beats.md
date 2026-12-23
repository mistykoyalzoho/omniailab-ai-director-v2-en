---
name: omniailab-motion-beat-cut-moves
description: Two hard-cut rhythms: progressively halved cut intervals create an accelerating approach; three white flashes punctuate a sequence of held frames.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hard-cut rhythms

Applicable to: Highlight/sprint segments that turn "cut" into a drumbeat; A-style trailer-style acceleration and approach, B-style award-winning continuous shooting ceremony
Duration: A full process ~ 4.3s (create 49f + five consecutive cuts + freeze frame hold 35f); B full process ~ 4.3s (live material 30f + three flashes + hold 60f)
Energy: High

## Intent
The rhythm vocabulary in the library always only cares about the speed of "one movement" (speed-ramp is the same take
change speed) and "how long to stop after settling" (R is a breathing case), there is no word management**Cutting point between multiple mirrors
How to arrange**. This card makes up for this: hard cutting without any transition, the cut point interval itself is the music score——
Decreasing intervals are read as accelerated approach (A), and three equidistant flashes are read as shutter continuous shooting (B). Not related to R
Conflict: Stop after the R tube is settled. The cutting point of the jammed tube is arranged. After the string cutting is completed, the sufficient amount of hold must be connected.
Breathe back. Note that this is a deliberate exception - the tempo preference jurisprudence is a one-way "slow down", hard cut
The harder you cut the skewers, the longer the finished hold will be than usual.

## Choose between two variants
| Variant | Method | Use cases |
|----|------|------|
| A beat-cut-accelerando Progressive hard cutting of skewers| For six views, press 16 → 12 → 8 → 6 → 4f. The interval is halved and the full screen hard cut is accelerated. The last knife suddenly freezes and returns to the main screen. Gently push to close it.| The sense of approaching sprint: trailer-style charging, functional combos to rush to the conclusion|
| B paparazzi-flash Continuous Flash Freeze| Three white flashes, each with different cuts of the same material (panorama → card close-up → digital close-up), the aftertaste of the shutter settles, and the third flash stops at digital closing| The sense of ceremony at the highlight moment: continuous shooting of awards and the coronation of key numbers|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A cut point frame| 0/49/65/77/85/91/95 (create 49f, interval 16 → 12 → 8 → 6 → 4f)| The interval is shortened according to the "law of halving", and arithmetic contraction cannot read acceleration; the final interval < 4f cannot be followed by the naked eye.|
| A view pool| 6 pieces = two pieces FakeDashboard × scale 1/1.8/2.6 + focus point, transformOrigin nail the focus and then move it to the center| The views must be different compositions of the same product (semantically continuous), six unrelated pictures are read as failures|
| A frame cut shutter feeling| Cut frame 1f brightness 1.05 + stack 6% opacity white layer| It only lights up when cutting the frame, it is a "click" and not a flash; no matter how thick it is, it will steal the B-style activity.|
| A close at the end| Freeze and return to the main screen hold 35f, scale 1 → 1.06 ease-out Slowly push 20f and then freeze| An abrupt end is the end of this style - no more cuts are allowed after the last knife|
| B triple flash cut point| 30/52/70 (interval 22f → 18f gradually tightens), 30f before flash, slow push "live material" to set off the freeze frame after flash| The scene before the flash must be alive. The dead material in the entire film cannot be read as "freeze" in three flashes.|
| B white flash layer| Each flash opacity 0.95 → 0 goes 4f ease-out attenuation; flash frame ± 2px seed hash full screen jitter| 0.95 only has the explosive point of the flash at the beginning; attenuation > 6f changes to soft light transition and loses the shutter feeling.|
| B shutter aftertaste| Cut to view scale 1.03 → 1 Go 6f ease-out Fall back + − 16px Settlement back to zero| The aftertaste is "I was photographed shaking a bit"; after removing the three flashes, it reads as a slide turning page.|
| B three cuts| Same Footage for scale/transformOrigin: 1.0 Panorama / 2.3 Card / 4.0 Digital| The layers of approximation have a narrative direction; the disorder (close-up → panorama → close-up) is read as a wrong cut|
| B Final closing| Digital close-up after the third flash hold 60f Still| Three flashes is a heavy hit, hold should be given more than twice the usual amount|

## Known pitfalls
- **demo passed the adjustment on grayscale/placeholder material - the parameters are the starting point for adjustment and are not finalized for actual use.
  The first production must be tested with real materials**
- Both styles are**Strong dependence on sound**Technique: The cut point must be nailed to the beat of the audio track, and every cut
  tick (A)/Shutter click (B), the silent version only leaves the screen jumping around; the frame moves
  sound-design.md § 4.5 is relative to the starting point of shot, and does not pin the absolute frame
- A style six views should be "different compositions of the same product" rather than six irrelevant pictures - the audience must be speeding up
  Always recognize who this is; don't use this style for cross-product/cross-scenario materials
- Cut and skewer the entire film ≤ 1 times (P4 restraint principle): This is the loudest shot in the whole film, and it appears for the second time
  It was a waste the first time
- The rhythm preference precedent is one-way "slowing down", and this card is a deliberate exception - the cut hold (A 35f /
  B 60f ) is the bottom line, not a suggestion, it's better to have more than less
- Real hard cut = frame drop interval rendering corresponding view, without any transition frame; add 2f crossover by sliding
  If you fade it, it won't be a hard cut, and the rhythm will be blurred immediately.

## Reference implementation
reference-implementations/rhythm/hard-cut-beats/
 (BeatCutAccelerando.tsx / PaparazziFlash.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
