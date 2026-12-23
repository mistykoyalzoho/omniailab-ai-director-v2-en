---
name: omniailab-director-12-fincher
description: Director preset 12 | Fincher -- Isolate a character from the background with a long lens, then observe from a position they cannot detect.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Fincher | David Fincher

> **In one sentence**: Isolate a character from the background with a long lens, then observe from a position they cannot detect.
> **Trigger words**: Fincher, detachment, precision, investigation, procedure, workplace manipulation

## 1. When to use this preset

**Use cases**
- Crime mysteries and serial cases, investigative and procedural narratives, technology and media manipulation, emotionally cold domestic violence, workplace procedurals, and chilly urban nights.
- Especially suited to sequences driven by "**information asymmetry**": who knows what, when they learn it, and how it is exposed.

**When to choose another director**
- Sequences requiring audiences to lose control through empathy with characters → use **Spielberg** (01).
- Handheld realism → use **Michael Mann** (19); warm family drama → use **Hou Hsiao-hsien** (16).

## 2. Distinguishing similar directors

| Similar director | Difference in approach |
|---|---|
| **Kubrick** | Also cold, geometric, and controlled. Kubrick uses wide-angle one-point perspective to **press people into architecture** (the corridor itself becomes a second protagonist); here long lenses **extract people as specimens**, flattening the background into defocused color fields and reducing architecture to environmental noise. |
| **Villeneuve** | Also desaturated. Villeneuve uses one dominant hue per sequence and fog for atmospheric depth; here **teal shadows and amber practicals coexist**, and **the air must be clear** -- no fog, Tyndall shafts, or dust. |
| **Refn** | Also uses precise static compositions. Refn's stillness is **ritual**, and the image need not convey information; here stillness is **surveillance**, and every frame must communicate legible facts. |
| Handheld thrillers | **No camera shake**. Tension comes from precise cut points and information asymmetry, never wobble; camera drift and breathing movement are zero. |
| **Nolan** | Also cool and rational. Nolan supplies rules and countdowns; here **rules are deliberately withheld** -- audiences, like investigators, infer from accumulated evidence, and their inferences may be wrong. |
| **Wong Kar-wai** | Also depicts urban nights with practicals. Wong seeks color contamination, foreground occlusion, and deliberately imperfect framing; here images must be **clear, legible, and unobstructed** -- audiences must see every detail to feel uneasy. |

## 3. Six dimensions of directing

**1 | Narrative subtext**
- Draw an **information-flow chart**: who knows what at each minute, and how far ahead or behind the audience is.
- Never reveal all the rules -- **audiences infer alongside investigators, and either may be wrong**.
- **Remove the climactic reckoning** from the ending; leave one fact unresolved.

**2 | Space and camera position**
- Place the camera **where the character cannot detect it**: outside a door, behind glass, at the end of a corridor, in a ceiling corner.
- Specify three camera coordinates (height, distance, angle) for every shot, ensuring **precise reproducibility** (the foundation of this visual grammar).
- Static does not mean empty: the frame must contain legible physical evidence.

**3 | Optics and depth of field**
- **Favor medium telephoto and long lenses**: isolate people against unreadable background color fields; use wide angles only for a single spatial establishing view.
- Extremely shallow but **controlled** depth of field: focus precisely on eyes and hands, without expressive defocus.
- Use a wide frame to arrange evidence and spatial relationships horizontally.

**4 | Lighting and color**
- **Retain both teal shadows and amber practicals**; **lift** the blacks -- shadow texture must remain visible rather than crushing to black.
- **The air must be clear**: no fog, light shafts, or dust. **Light sources must be countable**: name each scene's physical practical sources and confirm they are visible or their direction can be inferred.
- Lighting ratio: 4:1 to 6:1.

**5 | Timing and editing**
- Average shot length: **4–9 seconds**; informational montage within a scene may drop to **0.5–1.5 seconds**.
- Specify movement as **percentage of frame + seconds** (for example, "push in 4% over 8 seconds") -- movement must be measurable.
- Include one **2–3 second silent hold** in a scene, specifying what audiences should discover during it.

**6 | Sound and performance**
- Use minimal score or low-frequency electronics; make ambient sound precise (keyboards, air conditioning, distant elevators).
- Dialogue is sparse and exact: every line advances information, without small talk.
- Performance is **repressed, professional, almost expressionless**; emotion seeps through the calm of procedure and efficiency.

## 4. Style parameters (selection reference)

```yaml
style_id: fincher
lens_character: clinically sharp primes
focal_bands: [normal, medium telephoto]           # Medium telephoto isolates characters from backgrounds; normal lenses establish geometry once
aperture_band: extremely shallow (with precisely controlled focus)
camera_height: a position the character cannot detect (outside a door/behind glass/corridor end/ceiling corner)
camera_prefer: [locked-off, measurable slow push-in (percentage of frame + seconds)]
camera_avoid: [handheld, shake, breathing movement, unmeasured drift]
motion_budget: extremely low
lighting: {ratio: 4:1–6:1, palette_two_tier: teal shadows + amber practicals, black_lift: visible shadow texture, air: clear (no fog or light shafts or dust)}
palette: {dominant: teal shadows and desaturated charcoal and cool gray, saturation: low}
editing: {asl_s: 4–9 (informational montage may use 0.5–1.5), silence: one 2–3 second hold with a specified discovery}
sound: {music: minimal or low-frequency electronic, ambience: keyboards/air conditioning/distant elevators}
performance: {register: repressed and professional and almost expressionless}
aspect: 2.39:1
clip_s: 4–8
negative: [handheld shake, fog and light shafts, dust particles, unmeasured camera movement, expressive defocus, crushed black shadows, overall warm palette, breathing movement]
```

## 5. Production checklist

1. Draw an **information-flow chart**: who knows what at each minute, and how far ahead or behind the audience is.
2. Specify **three camera coordinates** (height, distance, angle) for every shot and confirm precise reproducibility.
3. Choose a telephoto focal length and confirm that **the background compresses into unreadable color fields**.
4. Name each scene's **physical practical light sources**, and confirm they are visible or their direction can be inferred.
5. Check shadows: **lift the blacks** so texture remains visible.
6. Specify the push-in as **percentage of frame and seconds** (for example, 4% over 8 seconds).
7. Include one **2–3 second silent hold** in a scene, specifying what audiences should discover.
8. **Remove the climactic reckoning** from the ending; leave one fact unresolved.

## 6. Integration with other layers

- **Overrides**: reproducible camera placement, telephoto isolation and background treatment, two-tier color and lifted blacks, clear air, measurable movement, and information flow.
- **Retains film-wide defaults**: lighting may use "industrial fluorescent" or "film noir" from `CAMERA-LIGHT`; blocking belongs to `BLOCKING`; block order and hard rules belong to `PROMPT-DOCTRINE`.
- **Hard constraint**: omit numeric aperture and focal-length values from prompt prose; render "extremely shallow depth of field" as "only the document on the desk is sharp; the entire street behind him dissolves into a wash of cold color."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying, distribution, or redistribution is prohibited.
