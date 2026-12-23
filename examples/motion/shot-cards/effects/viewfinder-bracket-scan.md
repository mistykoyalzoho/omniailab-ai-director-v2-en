---
name: omniailab-motion-scan-bracket-sweep
description: The skeleton document springs to the center, L-shaped framing brackets drop onto the four corners, and a 2.5px solid line with a gradient trailing edge sweeps back and forth across the document 5 times—the document remains completely static throughout, with only the light reading it.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Framing Bracket Scan

Applicable to: Process shots for "parsing/verifying this content"; capability demonstrations for document-centric products; the middle phase of the upload → analysis pipeline.
Duration: Approx. 5.0s (150f@30fps)
Energy: Low-medium (mechanical, restrained, with all rhythm derived from the breathing of the reciprocating sweep).

## Intent
Allow the audience to understand that "this object is being read line by line by a machine." The framing brackets first box in the target (declaring the inspection subject), and then the scanning light bar travels back and forth across the entire piece (declaring the inspection process). The key to success is that **the document itself is completely static**: once the document also moves, the audience cannot tell whether it is being "inspected" or "loaded."

## Motion Core
- The document `seg(0→0.11, outCubic)` springs from scale 0.86 to 1, with opacity running `dp*3` reaching full brightness in advance, settling earlier than the scale—"present" comes before "stable."
- The four 34px L-shaped brackets drop into place sequentially with an `i*0.022` stagger, taking 0.055 each, converging along the inner and outer diagonals with an 8px displacement (`(1-p)*8*dx/dy`).
- The scanning window `t 0.17→0.95` is strictly linear, divided into 5 passes, using `inOutSine` within each pass (slow at both ends, fast in the middle), leaving a 12% complete pause at the end (`local=(raw-pi)/0.88`).
- The trailing edge is 82px, `rgba(20,20,22,.5)→0`, and the direction flips with `dir`: during downward movement, it hangs above the light bar (`top:-82px`), and during upward movement, it hangs below (`top:2.5px`), with the gradient reversing synchronously.
- The entire light bar is clipped inside an `overflow:hidden` layer with a 10px border radius matching the document, fading in `0.16→0.20` and fading out `0.93→0.99`.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Document Spring-in | scale 0.86→1, t 0→0.11 outCubic | Starting value below 0.8 makes it look like it's "flying in from afar"; the spring-in must be subtle to feel like UI |
| Framing Brackets | Arm length 34px, stroke 2px, outward expansion −7px; stagger 0.022 / 0.055 each | Four corners appearing simultaneously reads as a static border; a 0.022 difference is enough to read as "dropping sequentially" |
| Scanning Passes | PASSES=5, window t 0.17→0.95 linear | 3 passes are not enough to read as "reciprocating"; more than 7 passes make each pass too fast within 5s |
| Intra-pass Easing | inOutSine + 12% end pause | The pause is a breathing point to "comprehend this pass"; removing it turns it into a uniform back-and-forth oscillation |
| Light Bar | 2.5px solid line + 82px trailing edge rgba(20,20,22,.5)→0 | A line that is too thick (>4px) reads as a mask edge rather than light |
| Trailing Edge Direction | Downward top:−82px / Upward top:2.5px, gradient flips along with it | Flipping only one → the trail ends up ahead of the motion, reading as "light sucking backward" |
| Clipping Layer | Same 10px border radius as the document, overflow:hidden | Leaking outside the document means it's "scanning the screen" instead of "scanning the document" |

## Known Pitfalls
- The light bar must be clipped within the document bounding box, and its border radius must match the document—leaking even a little bit destroys the semantics of "scanning this document."
- The `top` position of the trailing edge and the gradient direction are two independent implementations; when changing the scan direction, both must be modified together, as missing one results in the unphysical visual of the "trail leading the motion."
- The 34px arm length and −7px outward expansion of the brackets are tailored for a 300×178 document size; when replacing with real screenshots, recalculate based on the new dimensions, as an arm length exceeding 1/4 of the short side will crowd the content.
- INK is the only color variable (shared by brackets + light bar + trailing edge), and reskinning only requires changing this.

## Reference Implementation
reference-implementations/effects/viewfinder-bracket-scan/
(ScanBracketSweep.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
