---
name: omniailab-film-art-playbook
description: Film Art Layer · The workflow from script reading to directing actors — what to do first when you get a script, how to translate judgments into something actors can execute, and how to dispatch those judgments to each domain.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# 00 Script Reading and Directing Actors · Main Workflow

> **This is the main process that strings the 15 capability domains together.** When you get a script, a story synopsis, or even just "I want to shoot an XX," start here.
> Each capability domain answers the questions in its own cell (see the capability map in `SKILL.md`); this page handles only **sequence, stop points and dispatch**.
> Memorize three iron rules first: **the order cannot be reversed** (script reading → actor blocking → add the camera → edit); **every shot must carry a narrative beat**; **editing is enhancement, not rescue**.

---

## Step 1: Script Reading (Cannot Be Skipped)

**Output: a script-reading memo.** Moving to Step 2 without this step means everything afterward is damage control. The memo must cover at least these 8 items:

| # | Item to cover | Criterion | Reference |
|---|---|---|---|
| 1 | **Line (structure) + point (theme)** | You can say in **one sentence** "what kind of story this is and what it's about." If you can't = you haven't understood it; go back and reread | 01 |
| 2 | **Character objective cards** | Two lines per character: **what they want across the film** + **what they want in this scene**. Characters without answers will inevitably "float" | 02 |
| 3 | **Two through-lines of action** | The protagonist's through-line of action vs. the antagonist's **counter-through-line**. The villain cannot be merely an "obstacle" | 02 |
| 4 | **Dramatic unit breakdown** | How many units is a scene divided into? **One main action per unit**? The number of units is a matter of feel, not formula | 01 |
| 5 | **Narrative beat annotation** | Ask beat by beat: "Did the audience **receive** the change?" Beats that are only performance beats with no narrative beat need added devices | 01 / 03 |
| 6 | **Pivot annotation** | At which moment is each scene's strongest hit placed? If you can't say = the scene has no center of gravity | 01 / 05 |
| 7 | **Setup–payoff table** | List "plant—payoff" pairs. Planting without payoff / payoff without a plant are both structural holes | 01 |
| 8 | **Diagnosis** | Which act collapses (usually Act Two lacks conflict)? Which scene has **no "change"** (cut it or fix it)? | 01 |

**Stop point**: If item 1 can't be done, **do not proceed**. If items 5 and 6 can't be done, the scene hasn't been thought through yet — don't talk camera positions.

---

## Step 2: Directing Actors (Translating Judgments into What Actors Can Execute)

There is only one sentence pattern for directing actors: **verb + adverb**, not adjectives.

| Don't say | Say |
|---|---|
| "Be a bit sadder" | "When she starts talking, put the cup back on the table" |
| "It's very complicated inside here" | "He's waiting for her to speak first, but after half a second he speaks first" |
| "Play love and hate at once" | "He turns the photo face down, then turns it back over" (leave the emotion to the edit) |

**Write one three-part line per scene** (Mamet): **objective → action → shots**.
Example: "The objective of this scene = to get the grade revoked; action = arrive early; shots = someone walks to the end of a long corridor / turns the doorknob / sits down."

**Three hard rules**:
1. **Emotion is not the actor's job** — asking an actor to "play a breakdown" pushes the editor's work onto them (03 Framework 2).
2. **When an actor can't find it, first fill in the "given circumstances"** — don't add pressure on the emotion (03 Framework 4).
3. **When a line isn't landing, first try "play it faster"** — it works better than ten minutes of character backstory (03 Framework 5).

**Stop point**: If you can't write an "action" for a passage (only emotional adjectives), the scene **hasn't been thought through yet** — go back to Step 1 and fill in dramatic units and narrative beats.

---

## Step 3: Execution (Dispatching Judgments to Each Domain)

Proceed in the order of the iron rules, **don't skip steps**:

```
Script-reading judgment (01/02) → Actor blocking (05) → Add camera (04/05) → Cut (07)
                        ↑                    ↑
                Performance direction (03)  Sound/Lighting/Production design (08/09/10)
```

| What you need to solve | Which domain to read | Typical problem |
|---|---|---|
| Who should have the upper hand in this scene, and how it shifts | 01 (rounds) + 03 (subtext) | "The dialogue scene is flat" |
| How people move, where the camera goes | 05 | "Characters look posed in the frame" |
| Coverage falls apart as soon as two people talk | 04 (line of action / triangle principle) | "Can't tell who's looking at whom" |
| Who should get the close-up in this shot | 04 (shot size = assignment of attention) | "The audience missed the key point" |
| The scene is too dull | 08 (sound leads in) / 07 (rhythm) | "Flat, dragging" |
| The image lacks texture | 09 (lighting) 10 (production and costume design) | "Looks cheap" |
| How to shoot a genre film | 14 (genre practice) | "Wuxia/horror doesn't have the right flavor" |
| Want to borrow from a master | 15 (national cinemas and movements) | "How do I get that feel" |
| Not enough resources | 12 (production and set) | "Only one camera / very little money" |

---

## Triage Quick Reference: Symptom → Which Book to Check First

| Symptom | Check first | Common root cause |
|---|---|---|
| "The whole film is loose, though every scene is right" | **01** | No **line (main action)** defined |
| "The drama is too flat, no tension" | **01 → 03** | Scenes lack goal–obstacle–turn; or only performance beats, no narrative beats |
| "Can't tell who's looking at whom" | **04** | Crossing the line / no line of action drawn |
| "The actor played it but the audience didn't get it" | **03** | Performance beat ≠ narrative beat; lacking externalizing devices |
| "Lines sound like reading a script" | **03** | The actor is reading words, not **wanting something**; first "play it faster" |
| "Characters don't hold up" | **02** | Characters lack clear objectives; or ensemble members are interchangeable |
| "The villain is too weak" | **02** | Missing a **counter-through-line** |
| "The middle sags" | **01** | Act Two lacks conflict (no escalation) |
| "The ending is weak" | **01** | Act Three's resolution doesn't match Act One's gap |
| "No matter how I cut it, it's wrong" | **01/07** | Usually **not solved on set** — editing is enhancement, not rescue |
| "The image is flat" | **04/09** | Wide shots in front light, lacking foreground/background layering |
| "The style is off / looks like a student film" | **15/13** | No unified camera ethics or style constraints |

---

## Deliverables Checklist (What a Film Should Produce in "Pre-production")

1. **Script-reading memo** (the 8 items in Step 1 of this page)
2. **Character objective cards** (each character's film-long objective + scene objective)
3. **Comparison chart of the two through-lines of action**
4. **Dramatic unit and pivot table** (per scene: how many units, where the pivot is)
5. **Setup–payoff table**
6. **Per-scene "objective → action → shots" table** (for directing actors)
7. **Floor plan + camera plot** (feeds 05)
8. **Shot list / storyboard** (feeds 06)
9. **Sound reservation list** (feeds 08)
10. **Shooting schedule and risk sheet** (feeds 12)

---

## Relationship to Other Handbooks

- **This page is the entry point**: decide "which step to do now," then hand specific problems to the corresponding domain.
- **01/02/03 are the inner ring** (story, character, directing actors) — **lowest cost to change, highest return**; solve problems here first.
- **04~10 are the middle ring** (audiovisual execution) — this step only matters once the script reading is right.
- **11~15 are the outer ring** (references, genre, style, production) — used to find benchmarks, set style and control resources.

> In one sentence: **solve problems on the page first, then in rehearsal, and only last at the monitor.** Do it the other way round, and the cost is exponential.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
