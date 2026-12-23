---
name: omniailab-motion-hatch-depth
description: Diagonal placeholder bars wipe and elongate one by one, then the diagonal pattern fades out, the accent solid layer fades in and pops up numbers, transforming the placeholder graphic into a real data bar chart
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hatch to Depth

Applicable to: Narrative shots moving from draft to real data; introduction of dashboard/reporting features, or segments emphasizing data real-time updates
Duration: Approx. 4.4s (132f @ 30fps; growth 0–1.7s · metamorphosis 2.2–3.4s · subtle tremor outro)
Energy: Medium (gradual information flow, no explosive climax, relies on texture transition to create the "live" moment)

## Intent
Capture the product moment of "turning placeholders into real data" as a visible texture transition: first use 45° diagonal striped bars to draw a draft-like feel of "data will be here", then replace them in-place with solid color layers—geometry remains completely unchanged, only the skin changes, allowing the audience to read that "the exact same thing has come to life."

## Motion Core
- 5 horizontal bars stagger-grow at `0.06 + i*0.05`, each with a duration of `0.22` using `outCubic` wipe to elongate to the target width (0.4–0.95 normalized)
- During the growth phase, the diagonal pattern layer (`repeating-linear-gradient 45°` + same-color stroke) matches the solid layer in width and syncs in growth, but the solid layer has opacity=0—the metamorphosis is simply a cross-fade, sharing the width curve to ensure zero geometric jump
- Starting at t=0.5, bars metamorphose one by one at `0.5 + i*0.03` (duration 0.14): diagonal pattern fades out with `1-morph`, solid layer fades in with `morph`, and labels simultaneously shift from gray to dark gray (yielding visual focus to the data)
- Numeric text `w*420 K` is anchored at the bar tip `left: calc(w% + 8px)`, fading in along with the metamorphosis
- From t=0.7 to 0.85, all bar widths are multiplied by `1 + sin(t*30 + i*2.1)*0.02` for a subtle tremor—an implication that "live data is breathing"
- The table header `METRICS ● LIVE` line slides in from 30px above from t=0.62 to 0.78, declaring the completion of the metamorphosis

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Stagger Interval | Growth 0.05/bar, Metamorphosis 0.03/bar | Growth interval can be up to 0.08 to enhance "light up one by one"; metamorphosis interval should not exceed 0.05, as dragging it out reads as a glitchy flicker |
| Growth Duration | 0.22 (`outCubic`) | Shrink to 0.15 for a crisper feel; combined with staggering, ensure the last bar finishes ≤0.5, leaving a window for metamorphosis |
| Metamorphosis Window | Starts at 0.5, 0.14 per bar cross-fade | This is the beat alignment point—BGM accents should land on the first metamorphosis (t=0.5) |
| Bar Width Data | [0.85, 0.55, 0.95, 0.4, 0.7] | Simply replace with real data proportions; the longest bar should be ≥0.9 to ensure the frame has a full-width anchor |
| Tremor Amplitude | ±2%, t=0.7–0.85 | >4% reads as a jitter bug; can be zeroed out if "breath feel" is not desired, but the outro will feel rigid |
| Accent Color | `ACCENT='#5B8DEF'` / `ACCENT_HI='#8FB2F7'` | Dual constants for overall reskinning; HI is used for numeric text, maintaining family consistency while being brighter |

## Known Pitfalls
- The diagonal pattern layer and solid layer widths must share the exact same `grow` curve—calculating them separately will cause a 1–2px width jump at the moment of metamorphosis, immediately exposing the illusion of "in-place reskinning"
- Labels (`SERIES_A`, etc.) are placeholder terms; when replacing with project-specific metric names, pay attention to the 70px fixed-width label column, as text exceeding this will be clipped
- Numbers like `w*420` are demo mappings; replace them with actual data formatting functions when connecting to real data, but maintain the reading sensation of "rolling with the grow" (final value × grow)
- The tremor is driven by global t (`sin(t*30)`), so changing the total animation duration `dur` will alter the tremor frequency, requiring a re-inspection by eye

## Reference Implementation
reference-implementations/data/striped-placeholder-grow/
(HatchDepth.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
