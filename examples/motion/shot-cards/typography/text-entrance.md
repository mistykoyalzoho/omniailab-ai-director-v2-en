---
name: omniailab-motion-type-entrance-moves
description: Two style variants for title text entrance: scramble-decode (answers growing out of noise) and letter-drop-physics (gravity drop, bounce, and snap into place). Choose one based on tone.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Text Entrance

Applicable to: Main title / chapter title card entrances; mutually exclusive with Flip-Dot Title (mechanical flip) and Self-Writing Document (typewriter) within the same category.
Duration: 4–5s per style (including hold and static ending; action segment A ~66f / B ~106f).
Energy: Medium-high (Style A leans toward rational momentum, Style B leans toward physical playfulness).

## Intent
The title entrance library already features the typewriter (calm, document-like feel) and the flip-dot screen (mechanical ritualistic feel). These two styles fill out two other personalities: Style A has a terminal hacker feel—characters start as a high-speed noise field, "decoding" and locking in one by one from left to right, allowing the audience to watch the answer grow out of the garbled text, making it suitable for confident product reveals in tech; Style B has a physical comedy feel—characters drop from the sky, slam into the ground, bounce, wobble to a stop, and on the final beat, snap uniformly back into alignment, making it suitable for light-toned icebreakers. Use no more than 2 out of the 4 title entrance styles per film (P4).

## Style Selection
| Style | Approach | Applicable To |
|-------|----------|---------------|
| A Scramble-Decode | All characters cycle rapidly through garbled text on hold, then lock into true characters one by one from left to right. Upon locking, they flash in inverted colors for 2f, while the bottom progress bar advances synchronously. | Tech/developer products; rational momentum of "answers surfacing". |
| B Letter-Drop-Physics | Characters drop from the top with staggered timings, gravitational acceleration + twice-damped bounces + landing with a tilt and settling, with all characters neatly righting themselves on the final beat. | Light-toned openings; title icebreaker with a "living" feel. |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Scramble Phase | 0–20f, all characters cycle through a random character every 2f (character set A–F/0–9/#$%&), text color G.mid. | Must use a monospace font + fixed 1ch slot width; proportional fonts will cause the entire line to jitter on every cycle. |
| A Decoding Rhythm | The $i$-th character locks into the true character at frame $20 + i \times 6$, turning dark; for the first 2f after locking, it flashes in inverted colors (dark background, white text). | 6f/character is the lower limit for "individually legible"; upper limit is 10f, any slower reads as lagging. |
| A Pseudo-Random | `CHARSET[floor(h(i*101+floor(f/2)*7+13)*len)]`, where $h = \sin$ hash. | Strictly prohibit `Math.random`—the jitter must be frame-deterministic, otherwise the render will not be reproducible. |
| B Drop | The $i$-th character starts dropping at frame $10 + i \times 5$; $y = -\text{DROP} + \text{DROP} \cdot (t/24)^2$ (gravity) $\to 4u(1-u)$ parabolic bounce 30% $\to$ second bounce 9%. | A bounce damping ratio of 30%/9% is the sweet spot for "elastic without being chaotic"; three bounces or more reads like jelly. |
| B Tilt | Upon landing, instantly rotate to seed hash $\pm 6^\circ$ and hold. | The tilt angle is half the "physical feel"; landing completely straight reads like a standard translation entrance. |
| B Snap-to-Grid Beat | After all characters have settled (e.g., frame 110), over 6f ease-out, collectively rotate $\to 0$ + scale $1.06 \to 1$. | Collective alignment is the period—staggered alignment breaks up the ritualistic feel of "coming to attention". |
| Ending | True stillness for $\ge 20f$ after both styles complete their actions. | R1: During the static period, all properties are locked (including B's tilt angle after zeroing out). |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not battle-tested final specifications. First-time deployments must be verified against real assets.
- Style A relies heavily on sound design: locking in with a "tick" sound synced frame-by-frame to each character (sound-design §4.5) doubles the decoding feel; the same applies to the landing thud in Style B. Both styles still work without sound, but lose half their impact.
- In Style A, avoid mixing character sets with glyphs that look too similar to the true characters (such as consecutive jumps between O and 0)—the audience will misjudge them as locked.
- Style B does not feature true collisions between characters (the demo uses independent trajectories for each character)—spacing them out is sufficient; wanting "mutual bouncing distortions" requires pre-baked trajectories, which has high cost and low yield.
- There are already four title entrance categories (the two styles in this card + flip-dot title + self-writing document), limit to $\le 2$ types per film, and both naturally draw high attention—do not fight for the spotlight in the same frame as other high-energy entrances.

## Reference Implementation
reference-implementations/typography/text-entrance/
(LetterDropPhysics.tsx / ScrambleDecode.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
