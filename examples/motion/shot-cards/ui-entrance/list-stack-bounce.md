---
name: omniailab-motion-list-stack-press
description: List cards fly up from the bottom of the screen one by one to stack up, each landing compresses and bounces the whole stack, and the counter steps synchronously.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# List Stack Press

Applicable to: Feed/radar/inbox shots where "new items arrive every day"; emphasizes a continuously accumulating asset list.
Duration: Approx. 3s (18–88f)
Energy: Medium

## Intent
"Stack with weight": Each new card lands, pressing down the already settled stack and springing back—the audience reads from the physical feedback that "these are solidly accumulated items." The counter stepping in sync locks in the sense of quantity.

## Core Motion
- **Anticipation (borrowing Disney's Principle 2)**: Before the first card ascends, give a paragraph-level anticipation—the counter lights up, resets, or slightly scales from `(0.96) -> 1` 4–6 frames before the first card, drawing the eye to the stacking area before letting the first card enter. Done only once at the paragraph level, not added per card.
- Cards ascend from the bottom of the screen, alternating with slight tilts before straightening out, stacking up one by one at equidistant beats.
- Upon arrival, each card presses the whole stack down by 6px with an 8f spring-back (`stackPress` impulse—i.e., Principle 5 follow-through: the kinetic energy of the new card is transferred to the whole stack and then dampened/dissipated; this touch is the source of the "weight").
- After landing, follow up sequentially by drag hierarchy (Principle 5): card body stops first -> whole stack springs back -> highlight bar grows out next (lagging 2–4 frames)—these three occurring in the same frame read as a texture switch.
- A final glaze light sweep passes across the entire stack.
- The screen-space `DigitRoll` counter rolls one step per landed card; the camera follows the stack downwards.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Beats | `CUES=[18,30,42,54,66]` (12f equidistant), each flies for 22f, `bezier(0.45,0.05,0.25,1.12)` with overshoot at the end | Few cards (5) can be equidistant; large batch entrances require progressive acceleration (compare with `deck-deal` R2) |
| Entrance | Ascend from 600px below, alternate ±2° tilt to straight, scale 1.06→1 | Alternating tilt breaks symmetry; same-direction tilt reads as copy-paste |
| Stack Pressure | When the next card arrives, the whole stack is pressed down by 6px with an 8f spring-back (pulse `[cue, cue+4, cue+8] -> [0, 6, 0]`) | This is the key touch for "weight"; removing it turns the stack into a simple layout |
| Shadows | Airborne `0 32px 64px`, settled `0 2px 8px` | Shadows converge with height, sharing the same language as `deck-deal`/`spotlight` |
| Linked Highlight | After landing, lagging 2–4f at 72% height, growing out an accent color base (amber in template) at 40% width (7f length + 5f fade); the last card is only ~12f away from the cut point, requiring beat compression | Highlights are secondary actions (Principles 5/8): follow through after the primary action (landing press-bounce) without competing for the same frame; the final element's beats must be compressed according to the remaining frame budget and cannot copy the preceding ones |
| Glaze Sweep | 420px wide, `rotate 14°`, `mixBlendMode overlay`, frame `82 -> 96` sweeps from −700 to 2600 | The light sweep happens only once per shot across the entire stack, not per card (Q4) |
| Counter (`digit-roll` technique) | Continuous odometer position `pos`: each card landing moves `pos` down +1 slot along the digit strip, single slot rolls over in 8f, `bezier(0.25, 0.8, 0.25, 1)`; scroll amount = `pos * lineH` continuously scrolling down along a dual 0-9 strip | Counter and landing out of sync instantly breaks the illusion; **single slot scrolling must be shorter than card-to-card interval (12f) and the final slot must finish rolling before the shot ends**—writing it with `count` as key to remount and re-roll causes it to roll 22f from 0 every time, meaning under a 12f beat the previous one never finishes rolling and the final frame stops at 4 (PR #40 precedent); dual-strip splicing + `overflow hidden` + `tabular-nums` (without `tabular`, it will jitter horizontally) |
| Camera | `zoom 1.35 -> 0.9` 5-key follow-down with the stack | Orthographic viewpoint (see known pitfalls), camera only moves vertically |

## Audio
Do not give each landing a long sound effect; pin the counter settling with `click-camera` (pinned at f648 in the template), and paragraph entry with `transition-soft` (f623). If adding pops per card, refer to S2's three methods to prevent machine-gun sound.

## Known Pitfalls
- Stack/list information shots must be head-on/orthographic (Q6)—during overall stylistic tilting, this shot was once individually rolled back to head-on; stylized camera angles must be verified shot by shot rather than applied globally.
- Per-card glint light sweeps were rejected twice (Q4); highlights should use static accent color background bars, leaving dynamism to the press-bounce.
- Shares the same action vocabulary as `history-list-stack` (documented in card end section)—the same technique should only star once per film (P4); when used in both places, one must be downgraded to a supporting role.
- Anticipation/drag-hierarchy parameters are borrowed from Disney's 12 Principles (extracted version built into the `pixel2motion` skill), not user precedent—they are default suggestions, not mandates; when conflicting with precedents, precedents take priority.
- Anticipation amplitude must exceed the visual threshold (`deck-deal` precedent 2026-07-09: small amplitudes are completely imperceptible to users, amplified 12x to pass)—self-check after rendering: "can you see the wind-up without stepping frame-by-frame?"

## Reference Implementation
`reference-implementations/ui-entrance/list-stack-bounce/ListStackPress.tsx` (originally `project/src/demo/live/ScenePapers.tsx`)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
