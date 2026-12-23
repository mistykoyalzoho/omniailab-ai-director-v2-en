---
name: omniailab-motion-canvas-materialize-moves
description: Two styles of "materializing onto canvas" content—Panel-to-Canvas Row-to-Card Flip (panel table rows fly out along an arc, transforming across containers into canvas cards) and Diagram-Cascade Generative Tree (nodes pop up layer by layer after prompt typing, lines grow before nodes)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Materializing onto Canvas

Applicable to: Narrative segments in AI/collaboration tools where "generated results land on the canvas"; Style A conveys "existing content changes its form of existence," Style B conveys "growing a structure from a single sentence"
Duration: Style A ~4.3s (130f) / Style B ~5.3s (160f)
Energy: Medium

## Intent
Inside the library, generative narratives only feature "in-panel streaming writes" (streaming responses flowing in, evidence rows flowing into panels) and "living charts" (live charts), lacking moves where **content leaves its container and materializes into new entities on an open canvas**. This card fills that gap: the canvas is the stage, and the generated content is the actor taking the stage. The critical point of Style A is cross-container form migration—the same piece of content transforms from a "row" to a "card," with position/width-height/border-radius/content layout interpolated synchronously along a single spring, so the audience reads it as "it flew across and transformed" rather than "delete one, add one"; the critical point of Style B is cascaded timing—lines pull out nodes, and layers feed layers, with a sense of structure derived from sequence rather than simultaneity.

## Style Selection
| Style | Approach | Applicable To |
|----|------|------|
| A panel-to-canvas row-to-card flip | Checkboxes automatically checked one by one → button pressed → three rows stagger-fly out along an upward parabola, with row morphology and card morphology cross-fading mid-flight, landing with random tilt angles; panel row slots collapse into dashed placeholders | Batch import / one-click board placement: content migrates from a list state to a spatial state |
| B diagram-cascade generative tree | Prompt typed out letter by letter (stroke thickens for confirmation after typing) → root (dark) → 2 children → 4 grandchildren pop up layer by layer, angled connecting lines stroked 8f ahead, and the whole tree takes a breath in unison once formed | AI-generated structural diagrams / mind maps / ER diagrams: growing a tree from a single sentence |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| A Checking | 12/22/32f individually, spring(damping 10, stiffness 260) pop | Checking is a "preview"; if deleted all at once, the audience won't know who is flying; checking all in the same frame reads as statically pre-selected |
| A Takeoff Stagger | Button pressed at 46f, three rows take off at 54/60/66f (staggered by 6f) | Flying off in the same frame reads as copy-paste; stagger > 12f makes the trailing row look left behind |
| A Flight Interpolation | spring(damping 16, stiffness 60, 34f); position follows a quadratic Bézier curve, midpoint lifted by 170px | Flying in a straight line reads as translation, not "pouring out"; midpoint lift < 100px loses the arc feel |
| A Form Migration | Row 560×80 → Card 480×240, border-radius 10→18, rowOp fades out before u≈0.45, cardOp fades in after | The cross-fade of the two sets of content must stagger—showing both states simultaneously in the middle breaks the illusion |
| A Landing Tilt Angle | ±2° random (-2/1.5/2) | All positive reads as grid layout; >4° reads as scattered glitch |
| B Typing | 1.1 characters/frame, prompt bar stroke G.border → G.ink confirmed after typing | Without a confirmation state, there is no causal hook between "finished typing" and "start generating" |
| B Cascade Timing | Root starts at 52f, layer interval 20f, intra-layer sibling stagger 6f; node spring(damping 11, stiffness 170) | Layer interval < 12f reads as all appearing at once; siblings in the same frame read as duplication |
| B Line Lead-in | SVG angled path (parent bottom edge → midline → child top edge) stroked 16f ease-out, 8f ahead of child nodes | "Lines pulling out nodes" is the source of causality; lines later than nodes become retroactive touch-ups |
| B Finishing Breath | End node +22f onwards, scaling 1→1.035→1 originating from the tree center (sin inOut, 28f) | Breathing is the full stop of "tree formation"; >1.06 reads as scaling glitch |

## Known Pitfalls
- The demo is tuned and verified using grayscale/placeholder assets—parameters are tuning starting points, not finalized combat specs; first-time deployment must be verified back against real assets.
- Division of labor with Streaming Response Inflow: that card has content streaming into place **inside the panel** (conclusions arrive first, evidence follows), while this card has content **leaving the panel onto the canvas**; they can be chained in the same film (streaming generation first → then flipped onto the canvas), and the checking segment in Style A can be omitted—the streaming completion state equals "selected."
- Division of labor with Living Charts: that card represents the vitality of data charts themselves (streamlines/dot matrices/exploding axes), while Style B is the **birth process** of a structural diagram—a chart being alive does not equal a chart being generated, so do not use Style B to animate existing charts.
- Style A row slots must collapse into dashed placeholders—if the original position remains intact after the row flies away, the "migration" degrades into "replication," losing all semantics.
- Style A cross-fade window (rowOp fading out before u≈0.45, cardOp fading in after) is the key to preventing visual glitches; spring has overshoot, so u may briefly exceed 1, and content opacities must be clamped.
- Style B breathing origin must be the visual center of gravity of the tree (demo 960,620) rather than the screen center, otherwise it reads as a full-screen zoom.

## Reference Implementation
reference-implementations/interaction/materialize-onto-canvas/
(DiagramCascadeBuild.tsx / PanelToCanvasMaterialize.tsx)
Original footage source: miro-promo 84–92s (Style A) / 104–116s (Style B)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, propagation, or secondary distribution is prohibited.
