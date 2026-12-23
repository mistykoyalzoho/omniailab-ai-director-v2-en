---
name: omniailab-motion-sequence-energy-arc
description: Promotional-film energy arc template: establish a low–medium-high–peak structure for the whole film, then fill each section with shot cards.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Energy Arc

## Intent

Combine the rhythm rules scattered across R1–R3/Q5/Q8/P4 into a whole-film curve ready to fill in.
The reference film (1085f) and two independent recreations (900f each) all converged on the same
structure. It is a default, not a mandate: deviate deliberately by project and document deviations in the project spec.

## Sequence Structure

| Section | Duration share | Energy | Role | Candidate recipe cards |
|------|----------|------|------|------------|
| ① Brand opening | 8–12% (30s film); opening+hero introduction can total 20% (reference film) | Low | Wordmark letterpress + hold ≥1s (R1), handing off to the product page | Ink-Line Crosshair Opening |
| ② Single-hero introduction | 12–15% | Medium (highest material quality, slowest pacing) | One hero, one complete action arc ≥3s (Q5/R3), establishing the product's atomic unit | Spotlight Lock Card (+aesthetic-principles.md Q2 high-resolution rasterize technique) |
| ③ Feature build | 55–65% | Alternating medium-high⇄low | One distinctive feature per shot; each technique takes the lead only once (P4); insert breathing title cards as needed | Card Deal Fly-In / Typing Filter Through-Page / Stacked List Compression Bounce / Content Row Embedding / Self-Writing Document |
| ④ Launch-event finale | 13–16% | Peak (highest in the film) | Representative elements of demonstrated features surround the wordmark (Q8), sign-off hold ≥1s (R1) | Group Photo Launch |

Breathing title-card (paper title-card) rule: insert one after every 1–2 feature shots, each lasting
50–55f (≈1.8s), with 2–4 cards per film; introduce important features with a lead-in title card (C2).
The 10-shot reference uses 4 title cards, and each recreation uses 2; set density according to feature-shot count.

## Fill-In Workflow (Replaces ad-hoc Derivation)

1. List the product features (P4) and count the feature shots N.
2. Allocate total frames using the section table: reserve ①②④ and title-card budgets first, then divide the remainder equally across ③.
   **Reserve hold/rest frames first** within each shot budget (R1 settling ≥30f, batch ending 15f, R3)
   before animating; do not animate first and look for gaps afterward.
3. Alternate energy in section ③: high-energy shots (dealing/stacking) and steady-paced shots (interaction/field reading)
   shots in alternation. Place the most information-dense shots (documents/reports) before the peak finale;
   The reference film and both recreations place document/report shots in the final 2–3 positions before the finale.
4. Scan shots/ frontmatter for each slot and read every selected card in full.
5. Once shots are scheduled, select a transition at each cut (the six options in the Shot Handoff technique card),
   Record them in the storyboard's "Key animation" column; deduct transition frames from adjacent shot budgets.

## Known Pitfalls

- Imposing the structure as a universal style: section proportions come from one reference film (labeled as a single-case precedent),
  15s films or single-feature products can combine sections, but neither the ① hold nor the ④ peak may be omitted.
- Filling section ③ entirely with high-energy shots creates noise; alternation and title cards establish the rhythm.
- Repeating the tagline in a breathing title card: remove duplicate title-card/outro copy (P4 precedent:
  deduplicate the outro tagline).

## Reference Implementation

project/src/demo/Main.tsx AIFL_SHOTS section table (sum=1085f).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
