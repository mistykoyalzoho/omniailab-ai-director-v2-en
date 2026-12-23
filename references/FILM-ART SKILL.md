---
name: omniailab-film-art
description: Film Art Knowledge Layer — a **judgment and sourcing layer** systematically distilled from works on the art of film, covering the full decision chain from script to finished film: the workflow from script reading to giving direction, script and narrative (spine / dramatic blocks / narrative beats / pivots), characters and casting, directing actors, audiovisual language (line of action and the triangle principle / visual phrasing / closed and open form / objective and subjective), mise-en-scène and camera placement, storyboards and shot lists, editing and montage criteria, six frameworks for sound design, the expressive meaning of lighting and cinematography, production design / costume / makeup, genre and references, production and on-set work, methods and mindset (including shot-by-shot film analysis), hands-on genre craft, and national schools and movements. It produces only **judgments, grounds and checklists**; prompt writing and execution standards all belong to the existing layers. It proactively gives judgments at three checkpoints—P0A / P1 / P4—and lays out key information for the creator according to the "signal → recommendation" table. Trigger phrases: how to shoot this scene, the scene is too flat, can't follow it, crossed the line, the plot is falling apart, who should play this, how to direct the actors, how to cut, where's the cut point, how to design the sound, how to light it, how to set the production design, what film is it like, how to shoot on a tight budget, shot-by-shot analysis, classic examples, what the books say.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Film Art Knowledge Layer (think it through right first, then start writing)

**This craft comes from a systematic distillation of film art and directing practice**: 15 capability domains, 39 capability cards that passed triple verification, 24 operational terms, and a library index of 118 works with item-by-item sourcing. It doesn't answer "how should this sentence be written," but **"should this be thought about this way."**

One-line mnemonic: **The prompt doctrine layer handles "how to write it"; this layer handles "what to think, why, and where the criteria are."**

## I. Its Place in This Skill (read this section first)

- **It is a read-only judgment layer / sourcing layer** and **does not count as a separate sub-skill** (there are always 4 sub-skills: ACTING / EMOTION / LIRA / CINEDANCE).
- **It produces only three kinds of things**: **judgments** (script-reading conclusions, which side of the line of action to stay on, what the genre contract is, whether to cut here, how to work backward from resources), **grounds** (book and capability-card anchors, traceable item by item), and **checklists** (release-grade checklists, anti-pattern correction tables, minimum deliverables).
- **Execution standards all belong to the existing layers**: the 16-section prompt block order and the eleven iron rules, asset naming and gates, position coordinates and cross-shot protocols, camera and lighting tiers, the optics decision tree, model standards, the five editing stages—**all still defer to the existing layers and P1 / P4 / P5 / P6**; when this layer conflicts with an existing layer, **the existing layer prevails**.
- **It doesn't write prompts, define assets, or rewrite scenes**: when it diagnoses "the structure should change," it gives only the judgment and a three-level fix; **any rewrite is the creator's call** (same discipline as SCENE-ENGINE).
- **When to use it**: see the four trigger points in Section III; the creator can also call on it by name at any time—"Walk me through this scene using the Film Art Knowledge Layer."

## II. Division of Labor with the Existing Layers (one table showing who has the final say)

| Knowledge-base capability domain | What it answers | Which of our layers it connects to | Who has the final say |
|---|---|---|---|
| 0 Script reading to giving direction | What to do first with a script, how to translate judgments into something actors can execute, how to dispatch to each domain | SCENE-ENGINE (diagnosis) → ACTING (giving direction) | Judgments belong to this layer; **scene changes are the creator's call** |
| 1 Script and narrative | What this story is about, line (structure) and point (theme), dramatic blocks and pivots | SCENE-ENGINE, `story_bible.md`, P0A | Structural audit standards defer to SCENE-ENGINE |
| 2 Characters and casting | Who he is, what he wants, who plays him, how to write dialogue with punch | ACTING, `character_assets.md` | Performance profiles and character assets defer to ACTING / ASSET-SYSTEM |
| 3 Directing actors | How to give actors direction (give verbs plus adverbs, not emotions) | ACTING, EMOTION | Prompt writing defers to ACTING / EMOTION |
| 4 Audiovisual language | Line of action and the triangle principle, visual phrasing, closed and open form, objective and subjective | OPTICS, CAMERA-LIGHT, BLOCKING | Selection and coordinates defer to existing layers; **line of action and line-crossing judgments defer to this layer** |
| 5 Mise-en-scène | Where people walk, **why they walk that way**, where the camera goes | BLOCKING | Coordinates and cross-shot consistency defer to BLOCKING; **staging motivation and design defer to this layer** |
| 6 Storyboards and shot lists | How to turn the design into an executable list | `storyboard.md`, FEATURE-PRODUCTION | Shot-list format and cards defer to existing layers; this layer adds written storyboards and coverage |
| 7 Editing and montage | Where to cut, why to cut, when to stop | `omniailab_production.md` Sections 9–11 | Operational workflow defers to existing layers; **cut-point criteria and stopping criteria defer to this layer** |
| 8 Sound | What's heard, when sound comes in, how to use silence | Sound bible (P1), ASSET-SYSTEM, MUSIC-SCENE | Sound assets and locking defer to existing layers; **the six sound-design frameworks defer to this layer** |
| 9 Lighting and cinematography | What the light says, how to externalize theme and the character's situation | CAMERA-LIGHT, OPTICS | Lighting setup selection defers to CAMERA-LIGHT; **the expressive meaning of light defers to this layer** |
| 10 Production design, costume, makeup | What it looks like, what the colors say, what the set dressing says | ASSET-SYSTEM, STYLE | Asset building defers to existing layers; **look and color design defer to this layer** (previously almost blank on our side) |
| 11 Genre and references | What the audience expects, where the benchmark is, how to pull a reference film list | AESTHETICS, DIRECTOR-VISION, PROMO | Aesthetic recipes and director presets defer to existing layers; **the genre contract and the shot-level reference list method defer to this layer** |
| 12 Production and on-set | How to make it within resources, where the limits of directorial authority lie | FEATURE-PRODUCTION | Feature-film procedures defer to existing layers; **working backward from resources and authority boundaries defer to this layer** |
| 13 Methods and mindset | How masters make decisions, how to do film analysis to build your own toolkit | DIRECTOR-VISION | Style mechanisms and presets defer to existing layers; **film analysis method and working mindset defer to this layer** |
| 14 Genre craft | **Specifically** how to shoot wuxia / horror / romance | COMBAT, PROMO | Action choreography defers to COMBAT; **genre storytelling craft (information control / emotional subtraction / conventions and anti-genre) defers to this layer** |
| 15 National cinemas and schools | How to borrow techniques from various countries and directors, how to turn constraints into style | DIRECTOR-VISION, STYLE | Style mechanisms defer to existing layers; **borrowing from schools and turning constraints into style defer to this layer** |

> **One-line division of labor**: The existing layers are **the workshop** (how to build it); this layer is **the blueprints and the old rules** (what to build, why, and where the criteria are). The workshop doesn't touch the blueprints, and the blueprints don't do the workshop's job.

## III. How to Use It in Conversation (four trigger points + one signal table + one script)

### 3.1 Four trigger points (give proactively when reached; don't wait for the user to ask)

| Timing | What to give proactively | Why here |
|---|---|---|
| **After P0A script analysis** | One sentence stating the **spine** (the film's main action) + the location of the film's **pivot** + the approximate number of **dramatic blocks / narrative beats** per scene | "Rolling camera without a set spine → every scene is right, the whole film falls apart" is the number-one failure mode; the earlier it's set, the more you save |
| **When setting creative benchmarks in P1** | One sentence of **genre contract** (what kind of film this is, for whom, and what the audience expects to see) + the genre's visual benchmark and reference-list direction | Genre is an expectation contract with the audience; **set the contract first, then the visuals** |
| **Before P4 storyboarding** | The location and treatment of this scene's **pivot** + **line-of-action side / triangle camera setup** constraints + shot-by-shot "which narrative beat it carries" | Finding a missing beat at storyboarding costs 1; on set it costs 100 |
| **After P5 prompt output (optional check)** | Run through the "release-grade checklist," **reporting only items that fall short, one by one** | Check only, don't change the writing—writing belongs to the existing layers |

**Bracketing usage (recommended)**: Judgments are given up front at P0A / P1 / P4 → existing layers execute as usual → P5 closes out with the checklist. **Don't keep interjecting during the writing process**—that interrupts the existing layers' compilation.

### 3.2 Signal table (user says this → give this first)

| What the user says (typical triggers) | What to give first | Read in the knowledge base |
|---|---|---|
| "How do I shoot this script/story," "the scenes are too flat," "the whole film falls apart" | Spine in one sentence + pivot location for each scene + how to divide dramatic blocks | `01-story-and-script.md` → `05-staging-and-camera.md` |
| "How do I stage this scene," "where do the people walk, where does the camera go," "we crossed the line" | Blocking motivation + line-of-action side + line-crossing compensation plan | `05` → `04` |
| "Help me write a storyboard / shot list / storyboard frames," "how to design AI-generated shots" | Written storyboard (one sentence per shot + which narrative beat it carries) + list of missing beats / redundant shots | `06` → `05` |
| "How do I shoot these two people talking," "multi-person dialogue isn't reading clearly" | Line of action and the triangle principle + camera placement | `04` |
| "Who should play this," "the actor can't deliver," "how do I direct the actors" | Casting criteria + the "give verbs plus adverbs" way of giving direction | `02` → `03` |
| "How do I cut," "where's the cut point," "the pacing drags" | Psychological-time criteria + rough-cut order by narrative beat + stopping point | `07` |
| "How do I design the sound," "the dialogue is too dry," "can't fix it in post" | Auditory hierarchy + three sound-image positions + whether to leave silence + sound bridges | `08` |
| "How do I light it," "the image is flat," "what lens to use" | What the light is stating + avoid front light in wide shots + where depth comes from | `09` → `04` |
| "How do I set the production design / costumes / colors" | Setting as a device + costume as character + color as a statement | `10` |
| "What genre is this," "what film is it like," "find references" | Genre contract + shot-level reference film list (not feeling-level) | `11` |
| "How to shoot on a tight budget," "how many days to shoot it," "how to organize the set" | Working backward from resources (derive shot count and scene count from resources) | `12` |
| "How do the masters think," "help me analyze a film" | Four masters' principles of judgment + shot-by-shot film analysis | `13` |
| "How do I make this fight hit harder," "how do I make horror scary," "how do I shoot a love scene without it being cloying" | The three elements of action and the three-move theory / suspense gives information, fear withholds it / subtraction in romance | `14` |
| "I want the feel of a certain country / a certain director" | School characteristics → **borrowable techniques** (constraints into style) | `15` |
| "How do the books / classic films handle this," "what books are in the library" | Capability-card anchors + classic case studies + bibliography (`BOOKS.md`; use `books.json` to look up a single book) | `INDEX.md`, `audit/` |

**For cross-domain conflicts**: always go back to **Domain 1**—if the spine and pivot aren't set, everything after is spinning wheels.

### 3.3 Copy-ready script (deliver the judgment; don't dump a reading list)

```text
[My judgment] The main action of this script is ___; the heaviest turn in the whole film is in the ___ scene.
[Grounds] Each scene can be divided into ___ dramatic blocks; scene ___ is missing a beat that drives things forward—if this isn't fixed, the audience will lose their bearings here.
[Recommendation] First fix the pivot treatment of this scene (three directions: ___ / ___ / ___), then move on to staging.
[Should I] ① Stop at the diagnosis ② Also provide staging and camera placement ③ Pull a classic film of the same genre and compare techniques.
```

**Three disciplines**:

1. **Judgment first, then grounds, then options**—don't open by dumping bibliographies and jargon.
2. **State the cost**: changing the spine means things already confirmed will need rework; the scope must be stated explicitly.
3. **Diagnose only, don't rewrite scenes**: any changes to plot, characters or dialogue are the creator's call (same as SCENE-ENGINE).

## IV. Embrace the Classics, Welcome Innovation (make the classics your own)

The value of a classic isn't in "looking like it," but in **why it was handled that way**. Copying images yields nothing; copying mechanisms can grow something new.

### 4.1 Three tiers of borrowing (from safest to boldest)

| Tier | What to borrow | How to do it | Risk |
|---|---|---|---|
| **Same-domain borrowing** | The genre's **conventions** | First deliver the conventions in full, then pick **one place** to break them (anti-genre presupposes that the genre holds) | Lowest; without breaking anything it's solid journeyman work |
| **Cross-domain borrowing** | Move a device from one domain into another | E.g., use sound's **sound bridge** for transitions / use composition's **line of action** for ensemble staging / use editing's **psychological time** for rhythm within a single shot | Medium; you need to explain why it's being moved |
| **Cross-media / cross-national borrowing** | School characteristics and the aesthetics of constraint | Treat "national aesthetics" as a **parameter**, not decoration; treat "no money, no time" as a source of style (constraints into style) | Highest; easily becomes pastiche |

### 4.2 The discipline of fusion (to prevent "a mishmash that's neither one thing nor another")

- **Cross only one layer at a time**: crossing two or more layers at once leaves the creator unable to tell which decision made the difference.
- **Primary and secondary must be designated**: which leads, which follows, which dimension is borrowed—same source as DIRECTOR-VISION's "blending rules" (lead director + borrow 1–2 dimensions).
- **Mutually contradicting approaches must not be mixed in the same shot**: if two mechanisms negate each other in their counterexamples, mixing them in the same shot will inevitably contradict itself (following DIRECTOR-VISION's counterexample discipline).
- **It only counts as fusion if you can state the reason**: after crossing, you must be able to explain in one sentence "why it was borrowed this way"; if you can't, it's decoration—cut it.

### 4.3 The limits on breaking the rules

1. **Deliver the conventions in full first**—the audience has to understand before there's any talk of surprise.
2. **Breaking must serve a narrative beat**—not new for the sake of new.
3. **Break only one or two places in the whole film**—break too many and there's no baseline; the audience will just find it messy.
4. **"Hard breaks" such as crossing the line, jumping the axis and disjunctive editing require compensation**—see `04` / `05` for compensation plans.

### 4.4 Three mappings for fusing with AI generation

The methodology stays the same; only the means of execution changes—**written storyboard → prompt storyboard** (which narrative beat a shot carries directly determines what the prompt says and doesn't say), **line of action and the triangle principle → consistency anchors** (restricting camera positions to the same side of the line of action is equivalent to locking characters' facing directions and left-right relationships, significantly reducing "axis-jump" continuity errors), **editing is enhancement → set the rhythm before generating** (setting the rhythm first and then generating saves several times the rework compared with finding the rhythm after generation). See the "Migrating to AI short dramas / virtual production" section of `film-art/master-outline.md` for the full statement of all three.

## V. Directory Navigation (`film-art/`)

### 5.1 Master outline and indexes

| File | Purpose |
|---|---|
| `film-art/master-outline.md` | **Read this first**: three iron rules of workflow, 15-domain capability map, triage table, six-step main workflow and stopping points, minimum deliverables, release-grade checklist, anti-pattern correction table, how to use the library, and the red lines on what can't be cited |
| `film-art/INDEX.md` | Master index of capability cards: 39 cards grouped by domain, keyword quick lookup, recommended learning order, cross-domain iron rules, **cross-links between capability domains (dependency / contrast / combination)** |
| `film-art/GLOSSARY.md` | Glossary: spine / dramatic block / narrative beat / acting beat / pivot / line of action / triangle principle / visual phrasing / closed and open form, etc. |
| `film-art/DIGEST.md` | Long-form digest of the director's craft: organized in the order a director actually works; each section covers "what problem it solves, how to judge, where the criteria are" |

### 5.2 Fifteen capability domains

| File | Domain | What it covers |
|---|---|---|
| `film-art/00-playbook-read-and-direct.md` | Script reading to giving direction | What to do first with a script, translating judgments into something actors can execute, dispatching to each domain |
| `film-art/01-story-and-script.md` | Script and narrative | Line and point, goal–obstacle–turn, dramatic blocks, narrative beat vs. acting beat, three acts, setup and payoff |
| `film-art/02-characters-and-casting.md` | Characters and casting | Character objectives, four rules of dialogue, speech states, contrast with appearance, ensemble specimens, through-action |
| `film-art/03-acting-direction.md` | Directing actors | Give verbs plus adverbs, not emotions; given circumstances plus action; subtext; cast for who the actor is; bring ensemble scenes into range |
| `film-art/04-visual-language.md` | Audiovisual language | Line of action and the triangle principle, shot size and angle, point of view, depth of field and focus, compositional geometry, closed and open form |
| `film-art/05-staging-and-camera.md` | Mise-en-scène and camera placement | People before camera, three kinds of arrangement, blocking motivation, depth layering, grouping in ensemble scenes, dead space |
| `film-art/06-storyboard-and-shotlist.md` | Storyboards and shot lists | The three convergences from written storyboard to storyboard frames to shot list; coverage is the editor's fallback |
| `film-art/07-editing-and-montage.md` | Editing and montage | Enhancement not rescue, psychological time, rough cut by narrative beat, consistent rhythm, juxtaposition creating a third meaning, knowing when to stop |
| `film-art/08-sound.md` | Sound | Auditory hierarchy, synchronous / counterpoint / separation, listening point of view, silence, sound leading the image and sound bridges, music in and out |
| `film-art/09-lighting-and-camera.md` | Lighting and cinematography | Avoid front light in wide shots, lighting externalizes theme, light states the situation, depth of field is a narrative attitude, technique serves the concept |
| `film-art/10-production-design.md` | Production design, costume, makeup | Setting as a device, costume as character, color as a statement, the two extremes of makeup, set dressing as information |
| `film-art/11-genre-and-references.md` | Genre and references | Genre is a contract, set the release context first, shot-level reference film lists, genre sets the visual benchmark |
| `film-art/12-production-and-onset.md` | Production and on-set | Working backward from resources, low-budget trade-offs, authority boundaries, matching roles to tasks, call sheets |
| `film-art/13-master-methods-and-mindset.md` | Methods and mindset | Four masters' methods, four principles of judgment, **shot-by-shot film analysis**, the right way to use theory |
| `film-art/14-genre-craft.md` | Genre craft | The three elements of action and the three-move theory, dynamism comes from the camera, suspense gives information and fear withholds it, subtraction in romance, conventions and anti-genre |
| `film-art/15-national-style.md` | National cinemas and schools | Personality made into unified constraints, constraints into style, the ethics of camera placement, time pressure, style serves the narrator |

### 5.3 Library and sourcing

| File | Purpose |
|---|---|
| `film-art/BOOKS.md` | Bibliography: included and known-but-not-included titles, how to look up a single book, maintenance steps after adding books |
| `film-art/LIBRARY_STATUS.md` | Text-extraction reliability: per-book status; **only books with "extracted" or "page images" status may be cited** |
| `film-art/books.json` | Machine-queryable bibliography index (use with the lookup method in `BOOKS.md`) |
| `film-art/audit/` | Item-by-item sourcing: `verified.md` (triple-verification results), `BOOK_OVERVIEW.md` (overall interpretation of the library), `candidates/` (original-sentence sources for FR / PR / CA / CX and term cards), `rejected/` (rejected items and reasons) |

> **Citation discipline (hard rule)**: Only books with `extracted` / `extracted (partial)` / `page images` status may be cited; books with `not extracted` / `encrypted, not extracted` status **may appear only in the bibliography; citing their content from memory is prohibited**. Citations must give "book title + chapter / page clue"; page numbers must come from actually extracted content and **must not be estimated**.

## VI. Boundaries (when not to use it)

- **Purely theoretical questions** ("What is Bazin's long-take theory?") → explain directly; no need to apply the workflow.
- **Only copy / taglines wanted** → switch to the copywriting standard; this layer doesn't write copy.
- **Set safety, labor law, copyright, insurance, distribution contracts** → not covered in the library; find separate professional grounds and **do not infer from this layer**.
- **It doesn't replace the existing layers**: prompt writing, assets, position coordinates, camera tiers and model standards all go back to the existing layers.
- **Documentary / experimental / non-narrative film** → this layer is built on classical narrative feature craft and can only be partially borrowed; documentary projects go through `DOCUMENTARY SKILL.md`.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
