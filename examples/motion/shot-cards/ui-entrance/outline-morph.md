---
name: omniailab-motion-svg-shape-morph
description: Smoothly morphs one 140-point closed contour into another and back again. The two shapes are first resampled to an identical point count in polar coordinates, combined with point-by-point radius interpolation + inOutCubic, a subtle scale breathing effect in the mid-morph phase, slow rotation, and a hue shift from 185° to 305°.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Contour Morphing

Applicable: Expressing abstract concepts of "morphological transition/adaptation/organic growth"; a transition beat before the opening logo, or a transitional shape between chapters.
Duration: Approx. 5.2s (156f @ 30fps)
Energy: Low (continuous flow without abrupt peaks, suitable as a background for voiceover or a breathing beat)

## Intent
The concept of "shapes changing" cannot be clearly conveyed simply by cross-fading two images—viewers will just see two things overlapping. True morphing makes the viewer believe it is always **the same object** changing its shape. Equal-point resampling combined with point-by-point interpolation is the technical guarantee of this "identity": no points are generated or destroyed, only the radius changes. Morphing back to the original form creates a closed loop—seeing the round trip lets the viewer know this is a reversible capability rather than a one-time transformation.

## Motion Core
- The two shapes are defined by polar coordinate functions rather than path strings:
  `rA(θ) = 76*(1 + 0.30*cos(3θ) + 0.05*sin(7θ+0.8))` and
  `rB(θ) = 76*(1 + 0.26*sin(5θ+1.2) + 0.06*cos(2θ))`—representing a trefoil and a five-petaled form, each carrying a layer of high-frequency perturbation for "organic" detail.
- Resampling: Both shapes are sampled at `i/140 * 2π` and stored in the `radA/radB` arrays, naturally guaranteeing equal point counts and one-to-one correspondence—this provides the exact point-alignment required by `morphTo`, obtained for free in polar coordinates.
- Interpolation occurs exclusively on the radius: `r = lerp(m, radA[i], radB[i])`, with angle remaining constant. This ensures that the intermediate interpolated state is always a non-self-intersecting closed curve, avoiding the knots commonly seen in path interpolation.
- The round trip utilizes two subtracted windows: `m1 = seg(t, 0.08, 0.42, E.inOutCubic)` (A→B) and `m2 = seg(t, 0.58, 0.92, E.inOutCubic)` (B→A), where `m = m1 - m2`—0 is A, 1 is B, and the middle 0.42→0.58 segment is the static pause of shape B (approx. 25f).
- Breathing and rotation are layered as secondary effects: `breath = 1 + 0.045*(sin(m1*π) + sin(m2*π))` causes the scale to expand during the **midpoints** of both transformations (expanding the most when the shape is least stable); `rot = sin(t*2π)*4°` follows an integer cycle, returning to zero on the final frame.
- Hue is bound to the form: `hue = lerp(m, 185, 305)`, simultaneously driving the stroke `hsl(hue,90%,66%)`, fill `hsla(hue,80%,58%,.14)`, and `drop-shadow` glow—color is a readout of the shape, not an independent decoration.
- Subtitles toggle `morphTo(shapeB)` / `morphTo(shapeA)` when `m > 0.5`, with opacity `0.4 + 0.6*|m-0.5|*2` peaking when the shape is at its "purest" and fading during the mid-morph transition.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Sample Points | N=140 | 140 points are sufficiently smooth on a 480×270 canvas (`L` straight segments are visually imperceptible); <60 points reveal polygonal edges, >300 points are pure waste. |
| Base Radius | BASE=76, Center (240,138) | 76 accounts for about 56% of the 270 height—leaving margin for the glow; if increased, verify whether the `-0.30` protrusions push out of the viewBox. |
| Shape A | `1 + 0.30cos(3θ) + 0.05sin(7θ+0.8)` | 3θ determines the number of petals, 0.30 determines the protrusion depth; when depth >0.5, the radius at the recesses approaches 0, pinching the shape into sharp corners. |
| Shape B | `1 + 0.26sin(5θ+1.2) + 0.06cos(2θ)` | Differing petal counts from A (5 vs 3) create morphing tension; identical petal counts would only result in the shape appearing to "rotate". |
| Morph Windows | 0.08→0.42 / 0.58→0.92, both inOutCubic | Stroke length 0.34 (≈53f); the slow start and slow end of inOut are key to an "organic" feel; switching to linear immediately reads as mechanical interpolation. |
| Midpoint Pause | 0.42→0.58 (≈25f) | This gives the audience time to recognize shape B; removing it reads as a back-and-forth swing rather than an A→B→A transition. |
| Breathing Amplitude | 0.045 × `sin(m*π)` | 4.5% breathing peaks midway through the morph; >10% reads as a scaling animation rather than morphological deformation. |
| Rotation | `sin(t*2π)*4°` (1 integer cycle) | 4° is a subliminal drift, returning to zero on the last frame for seamless looping; >15° reveals overall rotation, competing with the morph for attention. |
| Hue Range | 185°→305° (Cyan→Purple) | A 120° span gives the two shapes distinct identities; a span <40° renders the color change imperceptible, wasting the hue mapping. |

## Known Pitfalls
- Polar coordinate definitions inherently can only express shapes that have a single radius from the center at every angle—stars, petals, and teardrops work well, but **any shape concave enough to cause self-occlusion (C-shapes, rings, holes) cannot be expressed**. Morphing real logo contours requires switching to path resampling; this card's technical route does not apply.
- Paths are assembled using `L` (line to) straight segments rather than curve segments, relying on point density for concealment. If subjected to heavy scaling (>2x) or extremely thick strokes, angular edges will become visible—scale-heavy scenes require increasing N or switching to `C` (cubic bezier) segments.
- Reconstructs the entire `d` string every frame (140-point string concatenation × 2 paths). 480×270 runs effortlessly, but if multiple instances are placed on screen simultaneously or point counts reach 500, caching interpolation results must be considered.
- The two shape functions are hardcoded into the setup and are not parameterized. Changing shapes requires modifying the function body rather than passing arguments—when porting, it is recommended to elevate `rA/rB` as input parameters; otherwise, every variant will require a duplicate setup.
- The subtitle `morphTo(shapeB)` is self-explanatory placeholder text for the anime.js API and should be replaced with semantic text in the final cut or removed entirely.
- The background is hardcoded to `#0a0b10`, and the entire color scheme (90% saturation stroke + 8px glow) relies on a dark background. The glow fails on white backgrounds, and the 0.14 fill opacity becomes almost invisible; light themes require re-adjusting saturation and stroke widths.

## Reference Implementation
reference-implementations/ui-entrance/outline-morph/
(SvgShapeMorph.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
