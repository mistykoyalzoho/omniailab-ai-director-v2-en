---
name: omniailab-motion-trailer-grammar-moves
description: Three trailer structures: trailer-bumper opens with a rapid-cut hook, card-footage-cadence alternates title cards and footage, and smash-cut enters a scene abruptly.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Trailer grammar

Applicable to: the three structural moments of a trailer: how to hook the opening (A), how to have a conversation in the middle (B), and how to end the climax (C); the combination of the three forms is the skeleton of a trailer
Duration: A ~ 4.7s / B ~ 5s / C ~ 4.5s
Energy: A high / B medium / C high

## Intent
Each rhythm card in the library has a pipe section: beat-cut pipe cut point arrangement, montage-rhythm pipe section breathing,
rhythm-interrupt tube interruption. This card tube**Structural moments of the trailer**——Not someone
How the camera moves depends on how the three joints of the entire film are connected: A is the opening hook - 0.9 seconds plug before the main film
The three most eye-catching shots are quickly cut + a silent shot in black and then the opening, the "preview" of the trailer; B is the middle section
Dialogue - UI The camera and the black background phrase card are shot and cut alternately, and the pictures and text are all in the wrong place.
The structure of the third act; C is the end of the climax - the screen is full of momentum and the climax is cut into a neat and still frame.
Panoramic silence, noisy→dead silence. The combination of the three forms is the skeleton of a trailer.

## Choose among three variants
| Variant | Method | Use cases |
|----|------|------|
| A trailer-bumper | Each of the three lenses 9f equal length hard cut (0/9/18), each lens internal scale 1 → 1.04 nudge to keep alive; 27 – 33f pure black silence, 33f title 16f fade in + 44px out-cubic nudge| The hook before the main film opens; cold open|
| B card-footage-cadence | Seven-segment conditional mounting segmentation (14/22/34/42/52/62 cut point): UI segment with micro-movement (slow push/cutting transverse movement), word card segment with black background and white characters 1.05 → 1 settled micro| Dialogue between picture and text in the middle section; three selling points in a row|
| C smash-cut | Easing.in(quad) of the roaring section: the background is pushed closer 1 → 1.55 + rotate 1.8 °, 5 Zhang Feika accelerates at the wrong peak and rushes towards the face + speed gate blur; 42f is a still panorama with a hard cut without animation attributes| The climactic end of the film|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A speed cut| Three lenses of equal length 9f, zero transition; lens 3 uses origin 58%/40% to zoom in 2.2x face close-up| The sense of rhythm depends on equal length; the three-shot composition must be obviously different|
| A tweet| Inside each mirror scale 1 → 1.04 linear| Three consecutive still frames read as a slideshow - Mingmen|
| A black field| 27 – 33f pure black # 000 empty div, 6f| Putting anything in the black field will ruin the "silent beat"|
| B alternate| UI segment 12f level ↔ character card 8f level hard cutting, conditional mounting segment = natural zero transition| The length of the paragraph is variable, but the sense of "taking the shot" must be read.|
| B character card| The white text on the black background is centered, and 1.05 → 1 out-cubic 5f is completed, and the rest is silent| The stillness of the character card ↔ UI and the movement of the paragraphs, the texture contrast is the rhythm|
| C cut point| 42f completes all contrast in one frame; 3f momentum is still accelerating before cutting| Never slow down to meet the critical point - Mingmen|
| C blur| Flying card blur = 1+4p (p ∝ instantaneous speed), the background is constant 1.5px against the foreground| Speed gating: Be confused only when it is fast, not all the time|
| ending| A stationary 91f / B 45f / C 93f (≥ 40f )| C dead segment directly return no animation subtree, frame function level is really still|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- A The black field must be pure black and nothing (drop-blackout is the same family as the precedent) - the black field is a breather,
  Not another word card
- The division of labor between B and flash-slam-headline/beat-cut word card segments: those are the words performing
  (The words themselves are the protagonists), this is a dialogue between words and paintings (shooting each other) - don't mix them
- C The dead silence section is absolutely still, the music stops suddenly in the same frame - strong dependence on sound, the silent version of smash cut
  Only half is left (sound-design § 4.5); A three consecutive cuts, each cut has a sound, and the black field is completely silenced
- The difference between C and drop-blackout-slam: it is the black field charging and then exploding (static→explosion),
  This is the moment when the explosion is completed (explosion → stillness) - the direction is opposite, don't connect in the wrong position

## Reference implementation
reference-implementations/rhythm/trailer-grammar/
 (CardFootageCadence.tsx / SmashCut.tsx / TrailerBumper.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
