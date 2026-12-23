---
name: omniailab-director-09-wong-kar-wai
description: Director Preset 09 | Wong Kar-wai: The camera gets too close, blocks too much, and arrives a second too late—which is precisely the shape of the relationship.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Wong Kar-wai

> **Logline**: The camera gets too close, blocks too much, and arrives a second too late—which is precisely the shape of this relationship.
> **Trigger Words**: Wong Kar-wai, ambiguous, missed connection, neon, nostalgic, urban romance.

## I. Applicability and Inapplicability

**Applicable**
- Urban romance and **missed connections**, unformed ambiguous relationships, narrative of memory, night scenes and narrow interiors, character monologues, nostalgic period spaces, emotional-driven shorts and musical sequences.
- **The smaller the space, the better**: corridors, stairwells, single rooms, noodle stalls, car backseats.

**Inapplicable (Use Instead)**
- Scenes requiring clear geographical spatial relationships, ensemble blocking and choreography -> Use **Steven Spielberg** (01) or **Akira Kurosawa** (04).
- Action sequences where the audience must clearly understand "who is where" -> Use **Michael Mann** (19).

## II. Counter-Examples: The Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Nicolas Winding Refn** | Also uses neon. Refn treats neon as **filled color blocks**, with locked-off camera positions, frontal symmetry, and characters centered in the frame; here, neon is **pollution leaking through the lens**, with handheld camera movements, off-center framing, and foregrounds perpetually blocked by objects (door frames, railings, kettles, the back of someone's head). |
| **David Fincher** | Also shoots low-key urban nights. Fincher's every frame features meticulously calculated stable composition and clean air; here, the goal is **intentional instability, flawed framing, faces cut in half, and actions occurring off-frame**. |
| **Martin Scorsese** | Also uses moving cameras + pop music + voiceover. Scorsese uses steadicams and dolly tracks to **push in** (slow start, fast middle, hard stop); here, it's **slight handheld hesitation in place**, micro-adjustments, backing up, recomposing, with total frame displacement under 1 meter, getting nowhere. |
| **Ingmar Bergman** | Also shoots faces. Bergman demands full frontal faces and eyes; here, it shoots **profiles, the back of the neck, jawlines, and half-hidden faces**—a full frontal face is something grudgingly withheld. |
| **Bi Gan** | Also features nostalgic pop music and voiceover. Bi Gan's voiceover is poetic with ambiguous pronouns, and the visuals are continuous long takes; here, the voiceover is **first-person introspective, with specific dates, numbers, and counts**, and the visuals are fragmented jump cuts. |
| Generic MVs | **Slow motion is not for aesthetic enhancement**: used only once per sequence, and must land precisely on the second a character "restrains themselves"; the rest of the time runs at normal speed or even slightly fast. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write out the specific form of how these two people **"almost"** made it: how many seconds they missed by, or what single object they shared.
- Assign the scene a **countable temporal marker** (date, serial number, shift, occurrence count), which must be **newly fabricated** for this story.
- Write a voiceover that has **at least one detail contradicting the visual facts** (memory is rewritten).
- Have a small action **repeated across three scenes**, with the meaning revealed on the third time.
- End on **departure, missed connection, or unsaid words**, deleting any explanatory dialogue.

**2 | Space and Camera Placement**
- **Designate a foreground obstruction for every single shot**, specifying which part of the body it blocks.
- The camera stays intimately close (often within 1 meter), composition is off-center, and characters are frequently squeezed to the edge of the frame.
- Actions frequently **happen off-frame**—heard or guessed by the audience, but never seen.

**3 | Optics and Depth of Field**
- Wide lenses **up close to capture distorted intimacy**; medium-telephoto lenses **compress crowds across streets**; **middle focal lengths are deliberately avoided** (denying the audience an "objective" viewpoint).
- Dominated by ultra-shallow depth of field: focus is maintained on only a single detail (hand, ear, cigarette).

**4 | Light, Shadow, and Color**
- Lighting ratio **6:1 to 10:1**.
- Choose **two complementary neon colors—one hitting the person, one hitting the wall**; colors are "leaked into the frame" rather than designed.
- Dominated by neon green, deep red, and tungsten amber.

**5 | Time and Editing**
- Average shot length **1.5–4 seconds**—reliant on the accumulation of fragments rather than long takes.
- Each segment allows **one 6–12 second slow-motion hang**, landing solely on the second of "self-restraint."
- Allow "flawed" framing and delayed cut points (arriving a second too late).

**6 | Sound and Performance**
- Nostalgic pop music originates from **diegetic sources within the scene** (radio, jukebox, speakers from a neighboring shop).
- Voiceover is first-person, confessional, and laced with specific numbers.
- Performance is **introverted and restrained**: emotions are carried by hands, cigarettes, backs, and pauses; both crying and laughing are only half-given.

## IV. Style Parameters (Selection Console)

```yaml
style_id: wong_kar_wai
lens_character: Swirly bokeh portraiture
focal_bands: [Wide, Medium-Telephoto]           # Wide close-up for distorted intimacy; medium-telephoto for street compression; middle focal lengths deliberately avoided
aperture_band: Ultra-shallow
camera_height: Intimate, frequently below eye level or pressed low by foreground
camera_prefer: [Minor handheld movement (hesitation in place, displacement < 1m), micro-adjustment recomposition, delayed panning]
camera_avoid: [Steadicam push-in, locked-off symmetry, clean unobstructed composition, calculated uniform motion]
motion_budget: Low but continuous micro-movement
lighting: {ratio: 6:1–10:1, colour: Two complementary neon colors (one hitting the person, one hitting the wall), pollution: Light leaked into the frame}
palette: {dominant: Neon green, deep red, tungsten amber, source: Diegetic elements within the scene}
editing: {asl_s: 1.5–4, slow_motion: Exactly one 6–12s slow-motion shot per segment landing on the second of self-restraint}
sound: {music: Diegetic source (radio/jukebox/neighboring shop speakers), narration: First-person confessional with specific numbers}
performance: {register: Introverted and restrained, emotions borne by hands/cigarettes/backs/pauses}
aspect: 1.85:1 (Narrow frame reinforces the oppression of foreground obstruction; vertical format works equally well)
clip_s: 4–8 (Short, built on fragmented accumulation; slow-motion segments output as separate clips)
negative: [Locked symmetry, steadicam push-in, clean transparent composition, frontal full-face close-up, calculated composition, unobstructed framing]
```

## V. Actionable Checklist

1. Write out the specific form of how these two people **"almost"** made it: how many seconds they missed by, or what single object they shared.
2. Assign the scene a **countable temporal marker** (date, serial number, shift, occurrence count), newly fabricated for this story.
3. Assign **a foreground obstruction** to every shot, specifying which part of the body it blocks.
4. Select **two complementary neon colors**, with one hitting the person and one hitting the wall.
5. Schedule **only one slow-motion shot**, clearly noting which second of which restrained action it lands on.
6. Write a voiceover containing **at least one detail that contradicts visual facts**.
7. Have a small action **repeated across three scenes**, with its meaning delivered on the third.
8. End on a note of departure, missed connection, or unsaid words, excising any explanatory dialogue.

## VI. Integration with Other Layers

- **Takeover**: Mandatory foreground obstruction, upper limit of handheld micro-movement, dual-division of neon colors, unreliability of voiceover, uniqueness of slow motion, fragmented short-take rhythm.
- **Maintain Full-Film Defaults**: Lighting can adopt the "Neon Urban Night" from `CAMERA-LIGHT`; emotional thesis belongs to `EMOTION`; the seven mandatory definitions in Block 13 belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "ultra-shallow depth of field" must be phrased as "only the cigarette between her fingers remains sharp, while everything else dissolves away."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
