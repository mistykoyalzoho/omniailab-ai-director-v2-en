---
name: omniailab-director-05-scorsese
description: Director Preset 05 | Scorsese: The camera is dragged by desire, music makes the ascent look good, silence lets the cost hit the ground.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Scorsese | Martin Scorsese

> **In a Sentence**: Let the camera be dragged by desire, use music to make the ascent look good, and then use silence to let the cost hit the ground.
> **Trigger Words**: Scorsese, crime, voiceover, urban, social circles, moral decay

## I. Applicability and Inapplicability

**Applicable**
- Crime films, urban character biographies, moral decay, subculture circle ecosystems, male friendship and violent relationships, religious guilt.
- Passages requiring "**entering a world**": continuously walking from a public entrance accessible to anyone into a room accessible only to insiders.
- Music montages that **compress years of fate** in 60–120 seconds.

**Inapplicable (Use Instead)**
- Subjects requiring the audience to maintain cool analysis → Use **Fincher** (12).
- Minimalist indoor psychological dramas → Use **Bergman** (07); realism without music → Use **Hou Hsiao-hsien** (16).

## II. Counter-Examples: Most Easily Confused Adjacent Directors

| Adjacent | Difference in Mechanism |
|---|---|
- Generic handheld crime films | Handheld **is not the default grammar**. Energy comes from purposeful camera movement—stabilized long takes, tracking shots, snap Zooms. The camera is dragged by **character desire**, not by the cameraman's breathing. |
| **Wong Kar-wai** | Wong's style features small-scale handheld shots **hesitating in place**, framing displacements of less than 1 meter going nowhere; here, it is a stabilized long take **pushing forward continuously**, starting slow, speeding up in the middle, and stopping hard on a pre-designated final composition. |
| **Fincher** | Fincher's narration is objective investigation; here there is an **unreliable voiceover**, the camera is complicit with the characters, characters are allowed to look directly into the lens and speak, and voiceovers are allowed to contradict the visuals—**contradiction is the content**. |
| Gimmick-heavy editing crime films | That approach uses split screens, freeze-frames, and reverse playback to explain rules; here, it relies on **first-person voiceover + an uninterrupted long take** to lead the audience in, with rules revealed through **spatial pathways**: which door requires someone to let you pass, which corridor only insiders walk, and who is allowed to sit at the table at the destination. |
| Romanticized crime | The ascent segment uses pop music montages (1.5–3 seconds); **the collapse segment must strip away the music and lengthen the shots to 8–15 seconds**. The audiovisual contrast between these two segments is a moral judgment; missing either turns it into propaganda. |
| Stylized prolonged violence | The violence here is **brief (0.5–2 seconds), clumsy, with ugly physical consequences**, and is specifically used to **interrupt the preceding musical rhythm**. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write down **three rules** of this circle, and design a **violation** to make the audience learn them.
- Have characters tell their own myth via voiceover, **then place a visual detail in the same frame that falsifies it**.
- Entry path: **Public space → Three checkpoints → Private space**, completed in a single uninterrupted long take.
- Write down **the specific thing he loses** at the end, without writing any moment of epiphany.

**2 | Space and Camera Placement**
- Camera movement must write out the **endpoint and stopping composition**, and indicate the **speed curve** (slow start, fast middle, clean stop).
- Stabilized long takes keep the background gliding against the character—space is "traversed", not "watched".
- Allow characters to look directly into the camera (establishing a complicit relationship with the audience).

**3 | Optics and Depth of Field**
- Wide angles support stabilized long takes (background clings to the person, doesn't float); standard lenses shoot self-justifying medium-to-close shots; **telephoto lenses are the landing points of snap zooms**—completed by a zoom lens within 0.5–1 second with a locked camera position.
- Balanced depth of field as primary: spatial information must remain readable at all times (while voiceover speaks, the visuals must provide contrast).

**4 | Light, Shadow, and Color**
- Lighting ratio approximately **5:1, chaotic direction**—multiple practical light sources fighting each other (this is the visual reality of urban circles).
- Dominant colors: bar red, back-of-house green, sodium-yellow street lamps, booth gold. **Saturation can be high**, because this is "space illuminated by desire".
- All light sources must have in-scene origins.

**5 | Time and Editing**
- Ascent segment: Pop music montage, average shot length **1.5–3 seconds**, cut points falling on the beats.
- Collapse segment: **Strip away all music**, average shot length extended to **8–15 seconds**, saturation reduced by 30–40%.
- Insert a 0.5–2 second violent shot into the fastest musical segment, then **let the music continue**.

**6 | Sound and Performance**
- Ascent segment: Choose a song with an **in-scene origin** (car radio, bar jukebox, live band).
- Voiceover is first-person, self-justifying, unreliable.
- Performance adopts **high energy, overlapping dialogue**: fast pacing, interrupting each other; collapse segment shifts to pauses and silence.

## IV. Style Parameters (Selection Console)

```yaml
style_id: scorsese
lens_character: Warm cinematic primes
focal_bands: [Wide, Standard, Telephoto]     # Wide supports long takes / Standard shoots self-justifying shots / Telephoto serves as snap zoom landing points
aperture_band: Balanced depth of field
camera_prefer: [Stabilized long take, Tracking shot, Snap zoom (completed within 0.5–1 second via zoom lens, camera position locked), Lateral tracking with clear speed curve]
camera_avoid: [Motiveless handheld jitter, Breathing sway, Drifting ending]
motion_budget: High but directional
lighting: {ratio: 5:1, direction: Multiple practical light sources fighting each other, motivation: Diegetic in-scene}
palette: {dominant: Bar red, back-of-house green, sodium-yellow street lamps, booth gold, saturation: Medium-high}
editing: {asl_s: Ascent 1.5–3 (cuts fall on beats) / Collapse 8–15 (no music), saturation_drop: Collapse segment 30–40%}
sound: {music: Song with in-scene origin, collapse: Strip away all music, violence: Music continues after insertion}
performance: {register: High energy, overlapping dialogue, interrupting each other; collapse: Pauses and silence}
aspect: 1.85:1 / 16:9
clip_s: Montage fragments 2–4 / Entry long take 8–12
negative: [Handheld jitter, Slow motion, Fancy transition effects, Clean symmetrical composition, Non-diegetic background score]
```

## V. Actionable Checklist

1. Write down **three rules** of this circle, and design a violation to make the audience learn them.
2. Have characters tell their own myth via voiceover, **placing a visual detail in the same frame that falsifies it**.
3. Design an entry path: **Public → Three Checkpoints → Private**, completed in a single uninterrupted long take.
4. Write the **endpoint and stopping composition** for every camera movement, and indicate the speed curve.
5. Choose a song with an in-scene origin for the ascent segment, with cut points falling on beats and shots of 1.5–3 seconds.
6. Insert a 0.5–2 second violent shot into the fastest musical segment, then let the music continue.
7. Strip away all music in the descent segment, extend shots to 8–15 seconds, and reduce saturation by 30–40%.
8. Write down the specific thing he loses at the end, without writing any moment of epiphany.

## VI. Integration with Other Layers

- **Takeover**: Purposefulness and speed curves of movement, contradictory relationship between voiceover and visuals, entry-path style long takes, audiovisual contrast strategy for ascent/collapse, violence insertion rules.
- **Maintain Global Defaults**: Lighting can adopt "MV Dramatic Lighting" or "Neon Urban Night" from `CAMERA-LIGHT`; specific performance tasks belong to `ACTING`; positioning belongs to `BLOCKING`.
- **Hard Constraints**: Do not write focal length numbers or aperture values in the main text; "snap zoom" must be written as "the lens tightens onto the face in under a second, camera position locked".

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
