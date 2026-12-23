---
name: omniailab-combat
description: Combat specialist layer — shot contracts, action spines and physical closed loops for close-quarters fights, weapon fights, hand-to-hand fights and finale battle scenes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
Operating manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# COMBAT — Combat Specialist Layer (High-Intensity Fight Action Direction)

Converts a fight concept into an executable, high-density combat prompt contract for Seedance 2.5. The goal is not to stack adjectives such as "cinematic, top-tier, stunning", but to give the camera a clear vantage point and a purpose for every move, keep the characters fighting continuously within a clearly defined space, and give every attack a defense, a force reaction, environmental feedback and a visible end point.

## Position and Boundaries in This Pipeline

This file is the **combat specialist layer** of the OmniAiLab AI Director skill. It sits under the CINEDANCE (video prompt) system and works alongside ACTING (performance), EMOTION (emotion), LIRA (image) and STYLE (art style). **It does not count as a separate sub-skill.** It is responsible only for "how these ten seconds are fought": attack-and-defense choreography, spatial anchors, shot contracts, physical feedback and the finish.

Six boundary rules (important; they take precedence over the defaults inside this file):

1. **Conditional trigger.** Engage this layer only when the script or storyboard actually contains close-quarters combat, a weapon fight, a hand-to-hand fight or a power-based finale battle. Shots without combat do not use this layer, so ordinary action shots are not over-choreographed into fights.
2. **Medium follows the main pipeline.** The **default medium for this pipeline is live-action, film-grade photoreal**. When P1 determines the project is animation or mixed media (see `references/ANIMATION SKILL.md`), the medium declaration in P1's "Global Style Lock" is the sole authority. In that case the 2D ink-wash, cel and hand-drawn animation grammar in this file is enabled according to that declaration, and **animation principles (squash and stretch / anticipation / follow-through and overlapping action / arcs / exaggeration) take precedence over physical accuracy**. Under no circumstances may this file's medium defaults override P1's medium, aspect ratio or lens family.
3. **Sound follows the main pipeline.** This file's default of "production sound effects, no score" describes the **single-shot action layer** only; it is not the sound plan for the whole film. The film's BGM, subtitles and sound-effect layering still follow the P1 Sound Bible and P6.
4. **Camera follows the main pipeline.** Shot size, camera position, axis of action and camera movement in the shot contract must follow the storyboard design confirmed in P4 and the cinematography baseline from P1. This layer makes fight shots clear and executable; it does not override P4's overall shot design or change the confirmed cutting structure.
5. **Parameters stay out of the prompt body.** Aspect ratio, resolution, duration and model name always go in the platform UI (the P5 parameter sheet), never in the prompt body. Phrases in this file such as "widescreen" or "this shot's duration" are contextual descriptions, not parameters.
6. **Locked story only.** This layer may not be used to add characters or moves or to change who wins. The outcome of the fight follows the script; this layer only gets it on screen.

Platform convention: `Seedance` in this text always means **Seedance 2.5**, the model deployed on the **OmniAiLab** video node. Attribution is always `OmniAiLab`; no other brands appear.

Relationship to the blocking layer: the **coordinates, facing, poses and weapon IDs** for blocking come from `BLOCKING SKILL.md` and `blocking-weapon-library.md`. This layer handles "how they fight"; the blocking layer handles "where people stand, which way they face, and which weapon is in their hand". Weapons always use the stable IDs from the blocking weapon library and are never renamed. Blocking constraints are resolved into coordinates first, then handed to this layer for action choreography.

## Trigger Conditions

**Use this layer for:**

- Close-quarters weapon fights, hand-to-hand fights or power-based finale battles of 4–15 seconds.
- A single high-density fight shot, or one finishing segment within a longer sequence.
- Primarily image-to-video (I2V); also compatible with text-to-video (T2V), reference-to-video (R2V), first-and-last-frame (FLF2V) and video extension.
- Photoreal film is the **default medium**; if the project itself is 2D animation, ink wash, cel or 3D, follow that medium's grammar (medium determination and animation principles: see `references/ANIMATION SKILL.md`).

**Do not use this layer for:**

- Large-scale battle panoramas or multi-unit army staging (beyond this layer's three-anchor and two-fighter-axis control range).
- Shots driven mainly by dialogue, emotional performance or product display (route these to ACTING / EMOTION).
- A single prompt that must carry a complete story longer than 15 seconds (split it into continuous segments first).

## Division of Labor with Other Sub-Skills

| Layer | Responsible for | Role in this layer's fight shots |
|---|---|---|
| ACTING | Whether the performance works: objective, obstacle, tactics, beats, physical tasks, subtext | Supplies each character's **performance segment** for the shot (intent before striking, reaction after taking a hit) |
| EMOTION | How emotion happens: emotional thesis, inner and outer lines, eyeline targets, sound envelope | Supplies the **emotional beats** when a fighter is interrupted, hit or overpowered, avoiding "fighting with a blank face" |
| **COMBAT (this file)** | **How the fight is choreographed**: paired attack and defense, physical closed loop, spatial anchors, shot contract, finish | Choreographs the two layers above and the storyboard requirements into an executable ten-second action spine |
| CINEDANCE | How the shot is captured cleanly: first frame, spatial staging, eyelines, optics, lighting, physics and continuity | Takes the action spine and shot contract produced here and assembles them into the final video prompt |
| LIRA / STYLE | Image and art style | Handles the first frame, independent of this layer; art style always comes from the P1 lock and the visual language library |

## 1. Build a Minimal Production Brief

Extract the following variables from the script and the P4 storyboard. Do not ask again for information already available; missing items may use the defaults:

| Variable | Meaning | Default |
|---|---|---|
| `medium` | Medium: photoreal / 3D / 2D animation | Per the P1 global lock; photoreal by default |
| `fighter_a` / `fighter_b` | Appearance, weapon, screen direction | A left→right, B right→left |
| `anchor_left` | Left spatial anchor | A large fixed object in the environment |
| `anchor_center` | Central engagement anchor | An open clash zone |
| `anchor_right` | Right spatial anchor | A height change, exit or obstacle |
| `shot_structure` | Single shot / phased long take / multi-shot | Phased continuous shot |
| `camera_axis` | A/B axis of action and crossing rules | A left, B right, no crossing the line |
| `shot_scale_arc` | Shot-size progression | Wide → two-shot medium → wide on the result |
| `camera_motion_arc` | Start, trigger and end of the main camera move | Follow → lateral track → pull back |
| `outcome` | Final result | Strong implication of who wins, no gore |
| `audio_policy` | Sound policy (single-shot layer) | Production sound effects, no score (for whole-film sound see boundary rule 3) |

If the three anchors are not given, choose three positions in the scene that are distinguishable from one another and do not move. Each anchor must be clearly describable as "left / center / right" or "foreground / midground / background".

When the user has not specified the camera, do not default to "push, pull, pan, track, orbit". First choose shot size and camera position from the action task, then choose the fewest and most effective moves. By default keep A on the left of frame and B on the right; crossing the line is allowed only after direction is re-established through a top-down shot, a neutral frontal shot or an explicit occlusion transition.

## 2. Choose the Generation Mode First

- **I2V (preferred)**: The first-frame image owns the characters, composition and art direction. Add only what the image cannot show: motion, rhythm, force, sound and hold items. Do not redescribe the whole image.
- **T2V**: The prompt must include the characters, set, art direction and action.
- **R2V**: Declare the role of each asset individually, for example "@Video1 references only the attack-and-defense rhythm; do not transfer characters, costumes, set or art direction". If there is a separate camera-movement reference, `@Video2` governs only shot size, camera position, movement rhythm and the shot's end point.
- **FLF2V**: The first-frame and last-frame images anchor the start and end respectively; describe only the continuous action from start to end.
- **Extension**: Start from the **actual last frame** and **actual direction of motion** of the approved video, not from the planned last frame.

Each reference asset carries only one primary responsibility. Split action references and camera-movement references into two videos where possible; never let one video control character identity, action, camera, set, art direction and sound all at once.

> Note: this pipeline **must use image-to-video**; direct text-to-video is prohibited (except for pure black or text-only shots). T2V is used only for standalone tests of this layer; production is always I2V.

## 3. Lock the Medium Grammar

### Photoreal or 3D (pipeline default)

Cinematography such as low-angle chase shots, lateral tracking, fast pull-backs and short whip pans is available. First choose a shot size and camera position that keep the attack and defense readable, then choose the movement; keep only one main camera move per time segment. Use motion blur only on edges and trajectories; character silhouettes and weapon contact points must stay readable. During complex combos, prefer a stable lateral tracking shot and do not use 360-degree orbits; reserve orbits for short phases with low action density where the geography is already established.

### Hand-drawn 2D, ink wash or cel (enable only when the project itself is 2D)

State the medium in the first sentence, for example:

> Original hand-drawn 2D Chinese ink-wash action animation, rice-paper ground, scorched-ink dry brush, flying-white strokes, limited palette.

Use animation production language:

- Animate on twos for wind-ups, footwork and recovery.
- Animate on ones only for lunges, combos and finishers.
- Smear frames for swing arcs.
- A single high-contrast impact frame for key hits.
- Horizontal background scrolling, multi-plane parallax and speed lines for extreme speed.
- After the body stops, hair, hems, dust and weapons keep settling or vibrating.
- Express 2D "camera movement" through artwork slides, vertical pans, layout push-ins, background zip pans and multi-plane parallax; use only one main frame movement per action phase.

2D prompts may use composition terms such as wide, two-shot medium, close-up, low angle, side view and top-down, but must not use photographic parameters such as focal length, lens model, depth of field, aperture, sensor or real shutter, to avoid drifting into live action or fake 3D.

## 4. Choreograph the Action Spine

Use the six-part spine by default. It is a **causal structure**; it does not require mechanically filling every second. Scale each part proportionally to the actual duration of the shot:

1. **Opening | Straight into the fight**
   The two are already engaged at the central anchor; one clear clash establishes speed, direction and weight.

2. **Pressure chain**
   The attacker completes a short chain of no more than three moves; the defender slips or blocks at close range and rebounds off the environment back to center.

3. **Position-swap chain**
   High-speed position swaps around the center and one side anchor. Every move is caused by an attack; no aimless running.

4. **Environmental reaction**
   One fighter is pinned against a side anchor and kicks off a wall, slope, debris or terrain to return to center for an escalated clash.

5. **Finisher and reversal**
   One fighter launches a finishing chain of no more than four actions; the other neutralizes them in succession and seizes the single opening to counter.

6. **Crossing result**
   The two complete one crossing final strike; slides to a stop, vibration, damage, debris and an expanding shockwave imply the winner. No stopping to strike a pose.

If the shot is short (about 4–6 seconds), keep only three parts: "straight into the fight → pressure / reversal → crossing result". If it is longer (10–15 seconds), expand the middle into the full six parts. When extending duration, **do not fill it by adding moves**; write each part's physical feedback in finer detail instead.

## 5. Write the Action Chains

Each time segment follows:

`attack intent → body and weapon action → opponent's response → contact feedback → displacement result → environmental aftermath`

Example:

> A cuts low and sideways along the ground to force B off the right-side slope; B blocks with the blade vertical, the forearm is knocked aside and immediately recovers; the sand under their feet bursts outward, and B slides back half a step but stays within close range.

Rules:

- A short chain has at most 3–4 actions.
- Each move must flow naturally from the center of gravity and momentum of the previous action.
- Weapons must not leave the hand, deform or pass through anything without cause.
- After an impact, a character must show at least one reaction: wrist deflection, dropping shoulder line, sliding footwork, torso rebound, etc.
- Environmental effects must be triggered by action and must never upstage it on their own.
- Energy effects must not obscure the characters beyond the key moment of contact.

## 6. Establish the Shot Contract First

The camera is not decoration added after the action. For each phase, fill this in before writing the moves:

`narrative purpose → shot size → camera position / viewing angle → A/B screen positions → main camera move → action trigger → shot end point → handoff state for the next phase`

Example:

> Show B driving A off the right anchor → two-shot medium → low, side-on to the axis of action → A left, B right → parallel tracking to the left → starts on B's first horizontal cut → settles at the central anchor with both full bodies in frame → next phase begins with A stepping on the debris.

The shot contract must include:

- **Axis of action**: State the A/B left-right relationship explicitly. By default, do not cross the line.
- **Safe framing**: Keep complex action in a two-shot medium or wide, with lead room in the direction of motion.
- **Motivation**: A character's dash, a knockback, a leap or an expanding shockwave triggers the camera move.
- **End point**: Land on the next anchor, a key contact composition or the result composition; never write an endless "continuous orbit".
- **Handoff state**: Record character positions, direction of motion, camera height and whether the movement is still continuing.

## 7. Choose Shot Size, Camera Position and Movement

| Action task | Recommended shot size | Recommended camera position | Preferred movement | Purpose |
|---|---|---|---|---|
| Establish the three anchors and screen direction | Two-shot wide / extreme wide | Side-on or low three-quarter | Short follow or 2D background pan | Let the audience read the space first |
| High-speed pressure chain | Two-shot medium | Side-on to the axis of action | Parallel tracking | See attack, defense and footwork together |
| Single key hit | Two-shot medium close-up | One side of the contact point | Short push-in or held framing | Emphasize contact and force |
| Height changes, leaps or falls | Wide | Low-angle up / high-angle down | Vertical follow or vertical artwork slide | Show height and landing point |
| Environmental kick-off and return to center | Two-shot wide | Rear three-quarter | Short chase from behind, then turn into side tracking | Show the path of borrowed force |
| Energy collision and shockwave expansion | Wide | Frontal or oblique | Fast pull-back / background zip pan | Contain the impact radius |
| Final crossing and momentum result | Two-shot medium into wide | Hold the original axis | Follow through the crossing point, then decelerate | Do not end on a pose |

Execution rules:

1. **One main move per phase**: Only one main movement per phase; small framing corrections do not count as a second move.
2. **The more complex the action, the simpler the camera**: For three-to-four-move combos use parallel tracking or a stable two-shot; do not layer orbits, push-pulls and whip pans.
3. **See it before speeding up**: Open with 0.3–0.8 seconds to establish A/B direction and anchors, then go to high speed; if the first frame already establishes the space, accelerate immediately.
4. **Stable on contact**: Complete large camera moves before a key hit and keep the contact point readable at the moment of impact; pull back or whip to the result only after the impact.
5. **Close-ups are time-limited**: Use a close-up only for one specific contact or facial reaction, usually no longer than 0.5 seconds; complex combos must not sit in close-up for long.
6. **Cut on completion**: In multi-shot structures, cut after a block completes, a landing, an impact or an occlusion; never cut the action before the weapons make contact.

## 8. Axis of Action and Re-establishing Across the Line

- By default keep A on the left and B on the right throughout, without crossing the line. This is what lets the audience read the attack-and-defense relationship.
- **Crossing the line requires re-establishing direction**: When crossing is truly necessary, it may be done only through one of three methods, and the method must be written into the prompt:
  1. **Top-down re-establishment**: Cut to a near-vertical overhead shot that flattens A/B into a top-bottom or diagonal relationship, re-establish orientation, then return to the side.
  2. **Neutral frontal re-establishment**: Cut to a frontal camera position squarely on the axis of action so the left-right relationship temporarily disappears, then re-establish it from the other side.
  3. **Occlusion transition re-establishment**: Fill the frame with a character's body, smoke and dust, debris or a foreground object for the transition, and establish the new left-right relationship the moment the occlusion clears.
- The line must not be crossed by sneaking around it with a continuous orbit such as "the camera circles to the other side"; that is losing the axis, not re-establishing it.
- After every re-establishment, restate the axis of action and record the new left-right relationship in the next phase's handoff state.

## 9. Pre-Delivery Self-Check

See "Appendix B: Pre-Delivery QC Checklist". If the self-check fails, fix it before delivering; do not pass problems downstream.

## Appendix A: Action Prompt Template

Organize the video prompt for fight shots with this template (**text in angle brackets marks fill-in positions and does not go into the final prompt**):

```text
[P1 Global Style Lock] <verbatim prefix, do not modify>

[Medium] <photoreal / 3D; for 2D projects start separately using the Section 3 grammar>
[Emotion and Performance in This Shot] <from the EMOTION emotional thesis + ACTING performance segment, one or two sentences>
[Characters and References] <A: @tag/{{Image n}}; B: @tag/{{Image n}}; weapon and costume hold items>
[Spatial Anchors] <left anchor / central anchor / right anchor, all identifiable in frame>
[Axis of Action] <A left, B right; if crossing, state the re-establishment method>
[Shot Contract] <narrative purpose → shot size → camera position / viewing angle → A/B screen positions → main camera move → trigger → end point → handoff state>

[Action Spine] (scale to the shot's duration; timecodes are relative)
① Opening · straight into the fight: <attack intent → body and weapon action → opponent's response → contact feedback → displacement result → environmental aftermath>
② Pressure chain: <same six-part structure>
③ Position-swap chain: <same six-part structure>
④ Environmental reaction: <same six-part structure>
⑤ Finisher and reversal: <same six-part structure>
⑥ Crossing result: <slide to a stop / vibration / debris / shockwave / robes settling; explicitly not ending on a pose>

[Sound] <production sound-effect layer; whether dialogue is included; whole-film BGM and subtitles handled per P1/P6>
[Hard Constraints] <weapons do not leave the hand, deform or pass through; contact points always readable; energy does not obscure key contact; character permission isolation (supporting characters do not inherit the lead's effects); no stacked negatives>
```

## Appendix B: Pre-Delivery QC Checklist

- [ ] The shot opens mid-fight: no warm-up, no stare-down, no victory pose
- [ ] Every attack has a corresponding slip / block / redirection / counter
- [ ] The physical closed loop is complete: wind-up or contact → reaction force → footwork / body displacement → environmental feedback
- [ ] All three spatial anchors hold throughout the description; characters do not scatter out of frame
- [ ] The axis of action is explicit and not crossed; if crossed, it was re-established by one of the three Section 8 methods and restated
- [ ] Each phase has only one main camera move, with a clear trigger and end point
- [ ] Complex combos use a stable two-shot medium or wide, without layered orbits / push-pulls / whip pans
- [ ] Close-ups are used only for a single contact or facial reaction and are not held for long
- [ ] Cuts land on completion (after a completed block / landing / impact / occlusion)
- [ ] The finish ends on a slide to a stop, vibration, damage, debris, shockwave or robes settling, not on a pose
- [ ] Energy and environmental effects do not obscure the key moment of contact and are triggered by action
- [ ] No weapon leaves the hand, deforms or passes through anything without cause
- [ ] Aspect ratio, resolution, duration and model name are not in the prompt body
- [ ] No stacked negatives; only local "no X" locks
- [ ] Consistent with the P1 "Global Style Lock" prefix; every reference tag maps to a real asset
- [ ] The performance and emotion layers come from ACTING / EMOTION and were not invented by this layer

## Appendix C: Example Skeleton

Below is a skeleton for an 8-second two-fighter weapon fight. It demonstrates structure only and contains no parameters:

```text
[P1 Global Style Lock] <P1 lock text verbatim>

[Medium] Photoreal film look
[Emotion and Performance in This Shot] A is impatient for the win and strikes harder and harder; B only defends, waiting for an opening.
[Characters and References] A: @Longsword; B: @ShortBlade
[Spatial Anchors] Left = breach in a ruined wall / center = flooded open ground / right = collapsed doorframe
[Axis of Action] A left, B right, no crossing the line throughout
[Shot Contract] Show B being driven step by step toward the right anchor → two-shot medium → low, side-on to the axis of action → A left, B right → parallel tracking to the left → starts on A's first downward cut → settles at the central anchor with both full bodies in frame → next phase begins with B stepping onto the fallen doorframe

[Action Spine]
① Opening · straight into the fight: A drives a downward cut straight at the centerline; B turns sideways, rides the blade and redirects the force; sparks burst between the blades at center, each steps back half a step, and the standing water shatters underfoot.
② Pressure chain: A presses with three consecutive horizontal cuts to close the space; B blocks with the blade vertical, the forearm is driven down and immediately recovers, and water splashes back from under his feet.
③ Position-swap chain: B uses the force to retreat to the right anchor, and the spine of his blade scrapes wood chips off the doorframe; A pursues to center, his hem trailing a line of water.
④ Environmental reaction: B kicks off the remaining doorframe post and springs back to center, colliding with A above the water; the impact pushes the water's surface outward in a ring.
⑤ Finisher and reversal: A launches a three-strike finisher; B only parries without meeting force head-on and, the instant A recovers from his follow-through, slips in with a backhand cut.
⑥ Crossing result: The two pass each other; the sword tip slides to a stop in the water with droplets still in midair; B's tsuba vibrates and a piece of A's arm guard breaks away. No pose.

[Sound] Production sound effects: crisp metal rings, splashes, splintering wood, exhalations; no score
[Hard Constraints] Neither blade leaves the hand, deforms or passes through; contact points readable throughout; sparks must not obscure the edges; B must not inherit A's force-reaction effects; no stacked negatives
```

---

# Appendix: Editing Can't Save a Fight (Frame Chains · Single Timeline · Cut Into the Body)

This appendix comes from a postmortem of a real three-move grappling sequence. **Core conclusion: fight continuity must be solved at the generation stage; editing cannot rescue it.**

## 1. Why Segment-by-Segment Generation Always Stutters

Once a fight is split into independently generated segments, **each segment re-guesses the pose and rhythm**, so a hitch seeps into every cut. Editing afterward only makes the hitches more obvious.

## 2. The Four-Part Kit

1. **Frame chain**: The **last frame** of segment N becomes the **first frame** of segment N+1. Actions should **hand off mid-motion across the cut point**; do not cut where an action completes.
2. **Shoot the money shot as a oner**: Write the whole combination as a **single second-by-second timeline** (0–0.6 s ... 0.6–1.4 s ...), at **real-time speed**, and **explicitly ban slow motion**; video models love to slow fights down on their own.
3. **Write action as a fight coordinator's notes, not as emotion**:
   - **Style is character**: her movement is soft and circular, built on joint locks, leading and pulling, and push-hands; a champion uses only minimal force. His movement is straight, heavy and half a beat late. Fighting style itself is characterization.
   - **Name every action and give it a vector**, otherwise the model reinvents the physics every time: `She flips him over herself with her foot; he lands facing her, head toward the window.` (Without a vector, his body lands differently on every take.)
4. **Pair fight keyframes with their own blocking diagrams**: stick-figure drawings of hands and feet, attached as **first-frame geometry** (used with `BLOCKING SKILL.md` Appendix C).

## 3. Two Ways to Cut Cost and Raise Quality

- **When full-body continuity is too expensive, cut into the body**: fast inserts of hands, waist and feet. Jump cuts hide transitions and add impact, and **a close-up of the feet is far harder to break than a wide shot of two full bodies**.
- **Make one camera move do the most work**: for example, "a single shot tilting up from her feet; halfway up, she sweeps him to the floor". One shot delivers information, rhythm and force at once.

## 4. Additional QC Items

- [ ] Do adjacent fight segments form a **frame chain** (last frame = first frame)?
- [ ] Is the money shot a **oner**, written as a **second-by-second timeline**, with slow motion **explicitly banned**?
- [ ] Does every action have **a name and a vector**?
- [ ] Do the fight keyframes have a **stick-figure blocking diagram** attached as first-frame geometry?
- [ ] Where needed, did you **cut into the body** (hands / waist / feet) instead of holding full-body continuity that is hard to sustain?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
