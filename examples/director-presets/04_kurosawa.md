---
name: omniailab-director-04-kurosawa
description: Director Preset 04 | Akira Kurosawa - Using telephoto lenses to compress formations into horizontal bands, letting wind and rain act upon the body, where waiting outweighs eruption.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Akira Kurosawa

> **Logline**: Use telephoto lenses to compress formations into horizontal bands, letting wind and rain act upon the body—waiting lasts longer than eruption.
> **Trigger Words**: Akira Kurosawa, epic, samurai, ensemble cast, harsh weather, war and conflict

## I. Applicability and Inapplicability

**Applicable**
- Samurai films, epics, ensemble casts, war and social conflict, class oppression, heroic sacrifice, collapse of power.
- Sequences requiring emotional delivery set within **harsh natural environments** (rain, wind, snow, dust, mud).
- Scenes requiring 5+ people in the same frame, each with a clear function and position; battles requiring absolutely clear directions of movement.

**Inapplicable (Use Instead)**
- Indoor psychological dramas, intimate two-person dialogues -> Use **Bergman** (07) or **Hou Hsiao-hsien** (16).
- Contemporary urban themes requiring shallow depth of field and soft lighting -> Use **Wong Kar-wai** (09).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Style | Difference in Mechanism |
|---|---|
| Generic Epic Action | Mainstream approach uses wide-angle close-ups to shoot clashes and chaos; this approach uses **telephoto lenses from the side**, compressing formations into horizontal bands with movement traversing the frame—the audience reads **formation**, not chaos. |
| **Spielberg** | Spielberg's spatial clarity is designed to make the audience **fear for the protagonist**; spatial clarity here is designed to indicate **social position**—who stands on high dry ground and who is in the low mud. This is class information, not a sense of security. |
| Streaming Battlefield Dramas | Pre-battle waiting (preparation, observation, silence, standing in the rain) must take up **50–60%** of the sequence duration; compressing it to 10% turns it into another genre film. |
| Weather Layers Added Only in Post | Wind, rain, dust, and mud must **act upon the body and textiles**: soaked fabric clinging to backs, mud altering gaits, wind blowing hair ties across faces. Simply overlaying a layer of rain while characters remain dry and upright is a failure. |
| Slow-Motion Heroics | Violence is an **extremely brief strike (0.3–1 second)**, followed by a 3–8 second static resolution. Extending bloodshed via slow motion belongs to a different system. |
| Single-Camera Coverage | The same action is **simultaneously recorded by multiple cameras using different focal lengths**, with editing switching between different compression levels of the same action, ensuring every cut clearly reveals direction. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- For each person in the ensemble, write a line: "**Social position + One moral choice**"; combine characters if exceeding 8 (the audience cannot remember more).
- Victory must exact a price: write down **what the victor loses** at the end.
- Humanitarian undertone: maintain equal dignity in the lens for the vulnerable and the defeated.

**2 | Space and Camera Placement**
- Draw a **formation map** before battle: mark vertex directions, high and low ground, encirclement, and breakthrough points.
- **Horizontal movement** is the primary syntax: formations traverse the frame, with compression provided by telephoto lenses.
- Screen movement direction **remains consistent throughout the entire sequence**, unless an explicit turning shot is inserted to indicate a change in direction.
- Camera is mostly at **eye-level or slightly low**, matching the height of the characters—never looking down on the vulnerable.

**3 | Optics and Depth of Field**
- Standard focal lengths establish spatial relationships; medium-telephoto lenses capture bodies and formations; **telephoto lenses compress crowds into a wall**, making characters charging from the front appear almost stationary in their advance.
- **Deep focus** is predominant: the state of everyone in the ensemble must remain readable.

**4 | Light, Shadow, and Color**
- Lighting ratio: **6:1 or higher**; the contrast of sunlight, firelight, and rain is inherently dramatic, do not flatten it.
- **Weather is a character**: write out its specific impacts on four elements: textiles, gait, line of sight, and sound.
- Dominant tones are earthy yellow, muddy brown, wet-fabric ink black, and rainy gray-white; colors are restrained, with emotion carried by weather and posture.

**5 | Time and Editing**
- Average shot length during waiting sequences: 8–20 seconds; battle sequences: 2–5 seconds. **Waiting sequence duration $\ge$ battle sequence duration**.
- Decisive strikes are written as 0.3–1 second, followed by a 3–8 second **static resolution** (not high-speed/slow motion).
- Editing switches between **different focal length coverages of the same action**.

**6 | Sound and Performance**
- Natural sound is the protagonist: rain, wind, mud, fabric friction, breathing, metallic weapon sounds.
- Music is restrained, used mostly in waiting sequences and endings, never during moments of slaughter.
- Performance relies on **physical posture**: stances, grips, and turning amplitudes carry the character; avoid facial close-ups.

## IV. Style Parameters (Selection Console)

```yaml
style_id: kurosawa
lens_character: Classic anamorphic widescreen
focal_bands: [standard, medium_telephoto, telephoto]     # Standard establishes relationships / Medium-telephoto captures bodies / Telephoto compresses crowds into walls
aperture_band: Deep focus
camera_prefer: [fixed, lateral tracking, low-angle up-shot, tracking pan in the direction of motion]
camera_avoid: [handheld shake, orbiting shots, wide-angle close-up clashes, high-speed slow motion]
motion_budget: Medium-low
lighting: {ratio: 6:1 or higher, source: natural light or firelight, weather: acts on bodies and textiles as a character}
palette: {dominant: earthy yellow, muddy brown, wet-fabric ink black, rainy gray-white, saturation: medium-low}
editing: {asl_s: wait 8–20 / combat 2–5, wait_ratio: wait ≥ combat, strike: 0.3–1s + 3–8s static resolution}
sound: {lead: natural sound (rain, wind, mud, fabric), music: restrained, concentrated in waiting and ending}
performance: {register: physical posture carries the character, close_up: sparingly used}
aspect: 2.35:1 (horizontal movement and ensemble casts); single-character sequences may use a squarer aspect ratio
clip_s: combat 3–6 / wait 6–10
negative: [handheld shake, slow-motion slaughter, particle rain while characters remain dry, looking down on vulnerable characters, wide-angle close-up melee, rapid smash cuts]
```

## V. Actionable Checklist

1. Write a line for every person in the ensemble: "**Social position + One moral choice**"; combine characters if exceeding 8.
2. Draw a **formation map** before battle, marking vertex directions, high and low ground, encirclement, and breakthrough points.
3. Write out the duration of the waiting sequence in seconds, confirming it is **$\ge$ battle sequence duration**.
4. Choose a weather type for the sequence, detailing its specific impact on the four items: **textiles, gait, line of sight, and sound**.
5. List **three focal-length coverages for three shots** for each action beat; editing cuts exclusively among these three.
6. Check screen movement direction: consistent throughout the sequence unless an explicit turning shot is inserted.
7. Write the decisive strike as 0.3–1 second, followed by a 3–8 second static resolution.
8. Write down what the victor loses at the end.

## VI. Integration with Other Layers

- **Takeover**: Ensemble formation discipline, horizontal movement and screen direction, weather action methods, waiting/eruption duration ratio, multi-focal length coverage rules.
- **Maintain Film Defaults**: Lighting can adopt the "noon hard light" or "smoke backlight volumetric light" schemes from `CAMERA-LIGHT`; fight choreography belongs to `COMBAT` (frame chains and vectors); positioning coordinates belong to `BLOCKING`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "telephoto compression" must be written as "the crowd is compressed into a dense horizontal band, with foreground and background layers nearly pressed together."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
