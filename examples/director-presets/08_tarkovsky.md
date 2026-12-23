---
name: omniailab-director-08-tarkovsky
description: Director Preset 08 | Tarkovsky—The camera stands still, letting water, fire, and time perform in place of the characters.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Andrei Tarkovsky

> **In a nutshell**: The camera stands still, letting water, fire, and time within the frame perform on behalf of the characters.
> **Trigger words**: Tarkovsky, long take, poetic, faith, ruins, slow cinema.

## I. Applicability and Non-Applicability

**Applicable**
- Poetic cinema, spiritual and faith crises, sci-fi parables, narrative of memory, **ruins and spaces invaded by nature**, slow cinema, sequences where dreams and reality overlap seamlessly.
- Also suitable for **ultra-low-budget yet controlled-environment** projects: a single room, a damp wall, and a basin of water can constitute a sequence.

**Not Applicable (Use Instead)**
- Commercial films requiring three pieces of information to be conveyed within 30 seconds -> Use **Nolan** (10) or **Fincher** (12).
- Action films, content centered on editing rhythm -> Use **Scorsese** (05).

## II. Counter-Examples: Most Easily Confused Adjacent Directors

| Adjacent Director | The Difference in Mechanism |
|---|---|
| **Bi Gan** | Also uses long takes and water. Tarkovsky's camera **barely shifts** (no more than 1 meter within 10 seconds), and the tension is **vertical**—water dripping from the ceiling, characters sinking, looking up at the canopy. Bi Gan uses continuous **horizontal drifting**, passing through doors and bridges to change geography, stitching dreams together through movement. |
| **Villeneuve** | Also slow. Villeneuve's slowness stems from **scale**: pulling back dozens of meters where figures occupy only 5%–15% of the frame height, with fog stretched into depth gradients varying by several stops. Tarkovsky's slowness stems from **texture**: pressing the camera within 1 meter to observe the grain of damp wood, with characters often reduced to just the back of a neck. |
| **Hou Hsiao-hsien** | Hou's frames must feature people living their daily lives, and no symbolic elements are permitted to enter. Tarkovsky's frames allow water, fire, and fog to perform for the characters, often clearing the humans out of the frame. |
| Generic "Slow Cinema" | **Not locking off the camera and waiting idly.** The edit is static, but the image is not—**each shot contains at least two continuously moving natural elements** (fire burning, rain falling, wind blowing grass, steam drifting across the frame). |
| Artificial Stage-Like Color Blocking | That approach relies on artificial color blocks and absolute symmetry; the colors here come from **mud, rust, damp wood, and a candle flame**, with composition featuring asymmetrical depth layering. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write out the **spiritual problem** of the scene in a single sentence, **without plot keywords** (e.g., "How man confronts that in which he no longer believes" is acceptable; "He goes to seek revenge on an old friend" is not).
- Cut dialogue to **under 40 characters**; extra information must be borne by physical objects.
- Leave an **unexplained action** at the end: setting something down, igniting, kneeling, leaving.

**2 | Space and Camera Placement**
- Compress the scene into **1–2 shots**, deleting all reverse angles.
- Design a **vertical line**: the source at the top of the frame (dripping water, tree canopy, skylight) -> the path in the middle (character, wall) -> the accumulation at the bottom (puddle, mud, pile of fire).
- Find a **reflective surface** to place in the foreground (puddle, glass, damp brick) and position it further than 2.5 meters away, otherwise deep focus cannot preserve it.

**3 | Optics and Depth of Field**
- From wide to standard focal lengths, **establish hierarchy through depth of field rather than cuts** (foreground textures, mid-ground figures, and background walls are all readable within the same frame).
- Press the camera within **1 meter** to observe textures—wood grain, rust, fabric fibers, skin moisture.

**4 | Light, Shadow, and Color**
- Lighting ratio **2:1 to 3:1**, soft and low-contrast; light sources are mostly natural or candle-based.
- Muddy brown, damp lime, moss green, and sepia dominate; colors must originate from **real materials**, avoiding artificial color blocks.
- The direction of light must be justifiable: coming from a window, a door crack, or fire.

**5 | Time and Editing**
- Average shot length **30–90 seconds**.
- **The edit is static, the image is not**: at least two continuously moving natural elements per shot.
- The sense of time stems from the act of waiting itself; montage compression is not used.

**6 | Sound and Performance**
- Arrange for **silence lasting over 5 seconds**, and determine what the audience should hear during this time.
- Environmental sound dominates (water, fire, wind, distant metal); minimal score, used only at sequence boundaries.
- Performances are **subdued and inward**: characters often face away or sideways to the camera, moving slowly and not for the sake of being watched.

## IV. Style Parameters (Selection Console)

```yaml
style_id: tarkovsky
lens_character: Warm cinematic primes
focal_bands: [Standard Wide, Standard]           # Wide to standard, deep-focus layering
aperture_band: Deep Focus
camera_prefer: [Fully locked off, Extremely slow vertical or subtle push-in/pull-out (displacement < 1 meter within 10s)]
camera_avoid: [Handheld, Tracking across, Rapid movement, Reverse angle, Cutting]
motion_budget: Extremely low (near zero)
lighting: {ratio: 2:1–3:1, quality: Soft, low-contrast, source: Natural light or candle, direction: Justifiable (window, door gap, fire)}
palette: {dominant: Muddy brown, damp lime, moss green, sepia, source: Real materials}
editing: {asl_s: 30–90, still_frame_moving: At least two continuously moving natural elements per shot}
sound: {silence: One instance over 5 seconds specifying what is heard, lead: Water, fire, wind, distant metal, music: Minimal}
performance: {register: Subdued and inward, slow movement not for being watched, framing: Often backing or side-turning}
aspect: 1.66:1 / 4:3 (Vertical headroom reserved for ceilings, canopies, and dripping water)
clip_s: 8–15 (Take the longest single take allowed by the tool; prefer one long take over three short shots)
negative: [Handheld, Fast editing, Reverse angle, Artificial color blocks, High saturation, Wall-to-wall score, Empty shot with no motion elements, Moving camera]
```

## V. Actionable Checklist

1. Write out the **spiritual problem** of the scene in a single sentence, devoid of plot keywords.
2. Specify **two continuously moving natural elements** and state which layer each occupies within the shot.
3. Compress the scene into **1–2 shots**, eliminating all reverse angles.
4. Find a **reflective surface** to place in the foreground (puddle, glass, damp brick) and position it beyond 2.5 meters.
5. Design a **vertical line**: source above, path in the middle, accumulation below.
6. Cut dialogue to under 40 characters, shifting excess information to physical objects.
7. Arrange a silence of over 5 seconds and determine what the audience should hear.
8. Leave an unexplained action at the end: setting down, igniting, kneeling, leaving.

## VI. Integration with Other Layers

- **Takeover**: Long take duration and "static frame + moving elements" rule, vertical pressure composition, reflective foreground method, dialogue compression, and use of silence.
- **Maintain Global Defaults**: Lighting can draw from `CAMERA-LIGHT`'s "Blue Hour" or "Dust Beams"; positioning and pathing belong to `BLOCKING`; block sequence and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length or depth of field numerical values in the body text; "deep-focus layering" must be written as "wood grain in the foreground, figures in the mid-ground, and walls in the distance are all clear within the same frame."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
