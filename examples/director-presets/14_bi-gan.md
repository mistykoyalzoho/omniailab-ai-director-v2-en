---
name: omniailab-director-14-bi-gan
description: Director Preset 14 | Bi Gan: The camera is like someone half-asleep, walking into a dream along a road that can be drawn on a map.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
User Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Bi Gan

> **Logline**: The camera is like someone half-asleep, walking all the way into a dream along a road that can be drawn on a map.
> **Trigger Words**: Bi Gan, small town, long take, dream, humid, path-based long take.

## I. Applicability and Inapplicability

**Applicable**
- Chinese small-town narratives, poetic cinema, overlapping dreams and reality, searching for people and memories, humid southwestern landscapes, low-budget high-atmosphere sequences, long-take experiments, magical realism.
- Ideal for projects with **real locations but no budget for complex storyboarding**: One route equals one scene.

**Inapplicable (Use Instead)**
- Dialogue scenes requiring multi-camera coverage -> Use **Bergman** (07) or **Hou Hsiao-hsien** (16).
- Editing-driven genre films, sequences requiring the audience to understand cause and effect -> Use **Nolan** (10).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Tarkovsky** | Also uses long takes and water. Tarkovsky's shots are almost stationary, with **vertical** pressure (dripping, sinking, looking up); here, the camera **continuously drifts horizontally**, passing through pool halls, bridge arches, staircases, and rainy streets, stitching dreams together through **geographical continuity**—**displacement itself is the narrative**. |
| **Wong Kar-wai** | Also features nostalgic pop music and voiceover. Wong's voiceover is first-person self-reflection with specific dates and numbers, and the visuals are **jump-cut fragments**; here, the voiceover is **poetry**, with ambiguous personhood, deliberately disconnected from the visuals on screen (speaking of someone else, another rain), while **editing is virtually nonexistent**. |
| **Refn** | Also uses neon. Refn's neon is clean, pure color-block stage lighting with hard boundaries; the neon here is **dirty**, scattered by rain and fog, mixed with incandescent bulbs, fluorescent tubes, and television screens—**colors contaminate one another** without clear boundaries. |
| **Villeneuve** | Also uses fog. Villeneuve's fog is a **depth gradient** in geometric space with tiny figures; the fog here is **climate and skin moisture**, with the camera moving close to people, typically at a distance of 1–3 meters. |
| Generic Art-House Films | **It doesn't work just because it has "long takes + empty frames + no dialogue"**. A long take must have **a path that can be drawn on a map**, and **at least one crossing** (doorway / bridge arch / tunnel / water surface / mirror) acting as a spatiotemporal transition; a long take without a path is just unedited footage. |
| Mystery or Horror | Explains no mechanics and creates no threats. **The object of audience confusion is time, not danger**. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- First determine the **person or memory to be found**, then draw the **path**: starting point, 3–5 waypoints, ending point.
- Choose a **repeating object**, specifying the difference in its state when it appears twice.
- Write a piece of **poetic voiceover**, ensuring that **its subject is not in the frame**.
- Do not explain mechanics: time will misalign on its own.

**2 | Space and Camera Placement**
- Arrange **at least one crossing** along the path (doorway / bridge arch / tunnel / rain curtain / water surface / mirror), and specify **what changed after the crossing**.
- Camera speed **0.8–1.2 meters/second**, **lagging behind the character by 1–2 seconds** (the feeling of being "a step late").
- Predominantly wide angles: navigable narrow spaces, natural depth of field, wet reflections covering the frame.

**3 | Optics and Depth of Field**
- Predominantly wide angles (navigable in narrow spaces); **natural depth of field**, establishing depth through compositional layers rather than shallow focus.
- Camera moves close to people (1–3 meters); wet reflections and rain curtains provide optical interest.

**4 | Light, Shadow, and Color**
- Lighting ratio **2.5:1 to 3.5:1**, soft.
- **Assign a primary light source type to each waypoint** (neon / fluorescent tube / incandescent / television / fire).
- **Design water first, then design lights**: where puddles are, where water is dripping, who wears a rain jacket.
- Humid cyan-green, dark purple, and tungsten amber dominate; neon is **dirty**, mixed with township light sources.

**5 | Time and Editing**
- Average shot length **45–600 seconds** (extremely long).
- **Long takes are strung together via start and end frames; do not rely on a single clip to finish the job** (this is especially important for generation tools).
- **Specify what the camera continues to shoot and for how long after the character leaves** (this is the wrap-up method of this syntax).

**6 | Sound and Performance**
- Nostalgic old songs (cassette tape texture), poetic voiceover, environmental sounds (rain, insects, water).
- Performances are **relaxed, close to everyday life**: characters do not perform for the camera; walking posture is more important than facial expressions.
- Little dialogue, and the content is often unclear—information is carried by the visuals and voiceover.

## IV. Style Parameters (Selection Desk)

```yaml
style_id: bi_gan
lens_character: Warm cinematic primes
focal_bands: [ultra-wide, wide, standard]       # Wide angles dominate, navigable in narrow spaces, natural depth of field, wet reflections
aperture_band: Balanced depth of field
camera_speed: 0.8–1.2 meters/sec, lagging behind characters by 1–2 seconds
camera_prefer: [continuous horizontal drift, crossing transition (doorway/bridge arch/tunnel/water surface/mirror), follow without matching pace]
camera_avoid: [cut, static gaze, fast motion, multi-camera coverage]
motion_budget: Continuous but low speed
lighting: {ratio: 2.5:1–3.5:1, per_stop: assign a primary light source type per waypoint (neon/fluorescent tube/incandescent/television/fire), water_first: design water before lights}
palette: {dominant: humid cyan-green, dark purple, tungsten amber, quality: dirty neon, mutual contamination, borderless}
editing: {asl_s: 45–600, chain: strung together via start and end frames, do not rely on single clips, exit: specify what the camera shoots and for how long after the character leaves}
sound: {music: nostalgic old songs (cassette texture), narration: poetic voiceover, ambiguous personhood, disconnected from visuals, ambience: rain, insects, water}
performance: {register: relaxed, close to everyday life, not performing for the camera}
aspect: 2.39:1
clip_s: 10–20 (take the longest single clip duration allowed by the tool)
negative: [fast cuts, shot-reverse-shot, clean pure-color lighting, hard-edge color blocks, static long gaze, expository lines]
```

## V. Actionable Checklist

1. First determine the **person or memory to be found**, then map out the path: starting point, 3–5 waypoints, ending point.
2. Assign **a primary light source type** to each waypoint (neon / fluorescent tube / incandescent / television / fire).
3. Arrange **at least one crossing** along the path (doorway / bridge arch / tunnel / rain curtain / water surface / mirror), and specify what changed after the crossing.
4. **Design water first**: where puddles are, where it is dripping, who wears a rain jacket—then design the lights.
5. Set the camera **speed (0.8–1.2 meters/sec)** and **lag amount (trailing characters by 1–2 seconds)**.
6. Choose a **repeating object**, specifying the difference in its state when it appears twice.
7. Write a piece of **poetic voiceover**, ensuring its subject is not in the frame.
8. Specify **what the camera continues to shoot and for how long after the character leaves**.

## VI. Integration with Other Layers

- **Takeover**: Path-based long-take structure, crossing transitions, camera speed and lag amount, water-before-light design sequence, dirty neon caliber, long-take wrap-up method.
- **Keep Film Defaults**: Lighting can adopt "practical light sources in fog" from `CAMERA-LIGHT`; standing positions and path coordinates belong to `BLOCKING`; block sequence and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write speed values in the prose; "lag by 1–2 seconds" should be written as "the camera always arrives half a step behind him, catching up only after he walks out of the frame center."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
