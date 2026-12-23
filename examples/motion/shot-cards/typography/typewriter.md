---
name: omniailab-motion-typewriter-moves
description: Two styles of typewriter effects -- terminal-typewriter where executing a terminal command triggers an instant scene switch, and error-retype featuring a "change of mind" three-act drama of deleting a typo and retyping.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Typewriter

Applicable: Developer product openings (A), slogan / key selling point text cards (B); text entries with inherent temporality.
Duration: A ~5s / B ~5.5s
Energy: A Medium-High / B Medium-Low

## Intent
Typing is the only text entry method with inherent temporality -- the arrival of characters one by one creates its own rhythm, requiring no extra motion graphics. Style A uses typing as a **fuse**: a dark terminal window types out a command character by character with a blinking square cursor (square wave). On the Enter frame, the camera rapidly pushes in on the command line and hard cuts to the product interface. The command line acts as the detonator of the scene, a staple for developer products. Style B uses typing as a **monologue**: typing a mediocre phrase character by character ("just a dashboard") -> a pause for hesitation -> backspace to delete -> typing the selling point phrase faster ("your command center"). It is a three-act drama of hesitation, negation, and declaration, with all the acting residing in the three tiers of speed differences. The difference from scramble-decode: scrambled decoding is a machine guessing, while typing is a human speaking.

## Selection of the Two Styles
| Style | Approach | Application |
|----|------|------|
| A terminal-typewriter | Types commands at 2f/char, cursor blinks with `f%12<6` square wave; on the Enter frame, the entire scene rapidly zooms in 6f with scale 1->3.2 (origin locked to the center of the command line) + final 2f blur 10px, hard cut to dashboard 1.06->1 settling down. | Developer tool openings; CLI selling point products. |
| B error-retype | Types at 2f/char -> pauses 16f with cursor blinking twice -> deletes at 1.5f/char -> retypes at 1.5f/char without hesitation; cursor stays solid during typing and deleting, and blinks only during pauses. | "Change of mind" drama in slogan text cards; negation-style copywriting. |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Character Rhythm | `substring(0, floor((f-start)/step))`, frame-determined with no interpolation. | Any eased typing reads like a loading animation. |
| A Cursor | Square, `f%12<6` square wave. | Fading cursors look like a webpage, not a terminal. |
| A Fast Push-In | f58-64 scale 1->3.2 `Easing.in(cubic)`, origin pinned to the center of the command line text. | Magnitudes under 3x read like a jitter rather than "rushing in". |
| A Hard Cut | f64 conditional mount switch (terminal unmounted completely, blur removed accordingly), settling and stabilizing over 4f. | Cross dissolves destroy the fuse-explosion causality. |
| B Three-Tier Speeds | Type at 2f/char, delete at 1.5f, retype at 1.5f with zero hesitation. | The three-tier differences must be perceptible -- uniform speed reads like a bug rather than acting, a critical make-or-break point. |
| B Cursor Three States | Solid during typing/deleting = decisive; pauses for 4f half-cycle and blinks twice = hesitant; blinks twice after completion then conditionally removed. | The cursor is the actor's face; constant uniform blinking eliminates any sense of "hesitation". |
| B Typography | Fixed-width span per character (58px monospace), left-aligned anchor. | Variable-width fonts or measuring string width on the fly causes per-frame relayout jitter. |
| Ending | A static >=77f / B static >=50f. | A cursor remaining at 0.05 opacity ruins true stillness. |

## Known Pitfalls
- The demo was tuned and passed on grayscale / placeholder assets -- parameters are starting points for tuning, not final production specifications; the first live implementation must be verified against real assets.
- Strong sound dependency: keystroke sounds must align character by character, B backspace pitch should be lower (sound-design §4.5) -- a silent typewriter reduces to a mere subtitle machine.
- A's Enter fast push-in serves as the baton handover to crash-zoom: hard cut at the moment of highest momentum on the final frame of the push-in, and the new scene must not zoom in further after the cut (the baton is passed only once).
- B ≤1 time per film -- changing one's mind is a one-time dramatic turning point; changing it twice looks like stuttering.
- Monospace fonts or character-by-character spans must be used (pick one), otherwise the entire line will relayout as characters arrive, turning typing into a twitch.

## Reference Implementation
reference-implementations/typography/typewriter/
(TerminalTypewriter.tsx / TypewriterErrorRetype.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
