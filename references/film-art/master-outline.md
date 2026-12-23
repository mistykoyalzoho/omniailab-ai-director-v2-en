---
name: omniailab-film-art-outline
description: Film Art Layer · Knowledge Base Syllabus—Three Iron Rules of Workflow, 15 Domain Competency Map, Triage Table, Six-Step Main Workflow and Stop Points, Minimum Deliverables and Release-Level Checklist, Anti-Pattern Correction Table, Three Mappings to AI Short Dramas and Virtual Production, Library Usage and Non-Citable Red Lines.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Global Film Art Knowledge Base

> Global Film Art Knowledge Base —— A **callable knowledge base** systematically organized from authoritative works in the field of film art. The current main entry point is "The Full Process of Film Directing."

This is not a collection of book excerpts; it is a **decision chain from script to final cut**: 15 competency domains + one main workflow + stop points for every step.
The craft comes from a **systematic organization** of film art and directing practice. For **which books were referenced and which are not yet included**, see `BOOKS.md` (includes machine-searchable index `books.json` and query script `find_book.py`).

## Three Iron Rules of Workflow (Remember these three first, the rest will follow)

1. **The order is irreversible**: Script Reading → Blocking → Adding Cameras → Editing.
   Skipping the front and thinking directly about camera positions is the most common way for novices to fail. (FR-01)
2. **Every shot must carry a narrative beat**. A shot that cannot be explained is a wasted shot. (PR-02)
3. **Editing is enhancement, not rescue**. What isn't solved on set cannot be saved in the editing suite. (PR-01)

## Competency Map (15 Domains)

| Domain | Responsible for Answering | Main Output | Manual |
|---|---|---|---|
| 1 Script and Narrative | What is this story about? What are the lines (structure) and points (theme)? | Script Reading Memo (Line/Point/Dramatic Block/Narrative Beat/Fulcrum) | `01-story-and-script.md` |
| 2 Character and Casting | Who is he? What does he want? Who will play him? | Character Objective Card, Two Through-Lines of Action, Casting Standards | `02-characters-and-casting.md` |
| 3 **Acting Direction** | **How to direct the actors?** | "Objective → Action → Shot" per scene, Subtext Table | `03-acting-direction.md` |
| 4 Visual Language | What visuals to use? Where should the audience look? | Line of Action and Triangle System, Shot Size/Angle/POV Plan | `04-visual-language.md` |
| 5 Staging and Camera | Where do people move, where is the camera placed? | Floor Plan + Camera Plot | `05-staging-and-camera.md` |
| 6 Storyboard and Shot List | How to turn design into an actionable list? | Textual Storyboard, Storyboard, Shot List | `06-storyboard-and-shotlist.md` |
| 7 Editing and Montage | Where to cut? Why cut? | Edit Point Plan, Pacing Chart | `07-editing-and-montage.md` |
| 8 Sound | What is heard? When does the sound enter? | Sound Design Checklist, Production Sound Requirements | `08-sound.md` |
| 9 Lighting and Cinematography | How to light, which lenses to choose? | Lighting Plan, Lens/Depth of Field Plan | `09-lighting-and-camera.md` |
| 10 Production Design, Costume, Makeup | What does it look like? What do the colors say? | Styling and Color Scheme | `10-production-design.md` |
| 11 Genre and References | What does the audience expect? Where is the benchmark? | Genre Positioning and Reference Film List | `11-genre-and-references.md` |
| 12 Production and On-set | How to execute within resources? | Shooting Schedule, On-set Workflow, Risk Sheet | `12-production-and-onset.md` |
| 13 Methods and Mindset | How do masters make decisions? | Decision Principles, Film Analysis Notes | `13-master-methods-and-mindset.md` |
| 14 Genre Practice | Martial Arts/Horror/Romance... **specifically** how to shoot? | Genre-specific Shooting and Staging Plans | `14-genre-craft.md` |
| 15 Nationality and Schools | How to borrow techniques from different countries/directors? | School Characteristics → Applicable Techniques | `15-national-style.md` |

**When you get a script and need to "direct the scene"** → Read `00-playbook-read-and-direct.md` first (the complete workflow from script reading to directing).

**Which books were referenced / which are not yet included** → `BOOKS.md` (use `find_book.py` for specific books).
Check `GLOSSARY.md` for unfamiliar terms; read `LIBRARY_STATUS.md` for the reliability of text extraction from a specific book; see `INDEX.md` for all competency card indices, **dependencies/comparisons/combinations between domains**, and recommended learning order.

## Triage Table: User says this → Read this

| User's Words (Typical Trigger) | Read First |
|---|---|
| "How to shoot this script/story" "Help me make a directing plan" "The scene is too flat" | `01` → `05` |
| "How to stage this scene" "Where do people move, where is the camera" "Crossed the line" | `05` → `04` |
| "Help me write a storyboard/shot list" "How to design AI-generated shots" | `06` → `05` |
| "How to shoot a dialogue between two people" "Multi-person dialogue is messy" | `04` (Line of Action and Triangle Principle) |
| "Who should I cast" "Actors can't perform" "How to direct actors" | `02` |
| "How to edit" "Where is the cut point" "The rhythm is dragging" | `07` |
| "How to design sound" "Dialogue is too dry" "Can't fix it in post" | `08` |
| "How to light" "The image is flat" "What lens to use" | `09` → `04` |
| "How to decide production design/costume/color" | `10` |
| "What genre is this" "What movie is it like" "Find references" | `11` |
| "How to shoot with a low budget" "How many days to finish" "How to organize the set" | `12` |
| "What was the master thinking" "Help me analyze this film" | `13` → `LIBRARY_STATUS.md` |

In case of cross-domain conflict, **always return to Domain 1**: if the spine and fulcrum are not set, everything following is spinning in a void.

## Main Workflow (Six Steps, each with completion standards)

### Step 0 · Define Genre and Expectations (10 minutes, but determines all subsequent benchmarks)
- Do: Clarify "who is it for, where will it be shown, how long is it, what genre". Genre = a contract of expectation with the audience (FR-13).
- Completion Standard: Can state in one sentence "This is a ___ film for ___, and the audience expects to see ___."
- Stop Point: **If you can't say it, don't move forward**. Manual `11`.

### Step 1 · Script Detective (The most easily skipped, and the most fatal)
- Do: Find the main action (spine) of the whole film, the through-line desire of each character, the fulcrum of each scene, and then cut each scene into dramatic blocks.
- Completion Standard: A scene can list 2–5 dramatic blocks, each marked with "who wants what / what is blocking them," and the position of the fulcrum.
- Stop Point: **If a block cannot explain what it advances, that block is redundant**. Manual `01`.

### Step 2 · Staging and Floor Plan (People first, then cameras)
- Do: Arrange actor blocking on a floor plan **without adding cameras first**; find order and shapes within the existing blocking (PR-04).
- Completion Standard: Have a top-down floor plan; the blocking of each dramatic block reflects the narrative beat of that block; there is a clear action turn at the fulcrum.
- Stop Point: When blocking cannot express the narrative beat, **change the blocking, do not rely on camera positions to compensate**. Manual `05`.

### Step 3 · Add Cameras + Storyboard and Shot List
- Do: Add camera positions block by block, following the line of action / triangle principle; write a textual storyboard (one sentence per shot clarifying which narrative beat it carries), then produce a shot list.
- Completion Standard: Every row in the shot list has "which narrative beat it carries"; no two shots carry the same beat (unless intentionally repeated); compensation plans for crossing the line are provided.
- Stop Point: **If a beat is missing, add it; if a beat is repeated, delete it**—the cost of discovery now is 1, on set it is 100. Manual `06`, `04`.

### Step 4 · On-set Execution
- Do: Proceed according to the shot list; ensure master shots/coverage as backup; record acquired footage and gaps; leave room for sound (PR-10).
- Completion Standard: Daily call sheet completed; each scene has a minimum set of editable footage; gap list created on the spot.
- Stop Point: **When footage is insufficient, supplement coverage first; do not count on post-production**. Manual `12`, `08`.

### Step 5 · Post-production
- Do: Rough cut according to narrative beats first, then adjust rhythm; watch the film in its entirety repeatedly before mixing (CX-08).
- Completion Standard: Can understand what characters are doing even without subtitles; every narrative beat can be identified in the final cut.
- Stop Point: **Stop when editing becomes "just consuming time,"** set clear stop points (CX-14). Manual `07`.

## Minimum Deliverables Checklist (Every project should have these)

1. **Script Reading Memo**: Spine in one sentence + "Block-Beat-Fulcrum" table for each scene
2. **Floor Plan**: Block-based staging (top-down)
3. **Textual Storyboard**: One sentence per shot + the narrative beat it carries
4. **Shot List**: Camera position / Shot size / Content / Order / Remarks (180-degree rule compensation, VFX requirements)
5. **On-set Sheets**: Call order, equipment, actor arrival, sound reservation items
6. **Editing Stop Checklist**: Narrative beat checklist + rhythm checkpoints

## Release-Level Checklist (Go through item by item before delivery)

- [ ] The main action of the whole film can be stated in one sentence (spine)
- [ ] Every character's through-line desire can be accommodated by the main action
- [ ] Every scene has a fulcrum, and there is clear treatment at the fulcrum
- [ ] Every shot can identify the narrative beat it carries
- [ ] No crossing the line, no directional mismatch (or compensation provided)
- [ ] Dialogue camera positions fall on the same side of the line of action or on the vertices of the triangle
- [ ] Long shots are not front-lit; the image has layers rather than being "flat"
- [ ] Changes in standing positions in the composition are consistent with changes in character relationships
- [ ] Sound was planned in pre-production (not left to be cobbled together in post)
- [ ] Editing only provides enhancement; no expectation of "saving the show through editing"
- [ ] Shooting schedule matches ambition; gap list and reshoot plans are available
- [ ] Can understand what characters are doing even without subtitles

## Anti-Patterns (Stop and correct immediately upon seeing)

| Anti-Pattern | Correction |
|---|---|
| Starting production without a set spine → Every scene is right, but the whole film is scattered | Return to Step 1 |
| Thinking about camera positions while skipping staging | Return to Step 2, arrange people first |
| Treating the actor's beat as the narrative beat → Audience doesn't receive it | Externalize through staging/camera |
| Crossing the line | Add a neutral shot, or use a moving camera to cross the line |
| Abusing wide angles + front lighting to "get everything" | Use side lighting/back-side lighting to create layers |
| Expecting the editing suite to save the show | Solve it on set; editing is for enhancement only |
| Not watching the film in its entirety before the final cut | Watch at least 3 times in full before mixing, with intervals in between |
| Replacing actionable plans with theory | Theory is for choosing, not for shooting |
| Organizing a low-budget shoot like a blockbuster | Use resources to reverse-engineer shot counts and scene counts |

## Mapping to AI Short Dramas / Virtual Production

The methodology remains unchanged, only the execution means change. Three mappings:

1. **Textual Storyboard → Prompt Storyboard**: Textual storyboards are naturally suited as shot descriptions for AI generation—"which narrative beat this shot carries" directly determines what to write and what not to write in prompts.
2. **Line of Action and Triangle Principle → Consistency Anchors**: Spatial continuity is the easiest thing to break in AI generation. Limiting camera positions to the same side of the line of action is equivalent to locking character orientation and left-right relationships, significantly reducing "line-jumping" glitches.
3. **Editing is Enhancement → Determine Rhythm Before Generation**: AI assets are low-cost but have poor controllability. **Determine the editing rhythm before generating** (deciding the duration and movement magnitude of each shot), which saves several times the rework compared to finding the rhythm after generation.

## How to Use the Book Library

- **To read specific content of a book**: Check the "Status" column in `LIBRARY_STATUS.md` first.
  - `Extracted` = Text layer extracted, directly searchable
  - `Page Image` = PDF without text layer, restored to readable page images, read by sampling page numbers
  - `Encrypted/Not Extracted` = Unreadable, **must not cite its content from memory**
- **Scripts** (Usable even without a local PDF library or internet access):
  - `scripts/pdftxt.py` — Extracts PDF text layer using only standard libraries (includes object streams, ToUnicode CMap)
  - `scripts/ccitt.py` — Restores image pages to readable PNGs (CCITT G4 → TIFF technique)
  - Usage: `python scripts/pdftxt.py <in.pdf> <out.txt>`; `python scripts/ccitt.py <in.pdf> <outdir> [start_page] [end_page] [width]`
- **Citation Standards**: Main text anchors (FR-02, etc.) can be traced item by item in `audit/verified.md` and `audit/candidates/` (includes rejected items and reasons in `audit/rejected/`, and overall library interpretation in `audit/BOOK_OVERVIEW.md`). **Books without extracted text must not be falsely cited**.

## Boundaries (When not to use this skill)

- Purely theoretical questions ("What is Bazin's long take theory?") → Explain directly, no need to apply the workflow.
- If only copywriting/slogans are needed → Switch to Copywriting Skill.
- Regarding **shooting safety, labor laws, copyright, insurance, distribution contracts** → This library contains no such content; professional sources must be consulted separately. **Do not infer from this skill.**
- Documentaries / Experimental films / Non-narrative video → This skill is based on classical narrative feature film craft (Proferes explicitly limits this to the "classical sense") and can only be partially adapted.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
