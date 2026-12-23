---
name: omniailab-director-07-bergman
description: Director Preset 07 | Bergman — Camera directly in front of the line of sight, the entire face caught within the depth of field, and then no cuts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Bergman | Ingmar Bergman

> **In a Sentence**: Place the camera directly in front of the line of sight, use a telephoto lens to keep the entire face sharp, and do not cut.
> **Trigger Words**: Bergman, chamber drama, confrontation, marriage and faith, psychological breakdown, low-budget high-intensity.

## I. Applicability and Inapplicability

**Applicable**
- Chamber dramas, conflicts in marriage and intimacy, crises of faith, death anxiety, family trauma, confession and interrogation, psychological breakdown.
- Two-person dialogues; monologues; sequences that require **completing the entire emotional arc without changing settings within 3–5 minutes**.
- Low-budget projects that require high-intensity drama using **minimal assets** (one room, two faces, one window).

**Inapplicable (Use Instead)**
- Action, ensemble casts, spatial spectacles -> Use **Akira Kurosawa** (04) or **Steven Spielberg** (01).
- Narratives requiring the audience to follow external objectives -> Use **Christopher Nolan** (10) or **Martin Scorsese** (05).

## II. Anti-References: Most Easily Confused Adjacent Directors

| Adjacent Style | Difference in Mechanism |
|---|---|
| Generic Art-Film Close-Up | The close-up here is **not about a "pretty face"**: the camera is directly in front of the actor, the lens axis forms **an angle of less than 10 degrees** with their gaze axis, the actor nearly stares directly into the lens, and the audience is given no angle to sidestep or look away. |
| Shallow-Focus Atmosphere | Also uses a telephoto lens, but **the aperture is stopped down so that the entire face falls within the depth of field**—avoiding the softening effect where "the eyes are sharp while the ears blur"—every part of the face must remain open to scrutiny. |
| **Andrei Tarkovsky** | Tarkovsky's faces often turn away from the camera or are obstructed by foreground elements, placing crises in the relationship between human and environment; here, the crisis is **pressed into the facial close-up** (the face occupies over 60% of the frame). |
| Standard Shot-Reverse-Shot | Does not rely on alternating fixed A/B setups. **Two faces are often juxtaposed within the same frame** (one frontal, one in profile, or staggered foreground-background), with relational shifts achieved through intra-frame movement rather than cutting between setups. |
| Slow Cinema | The long take is not meant to let time pass or invite audience meditation, but **to prevent the audience from escaping**: every long take must contain an identifiable **psychological turning point** within it (a swallow, an interrupted breath, a lowered gaze); if none exists, the take must be shortened. |
| Scenes Requiring Tears | The highest intensity is **"not crying yet, but the face is collapsing"**—demanding visible suppression, not explosive externalized emotion. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Compress conflict into **a single room, a single night, 2–3 characters**; strip away all external events.
- Label every round of dialogue with "**which peeled-back layer it is**," ensuring the layer count increases monotonically—the conversation must peel away layer by layer.
- Arrange **one power flip** throughout the scene, and note the minute at which it occurs.
- The ending **offers no reconciliation, but "seeing more clearly"**: write down the one thing the audience knows now that they did not know at the start.

**2 | Space and Camera**
- The interior is a cage: space remains unchanged, and characters move within the frame to complete relational shifts.
- **Dual-face juxtaposition** is the primary composition: one frontal and one in profile, or staggered foreground-background; the sense of distance is borne by the characters' front-to-back positions and orientations.
- The camera is directly in front of the line of sight, allowing for a near-direct gaze into the lens (an un-cut stare).

**3 | Optics and Depth of Field**
- Shoot faces with a telephoto lens, keeping **the entire face within the depth of field** (everything from the tip of the nose to the auricle is sharp)—every inch of the face must remain open to scrutiny.
- Dual-face compositions can use shallow depth of field, shifting focus between the two faces (rack focus).
- The aspect ratio is **close to square**, filling the face vertically; an overly wide frame leaves dead space on either side of the face.

**4 | Light, Shadow, and Color**
- **Inquisitive lighting**: 6:1 single-sided hard light, with the other side unfilled; half the face remains in shadow, forcing the audience to actively look into that half.
- Dominated by grayish-blue, grayish-green, near-black, and near-white; **skin is not beautified**, and the texture must be raw (pores, sweat, grain).
- The light source comes from a window or a single desk lamp, with a clear, fixed direction.

**5 | Time and Editing**
- Average shot length **20–90 seconds**; a 4-minute scene uses only 5–8 shots.
- **Mark at least one psychological turning point within each long take**; shorten the take if there is no turning point.
- Cutting points land on the moment "the person has already changed," not on the action.

**6 | Sound and Performance**
- **Silence is dialogue**: designate 2–3 pauses of 4–8 seconds, and clearly specify whom the camera is shooting during these moments.
- Score is minimal or absent; ambient sound (clock, radiator, distant traffic) carries the sense of time.
- Performance is **visible suppression**: swallowing, interrupted breath, lowered gaze, hands tightening on knees.

## IV. Style Parameters (Selection Console)

```yaml
style_id: bergman
lens_character: Flagship modern prime
focal_bands: [Medium-telephoto]                 # Telephoto for single face with full depth of field; shallow DOF with rack focus allowed for dual-face compositions
aperture_band: Deep focus (single face) / Ultra-shallow (dual-face rack focus)
camera_height: Directly in front of the line of sight, angle between lens axis and gaze axis < 10 degrees
camera_prefer: [Fixed, Extremely slow push-in, Intra-frame rack focus]
camera_avoid: [Handheld, Dutch angle, Orbiting, Fast-cutting reverse shots, Moving camera]
motion_budget: Extremely low
lighting: {ratio: 6:1, fill: Unfilled shadow side while retaining contours, source: Window or single desk lamp, skin: Unbeautified, preserving texture}
palette: {dominant: Grayish-blue, grayish-green, near-black, near-white, saturation: Extremely low}
editing: {asl_s: 20–90 (5–8 shots for a 4-minute scene), cut_on: The moment the person has already changed}
sound: {silence: 2–3 pauses of 4–8 seconds specifying who is on camera, music: Minimal or none, ambience: Clock, radiator, distant traffic}
performance: {register: Visible suppression (swallowing, interrupted breath, lowered gaze, tightening hands)}
aspect: 1.37:1 / 4:3
clip_s: 8–15 (Maximum length while tools maintain identity stability)
negative: [Handheld, Fast-cutting reverse shots, Beautifying soft light, Shallow blur across the entire face, Sentimental score, Large empty vistas]
```

## V. Actionable Checklist

1. Compress conflict into **a single room, a single night, 2–3 characters**; strip away all external events.
2. Label every round of dialogue with "**which peeled-back layer it is**," ensuring the layer count increases monotonically.
3. Arrange **one power flip** throughout the scene, noting the minute it occurs.
4. Use 2–4 **frontal gaze close-ups** per scene, with the camera deviating no more than 10 degrees from the gaze axis.
5. Place the key light directly to the side of the actor, with a 6:1 lighting ratio and an unfilled shadow side.
6. Designate 2–3 instances of **silence** lasting 4–8 seconds, clearly specifying whom the camera is shooting.
7. Mark at least one **psychological turning point** within each long take; shorten the take if none exists.
8. The ending offers no reconciliation, but "seeing more clearly."

## VI. Integration with Other Layers

- **Takeover**: Close-up camera discipline (gaze axis angle), full-face depth of field requirement, single-sided hard light positioning and ratio, intra-long-take turning point rules, use of silence, suppressive performance register.
- **Maintain Film Defaults**: Lighting can adopt the "high-contrast three-point" style from `CAMERA-LIGHT` (a variant of single-sided hard light); emotional propositions belong to `EMOTION`; performance tasks belong to `ACTING`.
- **Hard Constraints**: Do not write aperture values in the prose; "the entire face falls within the depth of field" must be written as "sharp and clear from the tip of the nose to the auricle, with no part blurred out."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
