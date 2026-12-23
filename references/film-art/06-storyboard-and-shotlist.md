---
name: omniailab-film-art-06-storyboard
description: Film art layer · Storyboards and shot lists — three stages of refinement from prose storyboard (one sentence per shot) to drawn storyboard to shot list; storyboards as communication tools; coverage as an editorial fallback.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# 05 Storyboards and shot lists (turning design into an executable plan)

**Purpose of this domain**: Turn blocking and camera positions on paper into a plan that **the crew can follow without confusion and that gives post-production all the footage it needs**.

---

## Core principles

### 1. Prose storyboard (Prose Storyboard) — an underrated tool (FR-11)
> "The benefit of a prose storyboard is that it gets you thinking about the visual aspects of your film without making a big deal out of it..."
> "storyboards alone is to indicate clearly the narrative beats each shot conveys. They jump out at you. And if you discover a missing beat, it is easy to fix."

**Method**: Write one sentence per shot, using this fixed format:

```
Shot __ | camera position __ | shot size __ | content: ______ | narrative beat: ______ | duration __ seconds
```

**Why it works**:
- You can storyboard even if you cannot draw;
- Assigning one narrative beat to each shot makes **missing beats immediately visible** (its greatest benefit);
- It is 5–10 times faster than drawing storyboards, and revisions cost very little;
- **A natural fit for AI video generation**: the prose storyboard already provides the structure of a prompt.

**Note**: A prose storyboard does **not** specify frame size or detailed composition (as Proferes explicitly states); those belong to drawn storyboards and on-set cinematography.

### 2. Prose storyboard → drawn storyboard → shot list: three stages of refinement
| Stage | Deliverable | Question resolved | When |
|---|---|---|---|
| First refinement | Prose storyboard | Are the structure and narrative beats complete? | After script analysis + blocking |
| Second refinement | Drawn storyboard | Frame size, composition, eyelines, axis of action | When coordinating with art/props/VFX |
| Third refinement | Shot list | Shooting order, equipment, duration | Before the call sheet |
("The Art of the Storyboard", "Storyboarding")

### 3. Storyboard is a communication tool, not an art assignment (GL-storyboard)
It serves three groups: cinematography, art/props, and VFX/editing. **Judge it by whether they understand it on first viewing, rather than by drawing quality.**

### 4. Coverage (coverage) is the editor's fallback (GL-coverage)
Master shots and coverage shots **ensure editability**. However—
**Coverage cannot replace design**. A film built entirely from coverage will feel flat in the edit.

---

## Decision rules

| Situation | Rule |
|---|---|
| Good at drawing, but short on time | Make a prose storyboard; reserve drawings for key shots (fulcrums, effects shots) |
| VFX/effects shots | Drawn storyboards are mandatory (miscommunication costs far more than drawing) |
| Limited time on set | Sort the shot list by **camera setup**, completing shots with the same lighting/camera setup together |
| Missing shots discovered in the shot list | Add them immediately — the cost is 1 now versus 100 on set |
| Two shots cover the same beat | Delete one or combine them (unless the repetition is deliberate) |
| Limited actor/location availability | Schedule irreplaceable resources first (see `12`) |

---

## Workflow

1. **Gather inputs**: Script-analysis notes (`01`) + floor plan and camera-position diagram (`05`).
2. **Write the prose storyboard**: One sentence per shot, using the format above. Work through each dramatic block.
3. **Check narrative beats**: List the beat conveyed by every shot — **are all beats covered? Are any duplicated?**
4. **Create the shot list**: Combine entries in a table (camera position/shot size/content/order/notes), then group setups to optimize shooting order.
5. **Flag risks**: Mark effects, animals, children, explosions, underwater work, and weather dependencies separately (→ `12` scheduling).
6. **Flag sound requirements**: Mark shots requiring production sound or a clean recording/image (→ `08`).
7. **Draw storyboards**: Illustrate only key shots (fulcrums, VFX, complex blocking).
8. Completion criteria: Every shot-list row has a narrative beat; no shots are missing; effects/risks are flagged.
9. Stop criterion: **Do not go on set while required shots are still missing**.

---

## Checklist

- [ ] Every prose-storyboard shot specifies its narrative beat
- [ ] All narrative beats are covered, no repetitions (except deliberate repetitions)
- [ ] Shooting order has been optimized by grouping camera setups
- [ ] Key shots have drawn storyboards
- [ ] effects/hazards/external dependencies are flagged
- [ ] Shots requiring production sound or a clean frame are marked
- [ ] Every shot has an estimated duration (for editorial rhythm)

## Failure modes

| Failure | Symptom | Correction |
|---|---|---|
| Skip the prose storyboard and start drawing | Beautiful images, missing structural beats | Write first, draw second |
| Treat storyboards as art assignments | The crew cannot understand them | Require clarity on first viewing |
| Rely entirely on coverage | The edit feels flat | Return to `05` and design the scene |
| Shot list ignores camera setups | Repeated lighting moves on set | Regroup by camera setup |
| Discover missing shots on set (related to CX-01) | Post-production lacks footage | Fill the gaps before the stop criterion |

## Library references

- "Film Directing Fundamentals", Proferes (extracted text) — Chapter 6: prose storyboards, floor plans and camera positions, narrative-beat checks (FR-11 / PR-02)
- "The Art of the Storyboard", John Hart (page images) — storyboard responsibilities and industry practice
- "Storyboarding" (page images) - storyboard specifications and legends
- "A Comprehensive Guide to Screenwriting Software" (extracted text) — capabilities of StoryBoard Artist / Celtx and similar tools (software guidance, not methodology)
- Related: `scripts/ccitt.py` restores image pages from "Storyboarding" and "The Art of the Storyboard" to readable images for layout reference

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director, full edition (omniailabx.com)— Copying, sharing, or redistribution without authorization is prohibited.
