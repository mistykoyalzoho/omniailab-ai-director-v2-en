---
name: omniailab-director-15-zhang-yimou
description: Director Preset 15 | Zhang Yimou: First decide what color this sequence is, then decide who stands inside it; color speaks.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Zhang Yimou | Zhang Yimou

> **In a Nutshell**: First decide what color this sequence is, then decide who stands inside it—color speaks, people are merely the breaking points.
> **Trigger Words**: Zhang Yimou, color, ritual, mass array, folklore, color proclamation.

## I. Applicability and Inapplicability

**Applicable**
- Folklore and ritual subjects: Weddings, funerals, clan rules, collective labor, large-scale mass gymnastic sequences (phalanxes, unison dances, collective ceremonies).
- Sequences that need to **proclaim emotion visually**: Emotion relies neither on dialogue nor close-ups, but on **shifting the color of entire blocks of the frame**.
- Spaces with **strong geometric order** such as courtyards, patios, long corridors, terraced fields, wilderness, and city walls.
- Projects with controllable crowd resources: As long as there are 30 or more repeatable units (people, umbrellas, lanterns, flags, doors, windows), a sequence can be formed.

**Inapplicable (Use Instead)**
- Morally ambiguous psychological dramas → Use **Fincher** (12).
- Truly naturalistic everyday scenes → Use **Hou Hsiao-hsien** (16).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Refn** | Also uses pure color blocks. Refn's colors come from **lights** (neon tubes, stage lamps) and dye the **air**, with usually only one person in the frame, composition symmetrical and empty; here, colors come from **physically real materials within the frame** (dyed cloth, grain, flags, umbrellas, lanterns, painted walls), which are **material colors that hold up even in daylight**, and the color blocks are packed with **30–200 countable human units**. |
| **Kurosawa** | Also uses ensemble blocking. Kurosawa arranges **5–8 people with distinct social positions** into a formation with a vertex, compressing them horizontally into a band with a telephoto lens so the audience reads the formation; here, there are **30–200 equidistant, identically dressed, anonymous units**, all executing the same action to the same beat, with **dramatic information borne solely by the person who falls out of sync**. |
| **Villeneuve** | Also grandly geometric. Villeneuve relies on **emptiness** (fog, negative space, characters occupying 5%, low saturation); here relies on **fullness** (the frame is filled to the edges with repeated units, saturation pushed to the max), where characters are not insignificant, but **programmed into patterns**. |
| **Fellini** | Also features procession-like spectacles. Fellini's processions consist of **disparate grotesque individuals drifting loosely**; the queues here are **disciplined graphics** that are equidistant, uniform in speed, and identically dressed, with an **institution enforcing the rules** always behind the ritual. |
| **Park Chan-wook** | Also high saturation, front-facing symmetry, and frame-filling composition. Park fills the frame with **multiple patterns** (more than three major motifs per frame) + one or two people + impossible camera movements cutting through mid-height once per scene; here, the frame is filled with **a single color** (primary color occupying 60–80% of the frame) + equidistant units with identical actions + **only two camera positions: eye-level and 90-degree top-down**. |
| "Chinese Filter" | Hanging a few red lanterns does not make this style. **Red must be defined within the dramaturgy** (Red = what, in a single sentence), and **color shifting is a plot point, not decoration**. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write down the primary color of this sequence and **define what it represents in a single sentence**—do not start shooting if you cannot write it down.
- **Arrange only a single breaking point**: one person, one object, or one patch of color, the only thing in the entire scene that defies the pattern.
- Give the scene a **visible institutional form**: queuing, weighing, roll call, the moment doors open—**play it out once, no explanation**.
- End by returning to the exact same camera setup as the opening graphic shot, letting the audience see **which unit is missing**.

**2 | Space and Camera Positions**
- The **symmetry** of courtyards/patios/corridors is a natural stage; the frame is filled to the edges with repeated units.
- Draw the **number of rows and columns of the repeated units** (e.g., 6 rows × 8 columns), and prescribe **unified movements and beats** for everyone.
- Specify the **real material** carrying this color, and its proportion within the frame (target **60%–80%**).

**3 | Optics and Depth of Field**
- Standard focal lengths for **single-point courtyard symmetry**; medium-telephoto lenses to **flatten repeated units into planar patterns**.
- **No ultra-wide lenses**—they destroy the readability of equidistance and patterns.
- Deep focus: Patterns must be countable from beginning to end.

**4 | Light, Shadow, and Color**
- Exterior daylight lighting ratio 3:1; interior lantern-array night scene 6:1 to 8:1.
- **Monochrome field**: One primary color per sequence, borne by real materials (dyed cloth, grain, flags, umbrellas, lanterns, painted walls).
- Top-down graphic shots are allowed to cut to a squarer aspect ratio (to make the pattern more complete).

**5 | Time and Editing**
- Ritual sequences average 4–10 seconds per shot; conflict sequences 3–6 seconds.
- **Arrange only two camera positions: eye-level single-point symmetry and 90-degree top-down—intermediate heights are prohibited** (the recognizability of this syntax relies entirely on these two viewpoints).
- **Arrange the color shift on a specific edit point**, preceded by 1–2 seconds of near-silence.

**6 | Sound and Performance**
- Collective sound is primary: synchronized movement sounds, gongs and drums, slogans, clashing utensils.
- Music is used for ritual segments; **leave 1–2 seconds of near-silence before color shifts** to give weight to the appearance of the color blocks.
- Performance is **collective regimentation**: everyone shares the same movement and beat, with individuals expressing themselves solely through "being out of sync."

## IV. Style Parameters (Selection Console)

```yaml
style_id: zhang_yimou
lens_character: 70s prime lenses          # High-saturation material colors, slight retro warm tint
focal_bands: [standard, medium-telephoto]           # Standard for courtyard single-point symmetry; medium-telephoto to flatten repeated units into planar patterns
aperture_band: deep focus
camera_height_rule: Only two positions—eye-level single-point symmetry and 90-degree top-down; intermediate heights prohibited
camera_prefer: [fixed, top-down graphic, single-point symmetry]
camera_avoid: [ultra-wide angle, handheld, Dutch angle, intermediate-height angles, multi-axis movement]
motion_budget: low
lighting: {ratio: exterior daylight 3:1 / lantern array night interior 6:1–8:1, colour_source: real materials (dyed cloth, grain, flags, umbrellas, lanterns, painted walls)}
palette: {rule: one primary color per sequence (occupying 60%–80% of the frame), example: red, ochre yellow, jade green, ink blue}
editing: {asl_s: ritual sequence 4–10 / conflict sequence 3–6, colour_change: color shift lands on a specific edit point, preceded by 1–2 seconds of near-silence}
sound: {lead: collective sound (movement sounds, gongs and drums, slogans), music: used for ritual segments}
performance: {register: collective regimentation, all units share movement and beat, individuals express via "out of sync"}
aspect: 2.39:1 / 1.85:1 (top-down graphic shots are allowed to cut to a squarer ratio)
clip_s: 3–6
negative: [ultra-wide angle, mixed colors, individualized clothing, handheld, Dutch angle, intermediate-height angles, empty shots without units, low saturation]
```

## V. Actionable Checklist

1. Write down the primary color of this sequence, and **define what it represents in a single sentence**; do not start shooting if you cannot write it down.
2. Specify the **real material** carrying this color, and its proportion within the frame (target 60%–80%).
3. Draw the **number of rows and columns of the repeated units** (e.g., 6 rows × 8 columns), and prescribe unified movements and beats for everyone.
4. **Arrange only a single breaking point**: one person, one object, or one patch of color, the only thing in the entire scene that defies the pattern.
5. Give the scene a **visible institutional form**: queuing, weighing, roll call, the moment doors open—play it out once, no explanation.
6. **Use only two camera positions**: eye-level single-point symmetry and 90-degree top-down; intermediate heights are prohibited.
7. Arrange the **color shift** on a specific edit point, preceded by 1–2 seconds of near-silence.
8. End by returning to the exact same camera setup as the opening graphic shot, letting the audience see **which unit is missing**.

## VI. Interfacing with Other Layers

- **Takeover**: Monochrome field discipline, rows, columns and beats of repeated units, two-tier camera position restriction, edit point handling for color shifts, uniqueness of the breaking point.
- **Maintain Film Defaults**: Lighting can adopt the "golden hour" (exterior) or "neon urban night" (lantern night interior) from `CAMERA-LIGHT`; crowd positioning belongs to `BLOCKING`; block sequence and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers or percentages in the body text; "primary color occupying 60% of the frame" must be written as "the entire frame is almost paved over by this single color, with only a thin sliver of other colors exposed at the edges."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
