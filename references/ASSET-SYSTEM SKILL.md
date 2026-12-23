---
name: omniailab-asset-system
description: Asset system layer — paired "text + image" assets, @char_ / @loc_ / @prop_ / @staging_ naming conventions, new state = new asset, and voice locking.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Asset System (Paired Assets · Naming Conventions · State Management · Voice Lock)

This layer tackles the biggest hidden cost of AI filmmaking: **the same character becomes a different person from shot to shot, and the same room becomes another room once the camera moves**. There is only one solution — **assets first**.

## Position and Boundaries in This Pipeline

- **Governs only the "structure and naming" of assets**, not how images are generated. Model routing for image generation belongs to `LIRA SKILL.md`, art style to `STYLE SKILL.md`, and aesthetic recipes to `AESTHETICS SKILL.md`.
- **Governs only the "identity and state" of assets**, not performance. A character's motivation, tactics and emotion belong to `ACTING SKILL.md` / `EMOTION SKILL.md`.
- **Not counted as a separate sub-skill**; it is a specification layer running through P1–P5.

## When to Call · How to Call

| Timing | How to use |
|---|---|
| **P1 Drafting** | Use "6. Asset Pre-Gate" to list the master asset sheet first (characters / locations / props / voices) and settle naming prefixes and the project code |
| **P2 Character assets** | Build paired assets per "1" and character sheets with the two-pass method per "4"; one independent asset per state |
| **P2 Key props / P3 Location assets** | Name per "2"; different lighting states of the same space and different forms of the same prop are each named independently |
| **P4 / P5 Referencing assets** | Prompts reference only asset tags that **already exist, are named and are locked**; reference order follows Block 2 of `PROMPT-DOCTRINE SKILL.md` |
| **P5 Voice** | Per "5", write each principal character's voice as a lock block and paste it verbatim into every shot |

## 1. Asset = Text + Image

**An asset is a pair: a text descriptor + a reference image.**

- **Text descriptor**: goes verbatim into every prompt that uses it, **not even a synonym swapped**.
- **Reference image**: the pixel baseline the model anchors to.
- Only together can they keep a lead the same person across dozens of shots and a room the same room after the camera moves.

**Corollary**: the "text descriptors" for characters/locations/props must be finalized and frozen in P2/P3; P4/P5 only reference them, never rewrite them.

- **Naming discipline**: once an element becomes an asset, **every subsequent prompt may refer to it only by its unique `@tag`** — never "that man", "that door", "that key". Prose references make the model treat it as something new and reinvent it.
- **Sense of scale**: a two-minute short set almost entirely in one interior with no more than three people will still grow an asset sheet of **about thirty tags** (two or three principal characters and an elder, a door, a bouquet, keys, a handbag, a shopping bag, a hallway, a stairwell, a kitchen, a night skyline, plus **a whole rack of staging diagrams**). Don't assume only big productions need assets — **the shorter the film and the denser the shots, the more you need them**.
- **Silhouette lock**: if a character doesn't show their face for half the film (e.g. a "night intruder" who must be recognizable from behind), **their text descriptor must hard-code the silhouette** (the direction of the clothing's stripes, the shirt color, the single piece of metal on them). When the face is unavailable, the outline is the identity.
- **Label reference roles; forbid inheritance from location references**: when feeding assets into a prompt, **state each one's role explicitly** ("@someone as character reference", "@somewhere as location reference") — otherwise the model decides for itself, and decides wrong: **copying the composition instead of the face, or the face instead of the palette**. **Location references must explicitly forbid inheritance**: "not used as a starting frame; do not inherit composition, angle or grade; take only space and texture."
- **Each tag appears only once, in the "enable references" section.** Repeating a tag at the end of a prompt is the most common reason a **generation refuses to start**.
- **The reference budget per generation is 9 images / 3 videos / 3 audio clips.** This budget **determines how many named heroes fit in one shot** — work backward from it when breaking down shots.
- **A descriptor is a constant, not a draft.** Use it when building the asset, use it in prompts, use it when uploading to the platform canvas — **the same text, consistent in all three places**.

## 2. Naming Conventions (One Name per Person, One Name per Thing)

**The whole project (people, locations, props, staging diagrams) uses one tag convention. Each element has only one name.**

| Prefix | Use | Example |
|---|---|---|
| `@char_` | Character | `@char_code_charactername` |
| `@loc_` | Location / location master plate | `@loc_code_locationname_scene_version` |
| `@prop_` | Key prop | `@prop_code_propname` |
| `@staging_` | Staging diagram (see `BLOCKING SKILL.md`) | `@staging_code_scene_version` |

- Include **scene and version** in names (`_s01_v1`), increment the version on reshoots (`_v2`, `_v3`), and **each shot references only the currently valid version** — otherwise you get "ghost staging / ghost assets".
- The consequence of skipping this convention is predictable: once the project grows, duplicate assets sprout, the same window lives under three names, and nobody knows which reference is the real one.

## 3. New State = New Asset, Never Overwrite

**Every new state of a character/location/prop gets a new asset and a new name.**

- The same person: him in the restaurant is asset A, him on the rooftop is asset B, him after being wounded is asset C.
- The same window: seen from inside is one asset, seen from the street is another.
- The same prop: intact, broken and hand-held are each independent.

**The wrong way**: overwriting an old asset with the new state. It strips every earlier shot of its reference — effectively redoing the whole film.

**State assets for continuity (a high-frequency use)**: when the state the story requires doesn't match the existing asset — the window is open in the story but closed in the asset — **the model trusts the reference image, not the story**, so the window will "close by itself" in the next shot. The fix isn't to negotiate with the model, but to **create a separate "window open" asset**. These "state assets" are the least effortful cure for continuity errors.

**There is only one way to make a variant**: **take the original sheet and change only what changes** (a costume swap, a wound, soaked fabric), keeping everything else **unchanged** — **make a small edit to the original sheet in an image editor, then use a mask to manually paste that small change back onto the original**. This is how skin texture survives, because **an image never goes through the model a second time as a whole**: each extra pass loses a layer of texture and drifts the color a bit; **after two passes the face turns symmetrical, plastic and lifeless — and that dead texture will later hurt the performance in the video.**

## 4. The Two-Pass Character Sheet

Characters are made with **two models, in two passes**:

Characters are made with **two models, in two passes**, finally composited into **one three-panel character sheet**:

1. **First pass: lock identity.** Always generate the **close-up** first — let the model capture the face at maximum detail. This close-up is the **validation baseline for all of that character's other assets**.
2. **Second pass: lock the look.** Generate **full-body images** (front and back), with the costume (cut, material, silhouette) aligned to the locked face.
3. **Composite the three-panel sheet**: front full-body · back full-body · **extreme close-up** — three panels in one image, with the prompt stating outright "**the same person, consistent across all three panels**".
4. **Remove the heads from the two full-body panels.** That small, soft face in the wide figure is **exactly the face the model will copy into wide shots**; remove the head and the face has only one source — the extreme close-up. **It holds up far better.**
5. **Shoot the close-up in three-quarter view** (face turned slightly, not head-on) — one image gives both a frontal and a profile angle, so the model has a more complete grasp of what this person looks like.
6. **Make two versions of the close-up: smiling and not smiling.** Otherwise, the first time the character smiles the model will **invent its own teeth and jaw behavior**, and that smile will be someone else's mouth. **Every speaking character is worth doing.**
7. State differences (dust, sweat, wounds, a hood) are **composited point by point with masks**, never touching the master plate. **The original close-up master is kept as is and never goes through any model again.**

**Choosing a face: go for "most believable", not "most beautiful".** A "pretty but fake" face will expose its fakeness later in the video stage — **by then it's too late**. **And always check the eyes**: even dark eyes need a tiny reflection in the pupil (a catchlight); **without it the face is dead, and no video model can act a dead face.**

**Making the sheet "boring" is deliberate**: neutral gray background, flat light, real skin with visible pores, **no retouching**. **The cinematic look doesn't live in the character sheet** — it lives in the location plates and the video prompts. **Bake film grain and cinema lenses into the character sheet, and the character will carry that look into every scene and stop reacting to new light.**

**Four prohibitions for the sheet** (all learned the hard way):

- **Avoid the word "studio"** — the model will literally draw studio light stands and fixtures into the frame, and **bake studio lighting into every subsequent video generation**. Rewrite it as "**no studio, no equipment, no walls**".
- **"Overhead key light" will draw the lamp itself.**
- **Rim light (edge light) is also banned** — a sheet with a beautiful rim light **will drag that light into every scene**, and the character will no longer react to real light.
- **Keep hands empty of props**: **every object is its own asset** — **a prop that grew out of a character sheet can never be put down, thrown or taken away by someone else.**

## 4·B. Six Disciplines for Location Plates

1. **Shoot in three-quarter view, not head-on.** A head-on "pretty photo" becomes **a flat wallpaper** in a wide shot: the model can't read volume, **and on every side beyond the frame it will invent new environment on its own**. Three-quarter gives the model depth, lets it place heroes correctly, and **yields almost a full circle of camera positions from one plate**.
2. **Leave an anchor in every location** — a pillar, a lamp, a sofa, a crooked chair — **and tie the blocking to it**. "The hero is by the lamp, facing the door" works; "the hero is in the room" is a lottery.
3. **Keep one lighting logic**: one light source, one shadow direction, **never two suns** — otherwise every new angle reinvents the lighting.
4. **No people and no weapons in the plate.**
5. **Fight the rendered look with the language of real surfaces**: rust, cracks, tape, fingerprints, oil stains, water marks.
6. **There are two ways to get a reverse shot**:
   - **Route 1**: paint another corner of the same room in an image editor, **matching the original's soft focus**.
   - **Route 2 (cheaper)**: generate a video of the **empty location**, with the camera **slowly moving through** the space — the model will draw the room's other sides **consistently with your plate**. **Grab a frame of the side you need**, bring it into the image editor, and have it **enhance texture and light**. **One image buys a whole location kit.**

**A dialogue location needs this kit** (three-quarter, front, reverse + one background plate per hero present); **a transitional location needs only one angle.**

## 4·C. Master Character Reference for the Animation Line: the 360° Turnaround Video

**A static character sheet can't hold cross-generation consistency** — it gives a few discrete angles, and once the model is asked to reproduce the character in motion, with expressions or while speaking, it starts to drift. **For animation and mixed-media projects, prefer a 360° turnaround video as the master character reference.** (For the full standard and when to call it, see Section 4 of `references/ANIMATION SKILL.md`.)

| Segment | Content | Purpose |
|---|---|---|
| Turnaround segment | A complete, slow 360° turn, neutral expression, relaxed stance | Locks silhouette, proportions and costume details on all four sides |
| Expression segment | The key expressions this film needs, in sequence (smiling / not smiling / surprised / displeased) | Prevents "using someone else's mouth the first time they smile" |
| Voice segment | Speaks one line from this film | Aligns with the voice lock in Section 5, serving as reference for timbre and lip shapes |

- It is still a **form** of `@char_` asset; the naming rules and "new state = new asset" **apply as usual**;
- The static three-panel character sheet **must still be built** (for identity freezing and quick comparison); the two don't conflict;
- **References must be complete**: on the animation line, a character missing from the references will be **invented out of thin air** by the model (observed: the vehicle in the reference was empty, and the model stuffed random passengers into the car). Every recurring character who should appear must be clearly represented in the input;
- **Moving assets (including characters) on the animation line must pass a video test** before they may appear on screen: **test with video**, under the same lighting and lens conditions as the final film, **together with their location and the assets that will share the frame**.

## 5. Voice Lock (VOICE LOCK) and Redubbing

**A voice is a "written condition", not a feeling.**

- Write a voice lock block for each principal character, fixing four things: **register, timbre, tempo and rhythm, and manner**.
- The block is **finalized once, saved, and then pasted verbatim into every generation, not even a synonym swapped** — changing words causes drift.
- **The right way to keep the same voice across shots**: when the same voice must stay consistent across shots weeks apart, don't fight the model. Instead, go **picture first**: generate the picture, then do a **dedicated redub with a single voice reference** — touching only the audio, leaving the picture untouched, matching frame by frame to the lip movements already on screen.
- The voice lock block is locked in P1 together with the film's sound bible, and is a P1 asset.
- **Write an accent as a condition, not a label**: the accent belongs to the voice block, written as **"a category + one or two phonetic markers"** (e.g. "South London street accent — dropped h, glottal t, -ing becomes -in'"). **Spell it out in the dialogue at key points.** One accent per character, never drifting.
- **One clip holds only one speaker and one short line.** Longer dialogue is written as **separate clips**, with the reply in the next one.
- **Write the mix**: voice clean and close-miked; ambience beneath it; **duck the ambience when someone speaks**.
- **Give pronunciation for rare names**, or the model will mispronounce them.

## 6. Asset Pre-Gate

**No shot may be generated until every asset it involves (characters, locations, props, voices) "exists, is named and is locked".**

This gate is checked shot by shot in P4 and rechecked shot by shot in P5:

- Does every character in this shot have a corresponding, locked-version `@char_` asset?
- Does the location have a `@loc_` asset matching **this shot's lighting state**?
- Do the props exist in the correct form (intact / broken / hand-held)?
- Does every speaking character have a locked voice block?
- Has any asset had its descriptor "rewritten on the fly" to make this shot work? (If so → stop and go back to P2/P3 to add the asset)

## 7. Pre-Delivery QC Checklist

1. Does the project's master asset sheet map **one-to-one** to the tags used in prompts, with no orphan tags and no duplicate names?
2. Does every character asset have the two passes "close-up identity anchor + full-body look", with the master plate never regenerated?
3. Is every new state an independent asset rather than an overwrite?
4. Do all references carry a **valid version number**, with each shot referencing only one version?
5. Does every speaking character have a locked voice block, with the **original text** pasted into each shot?
6. Is there any case where "an asset required by a shot has not yet been built"?

- [ ] Animation / mixed-media projects: does each character have a **360° turnaround video** master reference (turnaround + expression + voice segments)? Have all moving assets passed a **video test** (tested with video, under the same conditions as the final film, together with their location and the assets sharing the frame)?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
