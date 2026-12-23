---
name: omniailab-motion-pill-slot-cycle
description: Mid-sentence slot rotation — The sentence stem is locked firmly in place, while the trailing pill badge acts like a slot machine rolling one step every ~0.7s (the old one accelerates and fades out upwards, the new one slides in from below with blur). After cycling through N functional words, it resolves into a complete closing sentence.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Trailing Word Slot Rotation

Applicable to: The most elegant solution for "feature enumeration" style copywriting (faster than sequential lists, more semantic than garbled text decoding); a single-sentence selling point + paragraphs with multiple verb phrases.
Duration: Entrance 12f + per beat 21f × word count + resolution 14f + hold; 6 words takes ~5.8s (demo 175f).
Energy: Medium (steady metronome, no peak).

## Intent
Listing six features normally requires six lines, sequential fade-ins for six beats, and occupies the entire screen. Slot rotation cramps them into **a single slot within one sentence**: the stem "One AI tool to ___" is the promise, each pill rolling through the slot is evidence, and finally the pill flies away as "do it all." locks into place — evidence listed, conclusion sealed. The structure naturally possesses three acts: Promise → Enumeration → Resolution. The critical success factor is that the sentence stem remains **completely motionless**: the audience's eyes stay glued to the slot the entire time; if the stem wobbles, the feeling of enumeration breaks apart.

## Motion Core
- The sentence stem is absolutely positioned and anchored to the left — **do not use flexbox for centering**. Variations in pill width will cause the sentence stem to reflow (a lesson learned the hard way in early iterations, now a precedent).
- 21f per beat (~0.7s), with the first 8f completing the transition and the remaining 13f resting — the resting phase gives the audience time to read the words; a beat without enough reading time is equivalent to no transition at all.
- Entrance: translateY 120→0 + blur 14→4→0, Easing.out(cubic);
  Departure: translateY 0→-130 + blur 0→10, Easing.in(cubic) for an accelerating fly-out
  — newly arriving elements decelerate to a stop, while old ones accelerate away; the sense of direction is "flipping pages upwards."
- Use an invisible placeholder pill (visibility hidden) within the slot to maintain the width, while the old and new pills are stacked with absolute positioning — the slot width adapts naturally to the current word without shaking.
- Resolution beat: the final pill flies upwards (7f ease-in), and "do it all." enters from 90px below with Easing.back(1.4) overshoot to lock into position — the only overshoot in the entire piece, reserved exclusively for the conclusion.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Beat Length | 21f/word, 5–7 words | <16f makes phrases unreadable; >28f loses the metronome feel; 8+ words causes the audience to start counting |
| Transition Window | First 8f of the beat | Lengthening to 12f+ keeps the old and new on screen together too long, read as two pills fighting |
| Flight Distance | Entrance +120 / Departure -130px | <80px reads as an in-place glitch swap; asymmetric entrance and departure (departure slightly further) makes the exit more decisive |
| Motion Blur | Entrance 14→0 / Departure 0→10px blur | Removing blur makes the transition read as a hard snap; >20px blurs intermediate frames into a solid color block |
| Resolution Overshoot | Easing.back(1.4), 14f | >2 makes the conclusion's landing look cartoonish; no overshoot leaves the conclusion and the enumeration lacking hierarchical contrast |
| Closing Hold | Full sentence rest ≥45f | This sentence is the purpose of the entire segment; not holding it makes the enumeration pointless |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points rather than final production baselines; initial live production must verify against real assets.
- Division of labor with Odometer Scroll / Card-Flip Screen Title: those two cards handle character/digit-level mechanical scrolling (without semantics), whereas this card handles whole-word pill rotation embedded in live sentences — only use this card when copy follows a "sentence stem + verb phrase" structure; do not force it onto pure numbers or pure title words.
- Division of labor with Typewriter: the typewriter "constructs sentences character by character," while this card "swaps parts after the sentence is built" — they can coexist in the same piece, but do not use them back-to-back on the same copy line.
- Division of labor with Audio-Synced Text: that effect has existing text change properties based on the audio track (without changing content), whereas this card changes content — when binding to an audio track, simply align this card's beats to the drum hits; do not stack text pulse effects on top.
- Pill phrase lengths should be similar (demo longest: "Draft an agenda") — length variations >2x cause the slot width to jump too aggressively, making the sentence center of gravity swing left and right.
- Resolution sentence and sentence stem font size and weight must match completely (demo uses 96px/800 for both) — if "do it all." is larger than the stem, it reads as a new title rather than a sentence completion.

## Reference Implementation
reference-implementations/typography/sentence-end-word-slot-rotation/
(PillSlotCycle.tsx)
Original source footage: notion-ai 4.5–8.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
