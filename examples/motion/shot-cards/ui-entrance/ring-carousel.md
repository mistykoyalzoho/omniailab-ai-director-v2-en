---
name: omniailab-motion-carousel-3d
description: 8 cards arranged in a 190px radius ring via sin/cos rotating uniformly as a whole circle for one turn. Each card only revolves around the Y-axis with its own billboard facing outward. Front and back dual layers share same-direction texturing paired with backface-visibility:hidden to ensure upright orientation without inversion at any moment, with the camera pinned at a shallow high-angle close-up throughout.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Circular Carousel

One-liner: 8 cards arranged in a 190px radius ring via sin/cos rotating uniformly as a whole circle for one turn. Each card only revolves around the Y-axis with its own billboard facing outward. Front and back dual layers share same-direction texturing paired with backface-visibility:hidden to ensure upright orientation without inversion at any moment, with the camera pinned at a shallow high-angle close-up throughout.
Applicability: Portfolio/template library/integration list loop displays; background shots or landing page heroes requiring seamless loops.
Duration: Approx. 5.6s (168f@30fps)
Energy: Medium (uniform and unchanging, steady-state motion capable of infinite looping)

## Intent
The easiest way to display "a group of items" is to arrange them in a horizontal slider row, but horizontal sliders have a start and an end. A ring does not—it loops naturally, and viewers never feel like it has "finished playing" no matter how long they watch. What this card truly solves is the most common pitfall of ring carousels: the back of the cards. The solution is dual-sided same-direction texturing, ensuring that looking from inside or outside the ring yields the exact same upright card, and a full rotation of the ring will never produce a mirrored or inverted frame at any point.

## Motion Core
- The on-ring positioning formula is just one line: `transform: rotateY(i*360/N) translateZ(RADIUS)`—first rotate to one's own azimuth angle, then push out by the radius along the new Z-axis. This step accomplishes both layout and billboard simultaneously: the card's normal vector naturally faces outward.
- Whole-ring rotation relies on the parent layer: `ring.style.transform = rotateY(t*360)`, while each card's own transform is reset every frame to an unchanging base value. **Cards never rotate around the X or Z axes**, which is the fundamental guarantee for "always upright".
- Dual-sided same-direction texturing: front and back use the **exact same faceHtml**, with the back additionally applying `rotateY(180deg)`, and both layers set with `backface-visibility:hidden`. Thus, the front is seen from outside the ring and the back from inside, with both contents facing the same direction—if only a single layer were used, mirrored text would appear when rotating to the back of the ring.
- Camera fixed, not moving a single frame: `cam.style.transform = translateZ(-90px) rotateX(-8deg) translateY(-10px)` is set in setup and never changed afterwards. All motion comes from the ring's rotation, keeping the viewer's viewpoint steady—this is a "gallery" rather than a "roller coaster".
- `perspective: 950px` is applied to the scene, `transform-style: preserve-3d` is applied to the cam and ring; the card container also requires preserve-3d to allow both face layers to independently participate in 3D sorting.
- Ground reflection disk: a 460x460 circle with `rotateX(90deg)` laid flat, with radial gradient fading from 14% blue-purple opacity down to 0, giving the ring a landing reference—without it, the ring would look suspended in mid-air.
- `spin = t*360` is exactly one full circle, making the last frame and first frame completely identical, resulting in a naturally seamless loop.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Card Count | N=8 (Azimuth interval 45°) | 8 cards on a 190px radius do not block each other front and back; >12 cards will overlap edges, requiring a simultaneous increase in RADIUS |
| Radius | RADIUS=190px (Card 92x124) | Radius-to-card-width ratio ≈2 is the sweet spot for spacing; at <1.5 times, cards on the back of the ring squeeze out from the gaps of front cards, making the visual cluttered |
| Rotation Speed | `t*360` = 1 full turn per video | The number of turns must be an integer to loop; changing to 2 turns will double the speed while remaining seamless, whereas non-integers cause end-frame jumping |
| Perspective | `perspective: 950px` | 950 provides a relatively flat perspective relative to the 190 radius; adjusting below 500 will cause nearby cards to enlarge exaggeratedly, reading as a fisheye lens |
| Camera Pitch Angle | `rotateX(-8deg)` | -8° is just a "slight high angle", just enough to reveal the ground disk; at >-20° the ring flattens into an ellipse, weakening the upright feel of the cards due to perspective |
| Camera Push-in | `translateZ(-90px)` | Negative values pull the camera back (making the ring appear smaller); positive values push in, causing nearby cards to crash out of the frame |
| Card Size | 92x124 (`left:-46px, top:-62px` self-centered) | Size and negative offset are a bound pair; changing size requires altering the offset accordingly, otherwise the entire ring will be off-center |
| Ground Disk | 460x460, `rotateX(90deg)`, 14% opacity | Diameter must be about 2.4 times the radius to encompass the entire ring; opacity >30% reads as a solid floor rather than a reflection |

## Known Pitfalls
- Uniform motion without change is both a characteristic and a limitation of this card: **it has neither a beginning nor an end**. When used as a master shot, it may appear flat; it is well-suited as a background layer, loop footage, or used in combination with foreground text/camera movement.
- The 8 cards' transforms are reset every frame, but the values are constant (`rotateY(c.base) translateZ(RADIUS)`)—this is to make the fact that "cards do not participate in rotation themselves" explicitly visible in code, not an omission. When porting, do not "optimize" it into a single setup call, otherwise there will be no anchor point if you want to add "card micro-movements" later.
- `backface-visibility:hidden` requires the `-webkit-` prefix in some WebKit browsers (already doubled in code). Omitting the prefix will result in both face layers being visible simultaneously, causing card contents to overlap into a mess.
- The card face consists of geometric characters + `CARD 0X` numbering + two skeletal bar placeholders, with the hue starting at 200 and incrementing by +22 per card as a demonstration distinction method. For production deployment, replace with real screenshots, **and both front/back must be replaced with the exact same content**, otherwise the premise of dual-sided same-direction texturing is broken.
- When the ring rotates to the back, the cards are "the front side facing away from the viewer" (viewing the back layer), so the content remains readable at all times—but this also means there is no room for a "flip reveal". Achieving a flip requires abandoning the backface-hidden approach and building a separate system.
- Dark radial background (`#131120`→`#0a0b10`) + card inner shadow/highlight form a matched set; after switching to a white background, the drop shadow of `0 12px 34px rgba(0,0,0,.5)` will look dirty and require re-tuning.

## Reference Implementation
reference-implementations/ui-entrance/ring-carousel/
(Carousel3D.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
