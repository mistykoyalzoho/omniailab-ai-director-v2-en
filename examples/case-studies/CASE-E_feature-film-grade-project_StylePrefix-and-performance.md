---
name: omniailab-case-e
description: Case Study E - Feature-film-grade project, full-film style prefix and acting methodology.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-E · Feature-Film-Grade Project (95 mins / 15 crew members / 14 days generation)

**In a Nutshell**: An action-fantasy feature film generated completely through AI workflows—a man, after his lover is dragged into hell, gradually transforms into the very thing he fought against in order to bring her back.

**Scale**: 95 minutes · **15-person team** · Budget kept under $500,000 · **Generated in 14 days after asset preparation** · Screened at the Cannes Film Market. **No cameras, no actors, no sets; every single frame is generated.**

**The Hardest Nut to Crack**: As with all AI feature films, it is **consistency**—faces shifting between shots, spaces falling apart during camera movements, drifting audio, and lost scene geography. **Below is the complete system to solve them**, among which the "Style Prefix" and "Prompt Skeleton" can be **copied and used directly**.

---

## 1. Style Prefix (★ Finished asset, paste verbatim into the end of every prompt)

This is the **sole caliber** style prefix for the entire film, to be pasted verbatim into every single prompt without changing a word.

```text
Style: 8K IMAX. Photorealistic - no 3D rendering, no game engine, no video game cutscene texture.
Cinematography: Floating immersive camera, living with the actors; natural, motivated lighting; painterly composition, strong silhouettes against backlight.
Lighting: Natural light only - contre-jour (backlit), camera in the shadow side, atmospheric haze throughout. Key light strictly from sky and windows.
Color: 60:30:10 - dominant / secondary / accent.
Lenses: Physical cinematic lenses. 180° shutter motion blur.
Skin: Pore-level realism - vellus hair, asymmetrical moles, capillary flush, pore shadows matching ambient light.
Acting: Hollywood style - micro-pause before reaction, precise eyeline, moist and vibrant eyes with catchlights, visible breathing and chest rise/fall.
Physics: Respect gravity and inertia - masses have true weight, contact shadows are correct. No floating props.
Composition: Rule of thirds + golden ratio. Everyone is moving from the first frame.
Continuity: Characters, props, and environment remain completely consistent between every cut. No identity drift.
Technology: 24fps smooth motion. 8K detail. No jitter.
Audio: Sound effects only. No music. No subtitles.
```

**Technical Closing Tags** (placed at the very end of the prompt): `Photorealistic · Non-IP · [Aspect Ratio] · [Duration]s · SFX only · No CG · Cinematic.`

> **The line "SFX only, no music" is mandatory.** Music belongs to post-production; letting the model generate a score will only get in the way of editing.
> **There is another hard standard for color schemes**: This film treats **60:30:10** as the color constitution for the entire production, written into every prompt.

---

## 2. Prompt Skeleton: 16 Blocks + One Fully Realized Example

The skeleton matches the 16 blocks in `references/PROMPT-DOCTRINE SKILL.md` (the original for this case study was 15 blocks; see that file for differences). **The following is a real, complete prompt fed into the model**—three characters push open the door of the training room to find the protagonist working out alone to the point of exhaustion.

**[Block 1 · Scene Context]** (Note the header)

```text
Exactly 3 characters - strictly no duplicates: A, B, C. Underground base, training hall, daytime.
A has been training alone for hours; B and C arrive late, carrying food, and discover the room has been smashed up.
A single continuous 12-second shot, no cuts.
```

**[Block 2 · Enable References]**

```text
@Person_A as character reference - shirtless, crystals covering from right wrist to right shoulder, dried blood under nose.
@Person_B as character reference - carrying two food trays in hands.
@Person_C as character reference - holding a tablet in left hand, screen lit up.
@Location_TrainingHall as location reference - spatial layout and textures only: exposed concrete, black rock walls, round mats, the hard light fixture directly above the mats.
Do not use as starting frame; do not inherit composition, angle, or color grading.
```

**[Block 4 · GEO Spatial Map]**

```text
The round training mat is in the center of the hall, directly beneath a hard overhead light.
The door is on the far wall to the left of the frame, about eight meters from the mat.
Five smashed humanoid dummies are scattered mid-right in the frame, one of them still swaying on its base.
A bench with two food trays is on the right of the frame, two meters away from the mat.
The camera is on the door side of the room and must never cross this line.
```

**[Block 6 · Initial Frame State and Spatial Occupancy]**

```text
The first frame is already the complete room: A is pinned in the center of the mat, torso angled toward the left of the frame, gaze fixed on the shattered humanoid dummies; through the open door on the left of the frame, B and C have just stepped in carrying food trays, standing two meters apart.
No empty establishing shots, no camera movement in the first frame.
```

**[Block 7 · Format Mode]**

```text
Single continuous shot, 12 seconds, real-time, no cuts, constant speed.
```

**[Block 8 · Lenses (Optics)]**

```text
Approx. 40° wide angle, low camera position at chest height, six meters from the mat, depth of field sufficient to read the door and humanoid dummies in a single read; the crystal arm remains sharp.
```

**[Block 9 · Camera]**

```text
Calm, breathing handheld movement, maintaining its own composition - slow, subtle framing adjustments of only a few degrees when A turns his head, and nothing more. No pushes, no zooms, no whips.
```

**[Block 10 · Action Timing]**

```text
0.0–1.0s - The room is still: positions are fixed, one humanoid dummy is still swaying gently.
1.0–4.0s - The door is pushed open; B and C walk in, stopping at the edge of the mat, holding food trays.
4.0–8.0s - A's eyes find them first, then his head turns; his chest rises and falls sharply, blood un wiped, jaw clenches once.
8.0–12.0s - He speaks; smiles break on all three faces simultaneously; no one takes a step toward anyone.
```

**[Block 12 · Physics]**

```text
The crystal arm has true weight - it drags the right shoulder downward and lags behind the body by a beat.
The swaying humanoid dummy loses momentum and stops. There is liquid in the food trays: the cup tilts and steadies when B stops.
Breathing is audible exertion, not decorative.
```

**[Block 13 · Lighting]**

```text
A hard overhead light directly above the mat: A is lit from above, eye sockets in shadow, crystals catching a cold rim light;
the doorway area is two stops darker; no fill light on the camera side.
```

**[Block 14 · Sound and Dialogue]**

```text
Production sound only - the hum of the hall, a humanoid dummy creaking to a halt, footsteps and food trays.
A's voice (verbatim): "A worn-out voice in his twenties, dry and low, using humor as armor."
His dialogue, nothing else: "You're late." No one else speaks. No music.
```

**[Block 11 · Acting Tasks]**

```text
A - Burned out but still pushing; wants to land one clean strike before anyone sees him fail;
what is hidden is that his arm is winning; heavy, grounded body rhythm, very slow recovery between two bursts; the moment the door clicks, he rearms his face.

B - Bears the reaction: that smile lingers half a beat too long, then drops as he reads the state of the room.

C - Reads the damage before reading the person: eyes sweep across the shattered humanoid dummies first, then the arm, and finally his face; the tablet lowers unconsciously.
```

**[Block 15 · Style and Quality]**

```text
[Paste Style Prefix verbatim]
8K detail, pore-level skin, no jitter, no flickering; the three faces precisely match their references at any distance.
```

**[Block 16 · Positive Lock]**

```text
Exactly three people in the room, no one else. Exactly one crystal arm on A's right arm, from wrist to shoulder -
never on the left, never exceeding the shoulder. Five smashed humanoid dummies, never re-rendered as intact, never multiplying.
Two food trays, never more than two. The camera stays on the door side of the room for all twelve seconds.
Photorealistic. Non-IP. Widescreen landscape. 12 seconds. SFX only. No CG. Cinematic.
Use present tense. Short sentences.
```

---

## 3. Writing Discipline (Forged through trial and error)

- **Maximum three sentences per beat.** Prompts themselves can be long (the original for this piece was 3,000–4,000 words)—**length is not the enemy, overloaded beats are**. Cram too much into a single beat, and the model will smear it out.
- **Actions must be exclusively in the positive form.** "Will not fall backward" will be ignored by the model, or **done in reverse**; write "**lands on stomach**."
- **Characters are in frame from the first frame**; **never look at the camera unless requested**.
- **Never write ages (in any language).** Once content filters **read the word minor, they suddenly become much stricter**. Use **character, costume, and action** instead of age.
- **Maintain a banned words dictionary**: The model penalizes certain words. Confirmed replacements—**"dark" → "low-key"**, **"bumpy/shaky" → "rapid motion"**.
- **The header "Exactly N characters - strictly no duplicates" is not a formality.** Models love to **add people** and **duplicate furniture**: only references that appear in the prompt will exist in the frame; **call out furniture by name to forbid duplicates**: "Exactly one humanoid dummy, **strictly do not render a second one**."
- **Lines of dialogue belong exclusively in the "Sound" block; not a single word is allowed in the action block.** Models love to add "uhs", "chuckles", or even whole sentences on their own.
- **Two tricks for crossing seams:** In wide dialogue shots, feed the **tail end of the previous line** into the prompt; **for every new generation, open with the concluding sentence of the previous segment**—emotion will cross the seams along with the text.

---

## 4. Writing Dialogue (The Fixed Four-Part Structure)

**Sound and its mood -> Dialogue in quotation marks -> Physical action -> Facial reaction.**

> **Dialogue lives exclusively in the "Sound" block.**

```text
Production sound only - corridor air, two sets of footsteps on concrete, soft tapping on a tablet,
a muffled thump far off behind the door and the hiss of crystals.
B's voice (verbatim): "A London street voice in his twenties, loose and hungry, always joking, sentences thrown out while walking."
His dialogue, nothing else: "Man, a bowl of cereal and a milkshake right now would be epic."
C's voice (verbatim): "A tech voice in his twenties - flat, fast, precise, not a single wasted word."
Her dialogue, nothing else: "I think I have the coordinates."
No one else speaks; B's breath with a hint of a smile is **facial expression, soundless**. No music.
```

**Hard Blocks**: Everyone **speaks only the dialogue in quotation marks**; **characters with no lines remain completely silent**; a "half-chuckle" written in the action block is a **facial expression, soundless**.
**Mixing**: Vocals clean and close to the mic; environmental sound beneath it; **ambient sound ducks when someone speaks**.
**Phonetic spelling for rare names**, otherwise the model will mispronounce them.

---

## 5. Acting: Write Behaviors, Not Feelings

**A living scene = A hero who wants something + An obstacle in the way + Action taken to get it.** Emotion grows naturally out of this tug-of-war.

**Give him goals and obstacles, and let his tactics change throughout the scene**: Banter → Failure → Pushing forward → Failure → Begging. **Every shift is a visible event**: a pause, a posture change, a rhythm change. **A scene where only one thing happens all the way through will play flat.**

**Write physics, not adjectives.** Write "sad/angry/shocked," and the model starts improvising, giving you a shallow result. **Deep emotion requires writing "muscle work"**: a tremor, jaw clenching and releasing, cheekbones tightening, a soft exhale through the nose. Add **intent** on top of the musculature—**write an internal monologue for each action block, marked "unspoken"**.

```text
A - Internal monologue (unspoken, unvoiced, uncaptioned): "This room used to be the whole world."
Micro-acting built from this: For the first time in his life, that ADHD-driven engine idles down -
    fast, jittery strides carry him up the walkway, fingers rubbing a loose thread -
    then, looking at the stage, he actually stops: a rare, complete stillness, restlessness dying halfway;
    eyes sweep slowly along the edge of the stage and come to a rest; a slight swallow;
    that half-smile comes late, comes soft, not acted.

B - Internal monologue (unspoken): "Don't let them see that this matters to me."
    That swagger leads him through the door - chin tucked, shoulders rolling, a sizing squint of a man estimating the room -
    but his eyes betray him: they linger half a second too long on that stage,
    a sharp flare of the nostrils, a jaw-clench swallowed down.
```

**Split-phase blinking** (the cheapest sign of "being alive"): **A lazy blink → A quick double blink → A forceful reset blink**.
**Always write the eyeline clearly**; **continuous micro-expressions alongside blinking keep the face alive**.
**Combat frozen faces in static shots - The micro-event rule: One visible micro-event every one to two seconds** (breathing lifting the chest, nostrils twitching, eyebrows tightening and relaxing).
**Write stillness as "suppressed tension," never as "frozen"**—saying "no one moves" **will freeze the frame itself**.

### Three Things That Separate a Living Scene from a Dead One

1. **reactions begin before the other person's line finishes.** Halfway through hearing someone out, he understands, and his face is already answering; **after a major event, give him a fraction of a second to digest before speaking.**
2. **Emotions do not switch off instantly.** After a heavy sequence, breathing remains uneven, hands still unsteady—**carry this tail into the next segment to stitch the cuts together**.
3. **Hands are always busy.** A hero isn't just "having a conversation"; he is **fixing, counting, flipping, straightening a chair and talking to it**; **the heaviest accent in a scene is the moment he stops working with his hands because of something he just heard.**

---

## 6. GEO Spatial Map (Another Finished Asset)

**Pure spatial map**: Landmarks, what is on the left/right of the frame, where the camera stands. **Do not write heroes or actions. Write once per scene, and paste into every shot of that scene unchanged.**

```text
GEO Spatial Map (Scene-locked - pure spatial map):
- Platform = A circular ritual stone disk elevated at the cliff edge.
- Altar Megalith: At the cliff edge, mid-right relative to the platform.
- Ritual Center: Mid-left of the frame, about 3 meters from the altar.
- 180° Axis: The camera stays permanently on the corpse grounds side - never cross the line.
- Backlight: Deep red horizon glow from behind the platform, rim-lighting the silhouettes from the camera's perspective.
---

## 7. Solutions to Keep Feature Films from Falling Apart

- **Never place complex actions in the middle of timing beats.** (Door won't open: hero lingers at the door, freezes → start the action, "he is already half-swinging, the door is already cracking," approach actions in a separate shot.)
- **Crowds are a "character" asset** (height and costume given within a range), with one to two lead extras having dedicated assets for close-ups. **Medium shots state numbers directly ("20+")**, otherwise you get three people this shot and a hundred the next.
- **Transitions between two spaces rely on a "threshold"**: Put two location assets into the same prompt, with the seam being a **doorway with strong lighting contrast** - "a warm amber room, beyond the archway is a cold blue corridor." **Lighting contrast explains the color palette shift and forgives minor geometric errors.**
- **Giants rely on scale anchors** - A size comparison + **a humanoid figure in the frame for reference**, missing either and the model will quietly shrink the giant back down to human height. Finished asset blocks containing "bad shot criteria" can be found in `references/FEATURE-PRODUCTION SKILL.md` Section 6.
- **The ten-to-fifteen-times rule**: If iteration hasn't worked by that many tries, **the problem isn't the wording**—change the shot.

---

## 8. Post-Production: Cleanup → Color Grading → Sound

1. **Cleanup** (after picture lock, before color grading): AI footage **almost always carries defects that are "invisible during work, glaring on the big screen"**—extra fingers, "boiling" textures, fake text on signs. **Fix minor defects frame by frame; completely broken shots are regenerated by tweaking a single line of the saved final prompt. Top priority: Close-ups of faces and hands.**
2. **Color begins with "unity"**: Each generation comes with its own color grade; first pull adjacent shots of the same scene to a single look; **the look is baked into the location asset during preparation**—colorists **fine-tune rather than invent**.
3. **Sound: No re-recording.** Dialogue is cleaned directly from generation - **noise reduction, evening out timbre across clips, spatializing the sound**; stage recording is used only when an entire segment has no usable vocal tracks. **Sound design and music are built on top of continuous ambient sound**: a shared atmosphere **glues the generated shots into the same space**, even if the picture drifts.

---

## 9. Troubleshooting

| Issue | Root Cause | Solution |
|---|---|---|
| Model adds extra people or duplicates furniture | Missing count headers, no explicit bans | Scene context writes "**Exactly N characters - strictly no duplicates**"; furniture **explicitly banned by name** "Exactly one, strictly no second rendered" |
| Location reference copied wholesale | Inheritance not disabled | Location reference **explicitly bans inheritance**: "Do not use as starting frame, do not inherit composition/angle/color grade, spatial layout and textures only" |
| References treated as "how to stage" | Characters not labeled | **Write out item by item** "@Person_A as character reference", "@Location_B as location reference" |
| Ensemble headcount changes every shot | Numbers omitted | Medium shots **write numbers directly ("20+")**; "crowded space" written as "bodies pressed to stage edge, arms in foreground" |
| Giant shrinks back to human height | Scale anchors missing | **Size comparison + in-frame humanoid reference**, both required; add "reads like a giant = bad shot" |
| Characters secretly looking at camera | Eyeline not specified | Explicitly write "**Gaze falls beside the camera**, never looks into the lens" |
| "Uhs" or "chuckles" leaking into audio | Hard blocks omitted | Hard blocks: **Speak only dialogue in quotation marks**; unlined characters completely silent; "half-chuckle" is **facial expression, soundless** |
| Adjacent shot emotions disjointed | Each segment started fresh | **Every new generation opens with the concluding sentence of the previous segment**; wide dialogue shots fed previous tail |
| Content filter suddenly triggers strictly | Ages written in prompt | **Never write ages in any language**, use character/clothing/action instead |
| Specific word repeatedly breaking | Replacements not noted | **Banned words dictionary**: "dark" → "low-key", "bumpy" → "rapid motion" |
| Too much crammed into beats, smeared out | Beat exceeds three sentences | **Maximum three sentences per beat**; prompts can be long, **overloaded beats cannot** |
| Seams between two spaces jarring | Transition design missing | **Threshold transitions**: Two location assets in frame + lighting contrast (warm room / cold corridor) |

## Illustrations (Visualizing the Form)

**Hard Rule**: Whenever referencing any standard from this case study in a response, **you must show the corresponding image to the user** and state "Compare with this image"—these concepts are most easily misunderstood through text alone. Full library index and keyword cross-reference table can be found in `../images/INDEX.md`.

| Image | What it illustrates |
|---|---|
| `../images/HG-01_final-film-style-reference.jpg` | Final film style |
| `../images/HG-02_project-assets-overview.jpg` | Project assets overview (canvas format) |
| `../images/HG-03_remove-full-body-grid-heads-from-character-sheet.jpg` | **Remove the head from the full-body grid**: Small, blurry faces in wide shots are precisely the faces the model will copy |
| `../images/HG-04_face-candidates_choose-most-credible-one.jpg` | Among multiple face candidates, **choose the most credible, not the prettiest** |
| `../images/HG-05_images-dont-pass-through-model-twice.jpg` | **Images do not pass through the model twice**: After two passes, faces become symmetrical, plastic, and lifeless |
| `../images/HG-06_performance-master-archive_behavior-archive.jpg` | Behavior archive: how they move, what hands are doing, nervous tics, eye reactions, breaking under pressure |
| `../images/HG-07_state-assets_new-state-new-asset.jpg` | Wet/wounded/wardrobe change = three independent assets |
| `../images/HG-08_state-assets_comparison.jpg` | State assets side-by-side comparison |
| `../images/HG-09_reverse-shot-second-path_empty-location-stroll-video.jpg` | **Second path for reverse shots**: Empty location stroll video → screenshots → upscale quality, one image replaces an entire location kit |
| `../images/HG-10_dialogue-free-master-shot-at-scene-opening.jpg` | **Master shot**: One-second fixed standing wide shot, no dialogue or action; remove it and the hero starts shifting positions |
| `../images/HG-11_write-actions-not-feelings.jpg` | **Write actions, not feelings**: Give goals and obstacles, emotion grows on its own |
| `../images/HG-12_three-signs-of-vibrant-acting.jpg` | Difference between living and dead scenes |
| `../images/HG-13_scene-blocks-and-shot-list.jpg` | Shot list organized by scene blocks: one shotlist per block, numbering matches across three places |
| `../images/HG-14_ensemble-and-extras_specify-quantity.jpg` | Headcounts must be explicitly written ("20+"), otherwise three people this time, one hundred the next |
| `../images/HG-15_scale-laws_giant-scale-anchor.jpg` | **Scale laws**: Height expressed through in-frame visible evidence (head in shadows, palm width of a car, human reaching only to ankles) |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
