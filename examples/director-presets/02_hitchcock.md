---
name: omniailab-director-02-hitchcock
description: Director Preset 02 | Hitchcock — Deliver secrets to the audience first, creating suspense through information asymmetry and delay.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hitchcock | Alfred Hitchcock

> **One-liner**: Give the secret to the audience first, then let the character walk into it slowly—the waiting itself is the sequence.
> **Trigger words**: Hitchcock, suspense, tension, stalking, mistaken identity, single-scene character lock-in

## I. Applicability and Inapplicability

**Applicable**
- Suspense, thriller, crime, psychological horror; tracking scenes, mistaken identity and identity swapping, locked-room sequences.
- Sequences requiring threats to be manufactured in **everyday spaces** (staircases, kitchens, offices, train compartments, restrooms).
- Single scenes in shorts and commercials that need to pin the audience to their seats for 20–60 seconds.

**Inapplicable (Use who instead)**
- Haunted-house style horror requiring **synchronized ignorance** between audience and character → Use **Refn** (13) or **Park Chan-wook** (17).
- Auteur cinema requiring open-ended imagery → Use **Tarkovsky** (08) or **Malick** (18).

## II. Counter-examples: Most Easily Confused Adjacent Directors

| Adjacent Style | Difference in Mechanism |
|---|---|
| **Fincher** | Fincher uses a **systemic perspective** (surveillance angles, behind glass, end of a corridor) for objective observation; here, the camera is a **voyeur with a body**, and the "look—what is seen—reaction" three-shot structure must account for over half the shot count, implicating the audience as accomplices. |
| Modern Jump-Scare Thriller | Jump scares rely on the audience **not knowing**; here, the audience **must know first**. The interval between "danger revealed to the audience" and "reaching the character" must be **stretched to 20–60 seconds**—in jump-scare style, this interval is 0 seconds. |
| Horror Movie Darkness | The threat occurs in a **bright, tidy, and currently occupied** space. What drops is **clutter**, not illumination; the contrast remains a hard 4:1, but **shadows must be recognizable geometric shapes**, not massive blocks of black swallowing detail. |
| Split Screen and Gimmick Juxtaposition | Information asymmetry is handled by **editing order and off-screen space**, not screen division. The audience must "remember" the other space rather than see it simultaneously. |
| Splatter Film | Violence is accomplished through **fragmented inserts + sound**: the average shot length can plummet from 4–9 seconds down to 0.4–1.5 seconds, but **the complete action never appears in a single shot**. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- The core is a one-sentence information gap: **"The audience knows X, the character does not know X."** If this sentence cannot be written, this style should not be used for the sequence.
- **The MacGuffin only serves to move characters**; the camera's attention must always remain on guilt, desire, and the audience's complicity. If removing the MacGuffin collapses the sequence → it means it was written incorrectly.

**2 | Space and Camera Placement**
- At the start of the sequence, use a wide shot to **lay out the room map all at once**, and all subsequent shots must be valid within this map.
- The camera is a **voyeur**: camera angles are frequently "partially blocked" by furniture, doorframes, or curtains, with the audience looking through gaps.
- Three countable beats: Danger seen by the audience → Character approaches danger → Danger arrives. Each beat has its own duration.

**3 | Optics and Depth of Field**
- Wide-angle lens to lay out the map; standard focal length for an objective, neutral eye; **medium-telephoto for "selective gaze"**—compressing distant danger into the audience's field of view, putting the character and danger in the same frame while remaining mutually oblivious.
- Give a medium-telephoto close-up to the object carrying the secret, and **use the exact same framing every time it appears thereafter** (same framing = same psychological marker).

**4 | Light, Shadow, and Color**
- Lighting ratio 4:1, shadows retain recognizable geometry. Dominated by neutral cool gray, off-white, and furniture wood tones—**the cleaner the frame, the harder the audience has to work scanning every corner for the character.**
- Light sources are mostly everyday practicals (table lamps, hallway lights, light through windows), but **shadow shapes must be deliberate**: stripes formed by window blinds, banisters, or door gaps are useful grammar.

**5 | Time and Editing**
- Baseline average shot length 4–9 seconds; violent moments plummet to 0.4–1.5 seconds.
- **Delay is the primary subject**: break the waiting into 3–5 countable beats rather than letting a single long take hold.
- After each tightening, drop **a light line of dialogue or a mundane action** to prepare for the next tightening (alternating looseness and tightness, never tight all the way through).
- Single-character subjective sequences can use a squarer aspect ratio to compress escape space on the sides.

**6 | Sound and Performance**
- Assign a **"clock" sound** to the sequence (dripping water, pendulum, distant construction, heartbeat-style low frequency), and write it into the sound cue sheet.
- **The villain must be polite**: courteous, methodical, steady pace of speech—the threat arises from the gap between civility and calmness.
- Performances demand restraint: fear is carried by **breathing, small hand movements, and a slight delay in the gaze**, not by screaming.

## IV. Style Parameters (Selection Console)

```yaml
style_id: hitchcock
lens_character: Flagship modern primes
focal_bands: [Wide, Standard, Medium-Telephoto]      # Wide establishes map / Standard objective eye / Medium-telephoto for gaze compression
aperture_band: Balanced depth of field
camera_prefer: [Static, Slow tracking lateral move, Push-in past obstructions, Subjective POV three-shot]
camera_avoid: [Handheld shake, Orbit, Motivatedless crane, High-speed zoom]
motion_budget: Low
lighting: {ratio: 4:1, shadow: Recognizable shapes with detail retained, source: Everyday practical light}
palette: {dominant: Neutral cool gray, off-white, furniture wood tones, saturation: Low, contrast: Medium}
editing: {asl_s: 4–9 baseline / 0.4–1.5 violent moments only, delay_beats: 3–5 countable beats, rhythm: Alternating loose and tight}
sound: {clock: Designated clock sound running through sequence, violence: Sound first, fragments after}
performance: {villain: Elegant, polite, steady speech pace, fear: Carried by breathing and subtle hand movements}
aspect: 1.85:1; single-character subjective sequences can be cropped to 1.66:1
clip_s: 3–6 delay beats / 1–2 fragment inserts
negative: [Splatter close-ups, Complete violent action, Camera shake, Split screen, Large blocks of detail-free black, Unmotivated gimmicky camera movement]
```

## V. Actionable Checklist

1. Write a single line of "**The audience knows X, the character does not know X**"; if you cannot write it, change the style.
2. Set the danger arrival time in seconds (20–60 seconds), and break it down into 3–5 countable beats.
3. Select an **object carrying the secret**, give it a medium-telephoto close-up, and use the exact same framing every time it appears thereafter.
4. **Draw the room map once** using a wide shot, and ensure all subsequent shots are valid within this map.
5. Assemble the "—what is seen—reaction" three-shot structure for each subjective sequence, and verify that all three shots share the same line-of-sight axis.
6. Assign a **clock sound** to the sequence and log it in the sound cue sheet.
7. Deliver violence strictly in fragments: list 3 partial shots, never film the complete action.
8. Follow the tightest beat with a light line of dialogue or an everyday action.

## VI. Integration with Other Layers

- **Takeover**: Information rhythm (when to let whom know what), voyeur camera angle grammar, delay beat partitioning, violence fragmentation rules, clock sound.
- **Maintain Film Defaults**: Lighting ratio details can reference `CAMERA-LIGHT` setups (recommended "High-Contrast Three-Point"); positioning and occlusion relationships belong to `BLOCKING`; block sequence and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "shadows are recognizable geometric shapes" must be written as visible descriptions (blind stripes, banister projections).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is prohibited.
