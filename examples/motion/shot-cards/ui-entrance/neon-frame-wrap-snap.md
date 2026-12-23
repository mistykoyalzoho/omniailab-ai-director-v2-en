---
name: omniailab-motion-neon-frame-orbit-drop
description: Neon frame first and then trace frame, Lens wraps around page left→Right arc rotation, Page all components/typography**Same frame**Fit from the air downwards(Isomorphic soft shadow synchronization convergence): Placed in the frame as a whole
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Neon frame wraparound fit

Use cases: single page UI 's one-time grand debut(and Pilgrimage/Relative appearance by district); The main visual of the dark field neon tonal passage is unveiled; Neon frame first sister mirror
Duration: tracing frame ~0.5s + rotate&stick down at the same time ~2.5s + settling ~1s; whole section 4–4.5s
Energy: Medium-high(A one-time big move, Quiet once settled)

## Intent
Neon frame first Twin variant of: Same box first, Content is lagging behind, But the lens
not fixed: Continuous arc rotation from the perspective on the left side of the page to the perspective on the right side, Rotate
At the same time, all components are attached from the air.The gate of life is**Fit at the same time**: All components and text
Same frame rise and fall, Same frame fit, Soft shadow disappears simultaneously: This is"Overall appearance"syntax
(Jurisprudence: The off-peak version was axed"All components and text should be fitted downwards from the air at the same time").
The staggered peaks and falling are belonging to the pilgrim mirror(surface-skim-flight/runway), A one-time appearance on one page
Must fall together, Rhythm semantics cannot be mixed.

## Core motion design
- neon frame: Gradient neon frame ~14f Benhua takes shape(Same Neon frame first)
- perspective arc: rotateY +38° → -26° continuous arc(perspective origin 30%→64% follow
  Approximate camera surround), throughout the film
- stick down at the same time: All elements unified LAND moment(normalization ~0.52): Leaving the ground in the same frame
  hanging in the air, Descending in the air in the same frame, Same frame fit; FloatWrap Isomorphic soft shadow(blur/offset/
  opacity With height)All synchronous convergence
- Background Neon Tube Frame Group Lining Field, Give way after the main panel is settled

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Post-drop simultaneity | All elements rise and fall in the same frame(Zero peak offset) | **Mingmen**; Any misalignment will be read as "Pilgrimage Grammar"(See the original text of the case decision above) |
| perspective arc | rotateY +38°→-26°, Perspective origin follows | Small radians are read as jitter; Just turn around but never fall down=idling |
| rotate×drop coupling | The drop window is centered on the rotation stroke | Fall after spinning=two scenes; After falling, it's still spinning=Can't finish |
| suspension height/soft shadow | Same Veneer low fly(100–180px, shadow height) | Invisible=Didn't do it(Cumulative precedents) |
| tracing frame | ~14f Running | Same Neon frame first |

## Known pitfalls
- The parameters passed two rounds of adjustments using placeholder materials., Non-actual finalization, The first actual combat must be tested with real materials
- **Jurisprudence on the semantics of Tieluo rhythm**(This card is related to Veneer low fly Counterexamples to each other):
  Pilgrimage mirror=stagger the starting point+Overlapping parallel drops; Entire entrance mirror=All in the same frame.Wrong grammar choice
  Both sides will be punished
- with Neon frame first Division of labor: That lens is fixed, Off-peak+Page lights up
  Three layers of bite; This card lens rotates+falling in the same frame.Choose one from the same paragraph, Don't use them together(Same frame
  language repetition)
- Arc rotation is an approximation of the perspective origin rather than a real one 3D camera surround, Extreme angle under frame glow
  The deformation is slightly flat: In actual combat, if it is necessary to consider the real situation from a large angle, 3D scene

## Reference implementation
reference-implementations/ui-entrance/neon-frame-wrap-snap/
(NeonFrameForerunOrbit.tsx)
Original film source: No corresponding original paragraph

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
