---
name: omniailab-motion-color-block-step-wipe
description: Two stepped color-block takeovers: A expands a central bar to full frame through 3-5 hard steps, then pops in a badge after two more beats; B advances diagonally from a corner in 3 steps, carrying a page card forward.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Stepped color-block wipe

Applicable to: brand color transition/ chapter handover; "tough without easing" pixel game feel section; the solid color field after takeover is the stage for the next section
Duration: A ~ 2.5s (Grow 44f + Badge + hold) / B ~ 1.5 – 2s (3 Jump 30f + hold); demo Total 150f
Energy: Medium to high (energy comes from the frustration of "jumps" rather than speed)

## Intent
Curry's wipe class is all about continuous sweeping - the boundary is pushed past at a constant speed or slowly. This card is reversed:
**Zero interpolation and zero easing throughout the process**, the color blocks grow like blocks in an old-school pixel game, and each jump is a hard cut,
Completely still between jumps. The beat itself is the rhythm: 3 – 5 sounds "click, click, click" every time
Smooth sweeps add a sense of declaration. Variant B adds another layer: when the color block is advanced, a content card is taken with it.
Discrete jump - the card is not tweened, it reads "the whole block is moved in", and the color block is for transportation, not decoration.

## Core animation
- The core is the stepVal frame threshold lookup table: frame jumps to the new value instantly when it crosses the threshold, without interpolation——
  This is the grammatical constitution of this card. If you add slow motion anywhere, the whole card will feel broken.
- A type: width/height two-axis step jump (demo: w 0 → 280 → 820 → 1340 → 1920 @ 8f interval;
  h (first make horizontal strips and then fill them vertically), first make long strips and then cover them all - only when the two axes are not synchronized can there be a sense of "growth"
- The A ending badge also uses a step to simulate overshoot: scale 0 → 0.55 → 1.12 → 1 three jumps (52/58/63f)
  ——The same syntax is used throughout. If the badge is used spring, it will appear "from another film"
- B formula: clipPath polygon Diagonal advancement amount p minutes 3 gear hard jump (0 → 42 → 106 → 200,
  p=200 full coverage); carry the card according to the same batch of thresholds to check the table jump position (offscreen → 3 stops)
- Jump interval 6 – 12f is not equally spaced - equal distance is read as GIF, dropped frame, non-equivalency is read as "beat"

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| number of steps| A 4 – 5 jump / B 3 jump| ≥ 7 jump is read as low frame rate scrolling instead of step; 2 jump is read as flash cut|
| Tick interval| 6–12f | <5f The eyes can't keep up with the "jumping a few steps";> 16f The static reading in the middle is stuck.|
| badge overshoot| 0.55 → 1.12 → 1 Third gear hard jump| Change to continuous spring which breaks the syntax; overshoot file > 1.2 is read as a bounce animation|
| Carry card| Jump at the same time as the color block, rotate - 4 ° fixed angle| If the card is tweened and slid, the "whole piece handling" feeling will be completely lost; changing the angle step by step will be read as jitter.|
| Bevel angle clip| polygon Right triangle grows from the corner| Rounded edges/feathering will break the "hard edge" character design|
| Take over hold| After it is fully covered ≥ 30f, let the solid color stand for a while before proceeding to the next section.| The content was uploaded as soon as it was fully covered, and I couldn't even finish taking a breath during the "full-frame takeover" scene.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Division of work with geometry erasure transition: clock-wipe/blinds is a continuous geometric boundary sweep (smooth system),
  This card is a discrete step (frustration series) - when two series of the same film are used together, they must be separated into paragraphs. If they are close to each other, they will look like bug.
- Relationship with camera handover: This card is a "transition + takeover" complex (the color block is left as the background color of the new scene),
  Use shot transitions selection for pure handovers without leaving any scenes. Don't create a color block just for the sake of transitions.
- **Strong dependence on sound**: One click for each jump (same as the kick logic of Flash Smashing Big Characters)——
  The silent version of the step can easily be read by the audience as player lag.
- The "intentional sense" of the step is established by contrast: other elements in the same paragraph must be smoothly tweened, and the whole film has steps everywhere.
  No one believes this is a design
- Actual brand color: The color block uses the main color of the brand, A/B, the same piece of the two styles can be used once each but the color can be changed (demo blue/red);
  Using the same color twice is read as material reuse

## Reference implementation
reference-implementations/transition/color-block-step-wipe/
 (ColorBlockStepWipe.tsx)
Original film source: notion-ai 1.5 – 3.5s (A central step) + 26 – 27s (B oblique full-frame takeover)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
