---
name: omniailab-feature-production
description: Feature Production layer: shot-list cards, the opening ritual for every scene, asset stress tests, iteration discipline, and statute-style locks.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Feature Production Layer (Breakdown · Spatial Map · Worlds · Statutes · Supervision)

Short films run on feel; **features run on systems**. This layer is the engineering method for getting through "hundreds of scenes and hundreds of assets" while staying consistent. Every rule here exists **because some shot failed without it**.

## Position and Boundaries in This Pipeline

- **It only governs "how to organize a feature"**: breakdown, scheduling, locking, logging, QA, supervision. Image content belongs to `ACTING`/`EMOTION`/`BLOCKING`/`COMBAT`, prompt writing to `PROMPT-DOCTRINE`, asset ownership to `ASSET-SYSTEM`, shot language to `OPTICS`, and script structure to `SCENE-ENGINE`.
- **It is a "systems layer"**: it replaces no other layer; it defines **their order of execution and acceptance criteria in a feature**.
- **It also applies to shorts**: projects with few scenes can simplify (keeping only the three rules "assets first + change one thing at a time + simplify the shot, not the wording"), but **skipping it is not recommended**.
- **Not counted as a separate sub-skill.**

## When to Call It · How to Call It

| When | How to use it |
|---|---|
| **P0/P1** | Per Section 1, turn the script into **shot-list cards carrying directorial intent** and first look for the "holes" (shots with no objective, characters with no task, scenes with no assets); per Section 3, write the **visual bible** first (a tone for each world) |
| **P3/P4** | For every scene, complete the **opening ritual** from Section 2 (master shot / first-second wide / GEO spatial map / compass line) before writing |
| **P4, before first frames** | Run every asset through the **stress test** in Section 4 (video test, 10/10); nothing goes on screen until it passes |
| **P5, prompt writing / generation** | Follow the **iteration discipline** in Section 5 (change one thing at a time, log everything); per Section 6, write key constraints as **statutes** |
| **P6, during generation** | Per Section 8, **edit in parallel** + assign a **generation supervisor** role |
| **P6, post-production** | Per Section 9: cleanup → colour unification → sound |

## 1. Breakdown: Turning the Script into a "Shot List Carrying Directorial Intent"

**A breakdown is not a list of "things to build".** It turns the script into a **shot list that already contains directorial intent**. One card per shot, with four groups:

**① Materials**: location + INT/EXT + the assets covering it; **time of day (this is "which asset variant to pick")**; every person present + their state variants; props and vehicles + tags; action in 1–3 sentences; **verbatim dialogue**; duration (seconds); **complexity (simple / medium / complex)**.

**② Direction**: the shot's objective in one sentence; **task**: what the character does to get what they want, as one **verb** (interrogate, expose, humiliate); **drama**: **what changes** from start to end; blocking relative to camera; **performance**: what the face and body do, and **what the character is hiding**.

**③ Cinematography**: shot size · movement · lens · angle. **④ Editing**: cut type · rhythm · how this shot hooks into the next.

**Shot numbers carry letters** (`50B`, `50C`), and **the numbering must stay consistent across cards, version logs, and prompt files**; otherwise adjacent shots will inevitably get mixed up.

> Once the cards are laid out, the holes surface on their own: **a shot with no objective, a character with no task, a scene with no assets.**

## 2. The Opening Ritual for Every Scene

**① Master shot**: every scene opens with a **roughly one-second locked-off wide of the blocking**, with no dialogue and no action. The model "records" this arrangement (who stands where, what lies where, where the light comes from) and **holds it in every subsequent shot of the scene**. **Remove this second and the hero starts changing position.**

- **Give it a sound**: have someone say a short word in that second (e.g. "Mm"), and the model more readily treats the wide as a proper shot.
- **Connect it to the previous scene**: if this scene answers the previous one, feed **the tail of the previous segment's final line** into this second. The actors will then answer the right thing in the right tone, and the two segments stick at the seam.

**② GEO spatial map (location only, one per scene, never changed)**: written below the master shot, it is **a floor plan of a few lines**. **Location only: no hero, no action.**

```text
GEO spatial map (locked for the whole scene, space only):
— Platform = circular stone platform at the cliff edge.
— Altar boulder: at the cliff edge, frame centre-right relative to the platform.
— Ritual centre: frame centre-left, about 3 metres from the altar.
— 180° axis: the camera always stays on the side of the field of corpses; never cross this line.
— Backlight: a deep-red horizon glow comes from behind the platform, rim-lighting the silhouettes from the camera's point of view.
```

**③ Compass line**: state **which side the camera is on** and **which line it never crosses**. This sentence keeps every cut in the scene on the same axis. After each cut, **restate who is where and where they are looking** (the model does not remember the previous shot).

**④ How to write blocking**: **position comes from things visible in the plate, not from distances.** Metres mean nothing to the model, and "to the hero's left" means even less (it doesn't know where the hero is). **Tie each body to a landmark it can see** (that lamp, the second row of chairs, the edge of the stage, that door), and always express left and right as **frame left / frame right**.

**⑤ Give static dialogue "a corner of the room", not the whole room**: the less space, the fewer choices the model has.

> **When the generation contradicts the real location, reread the reference; don't change the prompt.** (One football-pitch scene attacked the wrong half for several versions in a row, because the prompt had been written from memory.)

## 3. Worlds and Colour: Decide at the Asset Stage, Not in Post

**Look and colour are locked during prep and asset building**; post only unifies them.

- **Divide into worlds, one tone per world.** Example: the estate = drowned khaki-green + wet asphalt; street scenes = concrete + one CRT screen; the mother's house = warm white + honey oak; the club = oxblood red + mahogany + tarnished gold; XX's world = lacquer red + mirror-polished brass; the river = black water; the police machine = grey concrete, without a trace of warmth.
- **Proportions within a world: 80–85% base field · 10–15% one or two accents · about 5% counter-tone.**
- **Accents are not graded in; they come from "finding an object in the frame with a real light source"**: a green door, a sodium lamp, an orange tent, the glow of a monitor.
- **For the same hue, differentiate by craftsmanship and era, not by shade**: both wealthy interiors are red and gold, but **the old one is corroded** (dried oxblood, tarnished gold, a single old lamp), while **the new one is polished** (saturated crimson, mirror-polished brass, many identical lamps in symmetrical rows). **Write that out, and the two interiors stop looking like the same set.**

## 4. Asset Stress Test (a Video Test, Not Looking at Images)

**A good-looking character sheet proves nothing.** The real question is: **can this asset hold up under motion?**

- **Ten generations** (different actions, different shot sizes, different locations) must be **recognizable 10/10**. Run them on real prompts: he runs, he raps, he's on the phone, he cries, he laughs. **That's exactly how "the face is only stable when the hero is calm" was discovered.**
- **Characters and locations must be tested together.** Two assets pull on each other; testing a character against nothing is testing nothing. **Never test the hero before the location is ready.**
- **Also test the assets they will share the frame with**: a lead who holds up alone **often falls apart in a two-shot**.
- **When it breaks, the fault may be in the asset, not just the prompt**: a smeared half-body or a lead who dissolves mid-shot is caused **as often by "a weak sheet / weak plate" as by "a weak description"**. **Revise the wording first; if the same spot breaks again, rebuild the asset.**

## 5. Iteration Discipline

- **Change one thing at a time.** Every iteration is **surgical**: **change one line, leave everything else word for word**. A full rewrite **throws away the parts that already worked**.
- **Log everything**: version number, what changed, verdict. Without a log you **cannot reproduce a good shot** and **cannot tell whether a fix has already been tried**. The log also tells you **which shots are stubbornly resisting** (one shot reaches v15, another v10).
- **The ten-to-fifteen rule**: if a shot still doesn't work after ten to fifteen iterations (complex shots may stretch to fifteen to twenty), **the problem isn't the wording**. **Change the shot**: split it in two, drop an action, change the angle, get the physics another way. **Every failed shot that was rescued was rescued by changing the shot, never by changing the wording.**
- **Never put complex action in the middle of the timing.** What actually happens when a door won't break: the hero dawdles by the door, then freezes. Instead, **open on the action** ("he's already mid-swing, the door is already splitting") and **make the approach to the door a separate shot**.
- **If the model keeps drawing something you didn't ask for, ban it by name** (written into the positive lock by name). A railway plate kept turning into a train station (platforms, canopies, rows of floodlights, parked trains); one lock listing all of them as nonexistent, plus **the exact number of tracks**, cured it.
- **Maintain descriptors and each world's fixed look-and-camera block as constants**: edit once, and every shot updates at the same time.

## 6. Statutes, Not Requests

**For a rule to become "law", it needs three things: a name · visible evidence in the frame · one sentence stating what counts as an unusable take.**

A prompt library can hold two hundred named locks. The four most common:

| Statute | How to write it |
|---|---|
| **Scale** | **Set three things at once**: a real-world measurement + its share of the frame + a comparison with objects already in the frame |
| **Height** | **Give a "failure direction"**: "not one centimetre taller; when in doubt, render slightly shorter" |
| **Object count** | **Write it frame by frame**: the model duplicates props in motion (a sandwich knocked out of a hand becomes two) |
| **Emotion clamp** | **Clamp it from both sides**, because a tone written as a single word turns cartoonish: "between joy and aggression; a face twisted with anger = unusable take; a soft, glowing smile = unusable take; expressionless = unusable take" |

**Giants depend on scale anchors**: a size comparison + **a human figure in the frame as reference**. Miss either one and the model will **quietly shrink the giant back to human height**.

```text
Scale statute — there must be visible evidence in the frame: the stone guardian is thirty metres tall — his head disappears into the darkness of the dome,
his open palm is as wide as a family car, and the male lead standing at his feet reaches only slightly above his ankle.
In every frame, the guardian's silhouette is at least five times the height of the human figure beside him,
and the frame cannot hold his feet and head at the same time.
Reading as "a very tall man", or fitting comfortably in frame with a standing person = unusable take.
```

**Crowd scenes**: **the crowd is a single "character" asset** (given a range of heights and costumes) + one or two lead extras with their own assets for close-ups. **In medium shots, state the number directly** ("20+"), otherwise the model gives you three people on one take and a hundred on the next. **Beyond fifteen people, a crowd collapses into three to five figures**, so "packed house" must be written as "**bodies crammed against the edge of the stage, arms in the foreground**", never just a number.

**The crowd is the period**: a 2011 gig has **no phones and no glowing screens**: black silhouettes, swaying arms, the occasional lighter flame.

**Transitions between two spaces use a threshold**: put **both location assets in the same prompt**, with the seam being a **doorway with a lighting contrast** ("a warm amber room, and beyond the arch a cold blue corridor"). **The lighting contrast explains the palette change and forgives small geometry errors.**

## 7. Period: The Year Is a Rule, Not Decoration

**Nothing newer than the set year may appear in the frame.** The model **drags every shot toward the present**, so:

- Write the year into **every location plate** and **repeat it in every prompt**.
- **One extra holding a phone ruins the shot.**
- Cars, signage, screens, and clothing cuts are all checked against the year.

## 8. Parallel Editing and Generation Supervision

- **Edit in parallel with generation**: the editor **assembles scenes as they arrive** and **orders whatever is missing**: "need an insert cutting to the hand", "need a wider one". **A reshoot takes only minutes, so editing shapes production**, rather than waiting for production to finish before cutting.
- **Generated pacing almost always runs slow**: **cut harder than feels right**, and plan to **trim half a second from the head and tail of every segment**; the edges drift.
- **Generation supervision is a dedicated role, not an expectation**: someone watches the **assembled cut** specifically to find shots that "technically exist but don't work" (**an eyeline a beat late, a misread hand, a face that starts drifting at second three**) and **sends them back with a named fix**. **Bad shots that survive to the screen cost reputation; bad shots caught in the assembly cost one prompt.**

## 9. Post-Production: Cleanup → Colour Unification → Sound

1. **Cleanup (after picture lock, before grading)**: AI footage almost **always carries defects "invisible while working, visible on the big screen"**: extra fingers, "boiling" textures, fake lettering on signs. **Fix small defects frame by frame**; **regenerate completely broken shots from the saved final prompt with one line changed** (only possible because the prompt library is complete and versioned). **First priority: close-ups of faces and hands.**
2. **Colour starts with "unification"**: every generation comes with its own built-in grade, so the colourist's first job is **pulling adjacent shots in the same scene into one look**. **The look itself was baked into the location assets back in prep**, so the colourist is **refining, not inventing**.
3. **Sound: no re-recording.** Dialogue is cleaned directly from the generations: **denoise, smooth out timbre between clips, place the voice in the space**; studio recording is used only when a segment comes out with no usable voice at all. **Sound design and music are built on "continuous ambience"**: a shared atmosphere **glues the generated shots into a single space**, even when the picture drifts. **That's why "sound effects only, no music" is mandatory in every prompt** (music belongs to post; generated scores only get in the way of the edit).

## 10. Scale Reference (So You Know What a Feature Involves)

- A feature of about 95 minutes: **around 14 people, a budget that can be kept under US$500,000, and 14 days of generation after asset prep is complete**.
- A 114-minute feature: **137 scenes, about 600 approved assets** (74 sheets for leads and villains, 52 for supporting characters and animals, 90 for episodic characters, 159 props, 200+ location plates, and over 400,000 generations in total).
- **The reference budget per generation is 9 images / 3 video clips / 3 audio clips**, and **this budget determines how many named heroes fit in one shot**.
- A prompt library can accumulate **two hundred named locks**, a good share of which end in "= unusable take".

> **Five pieces of ballast**: ① Assets first (**generate no shot until every character, location, and prop is locked and stress-tested**; this rule saves more money than all the others combined); ② Describe everything every time; ③ Change one thing at a time; ④ **Give the model less freedom** (a corner instead of a room, a landmark instead of open space, an image instead of a guess, one lens per shot, one action per beat; statutes need visible evidence); ⑤ **When it won't come together, simplify the shot, not the wording**.

## 11. Pre-Delivery QA

- [ ] Every shot card has all four groups, and **shot numbers match across cards / logs / prompt files**?
- [ ] Every scene has a **master shot (first-second wide) + GEO spatial map + compass line**?
- [ ] Every asset has passed the **video stress test** (same location, same-frame assets, 10/10 recognizable)?
- [ ] There is a **version log**, and each iteration changed only one line?
- [ ] Key constraints are written as **statutes** (with a name, visible evidence, and an unusable-take criterion)?
- [ ] The period-object discipline for the set year is written into the plates and every prompt?
- [ ] Has a **generation supervisor** role been assigned, sending back shots that don't work during assembly?
- [ ] After picture lock, the order **cleanup → colour unification → sound** is followed, and "sound effects only" is written into every prompt?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution, or redistribution is prohibited.
