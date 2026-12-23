---
name: omniailab-case-c
description: Practical Case C - Indoor ensemble long dialogue, stability for one room with multiple shots and 14 final prompt segments.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-C · Indoor Ensemble Long Dialogue (Stability for One Room with Multiple Shots)

**In a nutshell**: A roughly twenty-minute live-action realistic short film produced entirely through generative workflows. The backbone of the entire film is **a long dialogue taking place in a single room** (four friends discussing a machine capable of transporting you to any world), interrupted three times by **abrupt cuts** into their respective fantasy genre worlds (ancient battlefield / space cruiser / fairytale valley), with the final shot reframing everything that came before.

**The hard nut to crack**: The fantasy worlds are short and spectacular; the difficulty there lies in **design and scale**. The room, however, is the exact opposite—**four characters, the same space, locked down by dozens of shots**: the same faces, the same voices, the same seats, the same lines of sight, taking up the vast majority of the film's runtime. Video models **have no memory**: they will forget a face between shots, redraw the room when the camera moves, and give the same character a brand-new voice in every single generation. **Keeping that room stable is the hardest technical feat of this film**, and most of the craftsmanship below exists to serve that purpose.

---

## 1. Optics Recipe (Paste this whole block to the end of the scene plate prompt)

**The anamorphic lens recipe is the same as in CASE-A**; this case adds two key points:

```text
Strong anamorphic lens character: horizontal squeeze and compression, elliptical bokeh,
high-lights stretched horizontally, barrel distortion at frame edges, chromatic aberration increasing toward the edges.
No lens flare, no horizontal streak flares, no floating bokeh circles.
```

- **Tier the intensity**: Use "slight / soft / moderate" or "strong / extremely strong" to **adjust** the degree of the lens character—don't just write one single intensity.
- **Actively banish those three pieces of garbage (flares, streaks, floating bokeh orbs) already at the still frame stage**; **once you reach the video prompt, none of these words should appear—not even as negative constraints** (naming them summons them).
- Only write "**clean glass and controlled light spots**" in the video prompt; the lens character is brought in by the plate.

---

## 2. Script Stress Test (The First Step Before Generation)

**Before generating any shots**, run every scene through the Five-Elements Engine (see `references/SCENE-ENGINE SKILL.md` for details): **Objective · Obstacle · Tactic · Reversal · Value Shift**.

**Output Example** (Real-world usage):

```text
Scene/Sequence: Lab Night Shift - Three-Person Ward Round (Sequence 4)

Chain Check
• Objective — Passed: This scene is a link in the causal chain of "tonight passes as usual"; delete it, and the protagonist's "proving he still deserves to wear this lab coat" breaks.
• Obstacle — Passed / Local + Global: The patient on the bed is a global threat (making "as usual" impossible); the vitals check every two hours is a local threat.
• Tactic — Passed with one idle cycle: The veteran doctor resists by "making the procedure flawlessly routine"; the young orderly resists by "looking one extra time at the patient himself." An idle cycle during the second vitals check (repeating the check of the same column) yields no new information; it is recommended to remove it or change it to a check with a new discovery.
• Reversal — Passed: The young man's final muttered self-assessment turns "this is routine" into "this is three people who cannot forgive themselves sharing the same room."
• Value Shift — Passed: Veteran doctor: "cynical old-timer" -> "someone who gave up hope long ago and is watching whether this young man will step where he failed to tread"; Orderly: "novice" -> "using patient care as a form of atonement."

Single Weakest Point: The zero-information idle cycle in the tactic.

What If...
1. (Minimal tweak) Change "repeating the check of the same column" to "he checks a column he shouldn't be checking, thereby discovering something new" — the rest remains valid.
2. (Clean fix) Delete the idle cycle entirely, making his second action collide directly with a reaction from the patient (a jump on the monitor), bringing information and threat simultaneously.
```

**The same stage must also produce a "Director's Interpretation"**: the single event experienced collectively by everyone in the scene, and each person's own visible physical channel.

- Example: Event = "Searching for self-forgiveness." A relives it in dreams; B hides inside flawless procedures; C atones through care that goes beyond the checklist. **The surface (routine ward rounds) is merely the terrain through which this stream of events flows.** C's final line of dialogue unwittingly calls out all three people at once.

---

## 3. How to Stabilize One Room, Multiple Shots (Core Engineering of This Case)

### 3.1 Naming: Append "Scene Suffixes"

```text
@loc_[project]_[room_name]_[camera_direction]_s[scene]     Location + Project + Name + Scene
@char_[project]_[character]_s[scene]_v[version]         Character + Project + Scene + Version
@prop_[project]_[prop_name]                             Prop + Project + Name
```

- **Scene suffixes bind each asset to its specific location**—the "front angle" and "reverse angle" of the same room are two separate assets.
- **Version suffixes appear when state changes occur**: new state = new asset + new name, never overwritten. The same person's seat/costume/state in different scenes constitutes independent assets.

### 3.2 Voice Bible (VOICE LOCK) — The Invisible Assassin of Multi-Shot Rooms

The same character will adopt a new voice in every single take unless it is **written as a condition**. Method: Write a voice block for each character (**vocal register · timbre · pace · speaking manner**), finalize it once, save it into the **Voice Bible**, and thereafter **paste it verbatim into every generation without changing even a single synonym**.

```text
[Character A] Voice (VOE): Low, deep, resonant chest male voice, smooth and solid, calm and grounded confidence — consistent with locked timbre.
[Character B] Voice: Bright, higher-pitched trumpet male voice with a reed-like nasal tone and rough edges — tight, aggressive,
          large pitch jumps, fast speech pace with over-articulated consonants, obvious sarcastic edge — consistent with locked timbre.
[Character C] Voice: Warm and boisterous baritone with a slight gritty edge, large dynamic range — theatrical, playful,
          exuberant and joyful, keyword accents carrying goodwill — consistent with locked timbre.
```

Every video prompt's audio block should include the phrase "**consistent with locked timbre**," accompanied by "quiet indoor room tone, slight squeaks from sofas and armchairs."

### 3.3 Division of Labor for References (Carried over from CASE-B)

**Geometry and camera positioning belong to the blocking diagram; scene photos supply only surface and light.** State this explicitly in the prompt: `Composition and camera placement = based on the blocking diagram, not the scene photo.`

---

## 4. Finished Prompt Skeleton (14 Segment Blocks, Step-by-Step Demonstration)

> This is a **fully functional multi-shot ensemble indoor shot**, rewritten into English according to the 14 block sequence of `references/PROMPT-DOCTRINE SKILL.md`. Block numbers correspond to that specification.

**[Block 1 · Scene Context]**

```text
Realistic live-action feature film shot, approx. 11 seconds, following Scene 2. B eats pizza while listening to C off-screen,
interrupting him with a skeptical sarcastic remark; cuts hard to A, who talks back to B, striving hard to win the argument.
Opens with a very brief, silent wide shot of all four in their respective positions, followed by B's medium shot, then cut to A's medium shot. Warm and lively atmosphere.
```

**[Block 2 · Active References]** (Every item labeled "completely consistent with reference")

```text
@char_project_A_s2_v1: Large, soft-featured warm guy, early twenties, long wavy brown hair, blue open-front hoodie over grey graphic tee,
relaxed jeans. Holding a can of soda in his right hand, sinking relaxed into an armchair. Completely consistent with reference.
@char_project_B_s2_v1: Petite eighteen-year-old, short height, approx. 170 cm, ginger hair, rimless glasses,
navy blue and milk-white raglan "Quantum" tee, light blue jeans. Sitting with the top of his head just slightly above the chair back (approx. 5 cm).
Holding a limp slice of pizza, biting and chewing. Completely consistent with reference.
@char_project_C_s2_v1: Tall and lean, approx. 190 cm, dark short curly hair, light mustache with a small chin goatee,
loose washed beige long-sleeve (faded navy pattern), loose dark jeans. Reclining on the sofa, left hand holding phone, guitar laid across lap.
In this shot, C is **off-screen (voice only)** in the medium shots, visible in the very brief wide shot. Completely consistent with reference.
@char_project_D_s1_v1: Quiet early-twenties guy, medium-long wavy brown hair, plain grey hoodie. Sitting in the dark armchair in the foreground,
back to the camera. Completely consistent with reference.
@loc_project_common_room_front_s2: Front camera angle of a warm, cluttered common room — beige sofa under the window on the back wall,
brown suede armchair on the left of frame, beige armchair on the right of frame, two dark upholstered armchairs in the foreground facing away from camera,
cluttered coffee table, sci-fi posters, guitar. **Controls architecture, materials, clutter, and light only.** Completely consistent with reference.
@prop_project_pizza: A slice of pizza in B's hand and an open pizza box on the coffee table. Completely consistent with reference.
@prop_project_guitar and @prop_project_C_phone: Laid across C's lap / in C's left hand. Completely consistent with reference.
```

**[Block 3 · Lock]** [Paste P1's "Film-Wide Style Lock" verbatim]

**[Block 4 · Location Map (Exact Positions)]**

```text
A is in the brown suede armchair on the left of frame, right hand holding soda. C is reclining on the middle beige sofa (off-screen in medium shots).
B is in the beige armchair on the right of frame, holding a slice of pizza. D is sitting in the dark armchair in the right foreground, back to the camera.
Cluttered coffee table and open pizza box in the center foreground. Window light entering from behind the sofa, warm amber tone.
```

**[Block 5 · Lines of Sight and Eyelines]**

```text
Eyeline: B looks toward the left of frame (C on the sofa); A looks toward the right of frame (at B).
No one breaks line of sight except as specified; non-speaking characters keep mouths closed.
```

**[Block 6 · First Frame State]**

```text
Opens immediately on a very brief, silent wide shot of all four in their respective positions: the first visible frame already contains all four in correct positions,
no empty establishing frames, no delayed entrances, spatial relationships immediately readable on the very first frame.
```

**[Block 7 · Segmentation (Timed Beats)]**

```text
This shot is controlled three-segment, hard cut, real-time speed, dialogue delivered via live sync human voice.

Segment 1 — Silent establishing wide shot, no dialogue (approx. 0.0–0.5 sec)
Four people in the exact positions specified above, consistent with preceding shots. Eye-level wide shot, held for approx. half a second, everyone relaxed and active.
This segment contains **zero dialogue**: everyone's mouth remains closed, room completely silent for a full half second. Dialogue occurs only in subsequent medium shots.
Camera: Eye-level cinemascope wide shot, soft elliptical bokeh, clean clear glass with matte texture;
Windows and practical light sources appear only as soft, circular, controlled light spots within their respective sources.

Segment 2 — Medium shot, B (approx. 0.5–5.5 sec)
Hard cut to B on the right of frame. He bites into a pizza slice, chews, listens to C off-screen, eyes looking left of frame.
[Action Task] B is skeptical of this technology, wants to shoot down C's words; he interrupts C with a flat, barbed sarcastic remark,
establishing that he is right — speaks only the exact line given by the script, not a single extra word. He speaks with pizza in his mouth, but words must be clear.
Camera: Cinemascope medium shot, framed through **soft-focused foreground clutter** (cups, pen holder, tumbler, edge of pizza box);
soft elliptical bokeh, clean clear glass with matte texture, light sources maintain soft, circular, controlled light spots.

Segment 3 — Medium shot, A (approx. 5.5–11 sec)
Hard cut to A on the left of frame. He lights up, turns toward B on the right of frame.
[Action Task] A is a funny, warm-hearted geek full of positive excitement — he genuinely believes in this technology,
trying to win everyone over in a playful and benevolent way. His line "No, **you** are the one who's completely useless garbage" is a **warm piece of banter, not hostility**:
he grins, gestures with his soda can, cheerful and sincere, overflowing with goodwill. He finishes his line of dialogue.
Camera: Cinemascope medium shot, similarly framed through soft-focused foreground clutter and nearby chair back edges; soft elliptical bokeh,
clean clear glass with matte texture, light sources maintain soft, circular, controlled light spots.
```

**[Block 8 · Dialogue]** (Verbatim + Timecode, spoken as written in the script only)

```text
Dialogue occurs only in Segment 2 and Segment 3. Segment 1 (wide shot, 0.0–0.5 sec) is completely silent.
C (VOE): 1.0–3.6 sec: "AI is building the whole thing in real time around you."
B: 3.8–5.3 sec: "Man, that is totally useless garbage."
A: 5.8–10.8 sec: "No, you're the one who's completely useless. I've seen the demo, man — it's real. It's actually real."
C's dialogue is heard only as voice-over (out of frame in medium shots). B cuts in near the tail end of C's sentence.
Each character speaks only their own lines verbatim; mouths remain closed when not speaking.
```

**[Block 9 · Performance Tasks]** (Adapted for this shot by `ACTING SKILL.md`)

```text
Performance Task — B (fully invested in his tactic; work happens in the eyes):
Scene direction (shared, unspoken): Keep this afternoon running as usual, don't let anyone ruin the mood.
Motivation (his fuel): He must prove he is not intimidated by new technology.
Objective: Drive C's words back into the dirt.
Obstacle: He is actually somewhat tempted, and admitting that equals admitting he is obsolete.
Tactic: He plays it "flat" — delivers the words as a conclusion rather than an opinion.
Beat-by-beat:
— "Man, that is totally useless garbage." — Imposes a deadpan judgment on the opponent; eyes confirm only one thing: whether C was struck.
— Break: After finishing, he retracts his gaze back to the pizza faster than necessary.
(Safety: Gaze remains invested in the task, never blank or vacant; natural blinking rhythm.)
```

**[Block 10 · Physics]**

```text
B's slice of pizza is clean and whole, limp, greasy; he has authentic chewing actions between dialogue.
A's soda can has real liquid weight, shoulders and torso move along with his excitement when gesturing.
Armchairs bear realistic weight distribution when both shift positions. Clothing and hair settle; dust motes drift in the window light.
```

**[Block 11 · Lighting]**

```text
Key light: Warm natural daylight entering from the window behind the sofa. Direction: from behind and slightly above the sofa.
Camera is on the side facing the subjects. Faces fall into soft shadow with gentle falloff, brushed by just enough light to remain readable,
then softly sinking into shadow. Every light source remains as a soft, circular, controlled light spot within itself;
clean clear glass with matte texture.
```

**[Block 12 · Style / Format / Aspect Ratio]**

```text
Fully realistic live-action, 35mm film look, cinemascope aspect ratio with slight horizontal squeeze and soft elliptical bokeh,
clean clear glass with matte texture, natural depth of field, organic grain, warm and cozy color grading, solid realism.
Format mode: Controlled three-segment, hard cut. Real-time speed.
```

**[Block 13 · Sound]**

```text
[B] Bright, higher-pitched, reed-like nasal tone with rough edges — consistent with locked timbre.
[A] Warm, boisterous baritone with a slight gritty edge, large dynamic range — consistent with locked timbre.
[C] Low, deep, resonant chest male voice, calm and confident (VOE) — consistent with locked timbre.
These voice identities remain fixed across all shots. Quiet indoor room tone, slight squeaks from sofas and armchairs.
```

**[Block 14 · Positive Lock]** (Restates all constraints positively — **no negative phrasing**)

```text
Opens on a silent eye-level wide shot of about half a second, four people in exact positions completely consistent with preceding shots — all mouths closed and room quiet throughout the wide shot, dialogue begins only in subsequent medium shots. Hard cuts to B eating pizza and interrupting C with a skeptical line,
then hard cuts to A responding to B in a warm and playful manner — a funny, warm-hearted geek with positive excitement,
benevolent banter without hostility, striving to win everyone over. C heard exclusively via voice-over.
Everyone speaks only their scripted lines verbatim; B speaks only his assigned script line; voice matches locked timbre.
B looks toward C on the left of frame; A looks toward B on the right of frame. Both medium shots framed through soft-focused foreground clutter to build depth.
Identity, wardrobe, and props match reference tags. Cinemascope soft elliptical bokeh, clean clear glass with matte texture,
light sources as soft circular controlled light spots. Image remains sharp, stable, and clean.
```

---

## 5. Problem → Solution (Case Review)

| Problem | Root Cause | Solution |
|---|---|---|
| Same character adopts a new voice in every take | Model has no memory, voice not written as a condition | **Voice Bible**: One VOICE LOCK block per character, pasted verbatim into every generation; add "consistent with locked timbre" to every audio block |
| Room is redrawn whenever camera moves | Scene assets not split by camera angle | Append **Scene Suffixes** to naming; different camera angles of the same room are independent assets |
| Mouths move without dialogue / dialogue occurs in wrong segment | Lack of segmentation and mouth discipline | **Segmentation (timed beats)** + "mouths remain closed when not speaking" + "dialogue occurs only in XX segment" |
| Too crammed into one shot, action and dialogue out of sync | Lack of timecodes | Dialogue **with timecodes**, assign "approx. X–Y sec" per segment, write action tasks into corresponding segments |
| Image feels flat, lacks depth | Medium shots lack foreground layers | Medium shots uniformly framed **through soft-focused foreground clutter** (cups, pen holders, tumblers, box edges) to create depth layers |
| Dialogue drowned out by background noise | Environmental sound not ducked below dialogue | Specify "environmental sound dips below dialogue; vocals close, clean, emotionally controlled" |
| Scene photo locks down camera angle, action dragged into reference geography | Reference overreach | Reference division of labor + `Composition and camera placement = based on diagram`; **delete** attention-stealing references outright |
| Multi-shot room positioning unstable | Lack of spatial data | Blocking diagram + connector blocks; turns "how to shoot the next shot" into a single sentence ("Give the blue one a medium-close shot") |
| Script flaws discovered only after generation completes | Lack of preliminary structural check | **Script Stress Test** (Five Elements) + "Single Weakest Point" + three-tier fixes, resolved prior to generation |
| Character forgets face between shots | Lack of identity anchor | Close-up defines identity → raw negative retained, **never passed through model again**; states composited point-by-point via masks |

---

## 6. Citation Relationships with This Skill

- Script structural check → `references/SCENE-ENGINE SKILL.md` (Before P0 / P0A)
- Block sequence and ironclad rules, still-first priority, physics and lighting → `references/PROMPT-DOCTRINE SKILL.md`
- Paired assets / naming / states / voice locks → `references/ASSET-SYSTEM SKILL.md`
- Blocking diagrams, first-frame occupancy, format modes, editing types → `references/BLOCKING SKILL.md` Appendix C/D
- Optics recipe and field of view → `references/OPTICS SKILL.md`
- Performance tasks → `references/ACTING SKILL.md` Appendix
- Night scenes and optics, color and fights → `CASE-A` / `CASE-B`

## Illustrations (What It Looks Like)

**Hard Rule**: Whenever quoting a rule from this case in an answer, **you must simultaneously show the corresponding image to the user** and state "Compare with this image" — these concepts are most easily misunderstood through text alone. Full library index and keyword lookup table: `../images/INDEX.md`.

| Image | What It Illustrates |
|---|---|
| `../images/ONI-01_final-film-style-reference.jpg` | Final film style |
| `../images/ONI-02_anamorphic-lenses-built-into-location-assets.jpg` | Anamorphic lenses built into location assets (another instance) |
| `../images/ONI-03_character-state-composition_negative-does-not-pass-model.jpg` | Character raw negative and state compositing (another instance) |
| `../images/ONI-04_character-state-version-comparison.jpg` | State version comparison: scars / hairstyle / clothing / dirt / injuries |
| `../images/ONI-05_forbidden-words-counterexample_flares-and-light-streaks.jpg` | Counterexample: flares, light streaks, floating light points — cleared at image stage, words forbidden at video stage |
| `../images/ONI-06_blocking-diagram_lock-geometry-and-camera.jpg` | Win rate for "shots with accurate positioning" rises sharply after blocking diagrams lock geometry and camera |
| `../images/ONI-07_blocking-diagram_revision-workflow.jpg` | Blocking diagram revision workflow (preserving chroma key and geometry) |
| `../images/ONI-08_gaze-is-action_write-gazes-as-actions.jpg` | Writing gazes as actions: verifying both eyes, checking hits, glancing away and retracting |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
