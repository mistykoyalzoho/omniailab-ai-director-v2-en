---
name: omniailab-motion-list-reveal
description: vertical menu 6 Item button 0.09 intervals in sequence scale Find a seat, outBack Slight overshoot settled, At the same time, the entire list container moves linearly upward. 32px: Event-by-item entry and overall drift are two unrelated movements.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Find the menu item by item

Use cases: Navigation/sidebar/Admission to the settings panel; any"The interface grows on its own"of UI paragraph, It is also suitable as a low-energy base for narration.
Duration: approx. 3.6s(108f@30fps)
Energy: Low(steady beat, No peak; Relying on drift to keep the picture alive)

## Intent
Fade in list items one by one is the easiest type of animation to make rigidly.: Stop after each move, The picture is completely still between the two items.
The solution to this card is to add a layer of slow drift to the container that has nothing to do with entry-by-item entry.: locally in"Find a seat", The whole is"Breathe".
The audience can read each item clearly, At the same time, not a single frame of the picture is nailed from beginning to end..

## Core motion design
- Two-layer motion completely decoupled: container `list.style.transform = translateY(lerp(t, 16, -16))` Only take the whole picture t,
  It's a linear drift throughout the film.; Eat each item yourself `seg(...)` local window, Do not participate in each other's calculations
- Admission one by one: `seg(t, 0.06+i*0.09, +0.24, E.outBack)`, stagger 0.09(approx. 10f)than regular
  UI stagger One gear slower: This is"Read to the end"interval, No"roll out quickly"interval
- The position-finding action is scale Dominate: `scale(0.78 + p*0.22)` Match `translateY(14→0)`, The displacement is only 14px,
  What the audience perceives is"From childhood to maturity",instead of"Fly up from below"
- `E.outBack` overshoot scale briefly crossed 1(approx. 1.002 soft overshoot): small amount, The function is to
  The frame that falls starts from"stop"become"buckle"
- Transparency `min(1, p*2.2)`: The itinerary reaches 45% It's fully realized, Avoid translucent list items and background card colors
  (`#161a26` + 1px `#262c40` stroke)Mud together

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Number of items | 6(Dashboard...Sign out) | last window 0.51→0.75, Leave the tail 0.25 Leave it to the audience to finish; >8 Item must be pressed stagger, Otherwise, the last item will be the last one. |
| stagger | 0.09/item(≈10f) | 10f Yes"Read item by item"; pressed to 0.04 spread out once(Another way), pull to 0.15 The above beats will break up |
| Single itinerary | window 0.24(≈26f) | stroke ratio stagger long 2.6 times → Three adjacent items are moving at the same time, The queue is continuous; If the two are equal, it will become a hard connection one by one. |
| start scale | 0.78 | 0.78 Yes"Already recognized as an entry"scale; <0.5 Read as pop from zero, and pop Class method obfuscation |
| starting displacement | 14px | The displacement must be much smaller than the row height(9px gap + approx. 33px Xiang Gao), Otherwise, interspersed between items |
| overshoot | `E.outBack` | The overshoot here is so small that it is almost unreadable.; Change spring or enlarge back coefficient, 6 Continuous dithering of items will make them look cheap |
| container drift | `lerp(t, 16, -16)`, Fully linear | total displacement 32px spread on 3.6s on(approx. 0.3px/f): Just in"Feel the picture alive"and"It can be seen that it is moving"between; >60px will be comparable in magnitude to the item-by-item displacement, Two layers of movement blended into one thing |
| transparency slope | `min(1, p*2.2)` | 2.2 Decide how soon to become real; down to 1 You'll see the translucent items overlaid on the background, Especially dirty in dark themes |

## Known pitfalls
- Container drift is linear and continues throughout, t=1 stop at -16px instead of 0: This animation**The last frame does not return to position**.
  To loop or align position with next shot, You have to replace drift with `seg(t, 0, 1, ...)` convergence curve outside,
  Or add a reverse slow-down at the end
- Changes in the number of items must be recalculated stagger: Last starting point `0.06+(n-1)*0.09`, 10 The starting point of item time has arrived 0.87, itinerary
  Be t=1 Truncate, The last item will never come in
- Copywriting is not set `white-space:nowrap`, Container width is hardcoded 240px: Chinese or longer English labels will wrap,
  When the height of the row changes, the rhythm of the entire column becomes chaotic.
- Drift direction(up)with item-by-item displacement direction(14px→0, also upward)Same direction.this is intentional(Overlay updates in the same direction
  Shun), But the magnitude of both must be maintained 2 More than twice the difference, Otherwise read as"Float upward together"rather than two layers
- The icon is hue Color circle gradient square placeholder(6 hue distinction items), The implementation should be replaced with real icons; Entry background color
  `#161a26` Dark theme, In light-colored interface, the stroke and shadow must be readjusted.

## Reference implementation
reference-implementations/ui-entrance/menu-items-find-place/
(ListReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
