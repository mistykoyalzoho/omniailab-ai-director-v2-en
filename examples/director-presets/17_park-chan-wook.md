---
name: omniailab-director-17-park-chan-wook
description: Director Preset 17 | Park Chan-wook: Fill the frame with patterns, make the camera do something impossible, and then politely hurt someone.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Park Chan-wook

> **Logline**: Fill the frame with patterns, make the camera do a physically impossible movement, and then politely hurt someone.
> **Trigger Words**: Park Chan-wook, revenge, baroque, irony, formalism, ornamentation

## I. Applicable and Inapplicable Scenarios

**Applicable**
- Revenge, family secrets, class masquerades, imprisonment and exchange, **moral-ledger-type** crime narratives.
- Sequences where "beauty" and "cruelty" must **coexist**: an injury taking place in an exquisitely designed room.
- Projects with art direction budgets or **environments with authentic patterns**: wallpaper, floor tiles, embroidery, wood carvings, courtyard foliage, vintage hotels.
- Formal climaxes that make the audience "**see the camera**": completing an impossible spatial transition in a single shot.

**Inapplicable (Use Instead)**
- Naturalistic slice-of-life -> Use **Hou Hsiao-hsien** (16).
- Pure moral resolution -> Use **Steven Spielberg** (01).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Zhang Yimou** | Also high saturation, frontal symmetry, filled frames. Zhang fills the frame with **a single color** (occupying 60%–80% of the frame) + 30–200 units moving in parallel + only eye-level and top-down angles; Park fills it with **multiple patterns** (at least three distinct motifs readable simultaneously in a single frame) + one or two people + **a camera movement cutting through the middle height in every scene**—which is strictly prohibited by Zhang's parameters. |
| **Nicolas Winding Refn** | Also stylized violence and ornamentation. Refn's frames are **empty** (symmetry, single color temperature, a single figure enshrined in the center, camera barely moving, violence without aftermath); Park's frames **are packed with patterns**, the camera performs an exaggerated movement in every scene, and **violence must leave behind things to deal with**: a witness, a debt, a body that needs to be moved. |
| **David Fincher** | Also control and procedure. Fincher's control is **invisible**, with the camera never acknowledging its own existence; Park's camera is a **performer**—blatantly executing a surreal movement within a scene (passing through walls, floors, shifting from top-down to frontal), and explicitly designed to make the audience notice. |
| **Stanley Kubrick** | Also symmetrical formalism. Kubrick's symmetry is empty, wide-angle, single-point perspective, cold white; Park's symmetry is **ornamented**—medium focal lengths, layers filled with textiles and wood grain, with **warm** tones of burgundy, olive green, mustard gold. |
| **Denis Villeneuve** | Also deals with geometry. Villeneuve relies on **emptying and desaturation** to make people look small; Park relies on **filling and high saturation** to enclose people—the oppressive feeling stems from "this room is too gorgeous, and you are about to do something very dirty in it." |
| Generic Revenge Blockbusters | **Revenge offers no catharsis.** The structure requires the avenger to be **made worse** by the deed—first articulate the price (which qualification of their humanity they will lose), then write the killing. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- First write the **ledger** for the scene: who owes what to whom, and **which specific qualification of humanity the avenger will ultimately lose**.
- Give the character **a line of excessively polite dialogue** to deliver the most ruthless piece of business.
- Shoot violent sequences in **only three cuts**: initiation, execution (top-down or strictly frontal), **aftermath (cleaning up)**.

**2 | Space and Camera Placement**
- Design **the one and only impossible movement** for the scene, written as three sentences: "start point -> path -> end point"; **all other shots are locked off**.
- **Inventory the patterns in the frame**: at least three types, with the smallest repeating unit no smaller than one-fortieth of the frame height (otherwise unreadable).
- The frame is packed: no fewer than three motifs readable simultaneously in a single frame.

**3 | Optics and Depth of Field**
- Medium-wide angles are reserved exclusively for that single impossible movement; standard lenses for frontal symmetry; medium-telephoto lenses for decorative inserts.
- **Medium depth of field**: the image is **sharp**, every pattern must be legible (contrasting with shallow-depth-of-field bokeh).
- Key light uses a **grazing angle**, ensuring patterns in the frame have a bas-relief texture rather than appearing flattened.

**4 | Light, Shadow, and Color**
- Conventional scenes use a 3:1 lighting ratio; **the moment of violence is pushed to 8:1**—achieved by **turning off fill lights** rather than adding hard light.
- **Four colors juxtaposed**: burgundy, olive green, mustard gold, walnut brown (no single color dominates).
- The color palette is "ornamented warmth," precisely the opposite of Kubrick's clinical white.

**5 | Time and Editing**
- Average shot length (ASL): 3–8 seconds, **including one 40–90 second formal long take** (the impossible movement).
- Design a **match-cut by shape**: a graphic element in the previous frame transforms into something else at the exact same position in the next frame.
- Direct actors to practice being "**one beat late**": hold the expression unnaturally long before shifting—irony arises from rhythm.

**6 | Sound and Performance**
- Classical or baroque music; the music contrasts with the cruelty of the frame.
- Dialogue is **excessively polite**, spoken at an even tempo; threats are concealed within good manners.
- Performance operates on two layers: surface politeness and underlying malice; the gap between them creates the style.

## IV. Style Parameters (Selection Console)

```yaml
style_id: park_chan_wook
lens_character: Golden Age vintage prime lenses
focal_bands: [wide, standard, medium-telephoto]     # Wide only for the impossible movement; standard for frontal symmetry; medium-telephoto for decorative inserts
aperture_band: balanced depth of field (medium DOF, sharp image, legible patterns)
camera_prefer: [locked-off, frontal-symmetry, one impossible movement per scene crossing middle height (start point -> path -> end point)]
camera_avoid: [handheld, meaningless shaking, shallow depth of field bokeh, desaturation, empty frames]
motion_budget: extremely low + one outburst per scene
lighting: {ratio: 3:1 conventional / 8:1 at the moment of violence (achieved by turning off fill light), key: grazing angle to reveal pattern bas-relief}
palette: {dominant: burgundy, olive green, mustard gold, walnut brown (four colors juxtaposed)}
editing: {asl_s: 3–8, including one 40–90s formal long take, transition: match-cut by shape}
sound: {music: classical/baroque, dialogue: excessively polite, even tempo}
performance: {register: the gap between surface politeness and underlying malice, timing: practice being "one beat late" — holding the expression unnaturally long before changing}
aspect: 2.39:1 / 1.85:1
clip_s: 4–8
negative: [shallow depth of field bokeh, desaturation, clinical cold white, empty frames, handheld, single color dominance, flashy quick cuts]
```

## V. Actionable Checklist

1. First write the **ledger** for the scene: who owes what to whom, and which specific qualification of humanity the avenger will ultimately lose.
2. Design **the one and only impossible movement**, written in three sentences: "start point -> path -> end point"; lock off all other shots.
3. **Inventory the patterns in the frame**: at least three types, with the smallest repeating unit no smaller than one-fortieth of the frame height.
4. Adjust the key light to a **grazing angle**, ensuring patterns have a bas-relief texture rather than looking flattened.
5. Give each character **a line of excessively polite dialogue** to deliver the most ruthless piece of business.
6. Design a **match-cut by shape**: a graphic element in the previous frame transforms into something else at the exact same position in the next frame.
7. Shoot violent sequences in **only three cuts**: initiation, execution (top-down or strictly frontal), aftermath (cleaning up).
8. Have every actor practice being "**one beat late**": hold the expression unnaturally long before shifting.

## VI. Integration with Other Layers

- **Takeover**: Pattern density and minimum repeating unit, one impossible movement per scene, grazing light and bas-relief texture, four-color juxtaposition, match-cut by shape, "one beat late" performance rhythm.
- **Maintain Film Defaults**: Lighting can adopt `CAMERA-LIGHT`'s "studio flag shaping" or "Rembrandt lighting"; fight choreography belongs to `COMBAT`; block sequencing and iron laws belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write f-stops in the main text; "medium depth of field, sharp image" must be written as "from the embroidery in the foreground to the wallpaper in the background, every single pattern is clearly discernible."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
