---
name: omniailab-case-d
description: Case Study D - Feature-film-grade project, organizational system for 137 scenes and approx. 600 assets.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-D · Feature-Film-Grade Project (137 Scenes / 600 Assets / 1 Hour 54 Minutes)

**In a Nutshell**: A fully generated action-comedy feature film—three struggling London rappers accidentally get mixed up in a dirty drug war while trying to make it big.

**Scale**: 1 hour 54 minutes runtime · **137 scenes** · **Approx. 600 approved assets** on the canvas (74 protagonist and antagonist sheets, 52 supporting character and animal sheets, 90 episodic character sheets, 159 props, 200+ location plates) · Over 400,000 total generations.

**The Hardest Nuts to Crack**: **Consistency is the entire job**. Video models have no memory—if you describe your protagonist incompletely, they will change their face, behavior, and voice in the very next shot. Plus, "the space falls apart the moment the camera moves," "audio drifts from shot to shot," and "locations lose their geography." **The system outlined below solves each of these problems, one by one.**

---

## 1. Write Image Prompts and Video Prompts in Two Separate Chats

**Rule: Never write image prompts and video prompts in the same chat.**

The reason is very specific: **The rules for the two things will poison each other**—

- **On the image side**, you need **flat lighting** and **anti-CGI phrasing** (character sheets must be "boring," see `ASSET-SYSTEM SKILL.md`).
- **On the video side**, you need **degrees of field of view** and **motivated lighting**.

Writing them mixed together will ruin both sides with each other's rules. **Open two chats and write them separately.**

---

## 2. The Year is a Rule, Not Decoration

The setting is Southeast London in 2011. **Nothing newer than 2011 is allowed in the frame**: no smartphones, no glowing screens in crowds, no new car models.

**Practice**:
- Write the year into **every single location plate**;
- And **repeat it in every single prompt**.

**Why this must be ruthless**: Left to its own devices, the model will **drag every shot toward the present day**. **If an extra raises a smartphone, the shot is ruined.**

---

## 3. Turn the Script into a "Shot List with Director's Intent"

One card per shot, **four groups**:

**① Materials**: Location + Interior/Exterior + Asset covering it · **Time (this dictates "which asset variant to choose")** · Everyone present + state variants · Props and vehicles + tags · Action in 1-3 sentences · **Verbatim dialogue** · Duration (seconds) · **Complexity (Simple/Medium/Complex)**.
**② Director**: One-sentence goal for the shot · **Task (a single verb: interrogate / expose / humiliate)** · **Dramaturgy: What changes from beginning to end** · Relative staging positions · **Performance: What the face and body are doing, what the character is hiding**.
**③ Camera**: Shot size · Movement · Lens · Angle. **④ Editing**: Cut type · Pacing · **How this shot hooks into the next shot**.

**Shot numbers include letters** (`50B`, `50C`), and **this numbering must be consistent across three places: the card, the version log, and the prompt file**.

> Once the cards are laid out, **the holes will surface on their own**: a shot without a goal, a character without a task, a scene without assets—**before you spend a single generation run.**

---

## 4. The Opening Ritual for Every Scene: Master Shot + Spatial Map + Compass Sentence

### 4.1 The First Second is Always a Wide Shot (Master Shot)

Every scene opens with **a locked-off wide shot of about one second**: **no dialogue, no action**. The model will "photograph" this arrangement—who stands where, what lies where, where the light comes from—**and maintain it across every subsequent shot in the scene**.

**Drop this one second, and the hero starts teleporting.**

Two hacks:
- Have someone say a short word during this second (like "Yeah")—the model is more likely to treat a wide shot as a formal take;
- **The wide shot doesn't have to be silent**: If this scene is a response to the previous one, **feed the tail end of that previous end-of-scene line into this second**—the actor will reply with the right tone to the right thing, gluing the two segments together at the seam. **The cost is one second of runtime; what you save is hours of reshoots.**

### 4.2 Spatial Map: One per Scene, Pinned Unchanged into Every Shot of That Scene

```text
Scene Compass: The window wall is camera-left (all coverage is shot from the window side—never cross the 180° line);
The stage is mid-ground right; the red double exit doors are beside the stage on frame-right;
Rows of chairs fill the center of the hall, facing the stage.
A stands in the second row of chairs, one arm-length from the aisle; B is at the edge of the stage, one large step from the exit door; C is by the mixing console.
Exactly three people, no one else, the rest of the hall is empty.
```

**Two writing disciplines**:
- **Positions come from visible things in the plate, not distances.** Meters mean nothing to the model, and "to the hero's left" means even less (it doesn't know where the hero is). **Anchor every body to a landmark it can see** (that lamp, the second row of chairs, the stage edge, that door), and strictly use **frame-left / frame-right** for left and right.
- **Give a static dialogue scene "a corner of the room," not the whole room**—the fewer spatial dimensions, the fewer choices the model has.
- **After every cut, restate who is where and looking where.**

> **When generations contradict the real location, re-read the reference, do not change the prompt.** (A soccer stadium scene kept attacking the wrong half for several versions because the prompt was written from memory.)

---

## 5. A Real Prompt (Final Version, Reference for Structure Directly)

> This scene: Backstage corridor at night. C is off-screen kicking a door, while A and B stand and watch. **This is the complete prompt sent to the model back then**, rewritten into English following the 16-block sequence in `PROMPT-DOCTRINE SKILL.md`.

**[Block 1 · Scene Context]**

```text
Scene 102F, Shot p113 — Backstage corridor, night. C off-screen trying to kick open a door; A and B watching.
```

**[Block 8 · Optics (Lens)]**

```text
Telephoto (approx. 12° field of view) — strong compression, shallow depth of field; medium-close two-shot of their faces, the corridor compressed and softened behind them.
```

**[Block 9 · Camera]**

```text
A continuous shot, breathing handheld — a calm, alive float on A and B (the feel of a "slowly settling" camera);
A and B looking off-screen (behind the camera) at C, **their eye line falling just beside the lens, slightly higher — never looking into the lens**.
When they leave, **the camera stays locked off** — no pan, no tracking. No cuts, no slow motion.
```

**[Block 13 · Lighting]**

```text
Overhead cool-white fluorescent light boxes, pools of light cast under cool tones; cool teal-green scene, red brick + white-painted brick walls;
The only touch of warmth = the dim red fire exit sign glow deep behind them.
Low-key, deep shadows, true negative fill, absolutely no flat front lighting.
```

**[Kinetic Notes]**

```text
A and B **each react with different pacing and different tones** — A is silent and exhausted with a facepalm, B is annoyed and deadpan as the speaker; **absolutely no mirror-syncing**.
```

**[Block 2 · Enable References]**

```text
@location_backstage-corridor (night): cool-white fluorescent light boxes, white-painted brick and red brick walls, a **constantly closed** white door and a dark pillar midway down the corridor,
deep-green fire exit door (**constantly closed**), flight cases and coiled cables, milk crates, a stage monitor speaker, dark concrete floor.
**Every visible door** in this shot remains closed and motionless from the first frame to the last.
Controlling geometry, materials, light, and atmosphere only — framing is unconstrained.

@person_A (battered, frame-left): late twenties, lean and exhausted, messy hair, stubble,
scrapes on face + scalp wound, blood-stained dirty white t-shirt, gray cargo pants, blue sneakers.
The **taller of the two** — the top of his head is noticeably higher in the frame. Exactly matching the reference.

@person_B (frame-right): younger, black curly hair, glasses, light facial hair; green short jacket over navy t-shirt,
baggy gray jeans, olive sneakers; thin and narrow; **approx. 10 cm shorter** than A — his eye line falls at the height of A's **mouth**,
the top of his head is noticeably lower in the frame. Exactly matching the reference.

(C — **off-screen only**, do not load reference: he is **never visible** — no body parts, no shoulders, no shadow, no reflection;
the door he is kicking is **behind the camera**—never in frame; his two failed kicks and final opening of the door **occur strictly behind the camera** — unseen and unheard.)
```

**[Block 14 · Sound and Dialogue]**

```text
B's voice (verbatim): "Twenty-year-old British male. High, nasal pitch; rapid, irregular pace; South London street accent; natural conversational stutter."
— This shot: flat, exhausted, nasal, deadpan annoyance; after speaking **his only line**, he **remains silent** for the rest of the take.
A's voice (verbatim, non-verbal): "Twenty-five-year-old British male. Smooth, relaxed baritone; South London street accent."
— This shot: only a single heavy, exhausted sigh, no spoken words.

Sound effects only. No music. Only muffled bleed from the performance off-screen. No off-screen kicking/door-opening sounds. No slow motion.
```

**[Block 7 · Format Mode]**

```text
Approx. 12–14 seconds, real-time, continuous single shot, no cuts, no fades.
```

**[Block 10 · Action Timing]** (Beat-by-beat stopwatch)

```text
0.0–3.0 seconds — Medium-close two-shot, camera positioned further back in the corridor, beside the white door and dark pillar:
A (frame-left, the taller head) and B (frame-right, lower top of head) looking off-screen at C, eye lines falling beside the lens.
Around 1.5 seconds, the **first unseen kick** happens — **in that exact second, both faces sink**: A with a slow, indifferent blink; B with his brows knitting together in disappointment.

3.0–6.0 seconds — Around 4.0 seconds, the **second unseen kick** also fails — **reaction in the exact same second**: A lets out a heavy, exhausted sigh, eyes closing briefly, lifting **one hand to slowly wipe down his face**; B tilts his head slightly with an expression of disbelief.

6.0–8.5 seconds — B delivers his flat, nasal, impatient line directed at C off-screen, eye line beside the lens, not in it: "Give it a tug, C."
— A small eye-roll, making a feeble gesture toward the unseen door. **After this line, no one speaks again.**

8.5–11.0 seconds — Around 9.0 seconds, **strictly behind the camera**, C finally gets the door open (silent, invisible — **nothing in the frame moves**) — **read in the exact same second, both remain silent**: A gives a tiny, "relieved but still indifferent" nod; B gives a small "well, finally" eyebrow raise.

11.0–13.5 seconds — A and B **exchange a glance** — B moves first, an exhausted eye-roll; A catches it with a tired head shake, a faint almost-fond twitch at the corner of his mouth — then **they continue walking in silence, stepping past the camera and out of frame**: A on the left side of the lens, B on the right, **never crossing** — while **the camera stays locked off**. **Ending on an empty corridor.**
```

**[Block 11 · Performance Task]**

```text
A (left, taller, silent and exhausted): An indifferent slow blink on the first failure; that heavy sigh and **slow hand wipe across the face** on the second; that tired head shake with a flash of fondness during the glance exchange.
Eye work: Tired, genuine blinks, looking first off-screen at C, then at B.

B (right, ~10 cm shorter, impatient speaker): Raised eyebrows, disbelieving head tilt, one hand half-raised in disbelief; the line is **delivered flat**, heavy with the feeling of being dragged down, accompanied by a small eye-roll and a feeble point toward the unseen door.
Pacing **completely different** from A, absolutely no mirroring. Eye work: Lively, darting, genuine blinks behind glasses.
```

**[Block 16 · Positive Locking]** (All counts and constraints restated positively)

```text
Height scale: A is the **taller** one — B is approx. 10 cm shorter, his eye line is at the height of A's mouth, and the top of his head is noticeably lower in the frame.
Off-screen lock: C is **never visible** — no body parts, no shadows, no reflections; kicks and door opening are **unseen and unheard**, read entirely off both faces.
In-frame door lock: **Every visible door** in the frame remains closed and motionless throughout the entire take; **nothing in the frame opens, closes, or moves at ~9.0 seconds or any other time**.
Eyeline lock: Both eye lines fall **beside the lens** — never looking into the camera.
Dialogue count lock: Exactly **one line of dialogue** in the entire take — B's three words "Give it a tug, C.", at approx. 6.0 seconds; his mouth remains closed until the final frame;
no improvisation, no mumbling, no speaking of **any kind**; A says **zero words**.
Event timecodes (reactions fall in the **exact same second**, never lagging behind): Kick ~1.5s → faces sink; Kick ~4.0s → sigh and face wipe;
~6.0s that line of dialogue; ~9.0s door opens off-screen; ~11.0s exchange glances → both step past camera and out of frame, camera remains locked off.
Color 60:30:10. **Not a single post-2011 item present.**
```

> Note several habits in this prompt: **Dialogue appears only in the audio block**; **All negative phrasing is rewritten positively as "what it looks like"**; **All counts are provided with visible evidence**; **Reactions always land in the exact same second as the event**.

---

## 6. Optics: Ten Anchors, One Lens Per Shot

There are a total of **ten** field of view anchors: `180° · 135° · 107° · 84° · 63° · 47° · 29° · 18° · 12° · 8°`.
**The native zone is 29°–84°, yielding reliable results; anything outside this range invites risk.**

- **Master Law: Content dictates the lens.** The model **does not obey numbers**—it infers the lens from "what is in the frame." Therefore, **details at 135° will fall apart, and crowds at 8° will fall apart**.
- **Lenses must be nailed down shot by shot**, otherwise it will **drift toward a comfortable middle value**. Write it as: "**One lens per shot — 84°/47°/47°/29°/47°, field of view only changes on hard cuts.**"
- **Telephoto shots must include a complete set of "observational" descriptions**, otherwise they will snap back to standard lenses. See Section 4 of `references/OPTICS SKILL.md` for the finished block.

---

## 7. Character Sheets and Asset Engineering

All key points are in `references/ASSET-SYSTEM SKILL.md`. Two additions contributed by this case study:

- **Three-grid character sheet + remove the heads from two-grid full-body views + do smiling/non-smiling versions for close-ups**—these three items instantly eliminate an entire category of bad shots.
- **Actor likeness compliance chain**: When using real human likeness, **contractual photography builds the sheet → likeness and voice rights are closed before the first generation → releases clear platform compliance first**, after which **only the sheet enters the shot**. (This is a hard constraint, not a suggestion.)

---

## 8. Statutes, Not Requests

**Scale** is established simultaneously by three things (true measurement + percentage of frame + comparison to existing objects in frame); **height** is given a "direction of failure"; **object counts** are written frame by frame; **emotion is clamped from both sides**. See Section 6 of `references/FEATURE-PRODUCTION SKILL.md` for the finished block containing "failed shot criteria."

---

## 9. Rap Segments: The Model Will Not Perform Your Song

This case study includes rap segments, running on an **independent pipeline** (song before performance, cutting into 12-second blocks, black screen placeholder files, turning off generated audio, lip-sync lock and mouth ownership) — see `references/MUSIC-SCENE SKILL.md` for the complete writing method.

---

## 10. Problems → Solutions

| Problem | Root Cause | Solution |
|---|---|---|
| Hero changes face shot by shot | Incomplete descriptions, assets not locked | Assets first; descriptions verbatim in every prompt; **new state means new asset** |
| Hero teleports, shifts position, camera jumps across room | Model doesn't remember who was where in the previous shot | **Scene-opening 1st-second wide master shot** + **GEO spatial map (one per scene, unchanged)** + **Compass sentence (180° axis)** |
| Every shot is set in "today" | Model drags footage toward the present | **Year written into every plate and repeated in every prompt**; smartphones and glowing screens banned in crowd scenes |
| Things you didn't ask for appear in the frame | Negatives not explicitly named | **Explicitly name items in the positive lock** (railway plate turns into station → list all non-existent items + precise track count) |
| A shot gets stuck through a dozen versions | Not a wording issue | **Ten-to-fifteen rule**: split into two shots, remove an action, change angle. **Saved shots rely entirely on lens adjustments** |
| Tweaking wording ruins a good shot | Rewriting whole blocks | **Change only one thing at a time**, change one line, keep the rest verbatim; **log everything** |
| Complex actions fail to render | Actions placed in the middle of timing | **Start with the action already underway** ("he is already half-swinging, the door is already cracking"), handle approach in a separate shot |
| There are always two dead frames at the head and tail | Generation edges drift | **Trim half a second off the head and tail of each segment**; generation pacing leans slow, **edit harder than it feels** |
| Audio drifts from shot to shot | Not written as a condition | **Paste the audio lock block verbatim**; write accents as "category + IPA markers" |
| Flaws only visible on large screens | Inherent issues with AI footage | **Independent cleanup pass after lock-cut**, **face and hand close-ups take priority**, all before color grading |
| Adjacent shots have clashing colors | Every generation brings its own grade | Color grading starts from **uniformity**; **looks are baked in during the plate stage** |
| Shots don't hold up only when assembled in final cut | No one dedicated to assembly | Establish a **generation supervisor** role to reject work during assembly with named fix instructions |

## Visual References (What It Looks Like)

**Hard Rule**: Whenever any specification from this case study is cited in an answer, **you must show the corresponding image to the user** and state "compare against this image"—these concepts are most easily misunderstood when communicated via text alone. Full repository index and keyword cross-reference table can be found in `../images/INDEX.md`.

| Image | What it illustrates |
|---|---|
| `../images/CHB-01_final-film-style-reference.jpg` | Final film style |
| `../images/CHB-02_image-and-video-prompts-written-in-separate-chats.jpg` | Operational workflow of writing two prompts in separate chats |
| `../images/CHB-03_three-grid-character-sheet.jpg` | **Three-grid character sheet**: Front full-body + back full-body + extreme close-up, three grids in one image |
| `../images/CHB-04_character-states-and-versions.jpg` | As many states as you have, that's how many assets you need |
| `../images/CHB-05_locations-use-three-quarter-view.jpg` | Locations use three-quarter view: front views are "flat wallpaper," lacking volumetric depth |
| `../images/CHB-06_visual-bible_colors-set-at-asset-stage.jpg` | Colors are set at the asset stage, not adjusted in post-production |
| `../images/CHB-07_master-shot-and-geo-spatial-map.jpg` | The dialogueless opening master shot of each scene + that scene's GEO spatial map |
| `../images/CHB-08_performance-master-archive.jpg` | Performance master archive (behavioral description per character) |
| `../images/CHB-09_musical-scene_rap-and-lip-sync.jpg` | Handling of rap music and lip-syncing |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
