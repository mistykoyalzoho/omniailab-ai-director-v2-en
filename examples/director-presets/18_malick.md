---
name: omniailab-director-18-malick
description: Director Preset 18 | Malick - The lens hovers close to a hand, the sun presses against the horizon, and the camera drifts at walking pace.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Malick | Terrence Malick

> **In a Nutshell**: The camera hovers close to a hand with the sun pressing against the horizon behind her, drifting continuously at walking pace.
> **Trigger Words**: Malick, natural light, memory, whisper, lyrical, magic hour

## I. Applicability and Inapplicability

**Applicable**
- Lyrical narratives **without external goals**, such as memory, coming-of-age, loss, faith, and family fractures.
- Sections in commercials and public service announcements that require "**feelings before information**"; weddings, memorials, and seasonal footage.
- Projects with real locations and a schedule that allows waiting: able to secure **the half-hour right after sunrise or right before sunset**.
- **Footage-driven approach**: shoot a large number of fragments first, then find the sequence on the editing table—suitable for projects without a complete script.

**Inapplicable (Use Instead)**
- Genre films requiring strict cause-and-effect, or dialogue-driven scenes -> Use **Fincher** (12) or **Nolan** (10).
- Subjects that must be completed under indoor fluorescent lighting -> Use **Coen Brothers** (20).

## II. Anti-Examples: Most Easily Confused Adjacent Directors

| Adjacent | Difference in Mechanism |
|---|---|
| **Tarkovsky** | Also natural and spiritual. Tarkovsky's camera is nailed down, letting water and fire move within the frame with single shots lasting 30–90 seconds; here it is **the exact opposite**—the camera drifts continuously at walking pace, the environment is quiet, and single shots last only 2–5 seconds. Tarkovsky sculpts time; here, time is **chopped up and glued back together**. |
| **Bi Gan** | Also drifting with poetic voiceover. Bi Gan uses **a single unbroken long take** moving through built spaces at night (wet neon); here, there are **hundreds of daytime outdoor, unrepeatable short fragments**, pieced together through association rather than spatial continuity. |
| **Scorsese** | Also voiceover + moving camera. Scorsese's movement is **offensive** (whip pans, tracking shots, cutting strictly to the beat of the score, the camera always locked onto the action); hand-held here is **low-frequency soft** (0.8–1.2 meters/second), and often **pans away to look at a hand, a blade of grass, or a beam of light as the action unfolds**. |
| **Villeneuve** | Also landscape scale. Villeneuve locks down, uses symmetry and desaturation, compressing people with fog; here, **wide angles get as close as 40 cm to a hand**, the horizon sits behind the hand, there is not a single locked-down shot or symmetry, and **lighting is entirely undesigned**. |
| **Spielberg** | Also heavily emotional. Spielberg establishes a clear causal chain and a voiced-out goal; here **there is no goal**, the sequence is associative, and emotion is carried by voiceover and gestures rather than plot points. |
| "Golden Hour Filter" | The magic hour is **a scheduling constraint**, not a color grading preset. The usable window is about 20–35 minutes, arranging a maximum of 3–5 setups at a time, and accepting that **exposure will shift within a single take**. If you can't achieve it, change the lens; do not use warm filters as a substitute. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- **Rewrite the scene into 6–10 arbitrarily orderable fragments**, one sentence per fragment, writing only **people, locations, and a gesture**.
- Write **4–6 whispered lines of voiceover, 8–15 characters per sentence**, **without describing the visuals or explaining the plot**.
- The sequence is associative: shoot fragments first, then find relationships on the editing table.

**2 | Space and Camera Placement**
- **Wide angles must be paired with close proximity**: 30–50 cm for hands, 60–90 cm for faces—**foregrounds are massive with the horizon in the background**.
- Design at least **one gesture per scene that can be shot independently as an insert** (reaching out, brushing aside, dipping, lifting into the light).
- Enforce a quota for "**looking elsewhere**": every 3–5 shots must include one that **leaves the human face**.

**3 | Optics and Depth of Field**
- Wide angle dominated (closeness creates a sense of "the body being within the landscape").
- Extremely shallow depth of field: focus is maintained solely on that gesture or patch of grass.
- Accept lens flare and low contrast—**do not fix them**, as that is part of this grammar.

**4 | Light, Shadow, and Color**
- Lighting ratio **2:1 to 3:1**, **utilizing existing light entirely**; bring only a single white card (reflector).
- **Position the sun between 150 and 210 degrees behind the subject**, accepting backlighting flare and low contrast.
- Dominated by grass green, wheat gold, sky blue-white, and skin tones; colors come from the time of day, not color grading.

**5 | Time and Editing**
- Average shot length **2–5 seconds**; **every 60–90 seconds, provide one 6–10 second uncut breathing shot**.
- **Mandatorily cut away mid-action at least three times** during editing.
- **Confirm that no cut point lands on a musical downbeat** (counter-conventional, which is key to this grammar).
- Footage-driven: the same piece of footage can be placed in different positions, altering its meaning accordingly.

**6 | Sound and Performance**
- Whispered voiceover is the primary narrative channel; environmental sound (wind, grass, birds, water surface).
- Music, if present, **is not aligned with visual downbeats**.
- Performances are **relaxed and non-dramatic**: characters are doing things, not acting; finger movements matter more than facial expressions.

## IV. Style Parameters (Selection Console)

```yaml
style_id: malick
lens_character: Warm cinematic primes
focal_bands: [Ultra-wide, Wide, Standard]       # Wide angles must be paired with close proximity: 30–50cm for hands, 60–90cm for faces
aperture_band: Extremely shallow
camera_height: Handheld, close up, often behind or rear-side of the subject
camera_prefer: [Drifting at walking pace (0.8–1.2 m/s), Slight handheld motion, Panning away mid-action to film something else]
camera_avoid: [Locked-down setup, Symmetrical composition, Push-in, Calculated camera movement]
motion_budget: Continuous low-frequency
lighting: {ratio: 2:1–3:1, source: All existing light (bring only one white card), sun: 150–210 degrees behind the subject, acceptance: Accept flare and low contrast}
palette: {dominant: Grass green, wheat gold, sky blue-white, skin tones, source: Time of day rather than color grading}
editing: {asl_s: 2–5, breath_shot: One 6–10 second uncut shot every 60–90 seconds, cut_off_action: Cut away mid-action at least three times, no_cut_on_beat: No cut points landing on musical downbeats}
sound: {narration: 4–6 whispered voiceover lines (8–15 words/sentence), music: Unaligned with visual downbeats, ambience: Wind, grass, birds, water surface}
performance: {register: Relaxed and non-dramatic, finger movements matter more than facial expressions}
aspect: 2.39:1 / 1.85:1
clip_s: 3–5
negative: [Locked symmetry, Artificial lighting, High contrast, Calculated camera movement, Cuts on downbeats, Dramatic performance, Clean images without flare]
```

## V. Actionable Checklist

1. **Rewrite the scene into 6–10 arbitrarily orderable fragments**, one sentence per fragment, writing only people, locations, and a gesture.
2. Check the sunrise and sunset times for the day, circle **a 20–35 minute shootable window**, and compress the number of setups to **3–5**.
3. Confirm **utilizing existing light entirely**: bring only a single white card; if lighting is mandatory for the scene, change to a different shot.
4. Position the sun **150–210 degrees behind** the subject, accepting flare and low contrast.
5. Design at least **one gesture per scene that can be shot independently as an insert**.
6. Enforce a quota for "**looking elsewhere**": every 3–5 shots must leave the human face.
7. Write **4–6 whispered voiceover lines**, 8–15 words per sentence, without describing visuals or explaining the plot.
8. **Mandatorily cut away mid-action at least three times** during editing, and confirm that no cut point lands on a musical downbeat.

## VI. Interfacing with Other Layers

- **Takeover**: Magic hour scheduling discipline, wide-angle proximity distance rules, existing light principle, whispered voiceover writing, anti-downbeat editing, gesture inserts.
- **Maintain Film Defaults**: Lighting can adopt the "Golden Hour" from `CAMERA-LIGHT`; emotional propositions belong to `EMOTION`; block ordering and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal lengths and distance numerical values in the body text; "40 cm away from the hand" must be written as "that hand almost fills the lower edge of the frame, with the sun pressing against the horizon directly behind it."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
