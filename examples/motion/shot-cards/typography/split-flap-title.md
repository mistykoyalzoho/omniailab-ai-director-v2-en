---
name: omniailab-motion-split-flap-title
description: Airport split-flap display title - Mechanical split-flap cells with top and bottom halves per character, flipping through 2 garbled states with a click to land on the target character, cascading left-to-right into a wave
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Split-Flap Display Title

Applicable: opening/main chapter titles; countdowns, release dates, data broadcast copywriting; beats that require a "mechanical proclamation" feel
Duration: Approx. 4.7s (140f: ≥20f static establishment of garbled text + cascading flips + ≥15f hold/static settle)
Energy: Medium (continuous mechanical motion, not an instantaneous impact)

## Intent
The third style of the Typography trio: Debossing (paper card) is the "whisper" of ink falling on paper, Typewriter (document self-writing) is the "narrative" of a document being written by someone, and the split-flap is the "broadcast" of a station's main display board—carrying a mechanical proclamation tone. Contexts for choosing the split-flap: Countdown/departure feel (version releases, deadlines), data broadcast feel (metric reveals), or wanting to give the title a layer of retro mechanical texture. It is naturally a monospace dark-background grid, read within the library's paper-and-ink aesthetic as "a mechanical display screen placed on paper"—the contrasting color block itself is the focal point, and the background product footage is darkened and desaturated to yield the stage to it.

## Motion Core
- Each character has a dark-background split-flap cell (top and bottom halves with overflow hidden + center hinge line), with the character sequence fixed to 2 garbled states → 1 garbled state → target character (initial state garbled, establishment segment visible)
- Single flip 5f two-stage: First half old character top leaf rotateX 0→-90 drops (Easing.in gravity feel + brightness darkens to 0.55), second half new character bottom leaf 90→0 snaps down (re-brightens)
- Each cell flips 3 times; character-to-character stagger 4f, cascading left-to-right into a wave
- Landing click: Whole cell 6px downward sink and rebound (sink → overshoot -1.5px → return to zero)
- Timing/Rhythm: Beginning ≥20f whole row of garbled text static establishment, ending ≥15f static resolution after all stop
- Garbled text uses seed sinusoidal hash (`sin(i·127.3)·43758` take decimal part), `Math.random` strictly forbidden

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Single Flip | 5f, p follows Easing.in(quad); <0.5 old char top leaf 0→-90 drops, ≥0.5 new char bottom leaf 90→0 snaps down | Easing.in is the source of the gravity feel—dropping faster and faster feels like mechanical leaves; linear speed reads as a fake electronic screen flip |
| Flip Count | 3 times per cell (2 garbled intermediate states + 1 landing) | Less than 2 times fails to read the "searching" process; more than 4 times drags the pace and garbled text steals the spotlight |
| Cascade | Stagger 4f left-to-right; 10 characters sweep the wave peak in about 36f | 4f is the sweet spot for the wave feel—too dense and the whole row flips together with no wave, too sparse and the tail characters wait too long |
| Landing Click | Local 15→22f after landing: translateY 0→6→-1.5→0, Easing.out(quad) | 6px is the perceptible lower limit (4px is imperceptible in test cases); this exact motion provides the visual mass of the "click", removing it leaves only sliding |
| Light & Shadow | Dropping leaf brightness 1→0.55, snapping leaf 0.55→1 | The brightness difference is the source of the 3D feel of the leaves "turning past the hinge", more readily perceived by the human eye than rotateX itself |
| Split-Flap Cell | 118×156, perspective 420, corner radius 10, center hinge line 4px #141412 | The hinge line covers the rotation axis from breaking the illusion; too large a perspective makes leaf perspective distortion exaggerated |
| Color & Font | Cell bg #262624 / text #f4f4f2, Helvetica 800 100px; space takes 52px, cell gap 12 | Dark background and light text is the ID card of a split-flap display; monospace grid layout, do not use proportional fonts to cram cells |
| Rhythm | Establishment 0–21f static → 22f cascade begins → static ≥15f after full stop | The establishment segment lets the audience recognize first that "this is a split-flap display", starting to flip immediately reads as a glitch flicker |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not finalized combat baselines; initial combat deployment must re-verify with real assets
- Heavy audio dependency: The mechanical flapping sound of each cell landing is half the effect, combat deployment must include it—cascade landings naturally form a rhythm point sequence, starting with `assets/sfx/ui/switch-click-quick.mp3` or `sfx/mech/gear-lock-metallic.mp3` (closer to mechanical split-flaps), `sfx/text/typewriter-hit-single.mp3` can also be used; matching discipline see `sound-design.md` (same elements share same sound, Foley matches action length, rapid-fire alternates dual samples to prevent machine gun feel)
- Sink rebound of 6px is the perceptible lower limit: If the naked eye cannot perceive it, increase the amplitude according to the perceptibility test case, do not tweak the curve without adjusting the amplitude
- Split-flap text ≤ 1 time per film: The mechanical proclamation tone is too aggressive, repetition devalues it (P4 technique deduplication spirit); when mixed in the same film with debossing/typewriter, reserve it for the heaviest headline

## Reference Implementation
reference-implementations/typography/split-flap-title/
(SplitFlapFlip.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
