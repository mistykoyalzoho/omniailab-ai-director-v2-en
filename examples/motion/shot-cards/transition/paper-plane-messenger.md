---
name: omniailab-motion-paper-plane-messenger
description: A paper-plane messenger transition: after "Send," pull back from window A and follow an origami plane along a Bezier arc, with pitch following the tangent. Fly through layered parallax props, arrive at window B, then push in for a full-frame takeover.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Paper-plane messenger

Applicable: "Send/Invite/Share" actions connect narrative transitions between two character/scene perspectives; abstract actions require a metaphorical entity when used as a transition vehicle
Duration: ~ 5s ( 150f : Click 12f → Zoom out 16 – 42f → Fly 34 – 104f → B Take over 112 – 146f )
Energy: Medium

## Intent
A time-travel transition is when the camera penetrates into the scene and changes the scenery of existing elements; this card is the other way around - from
in action**send out a semantic messenger**, and let the camera fly with it to the next scene. "Send" this
Abstract movements are materialized into origami airplanes, and the spatial relationship between the two windows A/B is truly measured by the flight trajectory.
However, the audience has a physical sense of "where the news went." The life gate is 2.5D Camera pipeline: all elements
Hanging on the same world coordinate system, the center of the lens is A → followed by the aircraft → B, zooming far and then zooming in, parallax
The props are multiplied by the camera displacement according to depth - the original 3D film is downgraded to a "fake 3D", and the cost is reduced by one
Magnitude while retaining a sense of depth. When the aircraft's pitch angle follows the tangent of the arc, it means "it is flying" rather than "it is translating"
all the differences.

## Core animation
- World coordinate system camera:`screen = 960 + (world − camCenter) × zoom × depth`;
  Lens center A(520,560) → Follow the plane → B(3200,600), zoom 1.55 (face-to-face A)
  → 0.62 (zoom out to fly) → 3.1 (B takes over full screen)
- Plane cubic Bezier: A send button → high throw control point ( y= − 80 ) → press down control point →
  B door front; orientation = atan2 tangent angle between bez(t) and bez(t+0.012)
- Overall flight easing Easing.bezier(0.45,0.05,0.25,1) (takeoff acceleration, landing
  Slow down) 70f; on the way scale enlarge 1.7 double to ensure readability, settle and recover 1.1
- Parallax props 16 pieces (ring/rounded square, seed random) divided into depth 0.45/0.75/1.3
  Three layers, far layer blur3, near layer blur8 out of focus; each band has a sinusoidal floating
- Airplane = SVG three folded surfaces (white/light gray/dark gray showing creases) + stroke; entry
  Easing.back(1.6) pops up, B takes over and opacity fades out without leaving an afterimage.
- Click pulse: button scale × 1.22 + diffusion circle (CLICK 12f from 3f peak)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Three levels of zoom| 1.55 → 0.62 → 3.1 | If you follow the flight directly without zooming out first, the audience will not know where B is; only by zooming out < 0.7 can you pretend to have a sense of journey|
| Flight duration| 70f, ease-in-out | < 45f is pronounced as ejection; constant speed is pronounced as dragging and panning|
| tangent sampling| dt = 0.012 | Too much angle lag, too little jitter; pitch angle is the key to "flying", delete it and it will immediately change to map sliding|
| Zoom in on the way| × 1.7 (0.25 – 0.75 interval), settled × 1.1| After zooming out, there are only a few dozen pixels left on the plane. If you don't zoom in, you'll lose the main character.|
| parallax layer| depth 0.45/0.75/1.3, far blur3 near blur8| Quantong depth does not have a sense of time travel; the close-up view will steal the view of the plane|
| B takes over| 112 – 146f, zoom to 3.1, props/aircraft fade out simultaneously| If the prop does not fade out, it will turn into a huge piece of paste and sweep across the screen when pushed closer.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Division of labor with time-travel transition: Naka Drilling**existing in the screen**Element/container complete
  Change the scene (the space is already in the composition); this card**release a new entity**Connect the second off-screen scene
  ——A/B This card's turn comes only when there is no existing spatial relationship
- Division of work with spot flying line B (flyline-arc): flying line is the direction of dark background data flow
  Abstract representation (the line is the protagonist), this card is a bright field narrative journey (the messenger is the protagonist, the camera flies with it)
  ——When talking about data, use flying lines, and when talking about people, use messengers
- The messenger entity must come from action semantics (send → paper plane, upload → balloon, deploy → rocket),
  You can't tell the cause and effect just by flying around with any mascot.
- The center and zoom must be continuous on the switching frame of the three sections of the camera (zoom/fly/takeover) - demo
  zBase/zTake is equal to TAKEOVER [ 0 ] ( 0.62 ) so that the frame will not skip. Check this first when changing the timeline.
- The limit of 2.5D: props can only be silhouette-level shapes, and realistic props will expose "no true perspective";
  If you want to restore the texture of 3D, please go back to the original film route (the cost is one level higher)

## Reference implementation
reference-implementations/transition/paper-plane-messenger/
 (PaperPlaneMessenger.tsx)
Original film source: pitch-app 77 – 82s (re-3D original 2.5D downgrade)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
