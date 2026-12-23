---
name: omniailab-motion-lead-word-zoom-assemble
description: The lead word takes center screen at 2.3x font size, pushes in another 6% during the hold, and then a single curve simultaneously completes "shrinking back to the final font size" and "sliding the entire line back into place on the left". Subsequent words are each pushed in from 0.5em to the right of their slots. The pivot is pinned horizontally to the lead word's center and vertically to the baseline (measured at mount time). In the exact same time window as the entire line moving up, the secondary line fades in and pauses. A crash-zoom push-in defocus hands off the scene.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Lead Word Push-in Assembly

Logline: The lead word takes center screen at 2.3x font size, pushes in another 6% during the hold, and then a single curve simultaneously completes "shrinking back to the final font size" and "sliding the entire line back into place on the left". Subsequent words are each pushed in from 0.5em to the right of their slots. The pivot is pinned horizontally to the lead word's center and vertically to the baseline (measured at mount time). In the exact same time window as the entire line moving up, the secondary line fades in. After pausing for a beat, the whole scene executes a crash-zoom push-in defocus to hand off.
Application: Introducing title cards for brand/product names; press-conference style opening second shot; scenarios where a single-line proposition requires "making one word fill the screen first, then completing the full sentence."
Duration: Approx. 2.8s (84f @ 30fps; sentence assembled by f32, upward move and secondary line f34–50, static for 22f, final 12f crash)
Energy: Medium-high (Starts with full-screen large text, but only one motion throughout with no secondary impact)

## Intent
The most common mistake with title cards is "fading in the whole sentence at once"—the audience receives 5 words simultaneously and remembers none of them. This card turns the **reading order into a physical order**: it gives only one word first, making it large enough to fill the screen while continuing to push toward the audience, forcing the audience to read it first. Then, this word retreats to its size and position within the sentence, and the entire sentence grows around it. By the time it settles, the audience has already read the primary word twice.

The true tactical crux is not the scaling curve, but the **pivot**. When the lead word moves from "screen center" to "the third character's position in the line," if the pivot is set to the line box center, scaling and left-sliding will pull the text in opposite directions, making the baseline jitter visibly in the final few frames. Pinned `transform-origin` horizontally to the lead word's center and vertically to the baseline—since these two points remain stationary throughout, the entire line simply "shrinks" without any drift.

## Core Motion Dynamics
- **Two scaling stages superimposed into a single scale**:
  `scale = interpolate(f, [0,12], [2.3, 2.3·1.06], PUSH_EASE)
         + interpolate(f, [12,24], [0, 1-2.3·1.06], ZOOM_EASE)`.
  The first stage is the push-in during the hold (`cubic-bezier(.25,1,.5,1)`, decelerating into the peak), and the second stage is the shrink-back (decelerating from the peak all the way down to the final font size of 1). Written as an addition rather than conditional branching, ensuring no velocity breakpoint between the two stages.
- **Shrink-back and left-slide share ZOOM_EASE** (`cubic-bezier(.5,0,.05,1)`, heavy ease-in-out, zero bounce):
  `translate = interpolate(f, [12,36], [slideDistance, 0], ZOOM_EASE)`. Both actions must be read as **a single motion**; if they use separate curves, it reads as two beats: "shrink first, then slide away."
- **Deriving the offset distance**: `slideDistance = lineWidth · (0.5 - leadRatio)`, where `leadRatio` = the proportion of the lead word's center within the entire line. For the lead word to stop at screen center, the entire line must first offset to the right by this amount.
- **Measured pivot**: During mount, `delayRender` suspends rendering to measure three values—total line `offsetWidth`, lead word `offsetLeft + offsetWidth/2`, and the baseline. The baseline is read using a **zero-size inline-block ruler** (the `offsetTop` of `<span style={{display:'inline-block',width:0,height:0}}>`), which is far more accurate than estimations like `lineHeight × 0.8`. Once measured, `continueRender` is called, and `transform-origin` is written as `${leadRatio*100}% ${baseline}px`.
- **Subsequent words are pushed in, not faded in**: For the i-th word ($i \ge 1$), starting at `pushStart = 12 + 6 + (i-1)·4`, `translate` goes from `0.5em → 0` (`cubic-bezier(.22,.8,.36,1)`, fast start, long landing), while opacity fades in over just 2f. The fade-in must be extremely short, otherwise words will "float up" rather than "be slotted into place."
- **Inter-word spaces must be placed outside the inline-block**. If they follow inside the word span, they get clipped by the line box, causing all words to stick together after settling (a bug in the upstream original component, fixed here).
- **Three-beat ending of the scene layer**: f34–50 line `translateY 0→−56px` (outCubic), secondary line fades in + moves up 16px in the **exact same time window**—the space vacated by the upward movement is instantly filled by the secondary line with no gap; f50–72 completely static for 22f; f72–83 entire scene `scale 1→1.2` + `blur 0→9px` + `opacity 1→0.45` (ease-in-quad), push-in defocus hands off to the next shot.
- **Accent word**: Accurately matches a specific word to switch to the accent color (`Lumen` in the demo). The push-in and landing of the brand word carry an inherent highlight, eliminating the need for a secondary action.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|---|---|---|
| Lead word initial scale | initialScale 2.3 | 2.3 causes the lead word to slightly overflow the screen horizontally (reads as "too big to fit"); <1.8 is just "slightly larger text" and the impact disappears |
| Push-in | pushScale 1.06, occupies hold 12f | 6% is the minimum perceptible amount of "still coming toward the audience"; >1.15 will read as a reverse bounce during shrink-back |
| Hold | 12f | Duration for which the lead word dominates the screen; <8f means the audience cannot finish reading a long word, >20f collapses the pacing of the sentence |
| Shrink-back | 12f, ZOOM_EASE | Same curve as left-slide; giving shrink-back a separate faster curve makes the line "shrink first then slide," breaking it into two beats |
| Left-slide | assembleDuration 24f | Twice as long as shrink-back: font size has settled while position is still moving; this "sliding tail" is the source of cinematic feel |
| Subsequent word delay | wordDelay 6f (after shrink-back start) | Subsequent words are released only when the lead word starts shrinking; releasing them on the same frame crowds them together, making it hard to see who is moving |
| Inter-word stagger | wordStagger 4f | 4f reads as "pushed in sequentially"; 0 causes the entire suffix to enter together, reverting to "full sentence fade-in" |
| Word push-in | wordDuration 12f, wordPush 0.5em | 0.5em reads as "just outside the slot"; >1em reads as flying in from off-screen, conflicting with the convergence direction of the lead word |
| Word fade-in | wordFade 2f | Deliberately extremely short. >6f makes words read as "floating up," destroying the mechanical feel of the push-in |
| Font size/weight/tracking | 96px / 600 / −0.03em | Negative tracking prevents falling apart when scaled up 2.3x; large text with positive tracking reads as a "propagandistic banner" |
| Move up + secondary line | f34–50, −56px, secondary line in-sync window | Both events must share the same window; moving up first and then bringing in the secondary line creates an extra empty gap beat |
| Static | 22f | Readable time after settling; below 15f gives the audience no time to read the secondary line |
| Crash | Final 12f, scale→1.2, blur→9px | This is the **first half** of the transition, the motivation must match the first frame of the next shot; looking like "not finished" when played alone is normal |

## Known Pitfalls
- **Wrong pivot causes baseline jitter**. `transform-origin` must be the pair `[lead word center % + baseline px]`. When taking the line box center (default `50% 50%`), scaling and left-sliding pull against each other, causing visible baseline jumping in the final few frames.
- Do not estimate the baseline. Empirical values like `lineHeight × 0.8` differ by a few pixels across different fonts, which becomes a jitter of over a dozen pixels when magnified 2.3x. The `offsetTop` of a zero-size inline-block ruler is the only reliable reading method.
- During `delayRender`, the entire line must have `opacity: 0`—this is **mandatory**. Otherwise, the first frame before the pivot is measured will flash a misplaced large character, resulting in a dirty frame in the final render.
- Layout is measured at mount time, so **results vary depending on the fonts of the rendering environment**: cross-platform font fallbacks cause the entire line width to drift (and the lead word proportion shifts accordingly). If this is a concern, hardcode the three measured values into constants.
- `scale` and `translate` use independent CSS properties (not the `transform` shorthand). Mixing them causes one to be overwritten; merging them into `transform` requires manually ensuring the `translate → scale` order.
- Putting inter-word spaces inside the word span causes them to be clipped by the line box (see above). This bug is not obvious at small font sizes, but at 96px all words will noticeably stick together.
- The lead word must be a **short word**. Around 10 characters like "Introducing" is just right; when the lead word exceeds 14 characters, a 2.3x magnification will overflow both sides of the screen, preventing the audience from reading the end of the word.
- Apply the accent color to only one word. When two words are colored, the audience doesn't know which one to remember, and the highlight on push-in-and-settle turns into a "colorful title," erasing the meaning of the motion.
- The final crash is the first half of a transition, not an ending. Using it alone as an outro will feel "cut off"—to make it an ending, replace the crash with a static hold or fade-out.

## Reference Implementation
reference-implementations/typography/first-word-push-in-assemble/
(LeadWordZoomAssemble.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
