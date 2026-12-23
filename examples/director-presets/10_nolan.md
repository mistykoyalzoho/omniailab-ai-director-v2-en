---
name: omniailab-director-10-nolan
description: Director Preset 10 | Christopher Nolan: Explain the rules clearly first, then make multiple timelines converge on the same countdown.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Nolan | Christopher Nolan

> **In a nutshell**: Explain the rules clearly first, then have three timelines converge simultaneously on the same countdown.
> **Trigger words**: Nolan, mind-bending, time, rules, high-concept, cross-cutting

## I. Applicability and Inapplicability

**Applicable**
- High-concept sci-fi thrillers, time and memory structures, psychological puzzles, identity dilemmas, mission-driven films, multi-line parallel climaxes, and sequences that require the "**audience to learn the rules while watching**."
- Also suitable for short films with **limited budgets but structurally showy techniques**: one rule, two spaces, three lines.

**Inapplicable (Use who instead)**
- Atmospheric poetic cinema → Use **Tarkovsky** (08) or **Malick** (18).
- Pure character-relationship drama → Use **Bergman** (07) or **Hou Hsiao-hsien** (16).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Villeneuve** | Also shoots colossal objects and large scales. Villeneuve lets the camera **pause and look at it** (single shots over 12 seconds motionless, with people occupying only 5% of the frame); here, the camera **works beside** the giant object, cutting across three lines simultaneously with an average single shot of 3 seconds, and characters **are forever doing something on a time limit**. |
| **Fincher** | Also cool, restrained, and rational. Fincher's tension comes from **evidence gaps**—the audience has only one more unit of evidence than the investigator, and the rules are **never handed over**; the tension here comes from the **countdown**—the rules are fully handed to the audience within the first 90 seconds, and the remaining suspense is simply **whether time is running out**. |
| **Tarkovsky** | Also deals with time. Tarkovsky lets time **accumulate within a single shot**; here, time is **cut into comparable chunks**, generating emotion through structural revelation rather than duration accumulation. |
| General "Sci-Fi Feel" | **Prohibit glowing holographic UIs, floating blue data, and cyber-neon streetscapes.** The texture is concrete, steel, canvas, sweat, and real daylight; **futurism comes from rules, not from interfaces.** |
| Action Blockbuster Spectacle Logic | **Delete any shot that does not change the audience's understanding of the rules**—no matter how good it looks. The danger must be something the audience can deduce themselves. |
| Low-Frequency Sound Wall Hypnosis | That kind of sound wall is used to **make time stand still**; the sound wall here is a **metronome**, used to tell the audience how much time is left. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write the rule in **no more than 25 words** and specify **at which second** it is demonstrated.
- Write how the rule **harms what the protagonist cares about most** (the rule must be connected to people, otherwise it is just a setting).
- Give each line an **independent countdown**, writing down their respective durations and time of zeroing.
- **The final choice simultaneously solves the puzzle and releases emotion, both accomplished through a single action.**

**2 | Space and Camera Placement**
- Characters are always doing something **on a time limit**—there must be a visible timing object in the space (watch, light, mechanical cycle).
- List the cycle lengths of the three cross-rotating segments (e.g., 12 seconds / 6 seconds / 3 seconds), and cut according to this cycle.
- Colossal objects are "workplaces" rather than "objects of appreciation": people operate standing next to them, rather than looking up at them.

**3 | Optics and Depth of Field**
- **Wide angles primarily**; wide angles can get as close as 60–90 cm to shoot hands and tools, giving physical weight; standard focal lengths are the upper limit of medium-long lenses (no telephoto compression).
- Balanced depth of field: the audience needs to see how the rules operate in space.

**4 | Light, Shadow, and Color**
- Lighting ratio **3:1 to 4:1**, natural, unpretentious, without added dramatic lighting.
- Concrete gray, steel blue, black, and canvas khaki as primary colors; **low saturation**, textural feel achieved through reflections and textures.
- Real daylight and practical lights are permitted; no "futuristic" glowing devices.

**5 | Time and Editing**
- Average shot length **2–5 seconds**.
- **Each line is made separately, with cross-cutting completed at the editing desk**—do not ask the model to cut lines within a single clip.
- Editing is structural: the audience should feel that "three timelines are diminishing simultaneously."
- Wide aspect ratio (taller than standard widescreen, vertical headroom left for the sky and overhead), with scale supported vertically.

**6 | Sound and Performance**
- Low-frequency sound wall as a **metronome**: it tells the audience how much time is left, rather than creating atmosphere.
- **Put explanatory dialogue into ongoing physical actions** (explaining the rules while reloading).
- Performance **rational, restrained, obsessive**: emotions are not externalized, but embodied through decisions and actions.

## IV. Style Parameters (Selection Console)

```yaml
style_id: nolan
lens_character: Modern compact anamorphic widescreen
focal_bands: [ultra-wide, wide, standard]       # Wide angles primarily; standard as upper limit, no telephoto
aperture_band: Balanced depth of field
camera_prefer: [Handheld close-up of tools and hands, steady following, lateral tracking, tracking synchronized with timing objects]
camera_avoid: [Telephoto compression, orbiting shots, flashy crane moves, slow motion]
motion_budget: Medium
lighting: {ratio: 3:1–4:1, style: Unpretentious and natural, no dramatic lighting, source: Real daylight and practical lights}
palette: {dominant: Concrete gray, steel blue, black, canvas khaki, saturation: Low}
editing: {asl_s: 2–5, structure: Multiple lines independent, cross-cutting done in editing, period: Specify period for each line (e.g., 12/6/3 seconds)}
sound: {rumble: Low-frequency sound wall as metronome, dialogue: Put explanatory dialogue into ongoing physical actions}
performance: {register: Rational, restrained, obsessive, emotion: Embodied through decisions and actions}
aspect: 1.90:1 / 2.20:1 (Taller than standard widescreen, vertical headroom left for the sky and overhead)
clip_s: 3–6 (Generated separately per line, cross-cutting completed at the editing desk)
negative: [Glowing holographic interface, floating blue data, cyber-neon streetscapes, telephoto compression, slow motion, non-functional spectacle shots]
```

## V. Actionable Checklist

1. Write the rule in **no more than 25 words** and specify at which second it is demonstrated.
2. Write how the rule **harms what the protagonist cares about most**.
3. Give each line an **independent countdown**, writing down their respective durations and time of zeroing.
4. List the **cycle lengths of the three cross-rotating segments** (e.g., 12 seconds / 6 seconds / 3 seconds).
5. Check whether each shot changes the audience's understanding of the rules; **delete if it doesn't change**.
6. Put every piece of explanatory dialogue into an **ongoing physical action**.
7. Specify the **materials** (concrete, steel, canvas, water) and dimensions of the spectacle, and delete all adjectives.
8. Have the final choice **simultaneously solve the puzzle and release emotion**, accomplished through a single action.

## VI. Integration with Other Layers

- **Takeover**: Rule delivery timing, multi-line intersection period, close-up shooting methods for tools and hands, use of low frequencies as a metronome, prohibition of interface-style sci-fi.
- **Keep Film Defaults**: Lighting can adopt "mixed color temperature" or "sci-fi cold blue key light" from `CAMERA-LIGHT`; action choreography belongs to `CINEDANCE` / `COMBAT`; block order and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "wide angle gives physical weight" must be written as "hands and tools occupy a large area in the frame, with slight edge stretching."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
