---
name: omniailab-director-01-spielberg
description: Director Preset 01 | Spielberg—Film the seer before the seen; three-layer depth and reaction first.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Steven Spielberg

> **One-liner**: Film the person seeing, then film the thing being seen—spectacle always comes second.
> **Trigger Words**: Spielberg, big event with ordinary characters, adventure, family emotion, intelligible action, public service announcements

## I. Applicability & Inapplicability

**Applicable**
- Commercial storytelling with strong emotional traction: adventure, disaster, family trauma, childhood perspective, humanitarian themes.
- Shorts, trailer emotional segments, brand and public service films that require the audience to identify with the protagonist within the first thirty seconds.
- "Big event + ordinary character" structures, featuring action sequences where the audience must always know **where the danger is and where the exit is**.

**Inapplicable (Use Instead)**
- Anti-hero narratives, morally ambiguous endings, requirements to keep the audience at an analytical distance → Use **Kubrick** (03) or **Fincher** (12).
- Need to apply pressure across timelines → Use **Nolan** (10).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent | Difference in Mechanism |
|---|---|
| **Nolan** | Nolan uses cross-cutting to juxtapose and pressure multiple timelines; here, **only a single space is used**, with pressure coming from the same objective being continuously blocked, allowing the audience to point out where the person is at any given moment. |
| Contemporary Action Films | Intensity comes from **escalating obstacles**, not cutting frequency. Do not cross the line of action within the same action sequence; when a line cross is mandatory, use a neutral shot to establish space. |
| "Low Angle = Hero" | Low angles **replicate a child's eye-level height** (approx. 1.0–1.3 meters); adult dialogue immediately returns to eye level. |
| Sentimental Family Drama | Emotion comes from characters **forced to make one visible choice**, not piled-up hugs and musical scores. Music must enter **1–2 seconds before the emotional turning point**, serving as foreshadowing rather than retroactive validation. |
| Handheld Documentary | The camera defaults to tracks or gimbals; shaking only appears during the exact frames where a character receives physical impact. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- The external goal must be stated in one sentence and within the first 90 seconds: save someone, find something, escape, go home, reveal the truth.
- **Emotional deficit precedes spectacle**: Before the first spectacle appears, the audience already knows what the protagonist lacks (one line of dialogue + one prop are enough).
- The climax is chained by 3–5 micro-goals, with a new obstacle appearing immediately upon the completion of each—do not stretch a single long obstacle across the entire scene.
- The ending simultaneously presents "what cannot be restored" and "what has been repaired," avoiding pure, unblemished victory.

**2 | Space & Camera Placement**
- **Three-layer depth**: Foreground (props or secondary characters) / Midground (protagonist) / Background (events or exit). Danger and exits can be pointed out in any single frame.
- Movement must be purposeful: dolly speed matches character pacing (approx. 1.2–1.4 meters/sec); crane shots are used only when scale needs to be revealed, no more than once per scene.
- Subjective segments are completed with a "look—what is seen—reaction" three-shot sequence, and the middle "what is seen" shot must genuinely be at the character's eye level.

**3 | Optics & Depth of Field**
- Primarily use **standard to medium-wide lenses** to establish believable daily life; **reaction shots switch to medium-telephoto lenses without pushing the camera in close**—at a distance of about 3 meters from the face, medium-telephotos frame from the chest up, jumping the shot size significantly while leaving the undisturbed character intact and compressing the background into a unified block of color.
- Default to **balanced depth of field**: the environment must be legible (this is also part of "the audience knows where the exit is"). Extreme shallow depth of field is permitted only for close-up segments.

**4 | Light, Shadow & Color**
- The foundation is **soft ambient base light plus a single visible hard light** (window, door crack, headlights, searchlight, projection); hard light must pass through haze or dust to become visible.
- Warm segments use a 3:1 lighting ratio; threat segments push to 8:1. This is achieved by **removing fill light to let shadow sides drop off**, not by dimming the key light—overall illuminance remains constant, and the audience can always clearly see the space.
- **Every light source has a name in the narrative**: not a "mystical glow," but "that unclosed overhead light at the end of the corridor." The name is written into the prompt.
- Dominant colors are amber plus gray-blue-green; each scene **retains only a single high-saturation color point** (a red coat, a white light) to anchor attention.

**5 | Time & Editing**
- Average shot length (ASL): action segments 3–7 seconds, emotional segments 5–9 seconds. Intensity relies on escalating obstacles, not cutting frequency.
- **Cut on reactions, not on revelations**: Cut points land on the exact frame of facial expression changes.
- Provide a 1.5–3 second digestion shot before the end of each action segment: panting, looking at the exit, gripping a prop tightly.
- Hard cuts are primary; dissolves are reserved for time jumps and are not used within a single scene.

**6 | Sound & Performance**
- One motivational melody per character, entering 1–2 seconds before emotional turning points.
- Threats **appear through sound first** (footsteps, metal, low frequency, breathing), with the visual lagging 3–8 seconds behind.
- Reserve a near-complete silence of 1.5–3 seconds before key revelations, keeping only a single environmental element before letting the sound effect drop hard.
- Performances target **high readability**: give muscle commands (raised eyebrows, relaxed jaw, swallowing, holding breath), avoid adjectives; groups function as complementary modular teams.

## IV. Style Parameters (Selection Console)

```yaml
style_id: spielberg
lens_character: Warm cinematic primes
focal_bands: [wide, standard, medium-telephoto]      # Wide/standard sustain three-layer depth; medium-telephoto cuts to reactions from a distance
aperture_band: Balanced depth of field
camera_height: Adult dialogue eye level; drops to approx. 1.0–1.3 meters and locks for spectacle and threat segments
camera_prefer: [slow push-in to close-up, pace-matching tracking shot, eye-level crane shot, panning shot connecting character to threat, rack focus across three layers]
camera_avoid: [Dutch angle, unmotivated handheld, circling the subject, fast zoom, whip pan]
motion_budget: Medium
lighting: {ratio: 3:1 warm segments / 8:1 threat segments, motivation: practical light, signature: visible hard light beam through thin haze + backlit hair rim light}
palette: {dominant: amber, tungsten warm yellow, gray-blue-green, accent: single high-saturation red or pure white light point}
editing: {asl_s: action 3–7 / emotion 5–9, transitions: [hard cut, match cut, dissolve], cut_on: reaction rather than revelation}
sound: {music: single-character motivational melody entering 1–2 seconds early, threat: sound precedes visual by 3–8 seconds lag, silence: 1.5–3 seconds prior to revelation}
performance: {register: high readability, one-second naming, direction: give muscle commands}
aspect: 1.85:1 / 16:9
clip_s: 4–8
negative: [Dutch angle, handheld shake, orbiting shots, slow motion, extra background crowds, modern screens or cell phones, text watermarks, flat even lighting]
```

## V. Actionable Checklist

1. Write down the protagonist's **emotional deficit** (in one sentence) first, then define what the spectacle is; if the order is reversed, start over.
2. Draw a **spatial map** for every action segment, marking the three points of protagonist, danger, and exit; no shot may disrupt the relative positions of these three.
3. Break down each spectacle into two tracks: "**reaction shot 1.5–3 seconds + revelation shot**," executing the reaction track first.
4. **Name every light source** in the scene and write those names into the prompt.
5. Deconstruct the climax into 3–5 micro-goals, writing one line for each: "completion → new obstacle."
6. Immediately follow the grandest shot with a **close-up of a hand or an object**, pulling the scale back down to the human level.
7. Musical motifs must enter 1–2 seconds ahead of emotional turning points.
8. List two items at the ending: what cannot be restored, and what has been repaired.

## VI. Integration with Other Layers

- **Takeover**: Camera grammar (three-layer depth, low angle = child's perspective), lighting ratio strategy, editing rhythm (cutting on reactions), sound entry timing, performance registers.
- **Maintain Film Defaults**: Field of view anchors belong to `OPTICS`; specific values for the five-dimensional registers are assigned shot-by-shot by `CAMERA-LIGHT`; positioning and paths belong to `BLOCKING`; block sequence and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers or aperture values in the body text; use observable results like "chest-up framing, background compressed into a solid block of color."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
