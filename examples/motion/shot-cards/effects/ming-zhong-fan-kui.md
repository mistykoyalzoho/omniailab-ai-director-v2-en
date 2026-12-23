---
name: omniailab-motion-impact-feedback
description: Two types of hit feedback: hit-counter combo count(frame+damage numbers+combo Jump word), anime-impact anime blow frame(Negative+Concentrated line+dispersion)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# hit feedback

Use cases: Element placement/impactful"Hit moment": smashed in, Crash stop plus game-level feel; Choose according to strength ladder
Duration: n/a(Elemental techniques, Parasitic on the positioning action; Please see the parameter table for the number of frames occupied by each type.)
Energy: High(instantaneous impact)

## Intent
The elements are smashed into place but not"Hit"moment, Read in position PPT fly in.game juice
(Vlambeer screenshake theory)Show with anime impact frames gave the same answer:
Those few frames of hits bite the time, The momentum is transmitted to the audience.Two formulas are a ladder of strength:
B Using local frames to stack damage numbers and combo Jump word, Cut the feature list into a set of combos,
The strongest sense of narrative; C It's the hardest punch: hit stop 3 Frame flip negative film concentrated line, The highest level of emphasis,
most stylized.

## Two-type selection table
| formula | practice | Use cases |
|----|------|------|
| B hit-counter combo count | Three cards hit one after another, every hit = frame 2f + Damage figures increase + ×N Count skip words and add codes one by one | Function point continuous segmentation: "Many functions"Speak with combos; Strong gamification language |
| C anime-impact blow frame | crash-zoom Stopped 3f Invert the entire negative + radiation concentration line + Red and cyan dispersion, No. 4f Withdraw all | The only climactic punch in the whole film; Emphasis level capping |

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| B Rhythm | Three cards each separated 30f, before hit 10f ease-in(quad) smash down; Global freeze per hit 2f | Evenly spaced"combo"sense of rhythm |
| B damage numbers | landing point scale 1.4→1 + float up 40–60px + 12f fade | fade >16f sloppy, cover next hit |
| B counter | pulse peak 1.3/1.45/1.6, rotate −2/−4/−6°, Font size increment, `exp(−t/2.4)` fall back | Increasing weight one by one is the key to destiny: Three times the same size cannot be read"The more the beating, the harder it gets" |
| C Jerky push and stop | crash-zoom 6f ease-in(cubic) push to 2.4x, The stuck heart converges to the center of the screen | Push parameters urgently Push and hit card |
| C impact frame | Stop and start 3f: `invert(1) grayscale(1)` + 30 Root Wedge Concentration Line(every 1–2f Change form)+ red/cyan negative copy screen Overlay ±8px Dislocation; No. 4f Withdraw all | 3f It's dessert: 4f Start with the audience"see clearly"Negative, The magic is revealed |
| C Restore screen shake | No. 4f from 6px exponential decay(τ≈2.2f), ~12f Collect dry | The amplitude must exceed the naked eye threshold(Sensibility jurisprudence) |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- B frame**Must be global**: Background scrolling should also be frozen together, Otherwise it cannot be read"time is
  bite", Just like that card dropping frames.demo Use unity remap frame df Driving all layers is the life gate;
  Wei Shanbai and others"It also happens during freezing"The effect uses real frames f drive
- frame remap with Speed freeze Same technical roots, Don't use two cards on top of each other for the same lens.:
  two sets remap fight each other, Rhythm read as glitch
- C The negative frame is very popular in films with a paper-and-ink aesthetic.: Only one climax, and must be
  impact Sound effects are implemented in the same frame(Foley goes sound-design), Silent negative frames read as flashing
- B gamification language(damage numbers/combo It's a bright game plot), Product tone
  Use with caution when serious
- B After multiple frame frames in the formula, the real frame is more than the animation time and the accumulated frozen frames are, When arranging lens budget
  press `true hit frame = animation hit frame + Frozen frames` Convert(demo HITS_REAL)

## Reference implementation
reference-implementations/effects/ming-zhong-fan-kui/
(AnimeImpact.tsx / HitCounter.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
