---
name: omniailab-motion-magician-card-flourish
description: Pure black field with a blue starburst flash for 0.3s (X-shaped needle beams rotating 90° + central glow emitting micro-rays), card pops out from the flash point—hyper-speed spinning arc flying towards the camera, spin decaying as it approaches, instantaneous hard freeze near full frame, followed by sheen sweep upon freeze
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Starburst Card Pop

Applicable: Magical appearance for a single card/poster/cover (opening title main visual, product card reveal); pure black field; explosive point requiring a "conjured out of thin air" ritualistic feel
Duration: Flash 0.3s + Flight ~1.7s + Freeze display + Sheen sweep ~2s; Total 4.2s
Energy: High (one-time explosive point, static immediately after freeze)

## Intent
Magician flicking a card: A blue starburst flashes by, and the card appears to be conjured out of the light—popping out from an extreme distance at the center of the frame (visually a tiny dot), flying along an arc at hyper-speed towards the camera, and instantly hard-freezing into a near full-frame display upon reaching the center. Three magical pain points: **Flash First** (light is the ritual of "transformation", short and crisp at 0.3s), **Pop Rhythm** (takeoff slow-start buildup → sharp acceleration kick-out → decelerating arc upon arrival, slow-in → burst → decelerating arc), **Freeze Equals Silence** (no deceleration tail, no rebound, exactly 13 full spin rotations ensuring the frozen frame is perfectly front-facing).

## Motion Core
- Opening Starburst (final converged form of user reference image IMG_2505 across iterative rounds):
  - X-shaped **diagonal** needle-like beams (-38°/52° starting angle), overall **dynamic rotation of 90°** during the flash (easeInOut); major axis 840 / minor axis 420 (ratio 2:1)
  - Beams in pure saturated blue (#3f9bff → #2277f2 running through the entire length, white section restricted to the root 5%), three layers per axis: wide blurred glow envelope + bright main beam + overexposed fine core
  - Center **is not a white sphere**: micro bright spot (26px) + blue halo (140px) + a ring of 10 long-and-short alternating radiating spikes (slowly counter-rotating against the starburst)
  - Rhythm: Fade-in 2.5f → micro-flash → collapse, completed in 9f (0.3s)
- Pop Flight: Starts from an extremely distant center (scale ≈ 0.06), true perspective scale = F/(F+z) (z 14000 → 0); travel curve slow-in (first 14% of time covers 6%) → slope jump for pop → easeOut (cubic) deceleration; sinusoidal single-arch arc swinging out and pulling back to the center
- Spin: Exactly 13 full rotations along the card's diagonal axis; first 40% of travel is nearly uniform and ultra-fast, remaining 60% angular velocity decays by a power of 2.4 (slowing down as it gets closer to the camera), total rotation count guarantees a front-facing freeze
- Freeze: Fully frozen at f = TAKEOFF + 50, card height ≈ 94% of frame height (touching upper and lower bounds)
- Sheen Sweep: Stable for 8f after freeze, then a diagonal sheen band sweeps across from left to right once (overlay + screen dual layers + slight overall card brightness lift)

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Flash Duration | 9f (0.3s, user's precise fixed value; previously compressed round by round from 1.5s → 0.8s → 0.5s) | Light is a ritual, not the protagonist; >15f steals the card's spotlight |
| Starburst Rotation | Dynamically rotates 90° during flash (Precedent: static angles were rejected for "not seeing rotation") | Rotation must be visible frame by frame; >120° reads as a propeller |
| Beam Color | Pure saturated blue running through the entire length | White section too long or decaying too fast rejected as "insufficiently authentic"; cyan-blue looking greyish rejected as "needs to be blue" |
| Center | Micro bright spot + glow + radiating spikes | **White sphere rejected**—center is optical glow, not a solid sphere |
| Pop Curve | Slow-in 14% → burst → deceleration arc | Direct linear speed or pure easeOut lacks the buildup feel of a "pop" |
| Spin Decay | Power of 2.4 decay in the last 60% of travel | Constant speed all the way rejected as "should decay with distance when approaching the camera"; rotation count = guarantee for front-facing freeze |
| Freeze Size | Card height is 94% of frame height | Initial version at 1.0x rejected as "closer and larger, basically touching the top and bottom bounds" |
| Hard Freeze | Full freeze with zero rebound | Magical feel = instant stillness; rebound reads like a physical toy |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not battle-tested final versions; initial production runs must re-verify with real assets
- **Optical Texture Precedent Chain** (global methodology contributed by this card): Geometric color blocks rejected as "cheap 5-cent special effects" → optical realism remake → gaming feel + realism → user provides reference images for round-by-round convergence. Text feedback on textures has high information loss, **proactively ask users to drop reference images**
- Engineering pitfall: Fine needle beams **must not be placed inside CameraMotionBlur**—rotation gets split into striped ghosts by blur sampling (hidden source of "cheapness"); the flash layer must be rendered independently from motion blur
- Engineering pitfall: Starburst SVG viewBox must be ≥ beam length + rotational sweep radius, otherwise endpoints will be clipped into straight edges
- Division of labor with `card-flip-reveal`/`card-deal-fly-in`: Those two cards handle multi-card rhythm scenes for card flipping/dealing; this card is a single-card "conjured out of thin air" magic ritual, conjuring only one at a time

## Reference Implementation
reference-implementations/opening/starburst-pop-card/
(MagicianCardFlourish.tsx)
Original Source: None (custom-made per user dictation, converged through multiple iterative rounds)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
