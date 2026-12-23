---
name: omniailab-motion-ui-strip-away-outro
description: Subtractive ending: after clicking Publish, the editor UI evaporates in staggered layers from perimeter to center; only the button remains on black, moving to screen center and enlarging before fading out to hand off to the final wordmark
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Layer-by-Layer UI Peel-Away

Use cases: a Publish/Done outro; a product ending where one click makes all complexity disappear
Duration: ~4.3s (130f: cursor placement 34f → evaporation ~40f → button solo → wordmark handoff)
Energy: Medium (quiet initial interaction, sustained exits in the middle, no sudden impact)

## Intent
Existing library endings are additive: Group Photo Launch brings elements together, while logo
sting holds and then adds a surprise. This card is the only subtractive route: a click triggers the entire UI's exit,
leaving only the semantic focus on black (the clicked button), translating "publish = zero complexity" into
motion storytelling. Two requirements matter: **evaporation must be ordered**, from perimeter to center, one layer every 4f,
with each layer moving outward in its own direction; random order or simultaneous disappearance reads as a power failure;
**The button must be the sole survivor and must move**: during evaporation, it slides from the toolbar corner to screen center,
enlarges 1.5 times, and gains a white halo as the background darkens, transforming a UI control into the ceremonial hero;
then fades out, leaving black for the wordmark.

## Core Motion Design
- 6 evaporation layers: sidebar→properties panel→canvas cards→toolbar ends→canvas bottom→toolbar center,
  Start +4f after the click, one layer every 4f; each layer uses STRIP_DUR 14f and Easing.in(quad)
  Accelerate the exit, combining fade and directional translation (sidebar −140,0 / panel −90,20 /
  toolbar ends ∓80,−60 / canvas bottom 0,40 / toolbar center 0,−50)
- Stagger the 4 canvas cards by an additional 3f each, alternating displacement (±70px); removing the whole block at once
  reads as a deleted layer; dispersing fragments communicate "evaporation"
- Darken the background as the canvas-bottom layer evaporates (20f starting at +20f): gray → #111110
- Button: a spring(damping 12, stiffness 220) compression pulse on click; during evaporation,
  interpolate position/size toward screen center (18f, inOut cubic), scale ×1.5, white glow
  30→70px as the background darkens; fade out over 12f starting at +52f
- Wordmark handoff: fade in at +62f with spring(damping 14, stiffness 90) +
  86%→100% scale, settling on black
- Fade the cursor within 10f after the click; the hero has changed, so the cursor must exit

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Inter-layer stagger | 4f × 6 layers | Simultaneous disappearance reads as power loss; >8f becomes slow demolition and dissipates the ceremony |
| Per-layer duration | 14f, ease-in acceleration | ease-out exits feel like floating away rather than evaporation; >20f feels sticky |
| Evaporation order | Perimeter → center, button layer last | Emptying the center first looks like a fault; removing the button layer first breaks the entire card |
| Translation distance | 50–140px, each direction outward | Fade without motion reads as opacity adjustment; uniform direction reads as full-screen translation |
| Button migration | Slide to screen center over 18f + scale ×1.5 + stronger halo | Without migration, a small corner button on black looks accidentally left behind; migrate before extinguishing, never the reverse |
| Wordmark handoff | Enters ~10f after button fade, spring settling | Sharing the frame competes with the button; >20f of empty black feels as though the film has ended |

## Known Pitfalls
- The demo was tuned using grayscale/placeholder assets; parameters are starting points, not final production settings,
  validate against real assets on the first production use
- Compared with Group Photo Launch: that is an additive peak-energy final shot (a curtain call for the
  product's complete feature lineup), while this card uses a subtractive ending (one clear action, increasingly quiet);
  choose one according to the product's character; never use both endings in one film
- Following with End-Credit Sting Hook B (logo-sting-button): once this card's wordmark settles, you may append a
  sting as an extra beat, but its abrupt entrance interrupts the quiet, subtractive finish; choose according to the film's tone
- Each evaporation layer must be a **semantically complete UI region** (sidebar/panel/toolbar); slicing by
  dividing layers by pixel regions exposes structurally incomplete states during staggered exits
- Keep the button at the highest zIndex throughout migration; any evaporating layer crossing in front breaks the illusion
- The trigger must mean completion (Publish/Ship/Done); using Save or an ordinary
  confirmation to evaporate the entire UI gives an ordinary action more spectacle than its meaning supports
- Use the brand's highlight color for the production button (Framer blue in the reference); the demo's white button is only a grayscale placeholder
  The button's contrast and halo against black create its hero status; weak color undermines the transformation

## Reference Implementation
reference-implementations/outro/ui-layer-peel/
 (UiStripAwayOutro.tsx)
Reference source: framer-ai 33–36.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
