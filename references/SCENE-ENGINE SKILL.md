---
name: omniailab-scene-engine
description: Script Engine Layer — a five-element dramatic engine and script stress test; within the pipeline it only diagnoses, never rewrites scenes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Script Engine (Five Elements · Stress Test · Three-Tier Fixes)

**A structural checkup for the script.** In AI filmmaking, you pay real money to discover that a scene doesn't work — you only find out after generating it. So **before generating a single shot**, run every scene through this engine.

> **Relationship to the Film Art knowledge layer**: this layer is an **audit tool** (element-by-element verdict → the single weakest point → three-tier fixes); it only diagnoses and never rewrites scenes. **The methods and criteria for script reading** (spine / dramatic blocks / narrative beats / pivot / three-act functions / setup and payoff / two-way anticipation in conflict) come from `FILM-ART SKILL.md`, with item-by-item grounding in `film-art/01-story-and-script.md`. When both apply: **this layer governs verdicts on structural elements; the Film Art layer governs directorial interpretation of the script**; **neither layer rewrites scenes** — all rewrites are the creator's call.

## Position and Boundaries in This Pipeline

- **This layer sits at the very front of the pipeline (before P0 / within P0A)** and handles **script structure only**; it doesn't deal with shots, assets or prompts.
- **Diagnosis only by default.** The main flow of this skill handles only **locked scripts** (no scene rewrites, no added characters, no added dialogue, no changed endings). So within the pipeline this layer is used in **AUDIT** mode: element-by-element verdicts + identify the **single weakest point** + suggest fixes, **with the creator making the call**; the agent may not rewrite scenes on its own.
- **WRITE / CO-WRITE modes sit outside the pipeline**: enabled only when the creator explicitly says "write this scene for me / give me a few options." The script isn't locked yet at that point; it still goes through this layer, and the output goes back to the creator to lock before entering P0.
- **Not counted as a separate sub-skill**; it is the standard for the script layer.

## When to Call It · How to Call It

| When | How to use |
|---|---|
| **The user drops in a script / outline / scene and asks "does this work?" "where is it weak?"** | Run AUDIT: element-by-element verdicts, output the single weakest point and three-tier fixes. **No rewrites** — suggestions only |
| **During P0A script breakdown** | Use this layer to annotate each scene with a structural verdict (especially "is the reversal inert?"), **presented as part of the breakdown**; if the creator wants changes, go back to the script layer, then restart from P0 after revisions |
| **The user wants a new scene / several options** | Run WRITE / CO-WRITE (outside the pipeline). Multiple options must differ in **tactic and/or reversal**, not just in tone |
| **Structural questions about a full script** | First **break it into sequences** by "crisis opens → crisis resolves," then audit sequence by sequence |

## 1. The Five-Element Engine (the definitions are precise — do not substitute textbook versions)

### 1. Goal

**The one thing, unchanging from start to finish,** that the protagonist fights for: to fix a problem that has **already been established**, and to reach the outcome that resolves it as fast as possible.

- "Already established" means **everything laid down before** — it can be deep backstory, a few scenes earlier, or even **a minute ago** (the mess left by the previous scene is the "past" this scene has to fix).
- **The main goal never changes**, and the protagonist is **never wrong** about the goal.
- **Every scene's goal must be a link in the causal chain leading to the story goal.** Test: **delete the scene entirely; if the chain to the story goal still holds → the scene fails the "goal" test.** No orphan scenes allowed.
- The protagonist **can** be wrong — but only about **tactics**, never about the goal.
- **"What he should have done" is not a standalone test.** The right action is determined jointly by **obstacle + stakes**; the circumstances make the right action unavoidable (he can't pitch drenched in sweat — security would stop him at the door). If the stakes were different (life or death), the same obstacle (being dirty) wouldn't hold. So "the right tactic" is the one **forced out by the obstacle and the stakes**. If the protagonist takes a tactic **the stakes don't justify**, flag it and state whether it's a flaw or deliberate self-sabotage.

### 2. Obstacle

**A formidable situation that puts "a link on the path" or "the whole goal" in jeopardy.** It is a **threat**, not merely a **cost** — it makes that link (or the whole goal) **capable of failing**.

- It can be a **branching space that has to be searched** (many folders to dig through, time, patience, focus, no interruptions), or a **single hard wall** (a dead battery — you can't search a dead machine). **A single hard wall usually spawns a new sub-goal**, with its own terrain (find a charger → none at home → go buy / borrow one).
- Obstacles have **two scales**: **local** (threatens the current link) or **global** (threatens the whole goal). **Specify which, every time.**
- The obstacle is **the thing that forces the protagonist to make a choice or change tactics**. No jeopardy → no tactic needed → no drama.
- Audit test: **name what is in jeopardy and at what scale.** If nothing is truly in jeopardy, the obstacle is fake and the scene goes slack.

### 3. Tactic

**The move forced out by the threat** — a **reasonable guess** based on the protagonist's **current (usually incomplete) knowledge**. It is **search under uncertainty**, not "a mistake out of stupidity."

- A "wrong" tactic isn't dumb. It's a **reasonable probe** into a space he can't see in full (looking in the "Pictures/Family" folder for that photo — it isn't there; and now he **knows** it isn't there). The protagonist **misreads the obstacle, the inputs and outputs, or the situation**; he can't see what the truth would reveal. The essence of the engine is **a gap between knowledge and truth**: the distance between what he believes and what's actually the case.
- **Every failed tactic must return information**, narrowing the search and reshaping the next move. Drama comes from **narrowing**, not punishment.
- Audit test:
  - Good: the tactic is a reasonable bet based on available information, **and its failure tells him (and us) something new**.
  - Weak: a tactic he had no reason to try; **or a zero-information failure** (he learned nothing, the search didn't narrow — spinning in place, digging through the same folder again).
- A failed tactic **is a weakness only when "the failure taught nothing."**

### 4. Reversal

**A turn contrary to expectation.** It takes three forms:

1. **My own action turns around and bites me** — an action I took for something starts working against that thing (I shower for the pitch → the shower makes me late and I miss the pitch).
2. **Hidden agency is revealed** — the thing/person I thought I was acting on (or that seemed neutral) has actually been **acting on me** all along, either helping or hurting me (the buyer had been engineering my failure all along / quietly backing me). This is a thriller move, often triggered the moment **the truth gap closes**.
3. **General case**: the situation turns in the opposite direction from the tactic's intent.

**Quota rule**:

- **At least one reversal per sequence**, more is fine. A single scene can be pure escalation; but **a resolved sequence with zero reversals fails**.
- **Sequence** = the run of scenes from when a specific crisis (an obstacle threatening a link / sub-goal) **opens** to when it **resolves** (overcome, or it defeats the protagonist and forces a change of course). A link on the path = a sub-goal, defined by the obstacle threatening it.
- **Sequences nest** (a dead battery spawns "go buy a charger," which is its own mini-sequence). **Every resolved unit needs its own reversal**, labeled by scale: full sub-goal sequence vs. internal sub-sequence.

### 5. Value Shift

**The "re-judgment of this person" in the audience's mind, triggered by the reversal.** This is the keystone, and the most commonly misunderstood link. It **doesn't happen on the page; it happens in the audience's head**.

- Every reversal forces the audience to **re-judge** the character. For example, the judgment trajectory of a single protagonist across multiple reversals: *nice guy → a pro → a bit cunning → no, he's desperate → a devoted son → he's actually just a kid → this is what a real man should be → a man*.
- Core rule: **a reversal without a value shift is inert.** A structural turn counts as a reversal **only** if it moves the audience's judgment of **this person**. If you can't name the audience's **"before judgment" and "after judgment,"** the reversal is dead weight, no matter how much the plot flips.
- Value shifts across a sequence should form **a designed, ever-deepening arc**, not random back-and-forth flipping. The audit looks at the **trajectory**: are these re-judgments building a surprising, deepening portrait of the character, or just oscillating?

## 2. The Full Causal Chain (the backbone of everything)

```text
Goal (fixed engine; every scene is a link in the causal chain leading to it)
→ Obstacle (formidable situation that puts a link or the whole goal in jeopardy; specify what's in jeopardy + scale)
→ Tactic (the move forced out by the threat; a reasonable guess based on current knowledge; its result must return information and reshape the next move)
→ Reversal (a turn contrary to expectation: my action bites me back, or hidden agency is revealed; at least one per sequence)
→ Value Shift (the reversal forces the audience to re-judge the character; no value shift → the reversal is useless)
```

## 3. Three Modes

- **AUDIT**: the creator provides existing scenes / sequences / an outline / a full script to test and diagnose.
- **WRITE**: the creator asks you to write a scene or produce an option.
- **CO-WRITE**: back-and-forth iteration — they write, you give options and fixes, and so on; audit logic runs continuously throughout.

## 4. Audit Process

Walk the chain in order (reversals and value shifts must be evaluated within **the sequence they belong to**):

1. **Goal**: state the scene's goal in one sentence. Is it a link in the causal chain to the story goal? Run the **deletion test**. Don't know the story goal → ask first; otherwise the goal can't be fully audited.
2. **Obstacle**: name the formidable situation, **exactly what it puts in jeopardy**, and at **which scale** (a link / the whole goal). Nothing truly in jeopardy → flag as slack.
3. **Tactic**: identify the tactic. Is it a reasonable guess based on current knowledge? Is it **forced out** by the jeopardy? Does the result **return information**? Flag zero-information failures and unmotivated tactics.
4. **Reversal**: locate the reversal within the sequence. Which form is it? Confirm **at least one per resolved sequence**. Zero → fail.
5. **Value Shift**: for **every** reversal, name the audience's **before judgment → after judgment** of the character. Can't name it → the reversal is **inert** (flag as a priority fix). Then assess the overall **trajectory**: a deepening design, or random oscillation.

### Output Structure

```text
Scene/Sequence: <one-line locator>

Chain Check
• Goal — <verdict + one sentence>
• Obstacle — <what's in jeopardy + scale + verdict>
• Tactic — <forced out? reasonable guess? returns information? verdict>
• Reversal — <form + present? at least one within the sequence? verdict>
• Value Shift — <before judgment → after judgment for each reversal; write "inert" if it can't be named; plus a trajectory note>

Single weakest point: <the one element whose fix yields the biggest gain>

What if...
1. (Minimal change) <keep the creator's version, change only the single weakest point; everything else still holds>
2. (Clean fix) <a fully working version, even if it strays further from the original>
3. (Optional) <only when genuinely necessary / genuinely additive>
```

## 5. Five Disciplines

1. **The definitions are precise, not textbook.** Reread the relevant element's definition before judging or writing.
2. **The reversal quota is hard**: ≥1 per resolved sequence.
3. **Break into sequences first, then audit.** A full script must be broken down first, then the chain walked sequence by sequence.
4. **The most common real failure: the "inert reversal" that flips the plot but doesn't move the audience's judgment.** Always root it out first.
5. **Multiple options must differ in tactic and/or reversal** (so the value shifts differ), not just in tone.

## 6. Pre-Delivery QC

- [ ] Does every scene pass the **deletion test** (delete it and the chain to the story goal breaks)?
- [ ] Does every obstacle specify **what's in jeopardy** and **its scale**?
- [ ] Does every failed tactic **return new information** and narrow the search?
- [ ] Does every resolved sequence have **at least one reversal**, with a clear form?
- [ ] Can every reversal name the audience's **before judgment → after judgment** (no inert reversals)?
- [ ] Do the value shifts form a **deepening arc** at the sequence level, rather than random oscillation?
- [ ] Throughout, **diagnose only, never rewrite scenes**; every rewrite is the creator's call?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
