---
name: omniailab-motion-light-play-moves
description: Three Lighting Effects - spotlight-sweep, sheen, halation-bloom
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Three Lighting Effects

Applicable: Treating light as the fourth brushstroke (sweep/wipe/bloom): dark-field title reveal (A), protagonist card coronation (B), crash-stop frame impact (D)
Duration: A ~5.3s / B ~4.7s / D ~4.8s
Energy: A Medium / B Low / D High

## Intent
Within the library, "light" previously only had a single spotlight-locking-card spot-shooting technique; these three effects turn light into a system with three brushstrokes and three responsibilities: A is **sweep**—a title almost invisible in the dark field is swept and brightened by a conical light swaying back and forth, brightening wherever the light goes. The difference from spotlight-locking-card is that the latter targets the card while this one sweeps the text. B is **wipe**—a 45° highlight band slowly sweeps across the deep ink protagonist card once, contained by rounded corners, a silent coronation. D is **bloom**—a soft halo around white text on a crash-stop frame suddenly surges and explodes before falling back into a dwelling breathing light. The difference from B is that B moves and sweeps, while D dwells on the highlight edge.
All deep backgrounds or deep protagonists—**brightening on a white background is invisible** (precedent) is the foundation of this entire card.

## Three-Style Selection
| Style | Method | Applicable |
|-------|--------|------------|
| A spotlight-sweep | Dual-layer identical text: dark version at 0.07 permanent, bright version with radial mask following the light spot, conical light sways back and forth twice then fully brightens and freezes | Dark field major title reveal opening |
| B sheen-sweep | A 45° highlight band on a deep ink card sweeps once via translateX, with overflow hidden rounded corner clipping | A coronation during the static segment of the protagonist card |
| D halation-bloom | Text duplicate bottom layer blur + brightness as halo layer, surge a ring sharply upon the crash-stop frame and fall back to steady soft light | Impact enhancement for crash-zoom stop frame |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Contrast | Dark version 0.07 vs full bright 1.0, white `#f5f5f3` vs `#2a2a28` dark field | Contrast is the entirety of this style; dark version >0.15 loses the "illumination" feel |
| A Light Spot | circle 380px (0.95 hard core + soft edge), x = 960+560·sin(2πf/55), two sways to f110 | f110–125 fully bright out-cubic, lighting effect linear dissipation (diffusion/dissipation decoupling precedent) |
| B Highlight Band | Width 1.6× card width, 115° gradient peak `rgba(255,255,255,0.32)`, 40–68f inOut cubic sweep once | 0.32 is sufficiently striking on a deep ink background; bidirectional clamp ensures it sweeps only once |
| D Halo Layer | blur 22px + brightness 1.8; scale 1→1.3 via 6f out-cubic sharp surge, opacity 20f linear fallback to 0.35 then 15f slow decay to 0.22 steady state | Diffusion out-cubic/dissipation linear decoupling (precedent); fast rise and fall reads as a flash |
| Mask Removal | All three lighting effect layers mounted conditionally, unmounted immediately after sweep/dissipation finishes | opacity 0 residue = never truly static (feTurbulence mask removal precedent family) |
| Wrap-up | A 35f / B 72f / D 89f true static | — |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not final production sign-offs; initial production use must be verified with real assets.
- **Total lighting effects across the film ≤2 times**—light is the fastest technique to cheapen a look; every card flashing equals a cheap template.
- Style B is a high-standard retry approval: the old veto (2026-07-13 precedent) targeted a poor implementation at the time, not an unfeasible path. Four constraints = single point + protagonist + rounded corner clipping + sweep only once; violating any single one returns it to the veto zone.
- Deep background is the foundation: all three styles rely on deep backgrounds/deep protagonists; doing lighting effects on white backgrounds skips this card entirely.
- Style D naturally links with crash-zoom impact stop frames (stop frame triggers bloom immediately); Style A and spotlight-locking-card are an either-or choice within the same film, both belonging to the "spotlight" vocabulary.

## Reference Implementation
reference-implementations/effects/three-lighting-effects/
(HalationBloom.tsx / SheenSweepRetry.tsx / SpotlightSweepReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
