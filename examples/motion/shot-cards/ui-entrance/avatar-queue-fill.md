---
name: omniailab-motion-avatar-bracket-carousel
description: "Your ___ teammates" Fill in the blanks layout, The four-corner focus frame is fixed in the middle of the sentence., The avatar queue is vertical within the box spring rotate three times, Enter the frame to enlarge and make it clear, Out of frame, reduce the blur based on distance, Synchronous replacement of role tags, Switch the focus frame and breathe instantly 7%
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Avatar queue fill in the blanks

Use cases: "a location, Various roles"The ability enumeration; team/identity/Default/The core one-sentence shot of personality products
Duration: approx. 5.2s(156f@30fps)
Energy: Medium(Three equidistant switches form a stable metronome, Focus frame pulse is the only cosmetic action)

## Intent
"we have designers, customer service, analyst, writer"Listed in four rows is a list.crammed into a slot in a sentence,
It becomes a promise plus four proofs: The sentence does not move, Only the people in the tank are changing.The four-corner focus frame is the key to this technique
: It does not participate in rotation, But it nails the audience's eyes there 92×92 in the box, Therefore, it is read as four replacements
"same location"instead of"Four portraits floated by".

## Core motion design
- Position quantity `pos` It's three sections spring The accumulation of: `[0.24, 0.46, 0.68].forEach(s0 => pos +=
  seg(t, s0, s0+0.14, k => E.spring(k, 0.25)))`: Not an index jump, but a continuous quantity, So any
  You can always calculate how far each avatar is from the slot.
- Distance drives everything: `d = |k - pos|`, then `scale = max(0.5, 1-d*0.38)`,
  `opacity = max(0, 1-d*0.62)`, `blur = min(3, d*2.4)`, `translateY = (k-pos)*76`:
  Four attributes originate from one distance quantity, So enter the frame/Changes out of the frame are naturally synchronized, No need to schedule separate time
- The queue is absolutely positioned at `slot` of 0×0 stacked on anchor(`left:-29px, top:-29px` center oneself),
  Vertical displacement depends entirely on `(k-pos)*STEP`; The avatar outside the frame is still rendering, just by opacity and blur hide
- Admissions are another layer stacked on top of rotations: `el.style.opacity = op * seg(t, 0.02+k*0.03, 0.12+k*0.03)`
  : four presses 0.03 The wrong peak is at the opening 0.15 Create queue within, From now on this term will always be 1, Rotate full takeover
- Role tags are independent but shared `pos`: `opacity = max(0, 1-|k-pos|*2.2)`, Decay slope 2.2 Than
  avatar 0.62 much steeper: tag in 0.45 It disappears completely outside the grid distance., Two tabs will never appear on the same screen
- focus frame breathing: `breath = Σ sin(seg(t, s0, s0+0.1) * π)`, take `min(1, breath)` Riding behind 0.07
  Add to scale on; The sinusoidal envelope allows the pulse to peak in the middle of the switching action, Return to zero after walking

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| switch point | 0.24 / 0.46 / 0.68, interval 0.22(≈34f / 1.14s) | The interval is"Read a character"duration; <0.12 The audience has no time to read the label, >0.3 The metronome feeling disappears |
| Switch itinerary | window 0.14(≈22f), `E.spring(k, 0.25)` | Itinerary takes up intervals 64% → Resting time is approx. 12f; Damping 0.25 It is a clear rebound, Turning it down will cause it to vibrate twice and interfere with adjacent switching. |
| Step distance | STEP=76px(box 92px, avatar 58px) | The step distance must be larger than the diameter of the avatar, otherwise the two adjacent images will be undercut.; 76/92 This means that a corner of the framed avatar is still exposed, The existence of the queue is hinted at |
| scale falloff | `1 - d*0.38`, lower limit 0.5 | One space is reduced to 0.62; Increase the slope to make the frame clearer and more decisive, But the lower limit 0.5 Will hit the top earlier, The queue becomes"Two sizes" |
| Transparency falloff | `1 - d*0.62` | 1.6 Completely disappears outside the grid distance → There is always an appointment in the screen 3 Zhang Keke; The slope drops to 0.3 You will see that there are four pictures in the entire column, viewfinder"Lock"Semantics are weakened |
| blur falloff | `d*2.4`, upper limit 3px | Blur is a hint of depth of field, 2.4 The slope of makes the ortho position approximately 2.4px; >4px Ortho position is pasted into colored blocks, The queue cannot be read as an avatar |
| tag decay | `1 - d*2.2` | The slope must be significantly greater than that of the avatar 0.62: label is text, It is most difficult to read two sentences that are translucent and overlapped at the same time. |
| frame pulse | window 0.1, `sin(·π)` × 0.07 | 7% Yes"Bite a bit"amount; >15% Frame yourself as the protagonist, Grab the avatar change |

## Known pitfalls
- Four avatars to switch three times: `pos` finally stopped at 3, Exactly last place.To add the fifth card, you must add the fourth switch(and
  The last switch will be in 0.86 There will be resting time until it ends before), Otherwise, the end of the queue will never enter the box.
- Switch points are hardcoded arrays, Appears in two places(`pos` Cumulative and `breath` Accumulate).To change the beat, you must change two places at the same time,
  If you miss a change, it will appear"Frame pulse and avatar transposition are staggered"
- entrance stagger The interval from the first switch is only 0.09(End of admission 0.15 → switch 0.24).Adding the number of avatars will be delayed
  Entry end point(`0.12+k*0.03`), 5 For more than 10 seconds, move the first switch back.
- Avatar is emoji + Neutral gray background circle(Grayscale layering is only used to distinguish queue items), Accent colors are only used in focus frames
  four SVG corner mark: This division of labor should still be maintained after switching to real avatars., Don't grab the color of the avatar itself
- focus frame SVG Shijo path with 92×92 viewBox These are hard-coded coordinates(`M4,26 L4,4 L26,4` Wait).change
  The frame size needs to be re-marked as a whole, Changing only the width and height of the container will distort the scaling of the corner mark.
- sentence "Your ___ teammates" use flex + gap:22px center, Fixed slot width 92px So the sentence stem will not be caused by
  Rearranged by changing avatar: But when switching to Chinese sentences, make sure that the change in word width on both sides of the slot will not cause the slot to deviate from the center of the screen.

## Reference implementation
reference-implementations/ui-entrance/avatar-queue-fill/
(AvatarBracketCarousel.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
