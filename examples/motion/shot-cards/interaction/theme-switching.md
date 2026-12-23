---
name: omniailab-motion-theme-switch-moves
description: Two styles of theme switching—theme-sweep diagonal sweep (skin changes instantly where the boundary passes) and palette-ripple combination (⌘K panel collapses into a point, ripples emanate from the point to change skin)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Theme Switching

Applicable to: Narrative sequences featuring dark mode/theme toggling; the same UI "recolors right before your eyes" rather than cutting to a new scene.
Duration: A 3–4s / B 5–6s
Energy: A Medium / B Medium-High (combination version features a complete causal chain)

## Intent
Two approaches for filming dark/light mode switches. Style A (favored by Notion/Figma/Linear): a 15° diagonal
boundary with a bright light line sweeping from top-left to bottom-right, where light turns to dark **instantly** right at the passing boundary, maintaining identical layout.
Both themes coexist for a single moment—the audience sees "the same UI changing its skin," not a cut.
Style B (combination variant): typing "dark" and pressing Enter in the ⌘K panel, the panel shrinks into a single point,
and a dark ripple emanates **from that point** across the entire UI—making the causal chain of "command triggers skin change" fully readable.
Combination crux: The ripple center must be the panel collapse point, and the start frame must be the collapse completion frame.

## Style Selection
| Style | Method | Applicability |
|-------|--------|---------------|
| A theme-sweep-toggle | Dark version clip-path polygon 15° diagonal sweep (out poly3 fast then slow ~38f), boundary with 4px white bright line + 18px glow, 2f fade-out after sweep; dark version scale 1→0.995→1 for grounding | Direct demonstration of theme feature |
| B palette-theme-ripple | Panel back(1.9) pop down → type word-by-word → enter panel ease-in shrinks to 0 + white highlight core pins the position → circular clip radius 12→1250px cubic-out emanates, edge 5px white ring with bidirectional glow | Highlight sequence combining command panel and theme linkage |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Dark version creation | Manual key-by-key mapping of the color palette (bg/card/border each assigned dark values) | Filter-inverted dark versions are incorrect (images/avatars are entirely inverted) |
| A Diagonal oversweep | Bottom end extends SLANT+40px beyond | Without oversweep, a light triangle remains in the bottom-right corner |
| A Grounding | scale 0.995 amplitude is subtle (demo self-evaluation) | In actual production, can be increased to 0.985 |
| B Causal pinning | Highlight core stays at the collapse point for 10f, ripple center = coordinate of this point | Misaligned center or wrong frame breaks the "command → skin change" causality (crux of the combination) |
| B Light layer | Conditionally unmounted after the sweep completes | Precondition for true stillness |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are a starting point for tuning, not final production specs; initial production runs must verify against real assets.
- Both layout versions must be identical pixel-for-pixel—discrepancies in layout will be read as "switching to another page," rendering the technique ineffective.
- Real page production: Take separate real screenshots for dark and light versions (Q1), do not use filter-based fake dark modes.
- Theme switch ≤1 time per film: This is functional narrative, not a transition; repeated switching reads as a demonstration accident.
- Sound: A sweep produces a long whoosh; B enter key produces a confirmation sound + ripple emission followed by a whoosh (S4 foley priority).

## Reference Implementation
reference-implementations/interaction/theme-switching/
(PaletteThemeRipple.tsx / ThemeSweepToggle.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
