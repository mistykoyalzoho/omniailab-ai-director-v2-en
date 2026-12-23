---
name: omniailab-animation
description: Animation and mixed-media production layer — medium decision, division of labor between 3D previs and generation, split-authority mixed aesthetics, light defines style, 360° turnaround video, animation principles first.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Animation and Mixed-Media Production Layer (3D Previs + Generative AI)

**Core conclusion: animation is not "a different art style"; it is a different set of motion logic and a different way of managing production.** In a live-action pipeline, "physically correct" is the goal; in an animation pipeline, **animation principles take priority over physical correctness**. A character may look realistic, but its motion must obey squash and stretch, anticipation, and arcs; otherwise the result is "a puppet that moves," not animation.

**Why this layer exists**: it frees the main pipeline from "live-action photographic texture only" to **any medium**, and adds the four things unique to animation: **division-of-labor criteria, mixed aesthetics, motion logic, and asset validation methods**.

## Position and Boundaries in This Pipeline

- **Governs only medium and motion**: medium decision, how work is split between 3D and generation, how mixed aesthetics are written, what format character assets use, how moving assets are validated, and which set of principles motion obeys. **Style vocabulary still belongs to `STYLE`, finished-film recipes still belong to `AESTHETICS`, and prompt block order and iron rules still belong to `PROMPT-DOCTRINE`.**
- **It is an override layer, not a replacement layer**: "live-action photographic texture" in each stage document of this pipeline is **default template text**. Once the medium is set to animation, **the medium declaration in P1 "Film-Wide Style Lock" is the sole authority**, and live-action wording in stage templates is overridden by it. There is no need to rewrite templates line by line.
- **Not counted as a separate sub-skill**.

## When to Invoke · How to Invoke

| Timing | How to use |
|---|---|
| **Before P1 sets the baseline** | First make the **medium decision** (Section 1): realistic / stylized 3D / 2D / mixed. Write the result into the "Film-Wide Style Lock" as the film's single medium standard |
| **When P1 sets the baseline** | Use Section 3 to set **one film-wide lighting phrase**, written into the style lock and reused shot by shot; use Section 2 to set the **split-authority wording for mixed aesthetics** |
| **When P2 builds character assets** | Use Section 4 to decide whether the character's primary reference is a **static character sheet** or a **360° turnaround video** (the latter by default on the animation track) |
| **During P2 / P3 asset sign-off** | Per Section 5: **always test moving assets in video**, under the same conditions as the final film |
| **During P4 storyboarding** | Use the Section 1 criteria to decide **which shots go to 3D previs** and which stay with generation; **explicitly mark** 3D shots on the storyboard |
| **When P5 writes prompts** | Add animation motion standards per Section 6 (squash and stretch, anticipation, follow-through, arcs, exaggeration); reuse the lighting phrase film-wide without rewriting per shot |
| **During P6 generation and assembly** | Organize act folders per Section 9; **assemble a full cut first, then go back and regenerate individual shots** |

## 1. Medium Decision and Division of Labor: When to Use 3D, When to Use Generation

### 1.1 Division-of-Labor Criterion (One Sentence)

> **"Can this action be reproduced by the model from a paragraph of text?" Yes → hand it to generation; no, or trial-and-error is too costly → move it to 3D previs.**

Typical cases where 3D previs comes first:

- **The action itself is complex or highly specific**: multiple joints moving at once, precise contact and interpenetration, shots where squash and stretch of an object must be preserved;
- **Violent action**: chases, vaulting, vehicle maneuvers, multiple characters crossing paths; generation easily shatters or smears these;
- **Shots that are expensive to describe**: ones that need a very long prompt to explain, and even when explained the model may not follow;
- **Shots that require exact reproduction**: later shots must match this shot's space and orientation strictly.

Cases where generation comes first: environments, backgrounds, atmospheric elements, crowd fill, static presentation of props and vehicles, and routine actions that "can be explained in a few sentences."

### 1.2 The Real Value of 3D Previs Is "Locking the Action"

3D previs is not just "better looking"; it **locks action, timing, and camera before generation**, so the generation stage handles only texture, light, and style. The cost is heavier pre-production; the payoff is **far fewer trial-and-error iterations**.

### 1.3 Where the Decision Lands

The decision must be written into the "Film-Wide Style Lock," and **every shot must be tagged with its route**: add a column to the shot list, "Implementation path: 3D previs / generation / 3D + generation." **Explicitly highlight 3D shots on the storyboard** (for example, mark them all in one color), so the team can see the division of labor and workload at a glance.

## 2. Mixed Aesthetics: Stylized Characters + Hand-Painted Backgrounds

### 2.1 The Most Important Rule

> **Give clean dimensional texture to things that move; save heavy brushwork for the world that doesn't.**

The reason is concrete: **the model struggles to hold dense hand-painted brushwork stable frame by frame**. When moving objects and backgrounds are **both** heavy brushwork, the model can't keep up, and surfaces start to look "like a flat picture pasted onto geometry": dead edges, static strokes, lost volume.

**Standard wording**: `clean dimensional texture + hand-painted environment`. Key moving props (vehicles, main weapons, flying objects) take the clean route; the world (backgrounds, distant buildings, sky, vegetation) takes heavy brushwork.

### 2.2 Mixed Aesthetics Require a "Split-Authority Declaration"

When two aesthetics appear together, the prompt must **state separately which element takes which route**, each with its own anchors; otherwise the model oscillates between them and the frame comes out half clean, half smeared.

```text
[MEDIUM AND STYLE SPLIT] Characters use stylized dimensional modeling: clean surfaces, clear volume transitions, crisp silhouettes,
with exaggerated proportions kept on features such as nose and ears; the environment uses hand-painted watercolor texture: visible brushstrokes, paper grain, pigment buildup and bleeding,
with looser strokes in the distance than in the foreground. The two coexist: characters are not watercolored, and the environment is not polished into plastic.
```

### 2.3 Don't Go Fully Hand-Painted at Once

A purely hand-painted route very easily turns "dirty, muddy, characterless" in early tests. **The middle route (dimensional skeleton + hand-painted environment) almost always gets results faster**. Consider fully hand-painted only when the team already has mature hand-painting capacity.

## 3. Light Defines Style: One Lighting Phrase for the Whole Film

### 3.1 Key Finding

**Midday light makes hand-painted environments flat, dull, and volumeless.** With the same assets and the same brushwork, **changing only the light to late afternoon** immediately warms the frame and brings out depth and volume.

> **Conclusion: in establishing visual identity, light matters more than surface treatment.**

### 3.2 Standard Formula

```text
hand-painted location + golden-hour side backlight + long, crisp cast shadows
```

### 3.3 Reuse the Same Lighting Phrase Film-Wide (Hard Rule)

Once golden hour has tested well, **the entire film reuses the same lighting description shot by shot**, and **lighting must not be re-described per shot**. Reason: repeating one stable lighting formula is the cheapest, most reliable way to make different shots "look like they belong to the same film."

**Directly reusable lighting style prefix** (written into P1 "Film-Wide Style Lock," then carried verbatim into every shot):

```text
[LIGHTING FORMULA] Late-afternoon golden hour, low-angle warm sun raking in, long and well-defined cast shadows, warm highlights,
strong volume and depth, hand-painted brushwork detail retained in environment shadows.
```

```text
[LIGHTING] late-afternoon golden-hour lighting, low warm sun, long dramatic
shadows, warm highlights, strong depth and dimensionality.
```

> Relationship to existing standards in this pipeline: Section 5 of `PROMPT-DOCTRINE` already has "seven lighting items that must be defined" and "style is determined by light." **This rule is its reinforced version for the animation track: the animation track's "film-wide reuse" requirement for lighting wording is stricter than the live-action track's.**

## 4. Character Assets: 360° Turnaround Video Replaces the Static Character Sheet

### 4.1 Why

A static character sheet **cannot hold consistency across generations**: the model sees only a few discrete angles, and as soon as it must reproduce the character in motion, with expressions, or speaking, it begins to drift.

**The animation-track solution**: use **one 360° turnaround video** as the character's primary reference asset, delivering **all angles + expressions + voice** at once.

### 4.2 Spec (Produced as a `@char_` Asset)

| Segment | Content | Purpose |
|---|---|---|
| Turnaround segment | Full slow 360° turn, character holding a neutral expression and relaxed stance | Locks silhouette, proportions, and costume detail on all four sides |
| Expression segment | The key expressions this film needs, in sequence (smiling / not smiling / surprised / angry / afraid) | Prevents "using someone else's mouth the first time they smile" |
| Voice segment | Speaks one line from the film or a short phrase | Aligns with the voice asset (VOICE LOCK) as lip-sync and timbre reference |

### 4.3 Division of Labor with `ASSET-SYSTEM`

- **`ASSET-SYSTEM`** defines "how assets are built, named, and kept from drifting" (paired assets, `@char_` naming, new state = new asset, three-panel character sheet, images never pass through the model more than twice);
- **This layer** defines "on the animation track, the character's primary reference **should preferably be a turnaround video**."
- The two don't conflict: **the turnaround video is one form of `@char_` asset**, and static character sheets are still used to lock identity and for quick comparison.

### 4.4 References Must Be Complete, or the Model Invents for You

**A lesson from actual testing**: one test batch was rendered before the character sheets were finished, and the vehicle in the reference was **empty**; the model then **stuffed random passengers into the car on its own**. Once the character references were completed, the problem vanished immediately.

> **Rule: the model will invent content for missing information. Every recurring character who should appear in the frame must be clearly represented in the input.** (Same origin as the "asset pre-gate" in `ASSET-SYSTEM`, and especially easy to trigger on the animation track.)

## 5. Moving Assets Must Pass a Video Test First

### 5.1 Hard Rule

> **A good-looking still does not mean it's usable.** An asset that "looks finished" passes only after it has been validated **in motion, under the same conditions as the final film**.

### 5.2 Three Test Requirements

1. **Test in video, not stills**;
2. **Test under the same conditions as the final film**: same lighting, same lens, same range of motion;
3. **Test together with its location and the other assets that will share the frame**: an asset that looks good alone may break the moment it's placed in its location.

### 5.3 What to Do When It Breaks

- **Change the wording first** (swap material descriptions, simplify brushwork, adjust the lighting phrasing);
- **If the same spot breaks once more → rebuild that asset outright**; don't spin endlessly on wording. (Consistent with the "iteration discipline" of the feature-production layer.)

### 5.4 Test Volume Is Itself a Budget

Asset testing is not "a couple of quick tries on the side." For one 4.5-minute animated short, **art-direction tests alone numbered over 1,500**. When scheduling, **count test volume and production generation volume together**; squeeze testing to the minimum and the cost comes back during production generation as a higher rework multiplier.

## 6. Animated Motion: Animation Principles Take Priority over Physical Correctness

The live-action pipeline pursues "looks like it was shot by a real camera"; **the animation pipeline pursues "motion that is itself appealing, believable, and intentional"**. The two have different priorities at the motion level.

Five things the animation track must check shot by shot:

| Principle | How to write it in the prompt |
|---|---|
| **Squash and stretch** | State explicitly "on impact the object squashes / stretches along the direction of motion, then rebounds"; write this especially for vehicles, soft bodies, and cloth |
| **Anticipation** | Before a big action, write a brief wind-up in the opposite direction (pull back, sink, inhale); don't jump straight to the result |
| **Follow-through and overlapping action** | After the main body stops, appendages (hair, hems, tails, antennae) settle a few beats later |
| **Arcs** | Limbs and thrown objects travel in arcs, not straight lines; write the arc's start, peak, and landing |
| **Exaggeration** | Larger than reality: higher jumps, longer holds, more pronounced deformation. **Exaggeration must be written out; the model defaults to the average** |

**Ratio of realistic elements to animated motion**: character design may keep a realistic texture, but **motion always follows animation principles**. This is the biggest divide between this layer and the live-action track, and it must be explicitly declared in the "Film-Wide Style Lock":

```text
[MOTION STANDARD] Design keeps realistic texture and clean dimensional surfaces; motion follows animation principles: squash and stretch,
anticipation, follow-through and overlapping action, arcs, moderate exaggeration. Physical correctness yields to expressive motion.
```

## 7. Character Design: Balancing Humor and "Cool"

The most common misstep in animated character design is **going only for "funny"**. The first version is often sillier and funnier, but once it's placed into the designed action, the character looks **more ridiculous**, and the tone of the whole film collapses.

**The correct goal**: maintain a **balance between humor and "cool"** in the design.

**Method**: **localize** the comedy, putting it only on **the face and select features** (exaggerated ear shape, slightly clumsy facial proportions), while **the body keeps a believable, comfortable, everyday design**.

**Criterion sentence (write it into the character design notes)**:

> **"She looks like the person who really would leave her passport at home."**

The design should **serve personality**, not serve the joke.

**Iteration points**:
- Feeling the first version is "too funny" is a signal; don't keep it just because it looks good;
- Every design round must ask: "Placed into the **already designed action**, does this design become uglier or cooler?"
- Hand-drawn / stylized proportions (thin legs, long neck, round head) can stay, but **exaggerated proportions must serve character believability**.

## 8. Human Finishing Layer (Cannot Be Skipped)

Generation gets you only 80–90% of the way. This is especially true on the animation track; the final stretch must be pushed by hand:

- **Color grading**: unified across the whole film, not graded shot by shot (consistent with the feature-production layer's "unify color rather than grading shot by shot");
- **Restore detail**: bring back structure, form transitions, and eye treatment that generation swallowed;
- **Fix generation artifacts**: clipping, jitter, smeared edges, broken brushstrokes;
- **Add linework**: on key shots, add **pencil-style outlines** to characters to strengthen form and silhouette. This is the most visible post-production difference between the animation and live-action tracks.

> **Principle: every human touch must have "logic and intent."** The right use of handwork is **to make the image clearer**, not "to patch it so it looks handmade."

## 9. Project Organization: Acts · Segments · Assemble the Full Cut First, Then Regenerate Shots

### 9.1 Two Main Directories

| Main directory | Contents |
|---|---|
| **Art Direction** | All assets (characters / locations / props) + **early tests** (used to filter out the AI look and validate style) |
| **Video Generation** | All takes, organized by act and scene |

### 9.2 One Folder per Act

Cut the film into **several acts** (five in this example: airport / taxi / police / ninja / home), and give each act subfolders by scene (e.g. `Ninja / 19–25`).

### 9.3 Assemble the Full Cut First, Then Regenerate Shots

> **The process is: first assemble a complete cut act by act → then go back and regenerate unsatisfactory parts shot by shot / scene by scene.**

As a result, the same act's folder **may appear twice** (once as the first pass, once as the regenerated pass). This is **normal**, not a naming error. Write this into the directory conventions, or six months later nobody will understand it.

### 9.4 Use the Asset Ledger to Locate Cost

**Count assets per act**, find the heaviest act, and allocate budget and staff accordingly:

- Distribution is typically extremely uneven: in this example the heaviest act, the ninja act, accounted for **44.3%** of all story-take assets, and the two heaviest acts together for **70.1%**;
- Asset counts are also affected by **shot ranges** (one folder covers several shots, so the total can't be equated directly with the hardest single shot). Scheduling must **look at folder granularity, not just totals**.

### 9.5 Early Tests Should Be Dedicated to Filtering Out the "AI Look"

The art-direction stage must include a **test step dedicated to filtering out the AI look** (hands, teeth, texture smearing, symmetry, meaningless text). **This step is done proactively, not discovered in the final film.**

## 10. Interfaces with Other Layers

| Layer | Interface |
|---|---|
| `ASSET-SYSTEM` | Turnaround video as a form of `@char_` asset; references must be complete; moving assets go through the video stress test per §5; **animation-track material never passing through the model more than twice** is especially important |
| `PROMPT-DOCTRINE` | Block order and iron rules **apply as usual**; animation's **action beat chain** must be finer than the live-action track's (one beat each for squash / anticipation / follow-through / arc); lighting phrase reused film-wide |
| `BLOCKING` | 3D previs shots need blocking data too: coordinates move from the blocking baseline **straight into the 3D scene**, without being translated back into text |
| `COMBAT` | Animated fights still need frame chains and physical beat chains, but **exaggeration per animation principles is allowed** (see the medium grammar in `COMBAT SKILL.md`) |
| `OPTICS` | Field-of-view anchors **convert directly into virtual cameras** in 3D, easier to control than on the live-action track; content–field-of-view alignment rules apply as usual |
| `AESTHETICS` / `STYLE` | Art style and finished-film recipes apply as usual; **mixed-media films must specify "characters / environment" separately**, not just one set |
| `FEATURE-PRODUCTION` | Animation projects with multiple acts and dozens of scenes or more follow its system (kickoff ritual, stress tests, iteration discipline, statutes) |
| `SCENE-ENGINE` / `MUSIC-SCENE` | Script check-ups and music scenes apply as usual; music sequences are especially common on the animation track |

## 11. Problem → Solution

| Symptom | Cause | Solution |
|---|---|---|
| Moving-object surface looks like "a flat picture pasted onto geometry" | Moving objects used heavy hand-painted brushwork the model can't hold frame by frame | **Moving objects take clean dimensional texture**; heavy brushwork only for environments |
| Frame is half clean, half smeared | Mixed aesthetics lacked a split-authority declaration, so the model oscillated between treatments | Use the §2.2 **split-authority declaration** block, stating which element takes which route, each with anchors |
| Hand-painted environment is flat, dull, volumeless | Midday light | Switch to **late-afternoon golden-hour side backlight + long shadows**; write this light into the film-wide lock and reuse per shot |
| Different shots don't look like the same film | Each shot describes lighting separately | **Reuse the same lighting phrase film-wide**; don't rewrite per shot |
| Characters not in the references appear in frame | Incomplete references; the model invents | **All recurring characters must be in the references** (typical case: passengers conjured into a car) |
| Still looks good, breaks once it moves | Only still sign-off was done | **Always test moving assets in video**, together with the location and assets sharing the frame |
| Same spot fixed a dozen times and still breaks | Spinning on wording | **Same spot breaks once more → rebuild the asset**; stop changing wording |
| Action looks like "a puppet that moves," no rhythm | Only the result was given, no animation principles | Add the five-piece kit per shot: **squash and stretch / anticipation / follow-through and overlap / arcs / exaggeration** |
| Character is funny but not likable; film's tone collapses | Design went only for "funny" | **Localize** comedy to the face and select features, keep the body believable; self-check with the §7 criterion sentence |
| Poor character consistency across generations | Only a static character sheet was provided | Switch to a **360° turnaround video** (turnaround + expressions + voice) as the primary reference |
| Final film reads as AI at a glance | No AI-look screening was done | **Proactively run screening tests** in the art-direction stage (hands, teeth, smearing, symmetry, garbled text) |
| Grade won't match in post; color splits between segments | Shot-by-shot grading | **Grade the whole film uniformly**, then add linework and detail |
| Directory unreadable six months later | Duplicate act folders left by "assemble full cut, then regenerate shots" are undocumented | State in the directory conventions: **same act appearing twice = first pass + regenerated pass** |

## 12. Pre-Delivery QC

- [ ] Is the medium decision written into the "Film-Wide Style Lock"? (realistic / stylized 3D / 2D / mixed)
- [ ] Is every shot tagged with its **implementation path** (3D previs / generation / both), and are 3D shots **explicitly marked** on the storyboard?
- [ ] Do **moving objects** use clean dimensional texture, with heavy brushwork only in environments?
- [ ] Does the mixed aesthetic have a **split-authority declaration** block (one route for characters, one for environment, each with anchors)?
- [ ] Is there only **one lighting phrase** for the whole film, **reused verbatim** shot by shot?
- [ ] Do the main characters have **360° turnaround video** assets (turnaround + expressions + voice)?
- [ ] Have **all moving assets passed a video test**, tested together with the location and assets sharing the frame?
- [ ] Has every shot been given the applicable items of the **animation-principle five-piece kit** (squash and stretch / anticipation / follow-through and overlap / arcs / exaggeration)?
- [ ] Has the character design been self-checked with the §7 criterion sentence (placed into the designed action, does it become uglier or cooler)?
- [ ] Was **AI-look screening** done in the art-direction stage?
- [ ] Was **uniform grading + linework** done in post, with intent behind every human touch?
- [ ] Do the directory conventions document the **act structure** and "duplicate act folder = first pass + regenerated pass"?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
