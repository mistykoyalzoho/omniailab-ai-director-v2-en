---
name: omniailab-motion-morph-from-primitive
description: Primitive Morph: Zhengyuan takes a breath(anticipation)after SVG path interpolation 24f Grow rounded card outline, Content fades in
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Primitive Morph

Use cases: graphics/icon/Admission of card outline class subject; logo→UI Classic primitives for containers
Duration: ~4.7s(Breathe 20f + deformation 24f + Content fades in 12f)
Energy: Medium-low

## Intent
The admission library is full of"come in from outside": fly in, smash down, Turn over, The subject exists outside the painting in advance;
This card is**grow on the spot**: Draw a perfect circle in the center of the picture. Take a breath first.(scale
1→1.12→1), Then the outline is continuously deformed into a rounded rectangular card., Content fades in again.prototype
The beat of staying and breathing is the preparation action: disney anticipation graphics translation:
Yuanxian"Inhale", The audience knew it was going to change, The deformation itself therefore requires no explanation.
Graphics only/icon/card outline body: Bitmap screenshots cannot morph.

## Core motion design
- **Circle and rounded rectangle are written as isomorphisms path**: M + 8 segment cubic(4 The third point of the straight edge segment
  do degradation cubic + 4 fillet section kappa formula k=4/3·tan(Δθ/4)), command by command
  numerical value lerp generate d string, Frame driven fully deterministic
- The circular anchor point takes the same azimuth angle as the rectangular anchor point, guarantee t=0 It's a standard perfect circle, No self-crossing
- breathing beat scale 1→1.12→1(spec 1.06 Can't see clearly, Appreciable after adding code: sensible
  Same family of precedents); Used for both breathing and transformation Easing.inOut(cubic), interpolate full clamp
- The content is HTML layered on SVG on, After deformation is completed 12f fade in, Don't do it path Embedded
- timeline 140f: 0–10 Let stand|10–30 Breathe|30–54 deformation|56–68 content
  fade in|68–140 Really still 72f

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Breathing range | 1→1.12→1, 20f inOut cubic | <1.1 Can't read"Inhale"; >1.2 It's like exploding, not deforming |
| prototype stay | Let stand 10f + Breathe 20f, total 30f Just started to deform | stay <15f Can't read"Prepare", The deformation appears abrupt |
| Deformation duration | 24f | Too fast like switching, Too slow like melting; 24f Yes"grow"speed |
| target form | 520×300 rounded rectangle card(demo value) | The larger the fillet, the better the isomorphism of the circle., The middle section becomes smoother |
| Content fades in | After the deformation is settled 2f from, 12f fade in | Enter the content before the transformation is complete = The content follows the outline |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- **Do not overlap other animations during transformation**: morph It's all the information, fly in at the same time/
  Discoloration/Shaking will"grow out"diluted to"Move around"
- Bitmap screenshots cannot morph: This card is only valid for vector outlines, Please send back a screenshot of the page
  Conventional methods for entering the library
- path The number of commands at both ends of the interpolation must be strictly isomorphic.(Same as M+8C), Incomplete number of commands
  Will jump in the middle; When changing the target shape, first align the anchor points and then adjust the parameters.
- The middle part of the deformation is"barrel shape"Transition is normal form(QA Jurisprudence), Not a gangster;
  Selfing occurs/The spike is the anchor point and the azimuth angle is not aligned.

## Reference implementation
reference-implementations/ui-entrance/prototype-morph/
(MorphFromPrimitive.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
