---
name: omniailab-camera-light
description: Camera-setup and lighting preset layer — five-dimension camera coordinates, three-point lighting structure, intent → combination lookup, and block-slot injection templates.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Camera-Setup and Lighting Preset Layer (Lookup-Based · Intent → Combination → Fragment)

**Core insight**: how a shot is "shot" is not a single word but **a set of coordinates**: **camera-body format tier × lens-character tier × focal-length tier × aperture tier × movement tier + one lighting scheme**.
This layer turns that set of coordinates into three things that are **look-up-able, assemblable and reusable**: **selection (look up the table) → writing (result language) → injection (fixed block slots)**.

> **Source and method**: this layer adopts the **calling method** of a "cinematography preset library" from an open-source film-engineering project. Using **structured presets + intent-tag retrieval + fragment injection**,
> it turns thousands of camera combinations and dozens of lighting schemes into prompts a model can consume reliably. **We adopt only its method and vocabulary structure, not its preset data**;
> and we **rewrote everything, removed all hardware manufacturers and product models**, and land it in result language. The reasoning is in Section VI (this is also the problem its own "platform mapping layer" set out to solve).

## Position and Boundaries in This Pipeline

- **Handles only "which camera combination this shot uses, which lighting it gets, and how to write them into the prompt."** What to write belongs to `ACTING` / `EMOTION` / `BLOCKING` / `COMBAT`;
  visual style belongs to `STYLE` / `AESTHETICS`; block order and iron rules belong to `PROMPT-DOCTRINE`.
- **Division of labor with `OPTICS SKILL.md`**: OPTICS handles **field of view, lens families and no drift across shots** ("how many degrees, how to keep it consistent");
  this layer handles **selecting camera combinations and choosing lighting schemes** ("which combination this shot uses, what light to hit it with"). Both layers share one convention:
  **use indexable tiers internally; write observable results in the prompt body**.
- **The upstream constraint is the director preset**: if a director has been set, **the lens-character tier and lighting system frozen** in the "Director Statement" produced by `references/DIRECTOR-VISION SKILL.md` **must not be changed**; this layer only picks specific per-shot values within the **variable dimensions** it allows (focal length, aperture tier, movement tier). With no director set, follow this layer's genre baseline.
- **Relationship to P1**: the film-wide lens family and lighting key are locked by P1. **This layer supplies P1 with genre-baseline proposals** (look up Table A of the staging reverse-lookup: 1 primary recommendation + 1–2 variant candidates, each with a one-sentence rationale), **and the creator makes the call**; once locked, this layer **only fine-tunes per shot within that baseline** and must not introduce a new lens character or lighting system on its own.
- **Not counted as a standalone sub-skill**; it is a specification layer plugged in by stage.

## When to Call It · How to Call It

| Timing | How to use |
|---|---|
| **P1 setting the baseline** | **First look up staging reverse-lookup Table A by genre** (`examples/camera-light/blocking-reverse-lookup.md`) and **propose 1 primary baseline + 1–2 variant candidates** for the whole film (five-dimension coordinates + lighting system + color temperature / lighting-ratio key, each with a one-sentence rationale). After the creator decides, write it into the "Film-Wide Style Lock"; don't pick fresh for every shot |
| **P4 storyboard and first frame** | Per shot, look up a combination by **intent** (`examples/camera-light/camera-presets-index.md`) and choose lighting by **scene type** (`.../lighting-setups-index.md`); write the chosen tiers into the shot list, and **place the first frame according to camera setup and lighting** |
| **P5 writing the video prompt** | Write the chosen combination into **Block 9 (Camera)**, the lighting into **Block 13 (Lighting)**, and the optical result into **Block 8 (Lens)** — see the injection template in Section V |
| **Promo track** | Use this layer during Step 4 "Prompt compilation"; for product/TVC work, check the three schemes "commercial product lighting," "studio flag shaping" and "practical motivated lighting" first |
| **Unsure what fits a genre / location / character** | First go through the **A / B / C / D tables in order, narrowing step by step** in `examples/camera-light/blocking-reverse-lookup.md` (genre → location → character → story beat); for a one-line answer, use its **E Quick-Response Card**. **Judge first, then propose; don't fire back a long list of questions** — see Section IX |
| **Working with the case library** | If you're unsure what a combination "looks like," compare against the method diagrams in `examples/images/`; for ready-made sentences, take lens blocks and lighting blocks from `examples/case-studies/` |

## I. Core Model: One Shot = Four Fragments Assembled

The original library's assembly rule concatenates four fragments: "**shot description + camera fragment + lighting fragment + texture sentence**," **drawn once per shot, not one set for the whole film**.
Our approach keeps this skeleton but replaces each fragment with **observable results** (not hardware metadata):

```text
Block 9 (Camera) = camera height · distance · angle · which side · movement · focus behavior · depth of field · handheld texture
Block 13 (Lighting) = key light source · direction · which side the camera is on · subject in shadow or silhouette · background brightness · exposure priority · permitted highlights
Block 8 (Lens)  = field-of-view anchor + observable lens result (see OPTICS SKILL.md)
```

**Four hard disciplines**:
1. **Draw per shot**, not one set for the whole film; but **within the same scene, change only the dimensions that truly change in this shot**, and inherit and freeze the rest (same logic as the blocking baseline in `BLOCKING SKILL.md`).
2. **Change only one dimension at a time.** Change three or more of camera setup, lens, aperture, movement and lighting at once and the model will inevitably break somewhere else.
3. **One lens and one lighting setup per shot.** Don't write two lens characters or two lighting ratios in the same shot.
4. **Keep only one light-source logic in frame.** If you've added "window light," don't also add "neon key light," unless the scene itself calls for mixed color temperature (that's the exclusive job of the "mixed color temperature" scheme).

## II. Camera Coordinates: Five Dimensions (One Value per Shot Each)

| Dimension | Source of values | Notes |
|---|---|---|
| **(1) Camera-body format tier** | 6 tiers (full-frame cinema digital / modular high-resolution digital / large-format 70mm class / studio-grade S35 / flagship large-format digital / classic 16mm film) | Determines **latitude, grain, color bias, native depth of field**. **It is film-wide**: once P1 sets it, it doesn't change per shot |
| **(2) Lens-character tier** | 11 tiers (warm cinema prime / classic anamorphic widescreen / extreme macro probe / 1970s prime / modern compact anamorphic / flagship modern prime / golden-age vintage prime / swirly-bokeh portrait / halation softening / soft-filter prime / clinically sharp prime) | Determines **bokeh, flare, halation, distortion and sharpness character** |
| **(3) Focal-length tier** | 6 tiers (8 ultra-wide / 14 ultra-wide / 24 wide / 35 standard wide / 50 normal / 85 medium telephoto) | Determines **angle of view and compression**; maps one-to-one onto this repo's field-of-view anchors |
| **(4) Aperture tier** | 3 tiers (very shallow / balanced / deep focus) | Determines **depth of field and subject separation** |
| **(5) Movement tier** | 20 tiers (see index) | Determines **rhythm and emotion**; **within the same scene, prefer to keep the same movement tier** |

> **Not every permutation.** The five dimensions theoretically yield tens of thousands of combinations, but the usable ones are **curated combinations**: each body tier pairs with only a few lens characters,
> each lens with only a few focal lengths, and then the matching movements are layered on. **Look them up; don't assemble your own.** Every combination in the index has been screened for "does it look good."

## III. Lighting Schemes: Read the Three-Point Structure + Two Tags

Every lighting scheme is written as **the same four items**:

1. **Three-point structure**: key / fill / rim, each with **position · quality · intensity** (e.g., "45° front-side, high · large soft source · key (2:1 ratio)").
2. **Color temperature and variants**: the same scheme has variants by time of day / color temperature (warm tungsten / daylight / cool / candlelight); **the variant decides warm or cool, the scheme decides the shape of the light**.
3. **Mood tag**: how the light feels (dramatic / intimate / calm / uneasy / epic...).
4. **Typical use**: which scene types should use it (interview / dialogue / portrait / product / horror / documentary...).

**Selection order**: first lock one scheme by **scene type and mood** → then choose a variant by **time of day and color temperature** → finally translate the three-point structure into **result language** and write it into Block 13.

## IV. Retrieval Protocol (Version with No External Services)

The original library uses vector retrieval (embedding the shot description, searching the preset library for the nearest entries, and retrieving one camera entry and one lighting entry per shot).
**This skill introduces no external services**; instead it uses **two reverse-lookup tables** to do the same thing:

```text
(1) You have a one-line shot intent (e.g., "father and daughter reconcile at the dinner table; close, but with a sense of distance")
(2) Go to the "Intent → Combination" table in examples/camera-light/camera-presets-index.md and find candidate rows by shot size/relationship/emotion (2–3 sets, not one)
(3) Go to the "Mood/Scene Type → Scheme" table in examples/camera-light/lighting-setups-index.md, lock 1 scheme + choose a variant
(4) Write it in result language and inject into Block 9 / Block 13 / Block 8
```

**Take candidates, not a single answer**: the table gives 2–3 candidates so that you can filter them **by this film's lens family (locked in P1)** down to the one viable option;
if a candidate conflicts with P1, **P1 wins**.

## V. Injection Template (Copy the Structure Directly)

```text
[Block 7 Format mode] Single continuous shot; total duration 6 seconds; real-time speed.
[Block 8 Lens (optics)] <optical result corresponding to the field-of-view anchor>; <visible result of the lens character: bokeh shape / flare / halation / degree of softening>.
[Block 9 Camera] Camera at <height>, <distance> from the subject, <angle>, on <which side> of the subject;
              movement <result description of the movement tier>, steady over <duration>;
              focus from <start> to <landing> (if racking focus);
              depth of field <very shallow / balanced / deep>, <subject separated, or foreground and background both sharp>;
              if handheld: <slight breathing / violent shake>.
[Block 13 Lighting] Key: <light-source quality> from <direction>, camera on <which side>;
             subject <mostly in shadow / mostly silhouetted>; background <brightness relationship>;
             exposure priority <face / highlights / shadows>; permitted highlights <which ones>;
             color temperature <warm / cool>, lighting ratio <about N:1>; <atmosphere / haze / dust if any>.
[Block 16 Positive lock] <restate the above camera setup, lens and light once in positive terms: who is where, how it moves, what stays unchanged>
```

**Example (one-line intent → finished fragment)**:

| Intent | Lookup result | Written into the prompt (result language) |
|---|---|---|
| Father and daughter reconcile at the dinner table; close, but with a sense of distance | Focal length: 50 normal tier; aperture: balanced depth of field; movement: locked-off camera; lighting: practical motivated lighting (warm tungsten variant) | Block 9: eye height, about 1.5 meters from the subjects, eye level, positioned to the front side of the two; locked-off, no movement throughout; balanced depth of field, people and tabletop both sharp.<br>Block 13: a single warm practical source (a desk lamp on the table) as key, coming from frame right slightly above the tabletop; subjects mostly on the lit side, short shadows; background keeps dark areas shaped by the warm practical; exposure prioritizes skin; highlights permitted on the lamp and glassware; lighting ratio about 3:1. |

## VI. Convention Iron Rule (The Most Important Rule in This Layer)

**Hardware tiers serve only as the "selection desk"; the prompt body contains only observable results.**

- **Tier names, focal-length numbers, f-stops, camera and lens models** appear **only in the selection and data layers** (index tables, the selection column of the shot list, the canvas parameter panel),
  **never in the prompt body**. This shares its origin with the existing iron rule in `OPTICS SKILL.md`: **models respond far better to observable results than to metadata**.
- **Platform parameters go on the canvas**: aspect ratio, resolution, frame rate, duration and model name are all set on the OmniAiLab canvas and not written in the body (the established convention across the whole pipeline).
- **One convention per film**: if you choose "result language," use result language throughout; if you choose "tiers in the body," use that throughout. **Switching conventions shot by shot is not allowed.**
- **Why do it this way**: the original library built a dedicated "platform mapping" layer for exactly this reason (translating specific camera models into generic tiers for platform controls). We **keep the generic tiers in the selection layer**
  and **write the visible results into the body**, gaining its retrieval power without carrying third-party hardware names into the final prompts.

## VII. Combination Discipline (Four Rules Against Drift)

1. **Freeze within a scene**: the camera-body format tier and lighting system **stay unchanged for the whole scene**; only the "movement tier" and "aperture tier" may change per shot.
2. **Changes need a reason**: changing lens character or lighting must be driven by **the drama** (an emotional turn, a change of space, time moving forward), not "change it because I feel like it."
3. **Adjacent shots must change shot size and angle** (consistent with the `PROMPT-DOCTRINE` iron rules), but **what changes is focal length and camera position, not the optical character**.
4. **Cross-shot check**: line up all shots from the same scene; if two or more of the five camera-coordinate dimensions are jumping, treat it as drift and go back to the baseline to reselect.

## VIII. Staging Decisions: From Genre to Per-Shot Combinations (Main Path)

**Don't start by thinking "which lens"; start by thinking "what kind of scene is this."** Four steps narrowing down, stable and fast:

| Step | What to ask | Which table | How much it decides at once |
|---|---|---|---|
| **A Genre** | What genre of film is this? | Staging reverse-lookup **Table A (16 genres)** | Film-wide baseline: body tier + lens-character tier + primary focal length + lighting system + lighting ratio → **once, in P1** |
| **B Location** | Where does this scene take place? | **Table B (22 location types)** in the same file | This scene's camera setup and light → once per scene |
| **C Character** | Who is in front of the camera, and what function do they serve? | **Table C (16 character functions)** in the same file | How this character is shot → once per character |
| **D Story** | What is this shot doing in the story? | **Table D (18 story beats)** in the same file | How this shot's light changes (scheme / color temperature / lighting ratio) → **once per shot** |

**Four narrowing rules**:

1. **Table A decides "what must not change"**: the camera-body format tier and lens-character tier are frozen for the whole film; B / C / D may only take values within A's range.
2. **When B and C conflict, C wins**: the audience remembers people, not rooms.
3. **D changes only the light, not the camera family**; if D changes more than twice within the same scene, the scene itself needs to be broken up.
4. Still unsure after all four steps → **take A's primary baseline + the closest B / C rows for this shot and put out a first version**; don't stall waiting for an answer.

> When you need "a result in one line," go straight to the staging reverse-lookup's **E "Quick-Response Card"** (10 common questions → answers you can give immediately).

## IX. Proactive Guidance: What to Do When the User Isn't Sure

**The default move is "judge first, then propose," not "fire back a string of questions."** Creators not being able to articulate camera setup and lighting is the norm, not a failing on their part.

**Three guidance steps (ask at most two questions)**:

1. **First infer the genre from what they've already said**: a script, a concept, reference films, a few scattered words are all enough to land on a category in Table A; **if you can infer it, don't ask**.
2. If you can't infer the genre, **ask only two questions**: (1) Who is this for and where will it play (theatrical / short-drama platform / brand client / social media)? (2) Do you want the audience to leave feeling "comfortable" or "uneasy"? These two questions are enough to land on a row in Table A.
3. Still unclear → **offer two parallel candidates** (each with a one-sentence rationale and one visible result) for them to choose from; **never give empty answers like "either works" or "it's up to you."**

**Three things you must state proactively** (even if they didn't ask):

- **Where this shot's light source is**: in frame or off frame, and from which direction. This is the item most easily missed and the one that most affects the final footage;
- **What the lighting ratio is** (2:1 / 4:1 / 8:1), and what emotional intensity it corresponds to;
- **Which dimensions must not change** (the camera-body format tier and lens-character tier are frozen for the whole scene), so the next shot doesn't drift just because someone "wants a different feel."

**Forbidden**: answering a creator's "what feeling do I want" questions with hardware models, focal-length numbers or f-stops. Translate into visible results first, then answer (the Section VI iron rule).

## X. Pre-Delivery QC

- [ ] Every shot has **explicit values for all five camera-coordinate dimensions**, all within that scene's baseline;
- [ ] Camera-body format tier and lighting system are **consistent for the whole scene** (no random per-shot changes);
- [ ] The lighting scheme's **three-point structure is complete** (key / fill / rim all accounted for; even "no fill" must be stated clearly);
- [ ] Block 13's **seven mandatory definitions** are all present (key light source / direction / camera side / subject light-dark relationship / background brightness / exposure priority / permitted highlights);
- [ ] The body contains **no** hardware models, focal-length numbers, f-stops or platform parameters (only on the canvas and in selection columns);
- [ ] The same scene has **no** conflict between two light-source logics (except mixed color temperature);
- [ ] No conflict with the lens family and lighting key locked in P1; in a conflict, P1 wins;
- [ ] **The film-wide baseline comes from staging reverse-lookup Table A** (values taken by genre) and has been written into the "Film-Wide Style Lock";
- [ ] Every shot went through the three steps **B → C → D**, **without skipping C (character) and jumping straight to camera setup**;
- [ ] When the creator couldn't articulate it, you **gave a judgment and candidates first** (including light-source position and lighting ratio) rather than firing back a string of questions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
