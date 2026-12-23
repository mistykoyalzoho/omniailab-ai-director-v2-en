---
name: omniailab-case-images-index
description: Case Study Image Index — 49 methodological reference diagrams and a "Keyword → Image" reverse lookup table.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Image Index (Case Study Illustrations)

**What this collection is for**: `references/` contains the **textual specifications**, `examples/case-studies/` contains **copy-pasteable final prompts**, and **this is the "visible reality"**—providing direct visual references for the few things that are hardest to explain with text alone (how to layout a character sheet, how to divide states, what a blocking diagram looks like, what it looks like when colors drift away, and what it looks like when moving objects look "like a texture map").

**A total of 49 images, approximately 2.4 MB.** All are sourced from public production reviews of various case studies, renamed and compressed according to this skill's naming conventions, with all third-party branding removed.

---

## I. Reference Rules (Hard Rules)

> **Whenever any specification from this index is cited in a response, the corresponding image path must be provided simultaneously, along with the note "Compare side-by-side with this image."**
> 
> Images are the most easily misunderstood part of this methodology—terms like "three-grid character sheet," "blocking diagram," and "like a texture map" will almost certainly be misinterpreted if relied upon through text description alone. **Do not force the user to rely on imagination.**

Trigger Conditions:

| Scenario | Action |
|---|---|
| User asks "What does XX look like / How to layout / How to make" | **Provide the image first**, then explain the specification |
| User says "I don't understand / unclear / no concept / can you give an example" | **Provide the image first** |
| You are explaining a specific specification | Include the corresponding image alongside it (check the reverse lookup table below) |
| User is working on assets or prompts in P2 / P3 / P4 / P5 | Proactively provide the paths of relevant images for that phase |

Path format: `examples/images/CHB-03_three-grid-character-sheet.jpg` (relative to the skill root directory).

---

## II. Find Images by Keyword (Reverse Lookup Table)

| What the user is saying / What you are explaining | Look at this |
|---|---|
| What does this case look like / Final film style | `TRG-01` / `RF-01` / `ONI-01` / `CHB-01` / `HG-01` / `PR-01` Final film style reference |
| Character consistency / Face changes every time a state is added | `TRG-02`, `ONI-03` (Negative does not pass through model), `TRG-03`, `ONI-04`, `CHB-04`, `HG-07`, `HG-08` (State versions) |
| How to layout a character sheet / Three-grid character sheet | `CHB-03` (Three-grid character sheet), `HG-03` (Full-body grid with head removed) |
| Wide shots / Face keeps breaking in full-length mirrors | `HG-03` |
| Cherry-picking faces / Good-looking but fake | `HG-04` |
| Image passed through twice / Plastic face / Lifeless texture | `HG-05` |
| Silhouette / Faceless / Recognized by back shadow | `RF-02` |
| Location assets / Three-quarter view / plate | `CHB-05`, `TRG-05` |
| Reverse shot / Multiple angles needed for the same location | `HG-09` |
| Colors drift away / Cold green turns yellow / Writing "no yellow" is useless | `RF-03` |
| Color grading / When should colors be locked | `CHB-06` |
| Anamorphic lenses / Lens character / Flares and light streaks | `TRG-04`, `ONI-02`, `ONI-05` |
| Unclear staging / Blocking diagram / Reference image steals the spotlight | `TRG-06`, `RF-04`, `ONI-06`, `ONI-07` |
| How to open each scene / Master shot / Spatial map | `HG-10` (Master shot), `CHB-07` (Master shot + GEO spatial map) |
| How to manage hundreds of scenes / Shot list | `HG-13` |
| Performance master archive / Behavioral archive | `CHB-08`, `HG-06` |
| How to write emotion / Write actions instead of feelings | `HG-11` |
| Vacant gaze / Dead eyes / Eyes lack drama | `ONI-08` |
| How to judge if a performance has come alive | `HG-12` |
| Ensemble cast / Headcount / Extras | `HG-14` |
| Massive scale / Giants / Scale / Spectacle shots | `HG-15` |
| Singing / Rap / Lip-sync mismatch | `CHB-09` |
| Should image and video prompts be written separately | `CHB-02` |
| Animation / Watercolor / 3D characters / Mixed media | `PR-01` (Final film), `PR-04`, `PR-05` (Environment test drafts) |
| Character design too comical / Balancing humor and "cool" | `PR-02` |
| Moving objects look like texture maps the moment they move / Surface looks dead | `PR-06` (Failure) → `PR-07` (Correct) |
| Manual retouching / Pencil outlines / Unclear silhouettes | `PR-03` |
| What is the asset scale of a feature film | `HG-02` |

---

## III. Complete Image List (Grouped by Case Study)

### Case A · Realistic Crime Short (Night Scenes and Optics) — `CASE-A`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `TRG-01_final-film-style-reference.jpg` | Final film style: The cold and dark of night scenes | CASE-A opening | Determine if this case applies |
| `TRG-02_character-state-composition_negative-does-not-pass-model.jpg` | Relationship between character "negative" and states: New states are **synthesized point-by-point** using masks, the negative never passes through the model again | `ASSET-SYSTEM` Two-pass character sheet method | P2 Building character assets |
| `TRG-03_character-state-version-comparison.jpg` | Side-by-side multiple state versions of the same character | `ASSET-SYSTEM` New state = New asset | P2 Planning state checklist |
| `TRG-04_anamorphic-lenses-written-into-location-assets.jpg` | Lens character **built into location assets**, term does not even appear in video prompts | `PROMPT-DOCTRINE` 3.1 | P1 / P4 |
| `TRG-05_location-asset-entry-diagram.jpg` | Field format of location asset entries (text + image pairs) | `ASSET-SYSTEM` Part I | P1 Creating master asset table, P3 |
| `TRG-06_blocking-diagram_must-render-from-3d.jpg` | Diagram: Letters represent people, colors represent identities; **must re-render from 3D every time, do not reuse the previous one** | `BLOCKING` Appendix C | P4 Building staging, P5 Writing staging sentences |

---

### Case B · Hong Kong Neo-Noir (Color and Action) — `CASE-B`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `RF-01_final-film-style-reference.jpg` | Final film tone: Pitch black + neon | CASE-B opening | Determine if this case applies |
| `RF-02_silhouette-lock_recognize-by-back-shadow.jpg` | **Silhouette Lock**: Characters whose faces are not shown for half the film are recognized by their costume silhouettes | `ASSET-SYSTEM` Silhouette Lock | P2 Writing character descriptors |
| `RF-03_color-constitution-sentence_cool-cyan-green-pulled-warm.jpg` | **Color Drift Battle**: Cold cyan-green pulled into warm yellow, and how positive "color constitution sentences" pull it back | `PROMPT-DOCTRINE` 3.5 | P1 Setting color palette, P4/P5 Color correction |
| `RF-04_blocking-diagram_geometry-and-camera.jpg` | Diagram locking geometry and camera position; scene photos are only for surface and light | `BLOCKING` Appendix C + `PROMPT-DOCTRINE` 3.6 | P4/P5 When reference images steal the spotlight |

---

### Case C · Single-Room Multi-Shot Long Dialogue — `CASE-C`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `ONI-01_final-film-style-reference.jpg` | Final film style | CASE-C opening | Determine if this case applies |
| `ONI-02_anamorphic-lenses-built-into-location-assets.jpg` | Anamorphic lenses built into location assets (another instance) | `OPTICS` + `PROMPT-DOCTRINE` 3.1 | P1 / P4 |
| `ONI-03_character-state-composition_negative-does-not-pass-model.jpg` | Character negative and state synthesis (another instance) | `ASSET-SYSTEM` Two-pass character sheet method | P2 |
| `ONI-04_character-state-version-comparison.jpg` | Side-by-side state versions: Scars / Hairstyle / Costume / Dirt / Wounds | `ASSET-SYSTEM` New state = New asset | P2 |
| `ONI-05_forbidden-words-counterexample_flares-and-light-streaks.jpg` | Counterexample: Flares, light streaks, floating light spots — cleared out at the image stage, words forbidden even in video stage | `PROMPT-DOCTRINE` Iron Law 1 + 3.1 | P4 / P5 |
| `ONI-06_blocking-diagram_lock-geometry-and-camera.jpg` | After locking geometry and camera position with the diagram, the win rate of "accurately staged takes" increases significantly | `BLOCKING` Appendix C | P4 / P5 |
| `ONI-07_blocking-diagram_revision-workflow.jpg` | Diagram revision workflow (retaining chromakey and geometry) | `BLOCKING` Appendix C | P4 Sharing one diagram across multiple shots |
| `ONI-08_gaze-is-action_write-gazes-as-actions.jpg` | Writing gazes as actions: Confirming eyes, checking hits, glancing away then recovering | `ACTING` Gaze is Action | P4/P5 When eyes are dead |

---

### Case D · Feature-Film-Grade Project (137 Scenes) — `CASE-D`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `CHB-01_final-film-style-reference.jpg` | Final film style | CASE-D opening | Determine if this case applies |
| `CHB-02_image-and-video-prompts-written-in-separate-chats.jpg` | Operational workflow of writing prompts in two separate chats | `PROMPT-DOCTRINE` | P4 / P5 |
| `CHB-03_three-grid-character-sheet.jpg` | **Three-Grid Character Sheet**: Front full-body + back full-body + extreme close-up, three grids in one image | `ASSET-SYSTEM` Three-Grid Character Sheet | P2 |
| `CHB-04_character-states-and-versions.jpg` | As many states as you have, that is how many assets you need | `ASSET-SYSTEM` New state = New asset | P2 |
| `CHB-05_locations-use-three-quarter-view.jpg` | Locations use three-quarter view: Frontal views are "flat wallpaper" lacking volume | `ASSET-SYSTEM` IV·B | P3 |
| `CHB-06_visual-bible_colors-set-at-asset-stage.jpg` | Colors are set at the asset stage, not graded in post-production | `FEATURE-PRODUCTION` Zonal color grading | P1 / P3 |
| `CHB-07_master-shot-and-geo-spatial-map.jpg` | Dialogue-free master shot opening each scene + GEO spatial map for that scene | `FEATURE-PRODUCTION` Opening ritual | Before filming each scene in a feature |
| `CHB-08_performance-master-archive.jpg` | Performance master archive (one behavior description per character) | `ACTING` Performance Master Archive | P1 / P4 |
| `CHB-09_musical-scene_rap-and-lip-sync.jpg` | Handling of rap and lip-syncing | `MUSIC-SCENE` | When there are singing / rap segments |

---

### Case E · Feature-Film-Grade Project (Style Prefix and Performance) — `CASE-E`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `HG-01_final-film-style-reference.jpg` | Final film style | CASE-E opening | Determine if this case applies |
| `HG-02_project-assets-overview.jpg` | Overview of feature film project assets (canvas layout) | CASE-E Section 1 | To understand feature scale |
| `HG-03_remove-full-body-grid-heads-from-character-sheet.jpg` | **Remove that head from the full-body grid**: Small, blurry faces in wide shots are precisely the faces the model will copy | `ASSET-SYSTEM` Three-Grid Character Sheet | P2; "Wide shot face breakdown" |
| `HG-04_face-candidates_choose-most-credible-one.jpg` | Among multiple candidate faces, **choose the most credible one, not the best-looking one** | `ASSET-SYSTEM` | P2 Picking faces |
| `HG-05_images-dont-pass-through-model-twice.jpg` | **Images do not pass through the model twice**: After two passes, faces become symmetrical, plastic, and lifeless | `ASSET-SYSTEM` | P2/P3 When wanting to "retouch a bit" |
| `HG-06_performance-master-archive_behavior-archive.jpg` | Behavior archive: How they move, what their hands are doing, nervous tics, how their eyes react, how they collapse under pressure | `ACTING` Performance Master Archive | P1 / P4 |
| `HG-07_state-assets_new-state-new-asset.jpg` | Wet / Wounded / Costume change = Three independent assets | `ASSET-SYSTEM` New state = New asset | P2 |
| `HG-08_state-assets_comparison.jpg` | Side-by-side comparison of state assets | `ASSET-SYSTEM` | P2 |
| `HG-09_reverse-shot-second-path_empty-location-stroll-video.jpg` | **Second path for reverse shots**: Empty location stroll video → screenshot → enhance texture, one image replaces a whole location kit | `ASSET-SYSTEM` IV·B | P3 When reverse shots are needed |
| `HG-10_dialogue-free-master-shot-at-scene-opening.jpg` | **Master shot**: One-second fixed-staging wide shot, no dialogue, no action; remove it and heroes start swapping positions | `FEATURE-PRODUCTION` Opening ritual | Before filming each scene in a feature |
| `HG-11_write-actions-not-feelings.jpg` | **Write actions, not feelings**: Give objectives and obstacles, and emotions will grow on their own | `ACTING` | P4 / P5 |
| `HG-12_three-signs-of-vibrant-acting.jpg` | Difference between vibrant and dead acting | CASE-E Acting Chapter | P5 Accepting performances |
| `HG-13_scene-blocks-and-shot-list.jpg` | Shot lists organized by scene blocks: One shot list per block, numbering consistent across three places | `FEATURE-PRODUCTION` Shot list | Before starting feature production |
| `HG-14_ensemble-and-extras_specify-quantity.jpg` | Headcounts must be written explicitly ("20+"), otherwise you get three people this time and one hundred next time | `BLOCKING` / `PROMPT-DOCTRINE` Scale cues | P4 / P5 Ensemble cast |
| `HG-15_scale-laws_giant-scale-anchor.jpg` | **Scale laws**: Height expressed through visible evidence within the frame (head submerged in shadows, palm the width of a car, human reaching only to ankles) | `FEATURE-PRODUCTION` Scale anchor | P4 / P5 Giant-scale shots |

---

### Case F · Animation Short (3D Pre-visualization and Hand-Drawn Backgrounds) — `CASE-F`

| Image | What it illustrates | Corresponding Specification | When to use |
|---|---|---|---|
| `PR-01_final-film-style-reference.jpg` | Final film style: Stylized volumetric characters + watercolor world | CASE-F opening | Determine if this case applies |
| `PR-02_character-design_early-and-finalized-versions.jpg` | Character design **Early version vs Finalized version**: Early version is more comical, becoming overly ridiculous in motion; finalized version pulls comedy into the face and ears | `ANIMATION` Section 7 | P2 Locking character design |
| `PR-03_manual-retouching_pencil-style-outlines.jpg` | After manual retouching: Color grading + details + **pencil-style outlines** reinforcing form and silhouette | `ANIMATION` Section 8 | P6 Post-production retouching |
| `PR-04_hand-drawn-environment-test-a.jpg` | Intermediate test draft of hand-drawn environment — **trial and error itself is an asset** | `ANIMATION` Section 2 | P3 Locking environment style |
| `PR-05_hand-drawn-environment-test-b.jpg` | Another version of the environment test draft (compared with A) | `ANIMATION` Section 2 | P3 |
| `PR-06_watercolor-car_first-version_like-texture.jpg` | **Failure case**: Moving objects rendered with thick brushstrokes, looking like a "flat drawing pasted onto a geometric body" the moment they move | `ANIMATION` Section 2 | P3/P4 When moving props malfunction |
| `PR-07_clean-3d-car_final-version.jpg` | After correction: **Car maintains clean volumetric texture, hand-drawn texture is reserved exclusively for the environment** | `ANIMATION` Section 2 | Same as above |

---

## IV. Usage Discipline

- Images are for **illustration** purposes only and do not replace the specifications in `references/`; citations must **provide both the image and the specification clause**.
- Film titles, characters, and logos appearing in the images are not included with the images; file names are Chinese descriptions devised by this skill.
- All images have been compressed to a width ≤ 900px and ≤ 180KB each, **totaling approximately 2.4 MB for the entire directory**; do not add raw high-resolution images here.
- When adding new case study images: strictly take only **methodological reference diagrams from the main body** (skip posters, avatars, featured placements, asset thumbnails), name them following the `<Case Code>-<Sequence Number>_<Chinese Description>.jpg` format, and update both tables in this file.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
