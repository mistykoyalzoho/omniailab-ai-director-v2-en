---
name: omniailab-case-f
description: Case Study F - Animated Short, 3D Previs and Hand-Drawn Backgrounds, Mixed-Aesthetics Decentralization.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-F | Animated Short: 3D Previs + Generation, Stylized Characters and Hand-Drawn Backgrounds

> **In a Nutshell**: A 4.5-minute **hand-drawn style animated action short**—stylized 3D characters running through a watercolor world, with road chases, police pursuits, ninja group battles, and ancient chariots crashing in one after another. Its production post-mortem provides the most thorough explanation of how to keep animation lines from turning into mush: **how to decentralize mixed aesthetics, how to verify moving assets, how to unify lighting across the entire film, and the engineering organization of "stitching the whole film first, then regenerating individual shots."**
>
> **Asset Scale**: Approximately 14,000 assets, including art direction (characters/locations/props/tests) about 6,300, and storyboard shots about 8,500. The entire film is cut into five acts.

**Usage Rules**: All finished blocks in this document are **ready for direct copying**. When using, replace `[...]` with your project values, and place the "Whole-Film Style Lock" from P1 at the very beginning. **No block may be fed raw into video models**—they must first be synthesized via `ACTING → EMOTION → CINEDANCE` (matching the block order in `PROMPT-DOCTRINE`).

**Normative Sources**: `references/ANIMATION SKILL.md` (Animation & Mixed-Media Production Layer), `references/PROMPT-DOCTRINE SKILL.md`, `references/ASSET-SYSTEM SKILL.md`.

---

## 1. Ready-to-Copy Finished Blocks

### 1.1 Medium and Style Decentralization Block (→ Locked in P1, Reused Shot-by-Shot in P4/P5)

Core writing method for mixed aesthetics: **Characters on one track, environment on another, each with its own anchor points, and declaring their coexistence.**

```text
[Medium and Style Decentralization] Characters adopt a stylized 3D form: clean surfaces, clear volume transitions, crisp silhouettes, with exaggerated proportions retained on noses, ears, and other features. The environment adopts a hand-drawn watercolor texture: visible brushstrokes, paper grain, pigment buildup, and bleeding, with background brushstrokes looser than foreground ones. Both coexist; characters are not watercolorized, and the environment is not polished into plastic.
```

### 1.2 Lighting Formula (→ Locked in P1, Reused verbatim shot-by-shot across the entire film, must not be rewritten per shot)

```text
[Lighting Formula] Late-afternoon golden-hour lighting, low warm sun, long and defined shadows, warm highlights, strong volume and hierarchy, with hand-drawn brushstroke details preserved in environment shadow areas.
```

```text
[LIGHTING] late-afternoon golden-hour lighting, low warm sun, long dramatic
shadows, warm highlights, strong depth and dimensionality.
```

### 1.3 Motion Calibration Block (→ Locked in P1; Boundary declaration for realistic modeling + animated motion)

```text
[Motion Calibration] Modeling retains realistic textures and clean 3D surfaces; motion executes according to animation principles—squash and stretch, anticipation, follow-through and overlapping action, arcs, and moderate exaggeration. Physical correctness yields to motion expressiveness.
```

### 1.4 Five-Piece Animation Principles Set (→ Inserted into the "Action Timing" segment per shot in P5 as needed)

```text
[Squash and Stretch] Upon impact, [Object] is flattened by approximately [1/4] along the direction of motion, followed by a rebound and slight overshoot.
[Anticipation] Before the action, [Character] performs a short wind-up in the [opposite direction] [for about 4 frames] before exerting force.
[Follow-Through and Overlapping Action] After the main body stops, [hair/hem/antenna] lags by [about 5 frames] before stopping, with a single recoil swing.
[Arcs] [Limbs/Thrown objects] travel in an arc, starting from the [bottom-left], peaking [overhead], and landing at the [front-right].
[Exaggeration] [Jumping height/Pause length/Deformation amount] is magnified by [about 1/3] compared to reality, remaining believable while clearly exceeding everyday norms.
```

### 1.5 Character Design Description (→ P2 Character Assets; Self-checked using criterion sentences)

```text
[Character Design Positioning] [Character Name], [Age range omitted], [Profession/Situation].
Modeling: The body maintains a believable, comfortable, and everyday 3D form; comedic feel is placed solely in [face/ear shape/facial feature proportions].
Self-check sentence: They look like someone who would actually [core failure behavior].
Current self-check: Putting this model into the designed action, does it become uglier or cooler? → [Conclusion]
```

### 1.6 360-Degree Turntable Video Asset Specifications (→ P2 Builds `@char_` Primary Reference)

```text
[Asset Form] @char_[code]_[character_name]_[version] — 360-degree turntable video
Segment 1 | Turn: Slow, complete 360-degree rotation, neutral expression, relaxed standing posture, arms naturally hanging at sides;
          Requirements: Clothing and silhouette details from all four sides must be recognizable throughout, with consistent proportions.
Segment 2 | Expression: Sequentially present [neutral → smile → drop smile → surprise → displeasure], holding each for [about 0.8 seconds];
          Requirements: Same face, with clear changes in eyebrows and corners of the mouth.
Segment 3 | Audio: Speak a line of [film dialogue], used for voice timbre and lip-sync reference.
Usage: The single primary reference for this character in the film; attach this asset before generating any shot.
```

### 1.7 Video Test Card for Moving Assets (→ P2/P3 Acceptance Use)

```text
[Asset Stress Test]
Tested Asset: @[asset_tag]
Test Conditions (must match final film): Location [@loc_...], Lighting [1.2 Lighting Formula], Camera [Field of view / Camera position],
Motion Amplitude [Actual amplitude in this film].
Co-framed Assets: [List assets appearing simultaneously with it]
Pass Criteria: Clearly recognizable in ≥ 10 out of 10 generations, with surface texture remaining intact, edges crisp, and brushstrokes not smoothed out.
Failure Handling: Modify wording first ([Specific modification method]); if it collapses a second time at the same place → Rebuild the asset.
```

### 1.8 Storyboard Board Division Labeling (→ P4 Storyboard)

```text
[Storyboard Table - Implementation Path Column]
Shot 01: [Implementation Path: Generation]      Remarks —
Shot 02: [Implementation Path: 3D Previs]       Remarks: Vehicle squash and stretch must be precise, hand over to 3D
Shot 03: [Implementation Path: 3D + Generation] Remarks: 3D outputs motion and camera position, generation outputs texture and light
(On storyboard drawings: 3D shots are uniformly highlighted in [Color])
```

---

## 2. Five Style Rules "Learned the Hard Way"

| # | Rule | Why | One-Sentence Formulation |
|---|---|---|---|
| 1 | **Simplify textures on moving objects** | When both moving objects and backgrounds have heavy brushstrokes, models cannot maintain consistency frame by frame, making surfaces look like "flat maps pasted onto geometry" | `Clean 3D texture + Hand-drawn environment` |
| 2 | **Test assets under motion conditions first** | Good-looking still frames ≠ Usable in motion; early video tests expose material issues in moving objects | `Perform motion tests on key assets early` |
| 3 | **Use complete character references from the start** | Generating images before the character sheet is ready, with an empty vehicle in the reference → The model **automatically stuffs random passengers into the car** | `Attach all required character references, leave no blanks` |
| 4 | **Unify visual style with lighting** | Noon light makes hand-drawn environments look flat and dull; switching only to evening light immediately warms the image and adds volume | `Hand-drawn location + Golden-hour light` |
| 5 | **Lock lighting language across the entire film** | Writing different lighting for every shot makes the result look like a patchwork of several films | `Reuse the exact same lighting wording throughout the film` |

> Rules 2 and 3 share the same origin as "Asset Stress Test" in `FEATURE-PRODUCTION` and "Asset Upfront Gate" in `ASSET-SYSTEM`—**animation lines are more sensitive to these two rules** because they are more easily deceived by "still frame aesthetics."

---

## 3. Five-Act Structure (Act Division Method Ready for Direct Adoption)

| Act | Content | Asset Proportion (This Example) |
|---|---|---|
| Act I | Opening: Propelling the story (Airport - The last few minutes before missing a flight) | — |
| Act II | Concept Proof Segment: Highway and vehicle chase (**Heaviest action test sequence**) | 25.8% |
| Act III | Pursuit Segment: Law enforcement intervention | 10.7% |
| Act IV | Group Battle Segment: Ninja group battle (**Heaviest sequence overall**) | **44.3%** |
| Act V | Resolution: Returning to the starting point to retrieve items and heading back | 4.3% |

**Interpretation**: **Do not schedule evenly.** The two heaviest acts in this example account for **70.1%** of shot assets combined. Once act statistics are done, concentrate human labor and generation budgets on those two heaviest acts first.

**Directory Structure**:

```text
Art Direction / Assets
    Characters    [Count]
    Locations     [Count]
    Props         [Count]
    Video Tests / Early Tests   [Count]   ← Dedicated to filtering out AI taste
Storyboard Shots
    Act I   [n] subfolders
    Act II  [n] subfolders
    Act III [n] subfolders
    Act IV  [n] subfolders
    Act V   [n] subfolders
```

> **Subfolders for the same act may appear twice**—those are the initial versions and regenerated versions left behind from "stitching the whole film first, then returning to regenerate individual shots." This is a **normal structure**, so document it in the directory description, otherwise later team members will mistake it for a duplicate naming accident.

---

## 4. Actual Path from Script to Final Film (Self-Report of This Example)

1. **Pre-production**: Concept → Script → **Storyboard (Traditional storyboard board, with 3D shots highlighted on the board)** → Assets;
2. **Assets**: Characters (**Turntable video**, including expressions and sound) + Locations (**Hand-drawn feel, finalized after trial and error**) + Props (**Motion props adopt clean 3D textures**); simultaneously conduct **early testing to filter out AI taste**;
3. **3D and Generation Division**: **Complex or highly specific actions, violent movements, shots with high description costs → 3D previs**; leave the rest to generation;
4. **Production**: Output shots split by act and scene → **Stitch together a complete initial version of the film** → **Return to regenerate unsatisfied parts shot by shot**;
5. **Post-production**: **Unified color grading (manual shot-by-shot refinement)** → Original score → **Sound design (track-by-track cleanup, adding sound effects)** → Delivery.

**A Team Practice Worth Copying**: **The whole team goes through "what makes it visually thrilling and what actions can be added" together**—the ninja group battle sequence was proposed during storyboard drawing. **Incremental thrill points are frequently born at the drawing board, not in the script.**

---

## 5. Problem → Solution (Recorded from This Example)

| Phenomenon | Cause | Solution |
|---|---|---|
| Moving objects turn "flat" the moment they move, looking like texture maps | Moving objects used dense hand-drawn brushstrokes | **Moving objects adopt clean 3D textures**, with brushstrokes remaining only in the environment |
| Hand-drawn environments still look "dirty, blurry, and characterless" after dozens of versions | Pure hand-drawn route + Noon light | Switch to the middle route of **3D skeleton + hand-drawn environment**, and change the lighting to golden hour |
| Briefly considered abandoning hand-drawn entirely for 3D | Trial-and-error costs suppressed judgment | **Run both routes in parallel until finding a balance**—"Wrong choices themselves point to the right direction" |
| Passengers appear out of thin air in the frame | Vehicles were empty in references, and the model invented them | **Attach all resident character references**, leaving no blanks |
| First character version was too funny, threatening to collapse the overall tone | Design aimed purely at "funny" | Localize comedic feel **strictly to the face and ears**, returning the body to a believable form; self-check using criterion sentences |
| Hand-drawn environment lacks volume | Noon light | Switch to **late-afternoon golden-hour back-lighting + long shadows** |
| Shots do not look like the same film | Writing lighting per shot | **Reuse the exact same lighting wording** across the entire film |
| Poor cross-generation character consistency | Using static character sheets only | Switch to **360-degree turntable videos** (turn + expression + sound) |
| The final film instantly looks like AI | Failing to filter proactively | **Conduct dedicated AI-taste filtering** during the art direction stage (hands, teeth, blurriness, symmetry, gibberish text) |
| Severe scheduling misjudgment | Scheduling by uniform distribution | Calculate assets by act; **the two heaviest acts consume 70%** |
| Generation gets stuck at the same spot over a dozen times | Tinkering endlessly with wording | Modify wording first; **if it collapses a second time at the same place, rebuild the asset** |
| Directory unreadable after half a year | Descriptions missing for duplicate act directories | Write directory specifications stating "**Duplicates = Initial version + Regenerated version**" |

---

## 6. Division of Labor with Other Cases

| What You Want | Which Case / Which Layer |
|---|---|
| **How to start an animation line** (medium judgment, division of labor, mixed aesthetics, motion logic, asset formats) | This Case + `references/ANIMATION SKILL.md` |
| Realistic night scenes, optics, and solving still-frame challenges | `CASE-A` |
| Colors skewed by models, keeping combat from feeling stuttery | `CASE-B` |
| Stability of dozens of shots in the same room | `CASE-C` |
| Organizing hundreds of scenes, shot sheet cards, rules | `CASE-D` |
| Copy-pasteable whole-film Style Prefix, writing behaviors instead of feelings | `CASE-E` |
| Prompt block order and ironclad laws, asset naming and non-drifting consistency | `references/PROMPT-DOCTRINE SKILL.md`, `references/ASSET-SYSTEM SKILL.md` |

## Illustrations (What It Looks Like)

**Hard Rule**: Whenever a specific specification from this case is cited in an answer, **the corresponding image must be shown to the user simultaneously** with the instruction "Compare with this image"—these matters are most easily misunderstood when relying solely on text. For the full library index and keyword reverse lookup table, see `../images/INDEX.md`.

| Image | What It Illustrates |
|---|---|
| `../images/PR-01_final-film-style-reference.jpg` | Final film style: Stylized 3D characters + Watercolor world |
| `../images/PR-02_character-design_early-and-finalized-versions.jpg` | **Early vs. Finalized versions** of character design: Early version is goofier, which becomes overly ridiculous when put into motion |
| `../images/PR-03_manual-retouching_pencil-style-outlines.jpg` | After manual retouching: Color grading + details + **pencil-style outlines** reinforcing form and silhouette |
| `../images/PR-04_hand-drawn-environment-test-a.jpg` | Intermediate test draft of the hand-drawn environment—**trial and error itself is an asset** |
| `../images/PR-05_hand-drawn-environment-test-b.jpg` | Another version of the environment test draft (compared with A) |
| `../images/PR-06_watercolor-car_first-version_like-texture.jpg` | **Failure case**: Moving objects using heavy brushstrokes, looking like "flat maps pasted onto geometry" the moment they move |
| `../images/PR-07_clean-3d-car_final-version.jpg` | After correction: **Cars adopt clean 3D textures, hand-drawn textures are reserved solely for the environment** |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
