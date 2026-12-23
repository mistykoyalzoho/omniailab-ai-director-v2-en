---
name: omniailab-director-vision
description: Director Vision layer: turns "a certain director's style" from a pile of adjectives into a mechanism you can reason with. Covers six-dimension reasoning, loading and blending rules, the director declaration, and how to add new directors.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Director Vision Layer (Director-Style Reasoning · Loading · Blending · Locking)

**Core insight**: choosing a director **is not applying a visual skin**. It means **loading the underlying mechanisms by which they handle space, camera position, light and shadow, time, and subtext**.
"Cyberpunk feel", "cinematic", and "premium grey" are adjectives, and **adjectives are not executable**. A director's mechanism is **a series of trade-offs that can be written into a prompt**:
how the lens set is assembled, how high the camera sits, which movements are allowed, the lighting ratio, the average shot length, when sound comes in. **These are the things that can actually be shot.**

> **Source and scope**: this layer adopts the **organizing method** of an open-source library of director styles: **one module per director, a uniform structure, a "Counter-examples" section spelling out the mechanical differences from neighbouring directors, and a machine-readable parameter block**.
> **Only the method and structure are taken, not the text.** Everything has been rewritten from scratch, all hardware brands and models removed, and everything expressed in the language of results. Attribution is recorded only in internal memory.

> **Relationship to the Film Art knowledge layer**: this layer turns "a given director" into a **mechanism you can reason with** and locks it for the whole film. **Working methods and mindset** (the judgment principles of four masters, the **shot-level breakdown method** of logging shot size, camera position, composition and duration shot by shot to build a personal visual library you can call on, and the correct use of theory) come from `FILM-ART SKILL.md`; see `film-art/13-master-methods-and-mindset.md`. **This layer governs style mechanisms and blending rules; the Film Art layer governs breakdown methods and mindset.** The "Counter-examples" discipline of both layers shares one origin (**directors who are each other's counter-examples must not be mixed in the same shot**). **For the three tiers of borrowing and the discipline of cross-layer fusion, see Section 4 of the Film Art layer.**

## Position and Boundaries in This Pipeline

- **Who decides "how to shoot"**: this layer decides **the cinematography and audiovisual trade-offs for the whole film** (lens set, camera grammar, lighting ratio, editing rhythm, sound strategy, performance register).
- **Who decides "what to shoot"**: script, characters, and emotion belong to `SCENE-ENGINE` (structure), `ACTING`/`EMOTION` (performance and emotion), and `BLOCKING` (staging).
- **Division of labour with neighbouring layers** (no overreach):

| Layer | What it governs | This layer's relationship to it |
|---|---|---|
| `STYLE SKILL.md` | Art-style dictionary (D/P/C/R/S vocabulary): the **surface texture** of the image | This layer governs **framing and trade-off mechanisms**; the two can stack, and in a conflict **art style yields to the director's mechanism** (e.g. if the director wants "clear, clean air", do not pick a grain-and-haze art style) |
| `AESTHETICS SKILL.md` | Film-level aesthetic recipes (A01–A07) | Both operate at "film level". **The director preset takes priority**; if both apply, first write the director's frozen dimensions into the declaration, then take **only the non-conflicting parts** of the recipe (e.g. colour strategy) |
| `OPTICS SKILL.md` | Field-of-view anchors, no drift across shots | Director presets **reference** its anchors and do not redefine them |
| `CAMERA-LIGHT SKILL.md` | Five-dimensional camera coordinates + 33 lighting setups | **The director preset is its upstream constraint**: the director first freezes the "lens character tier and lighting system", then that layer picks concrete values shot by shot |
| `BLOCKING`/`ACTING`/`EMOTION`/`CINEDANCE`/`COMBAT` | Staging, performance, emotion, movement, fight choreography | This layer only supplies **tiers and rules** (e.g. "camera 3 metres from the face, no pushing in"); the actual content still comes from each layer |
| `PROMPT-DOCTRINE SKILL.md` | 16-block order and eleven iron rules | Director preset parameters **land in Block 8 / Block 9 / Block 13 / Block 16**; the iron rules cannot be overridden by director style (see its Section 11) |
| `DOCUMENTARY`/`ANIMATION`/`PROMO` | Three specialist tracks | **Specialist tracks take priority over this layer**: the hard rules of documentary, animation, and promo cannot be overridden by director style |

- **Not counted as a separate sub-skill**; it is a standards layer plugged in by stage.

## When to Call It · How to Call It

| When | How to use it |
|---|---|
| **After Step 0, before P0A** | **Choose the director first** (alongside choosing the format). The director sets the baseline for the whole film, **the earlier the better**; if the user doesn't change it, keep it and don't keep asking |
| **No director named** | Offer **2–3 candidates** from the **recommendation table** in `examples/director-presets/README.md` (each with one line of reasoning and one visible result) and let the creator choose; you can also recommend directly by "genre" (see that table) |
| **One director named** | Load only the single file `examples/director-presets/<NN>_<name>.md`; **do not read several at once** |
| **Several directors named** | Follow the **blending rules** in Section 5: set a lead director + borrowed dimensions, and produce a "Director Declaration" |
| **P1 Creative Baseline** | Write the "Director Declaration" into the "Whole-Film Style Lock"; from then on the whole film follows it |
| **P4 Storyboard and First Frames** | Read the declaration shot by shot: **frozen dimensions never change**; variable dimensions take concrete values from `CAMERA-LIGHT` |
| **P5 Video Prompts** | Parameters land in Block 8 (optical result) / Block 9 (camera position) / Block 13 (light) / Block 16 (positive lock) |
| **P6 Editing and Sound** | Execute the declared **editing rhythm and sound strategy** (average shot length, cut placement, when the music enters) |

## 1. The Six-Dimension Reasoning Mechanism (One Director = Six Sets of Trade-offs)

When reading a director, read only these six dimensions. **Every dimension must land on "something that can be written into a prompt"**; anything that can't be written down doesn't count as a mechanism.

| Dimension | What to ask | What it outputs |
|---|---|---|
| **① Narrative subtext** | What drives their stories? What is the audience asked to do (empathize / analyse / wait / deduce)? | Structural rules (when the goal is made clear, where the twist lands, what the ending gives) |
| **② Space and staging** | Where are characters placed in space? Who is higher, who lower, who is in frame and who out? | Staging rules (three layers of depth / pressed into architecture / shrunk to a given percentage of the frame) |
| **③ Camera and optics** | Camera height, distance, angle, permitted and forbidden movement? How is the lens set assembled? | Values and prohibitions for Block 9 + Block 8 |
| **④ Light and colour** | What lighting ratio, where does the light come from, can detail be seen in the shadows? What are the dominant colour and accent colours? | Values for Block 13 + grading direction |
| **⑤ Time and editing** | How long is the average shot? On which frame does the cut land? Must each shot contain a change point? | Duration and cut rules for the storyboard |
| **⑥ Sound and performance** | When does the music come in and when does it pull out? Is the performance register expressive or restrained? | Sound strategy + ACTING performance register |

## 2. "Counter-examples" Is the Most Important Discipline in This Layer

**Every director preset must state "who it is most easily confused with" and "where the mechanical difference lies"**. This is the only evidence that separates it from an adjective.

- Example: **Kubrick vs Fincher**. Both are cold, geometric, controlled. The difference is mechanical: **Kubrick uses wide-angle one-point perspective to press people into the architecture** (the background must be complete and sharp; depth itself is the pressure);
  **Fincher uses long lenses to cut people out of the background and turn them into specimens** (the background is flattened into out-of-focus blocks of colour; the camera sits where the character doesn't know it is).
- Without a "Counter-examples" section, a preset degrades into words like "premium, cold, restrained" that nobody can execute. **It is judged non-compliant and sent back for rewriting.**

## 3. Loading and Priority

```text
Priority (high → low):
Specialist-track hard rules (documentary / animation / promo)  >  director preset  >  CAMERA-LIGHT genre baseline  >  project tone  >  each layer's defaults
```

- **Specialist tracks first**: a documentary project may not switch to artificial lighting just because a certain director was chosen; an animation project may not drop its medium declaration because of it.
- **Only one lead director is expanded at a time**: blending is allowed, but the blending rules are in Section 5. **It does not mean reading the full text of two directors.**
- **The default is not empty**: when the user names no one, take the baseline from Table A of `CAMERA-LIGHT` by genre (it already has 16 categories). **Do not force in a director just to "have a style".**

## 4. The Director Declaration (Single Source of Truth, Written into the "Whole-Film Style Lock")

Once the director is chosen, **you must output this block** (YAML, machine-readable); every later stage recognizes only it:

```yaml
Director Style Declaration:
  Lead director: <name> (preset file: examples/director-presets/<NN>_<name>.md)
  Borrowed: <write "None" if none; otherwise: director name → which one or two dimensions only>
  Frozen dimensions:            # may not change across the whole film
    - Lens character tier: <use the CAMERA-LIGHT tier name>
    - Lighting system: <setup name or number>
    - Editing rhythm: ASL <range>, cuts land on <where>
    - Sound strategy: <one sentence>
  Variable dimensions: [focal length, aperture tier, movement tier]     # adjustable shot by shot
  Banned for this film: [<take 3–6 items from the preset's avoid / negative list>]
```

**Four disciplines**:

1. **Once written, frozen dimensions may not be changed after P4**; to change them, go back to P1, revise the declaration, and notify all assets and storyboards already produced.
2. **Only one variable dimension may change per shot** (same origin as Section 7 of `CAMERA-LIGHT`).
3. **The ban list must actually be enforced**: write it into Block 16's positive lock, not just say "no handheld" in passing.
4. **The declaration must be statable in one sentence**: when the creator asks "what's the flavour of our film", answer with one line from the preset, not a pile of adjectives.

## 5. Blending Rules (How to Mix When Several Are Chosen)

Users picking several directors is common. **The approach is "one lead + a little borrowing", not averaging two sets of mechanisms.**

**Three tiers of blending (in order of recommendation)**:

| Tier | Approach | When to use |
|---|---|---|
| **Lead + borrow one or two dimensions (preferred)** | Pick one lead director (who decides the frozen dimensions); from 1–2 others **borrow only the specified dimensions** (e.g. "lead = Fincher; borrow Wong Kar-wai's **foreground occlusion** and **neon contamination**") | The user says "I want A's coldness but B's kind of urban flavour" |
| **Lead director by segment** | Different segments / acts use different lead directors (e.g. "Villeneuve for the first two acts, Refn for the third"); **each segment is frozen on its own, with no mixing within a segment** | Films whose structure and emotion clearly divide into acts |
| **Dual leads across the whole film (not recommended)** | Two directors jointly govern the same dimension | Only usable when their mechanisms **point the same way** (e.g. both require "locked-off camera"); otherwise they inevitably cancel each other out |

**Three hard rules for blending**:

1. **Each dimension may have only one source.** If you can't decide, it belongs to the lead director.
2. **Check the "Counter-examples" section first**: if two directors' presets **list each other as counter-examples** (e.g. Kubrick and Fincher, Refn and Wong Kar-wai, Zhang Yimou and Park Chan-wook), it means they use **the same set of tools for different ends**. **Mixing them will cancel both mechanisms at once**; you must choose one, or switch to lead director by segment.
3. **Borrowed dimensions must state "to what degree"**: without a degree it gets out of hand ("borrow Wong Kar-wai's foreground occlusion" should be written as "specify one foreground occluding object per shot, and state which part of the body it blocks").

## 6. User Options and Guidance Scripts

**What users can specify themselves** (full list in Section 2 of `references/ONBOARDING SKILL.md`):
Director (**single / blended**), camera format tier, lens character, focal length, aperture tier, movement tier, lighting setup, colour temperature and lighting ratio, aesthetic recipe, art-style tier, aspect ratio and duration.

**Three guidance principles**:

1. **Present the menu proactively; don't wait for the user to ask.** Once format and director are set, explain in one paragraph that "you can pick all of these yourself, or leave them to my judgment" (copy the script from "Present the menu once proactively" in Section 4 of `references/ONBOARDING SKILL.md`).
2. **When the user can't articulate it, give a judgment first, then options**: offer 2–3 candidates, each with **one line of reasoning + one visible result** (e.g. "he will only ever show half a face: the information gap is the threat"). **Do not fire back a long string of questions.**
3. **Translate adjectives into tiers before confirming**: when the user says "more premium" or "cinematic", first translate it into concrete tiers (soft curve, 3:1 lighting ratio, medium-long lens compression, 6-second average shot) and report them for confirmation. **Adjectives are not executable; tiers are.**

## 7. Combination Examples: From a One-Line Brief to Executable Parameters

**Example 1 | "I'm making a suspense short. How should the whole film be lit?"**

```text
Genre          → Suspense/crime (core: darkness itself carries information)
Director       → Hitchcock (the audience knows first) or Fincher (system's-eye view, information gap)
Camera tier    → Studio-grade S35 (excellent low-light performance)
Lens character → Classic anamorphic widescreen or clinically sharp primes
Focal length   → Wide (establishes the room map in one go) + medium-long (selectivity of the gaze)
Aperture tier  → Balanced depth of field (a readable environment is a precondition for suspense)
Movement       → Static + slow push-in
Lighting       → High-contrast three-point or film noir    Colour temp → cool    Lighting ratio → 4:1 (shadows keep discernible geometry)
Rhythm         → ASL 4–9 seconds; before the danger arrives, hold 20–60 seconds, cut into 3–5 countable beats
Banned         → Handheld shake, jump scares, complete violent actions, large areas of detail-less black
```

**Example 2 | "Urban romance, with that sense of missed connection"**

```text
Genre          → Urban romance (the audience should feel "this could happen next door")
Director       → Wong Kar-wai (close in / occlusion / always one step too late)
Camera tier    → Full-frame cinema digital
Lens character → Swirly-bokeh portrait
Focal length   → Wide and close + medium-long from across the street (mid focal lengths deliberately avoided)
Aperture tier  → Ultra-shallow
Movement       → Slight handheld (hesitating in place; total displacement under 1 metre per shot)
Lighting       → Neon city night (dirty neon, colours contaminating each other, no boundaries)
Colour temp    → Mixed (one on the person, one on the wall)        Lighting ratio → 6:1–10:1
Rhythm         → ASL 1.5–4 seconds; only one slow-motion moment per segment, landing on the second of "holding oneself back"
Banned         → Locked symmetry, gimbal push-ins, frontal full-face extreme close-ups, clean and airy composition
```

**Example 3 | "Product commercial, clean and premium"**

```text
Genre          → Promo/commercial (every reflection must be designed)
Director       → Fincher (surgical precision) or follow the direction guidelines in `references/PROMO SKILL.md`
Camera tier    → Flagship large-format digital
Lens character → Flagship modern primes
Focal length   → Medium-long (subject isolation)
Aperture tier  → Ultra-shallow (but with precise, controllable focus; no emotional blur)
Movement       → Static + slow orbit
Lighting       → Commercial product lighting or studio flag shaping       Colour temp → daylight (neutral and clean)  Lighting ratio → 3:1
Rhythm         → ASL 4–8 seconds; cut the process step by step (one shot per step)
Banned         → Confused multi-source light directions, grain and haze, colour contamination, crushed black shadows
```

> **How to use the three examples**: write the genre on the first line and fill the remaining lines in order; anything you can't fill (e.g. "don't know the camera tier") **leave blank for this layer to default by director and genre**. Don't force it.

## 8. Quick-Response Cards (Answer Directly from These)

| What the user might say | What to give directly |
|---|---|
| "I want to shoot it like Nolan" | Load the **Nolan preset** (`examples/director-presets/10_nolan.md`), state his frozen dimensions (wide-angle dominant / cross-cutting / practical, in-camera texture), and note that **he bans glowing holographic UIs and neon street scenes** |
| "I want that Wong Kar-wai feeling" | Load the Wong Kar-wai preset; sum it up in one line, "the camera is too close, blocks too much, and is always a step late", and give the executable requirement "specify a foreground occluding object for every shot" |
| "I can't explain it, you recommend" | From the README recommendation table, offer 2–3 candidates by **genre** (each with one line of reasoning + one visible result) and let the creator pick; **don't fire back a string of questions** |
| "Kubrick + Nolan together" | Check counter-examples: both use large scale and low frequencies but with opposite mechanisms (one stops to measure, one drives forward through cross-cutting) → **recommend choosing one**, or "Nolan as lead, with Kubrick's **high-key dread** borrowed for the interior sequences" |
| "A Chinese film, with some real flavour" | Give three Chinese candidates (Zhang Yimou / Hou Hsiao-hsien / Bi Gan), each with its basis (colour as proclamation / stillness and distant observation / drifting paths), and let the creator pick |

## 9. Expansion: Adding a New Director

**Three steps, without touching the core**:

1. Following the **uniform structure** in `examples/director-presets/README.md`, create `examples/director-presets/NN_<name>.md` (NN is a two-digit sequence number that controls ordering);
2. Add one row each to that README's **master table** and **recommendation table**; if a specialist track (documentary / animation / promo) is involved, add an entry line in that track's file;
3. Bump the version (the version number goes in each file's frontmatter) → sync the Feishu manual → commit and push (hooks run automatically).

**Three QA questions**: ① Do all six dimensions land on executable trade-offs? ② **Does the "Counter-examples" section state the mechanical differences from neighbouring directors?** ③ In the parameter block, **do tiers and numbers appear only in the selection panel, with the body text describing only results?**

## 10. Pre-Delivery QA

- [ ] A "Director Declaration" has been produced and written into the "Whole-Film Style Lock";
- [ ] The declaration's **frozen dimensions** were not violated anywhere in P4 / P5 / P6;
- [ ] The prompt body contains **no** hardware models, focal-length numbers, or aperture values (only observable results);
- [ ] The **ban list** has been written item by item into Block 16's positive lock;
- [ ] When blending, **each dimension has only one source**, and no two directors who are each other's counter-examples are mixed in the same dimension;
- [ ] No conflict with specialist-track (documentary / animation / promo) hard rules; in a conflict, the specialist track wins.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution, or redistribution is prohibited.
