---
name: omniailab-motion-scanline-assemble-flyin
description: The page opens with a blank dark-background grid as a bright scanline sweeps from top to bottom. As the scanline reaches each block's drop point, its component flies in from off-screen to snap into place with motion-blur trails and landing edge-flashes. The assembly finishes precisely as the scanline completes the page sweep.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Scanline Assemble Fly-In

Applicable: Page self-generation opening sequence; core demonstration for AI website-builder/auto-layout products; narrative of transitioning from blank canvas to finished product.
Duration: Approx. 4.6s (138f @ 30fps)
Energy: Medium-high (the scanline is steady, but each component fly-in delivers an impact point with progressive density)

## Intent
Give the "page generation" process a credible construction sequence: the scanline serves as the construction progress bar, and components flying in from off-screen to snap into place represent the construction action. The key is that **the final piece finishes snapping in the exact moment the scanline finishes**—if the scanline finishes too early or components trail behind, the cause-and-effect relationship between the scan scanline and the assembly breaks apart.

## Motion Core
- The blank page background features only a dark grid (24px two-way `repeating-linear-gradient`, `rgba(255,255,255,.025)`, overall layer opacity .5)—the only visible element before components fly in.
- The scanline moves at a constant speed `t 0.05→0.72` along y −30→300, fading in at `0.03→0.08` and fading out at `0.72→0.77`.
- Trigger timing is back-calculated from the component's drop point y: `ft = 0.05 + ((y+30)/330)*0.67 − 0.02`, with a minimum interval clamped at 0.045. Launching 0.02 early ensures the component and scanline arrive **simultaneously**.
- The 7 components each have independent fly-in schemes `from:[dx,dy]` + `rot`: Top bar from above (0,−70), logo from the left (−160,−30, −6°), module card from the right (230,40, 5°), H1 from the bottom-left (−260,60, −4°), CTA from below (−60,130, 3°), and footer/social from both sides below.
- Fly-in uses `seg(ft, ft+0.15, outBack)` for overshoot and snap-in; during motion, add `blur(≤2.2px)` motion trails scaled by `1−a`, clearing immediately when `a>0.97`.
- At the moment of landing, a thin bright edge flashes: a 1px accent-color stroke with `inset:-3px`, illuminating from `ft+0.11→+0.15` and fading out from `+0.15→+0.26`.
- The status line counts components with `a≥0.99` to display `BUILD · 0n/07`, switching to `ASSEMBLY · COMPLETE` after `0.80→0.86`.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Scanline | Constant speed `t 0.05→0.72`, `y −30→300` | Completion must lag slightly behind the final piece landing to read as "fully scanned equals fully assembled." |
| Trigger Conversion | `ft = 0.05 + ((y+30)/330)·0.67 − 0.02` | The `−0.02` is the early launch offset; removing it makes components move *after* the scanline passes, feeling half a beat too slow. |
| Minimum Interval | `prev + 0.045` | Footer/social elements with close y-values would fly in simultaneously; clamping creates a staggered, piece-by-piece density. |
| Fly-in Displacement | 60–260px off-screen, determined by component position | Displacements under 60px read as a jittery shift rather than an arrival from off-screen. |
| Fly-in Rotation | ±3–8° | Exceeding 12° reads as "tumbling," failing to look neatly settled upon snap-in. |
| Fly-in Easing | `outBack`, 0.15 duration | The overshoot of `outBack` gives a "magnetic snap" feel; `outCubic` would feel like a simple slide-in. |
| Trail Blur | `blur ≤2.2px`, decaying with `1−a`, clears when `a>0.97` | Failing to clear leaves a permanent blur layer; the threshold must maintain safety margin. |
| Landing Edge Flash | `inset −3px`, 1px accent, illuminate at 0.04 / settle at 0.11 | The edge flash acts as an auditory substitute for a mechanical lock; removing it strips the landing of physical impact. |

## Known Pitfalls
- **Trigger timing is bound to the drop point y in the plan**: Swapping page templates requires re-measuring each component's y, otherwise components fly in before the scanline arrives.
- `filter` and `transform` acting simultaneously on component nodes means `filter` must be reset to `none` (not `blur(0)`) after landing—retaining the compositing layer will continuously drain GPU resources.
- The edge flash layer is a child node appended inside the component; if the component itself has `overflow:hidden`, it will clip `inset:-3px`, so it must be refactored into an outer sibling node.
- Shares the same page template and scanline as `Scanline Annotation Focus`; the two cards can be chained together (assemble first, then analyze), but the scanline must reverse direction or leave a gap to avoid reading as a repetition.
- Page content uses a neutral placeholder template; ACCENT (`#9fb6e8`) can be replaced per project.

## Reference Implementation
reference-implementations/effects/scanline-assembly-fly-in/
(ScanlineAssembleFlyin.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
