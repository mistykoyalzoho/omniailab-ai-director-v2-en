---
name: omniailab-motion-graze-face-tour
Close-up of description:'s large-tilt veneer - the camera is flying low over the surface of UI (sidebar tree/top bar/list terrain). The text on the page is initially suspended above the interface with soft shadows of the same shape. As the camera moves forward, it accelerates and falls back to the interface.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Surface-skimming flyover

Applicable to: Functional area tour (flying UI as the scene); use dark background + neon edge light to create the "internal world" section of the product; interface content appears area by area
Duration: single section 4 – 5s; can be extended by multi-section relay
Energy: Medium to high (continuous advancement of the camera movement + continuous placement of elements, high information density)

## Intent
Photograph UI into a terrain: a close-up at a steep angle turns the sidebar tree, navigation, and list rows into a passing landscape,
Shallow depth of field enhances "veneer". The trick is**Text posted in the air**: typography/components is not a fade-in,
Instead, it floats above the interface (the 3D z axis is raised), and casts a soft shadow of the same shape onto the interface when it is in the air.
As the camera moves forward, it accelerates and falls, and the shadow converges and disappears with height - the audience sees the interface in
"Complete yourself" as the camera passes by. The shadow is the sensible life gate: without shadow, the suspended reading is
Ordinary displacement enters the scene; with shadows, spatial relationships are established instantly.

## Core animation
- Camera position: CSS perspective + rotateX/rotateY Large inclination angle (the surface is almost side swept),
  Continuously advance along a path on the interface; shallow depth of field = distant blur crescendo
- Suspended element: initial floating height H ≈ 120 – 180px (raised along the surface normal direction),
  easeFall Accelerated fall + soft landing (no rebound or very slight rebound after landing)
- Isomorphic soft shadow: element in-situ rendering, blurred and darkened projection, blur/offset/opacity All
  Changes with the current floating height (high = shadow is large, blurry and light, landing = shadow and body merge together and disappear)
- Staggered peak landing: The landing time of each element is arranged according to the direction of travel of the camera (the one that passes first falls first),
  The interface is "sequentially completed" in front of the camera
- Long mirror detachable segment relay: Use adjacent segments to cross-fade between segments (case: transparency windows do not overlap
  Will produce black flash frame)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| suspension height| 120–180px | <80px The shadow and displacement cannot be read;> 250px fell too hard.|
| Shadow parameters| blur/offset/opacity linearly converges with height| The shadow is constant and does not change with height=sticker-like; the shadow on the ground must be reset to zero|
| Stick to the wrong peak| Normalized arrangement according to the direction of camera travel 0.2 → 0.85| The words falling in the same frame are read as switches; the words falling out of order are read as bug;**Staggered peak = staggered starting point but overlapping and parallel falling process**, serial waiting (one finishes before the other starts) was ruled out (runway case)|
| drop curve| easeFall acceleration + soft landing| ease-out is pronounced as a balloon falling, and the sense of gravity depends on acceleration.|
| Inter-section transfer| Adjacent segment crossfade ≥ 8f| If the transparency window does not overlap, it will flash black (rework case f100 pure black frame)|
| depth of field| Distant blur crescendo| Full clarity is read as flat scrolling, and shallow depth of field gives a "closer" feel.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Don't let the suspended elements be swallowed up by the black belt of environmental pressure (neighbor candidate runway case): air elements
  Need to chase light/brighten ~ 1.3x, otherwise the suspended state cannot be felt, which means it has not been done.
- Division of labor with spatial-breakdown-camera-move/emotional-camera-moves: Those two are cameras
  Language itself; this card = close-up position**+ element sticking** 's combined signature, half of it is missing
  Use a camera card instead
- **Jurisprudence on the semantics of Tieluo rhythm**(They are counterexamples to Neon Frame Surround Fitting):
  This card's parade mirror = staggered parallel; the overall appearance mirror must all fall in the same frame (that card's
  The off-peak version was cut). If you choose the wrong grammar, both sides will be cut.
- The original film (clickup-30) is a continuous upward long shot; the reproduction uses three relays, each section
  Switching is hidden in cross-fade - in actual practice, if a single long shot is used, the cost of path planning will be much higher

## Reference implementation
reference-implementations/camera/surface-skim-flight/
 (GrazeFaceTour.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
