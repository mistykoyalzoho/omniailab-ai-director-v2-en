---
name: omniailab-motion-collab-cursor-moves
description: Two styles of collaborative cursors acting as performers—dialogue-duet (dual-cursor dark-field dialogue duet: approach / orbit / lighting handover / scale into transition), and cast-ensemble (five-cursor extra atmosphere layer: staggered fly-in + sinusoidal drift + typing cameo + gathering around).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Collaborative Cursor Duet

Applicable to: Narrative segments with collaborative, multi-person, or handoff themes; Style A anchors pure UI-less narrative beats, while Style B populates canvas scenes with a "team presence" temperature.
Duration: Style A ~4.7s (140f) / Style B ~4.7s (140f)
Energy: Style A Medium (high narrative density) / Style B Low-Medium (atmosphere layer, can pad any duration)

## Intent
Cursors in the library have traditionally served as "operating tools" (input-triggered cursor-performance focuses on single-cursor click acting). This card elevates collaborative cursors with identity nameplates into true **actors**:
Style A uses two named cursors in a pure dark field with displacement choreography to tell a "design-to-development handoff" story—without a single UI element, the audience immediately understands the plot through the spatial relationship of the cursors as dialogue; Style B features five cursors entering in staggered waves and continuously drifting as atmospheric particles, creating a solid sense of "team presence," with one of them pausing to type (a cameo role). SVG cursors combined with nameplate chips cost very little while offering extremely high narrative density, serving as the most cost-effective visual validation for the "collaboration" theme.

## Style Selection
| Style | Approach | Applicable To |
|-------|----------|---------------|
| A dialogue-duet | Two named blue/green cursors: Bézier entry -> approach each other for dialogue (pulse breathing) -> upper/lower arc orbit exchange -> nameplates brightening/dimming for lighting handover -> green cursor easeIn scales up dozens of times into a giant arrow acting as a transition wipe | Dual-character handoff narratives (design -> development, you -> AI); requires a pure narrative breathing beat without UI |
| B cast-ensemble | 5 named color cursors fly in with staggered spring animations onto a grayscale canvas -> dual-frequency sinusoidal drift resident presence -> one types out a line using a typewriter effect on a sticky note -> all cursors easeInOut gather around in a crowd at the end | Canvas/whiteboard product overall atmosphere layers; background vitality indicating "others are present" outside of the main content |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| A Displacement | All three are Bézier curves: entry easeOut 24f / approach easeInOut 30f / orbit easeInOut 38f / throw-out easeIn 24f, zero linear | Straight lines + linear immediately read as "software moving an icon"; curves + easing convey "people moving" |
| A Orbit | Each of the two takes a semi-circular arc (upper arc 180°->360° vs lower arc 0°->180°), synchronously swapping left and right positions, R ≈ 270px | Identical arcs in the same direction create a collision feel; split upper/lower arcs body-language politeness ("yielding") |
| A Lighting Handover | Nameplate opacity 0.28 + 0.72 · lit, saturate 0.35 + 0.65 · lit, lit > 0.6 adds glow; handover completes mid-orbit at 70–84f easeInOut | One bright and one dim signifies "transfer of discourse power"; keeping both bright fails to convey primary/secondary roles |
| A Transition Scale | 100–134f easeIn, scale 2.8 -> 68 rushing toward the off-screen corner, nameplates fade out simultaneously | easeIn acceleration is key to the throw-out effect; the giant arrow acts as a foreground occlusion matching hidden cut point transition syntax |
| B Entry | 5 cursors staggered with delays of 0/5/9/13/17f, spring (damping 15); nameplate fades in + floats up 10px with a 12f delay | Nameplates appearing on the same frame as cursors read as stickers; fading in along with deceleration reads as "people arriving and introducing themselves" |
| B Drift | Dual-frequency sine superposition (0.055/0.021 rad/f, different phases per cursor), amplitude ±46/30px | Single-frequency sine reads like a pendulum; out-of-phase dual frequencies represent "random human hands" |
| B Typing Cameo | Linear typing from 60f post-settlement + cursor bar 8f cycle blink | Decorative typing can be 1f/character level; primary content interactive typing should return to typewriter rhythm |
| B Gathering | easeInOut to crowd-around position over 26f starting at 92f, drift amplitude attenuates to 25% and is retained | Drift cannot drop to zero after gathering—a completely static group of cursors reads as a system freeze |

## Known Pitfalls
- The demo was calibrated on grayscale/placeholder assets—parameters are starting points for tuning, not final production settings; initial production runs must verify against real assets.
- Nameplate color = identity code, must remain consistent throughout the film (blue = Designer stays blue); changing colors midway confuses the audience into thinking someone new entered.
- Style A is a dramatic "scene" within a segment, used ≤1 time (P4); Style B is an atmospheric layer that can persist throughout the entire film. If both styles coexist in the same film, Style A's two protagonists must emerge from Style B's extras (same names and colors), otherwise it reads as two separate groups of people.
- Style B drifting cursors must never cover primary content being read—the atmosphere layer must yield to the action, keeping the drift range out of main content safety zones.
- Division of labor with input triggers: input triggers represent cursors "operating UI" (clicks carry payloads), whereas this card's cursors "perform for you" (displacement is plot); return to that card when cursors need to click on things.
- Sound: Style A orbiting features a light whoosh, handover features a soft chime, and the scale-out throw features a heavy whoosh; Style B entries each produce an extremely light pop, the drift section is quiet, and the typing section features soft keyboard clicks.

## Reference Implementation
reference-implementations/interaction/collaborative-cursor-duet/
(CursorCastEnsemble.tsx / CursorDialogueDuet.tsx)
Original Source: A figma-devmode 0:16–0:20 / B figma-devmode 0:05 + miro-promo full video + pitch-app 82–90s typing cameo

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
