---
name: omniailab-director-06-fellini
description: Director Preset 06 | Fellini - The grotesque is rooted in real people, the camera drifts through the crowd, slapstick and sorrow coexist.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Federico Fellini

> **In a nutshell**: The grotesque is entirely rooted in real people—faces, bodies, costumes, postures; the camera drifts through the crowd without stopping.
> **Trigger words**: Fellini, dreamscape, parade, absurdity, ensemble carnival, autobiography

## I. Applicable and Inapplicable Scenarios

**Applicable**
- Dream sequences, autobiographical narratives, artist dilemmas, absurd comedies, memory structures, city strolls, **ensemble rituals** (parades, parties, gatherings, weddings, funerals).
- Sequences requiring comedy and sadness to be present simultaneously; sequences where the protagonist is **surrounded by a crowd yet feels even more lonely**.
- Fashion films, music videos, and brand shorts requiring an ensemble mise-en-scène with a "**theatre of life**" feel.

**Inapplicable (Use Instead)**
- Genre plots requiring tight causality -> Use **Fincher** (12) or **Nolan** (10).
- Action scenes where the audience needs to believe in a spatial map -> Use **Spielberg** (01) or **Kurosawa** (04).

## II. Anti-Examples: Most Easily Confused Adjacent Directors

| Adjacent Style | Difference in Mechanism |
|---|---|
| General Surrealism | Surrealism relies on impossible objects and visual distortions (floating, morphing, collage); the grotesqueness here **comes entirely from real people**—the spectacle of faces, body shapes, costumes, and postures. The scene itself remains physically believable, and gravity does not fail. |
| **Tarkovsky's Dreams** | Tarkovsky's dreams are slow, silent, and material (water, fire, dust, time); dreams here are **driven by music**, with tempos close to waltzes or marches, filled with noisy human voices, with **almost no silence**. |
| Low-Frequency Oppressive Dreams | Those dreams are threatening, slow, and oppressive through low frequencies and sound design; dreams here are noisy, extroverted, driven by crowds and parades, and the emotional tone is **slapstick and sorrow coexisting**, not fear. |
| Symmetrical Flat Composition | That approach uses symmetry, flat orthogonal projection, and centered static frames; the camera here **drifts through the crowd** (tracking + panning), with characters entering successively from the edges of the frame while the composition is continually broken up and reorganized. |
| Transition Effects | Slipping from reality into fantasy **does not rely on dissolves, warping, or particles**. The method is to **escalate crowd behavior step-by-step within the same space**—first one out-of-place person appears, then five more, until the space transforms into a stage without the audience noticing the exact second it changed. |
| Unstructured Strolling | Digression must **revolve**: the same imagery must appear at least twice in the sequence, with the second appearance carrying the emotional accumulation of the first, otherwise it remains just loose. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Select **3 images**, planning for each to appear **twice**, with the second appearance changing one attribute (color, direction, accompanying person).
- **Escalation steps** from reality to fantasy: 1 out-of-place person appears -> 5 more appear -> the space turns into a stage.
- Allow **15–25% of shots to be unrelated to the plot**, used to prop up world density.

**2 | Space and Camera Placement**
- **Parade-style staging**: crowds have a sense of formation but are not rigidly neat, with the camera drifting horizontally along the formation.
- Write **a one-sentence identity + a current action** for every crowd character on screen; if you cannot fill them all in, reduce the head count.
- Arrange a **vertical event** (ladder, balcony, being tossed into the air, sudden height) to give the flat crowd sudden elevation.

**3 | Optics and Depth of Field**
- Wide angles to encompass the entire procession and foreground passing through; standard focal lengths for **frontal close-up comic perspective exaggeration** (do not use telephoto lenses to "correct" faces); medium-wide as the default focal length for tracking crowds.
- Balanced depth of field: the performances of the crowd must remain readable.

**4 | Lighting and Color**
- Lighting ratio 4:1, **shadows retain details** (avoid pure black, as this is a "daytime dream").
- Dominated by pink, gold, burgundy, and sky blue; colors can be vivid, but light sources must have logical origins (stage lights, lanterns, window light).
- Black-and-white sequences are legitimate (memory/dream stratification).

**5 | Time and Editing**
- Average shot length 6–14 seconds; **ending sequence extended to 15–30 seconds**.
- **Determine the music before staging**, letting the characters' walking pace match the musical phrases.
- Editing is based on "linking" rather than "cutting": shots often feature overlapping actions or musical continuations.

**6 | Sound and Performance**
- Music-driven (waltzes, marches), noisy human voices, with **almost no true silence**.
- Performances are **theatrical**: exaggerated postures and expressions, driven by genuine shame and desire.
- Crowd sounds must have layers: distant chorus, close-by conversations, and individuals shouting.

## IV. Style Parameters (Selection Console)

```yaml
style_id: fellini
lens_character: softened halation
focal_bands: [wide, standard, medium-wide]       # wide to capture the procession / standard for comic close-up exaggeration / medium-wide for crowd tracking
aperture_band: balanced depth of field
camera_prefer: [drifting tracking, pan sweeping across the crowd, vertical lift (creating height events)]
camera_avoid: [symmetrical flat static framing, telephoto compression correcting face shapes, locked-off camera prolonged gazing]
motion_budget: medium-high (continuous drifting)
lighting: {ratio: 4:1, shadow: retain details, source: stage lights, lanterns, window light}
palette: {dominant: pink, gold, burgundy, sky blue, saturation: medium-high}
editing: {asl_s: 6–14 (ending sequence 15–30), logic: imagery recursion rather than causality}
sound: {drive: music-driven (waltz/march), silence: almost none, crowd: layered voices}
performance: {register: theatrical exaggeration, authentic motivation (shame and desire)}
aspect: 1.85:1; black-and-white segments can use a squarer aspect ratio
clip_s: 6–12
negative: [silent long takes, barren symmetrical composition, impossible objects and morphing, low-frequency oppressive sound design, telephoto compression, flattened static framing]
```

## V. Actionable Checklist

1. Select **3 images**, planning for each to appear twice, with the second appearance changing one attribute.
2. Write **a one-sentence identity + a current action** for every crowd member on screen; reduce headcount if you cannot fill them.
3. Design **escalation steps** from reality to fantasy: 1 out-of-place person appears -> 5 more -> space turns into a stage.
4. **Determine music before staging**, matching character walking paces to musical phrases.
5. Keep the camera drifting throughout the segment, writing down the speed (approx. 0.4–0.8 m/s) and timing points for each handoff to the next face.
6. Arrange a **vertical event** to give the flat crowd sudden elevation.
7. Allow 15–25% of shots to be unrelated to the plot, used to prop up world density.
8. For the ending, let the procession keep walking, closing with a 15–30 second long take without providing answers.

## VI. Integration with Other Layers

- **Takeover**: Headcount and identity discipline for ensemble staging, imagery recursion structure, methods of escalating from reality to fantasy, and music-first rhythm rules.
- **Maintain Global Defaults**: Lighting can adopt `CAMERA-LIGHT`'s "animated flat lighting" or "butterfly lighting"; crowd positioning belongs to `BLOCKING`; emotional curves belong to `EMOTION`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "comic perspective exaggeration" must be written as "approaching faces are magnified, with the volumes of the nose and cheekbones pressing noticeably toward the camera."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
