---
name: omniailab-motion-slam-entrance-moves
description: High-Energy Slam Entrance Trio — kanada-perspective-snap, score-slam, impact-burst-kit (affecting adjacent cards)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# High-Energy Slam

Applicable to: Heavy-hitting entrances for protagonist cards / KPI cards; hit feedback refers to the feedback after landing, whereas this card governs the entrance itself acting as an impact.
Duration: Single action segment 6–22f + impact aftermath ~16f + hold ≥45f
Energy: High

## Intent
The library's upper limit of force for entrance terminology has always been "dealing" from card-dealing fly-ins—fast but not heavy.
This card fills the "slam" tier with three flavors: A is directional sense—the card swings in clinging to the lens with fisheye-level exaggerated perspective, snapping flat with a "clack", embodying the stylish anime Kanada style; B is a sense of weight—the KPI card slams down at 2.5x size from in front of the lens, with the ring + dust particles + screen shake trio detonating on the same frame, carrying the weight of a sports score popup; C is a sense of propagation—building upon B's trio, the shockwave front sweeps across the left and right adjacent cards, visibly pushing them away before they spring back, "this hit shook the neighbors," communicating the magnitude of force through a single event.
Select based on narrative needs: use A to tell the audience "it's here", use B to tell them "it's heavy", and use C to tell them "it shook the whole scene."

## Trio Selection
| Style | Approach | Applicable Scenario |
|-------|----------|---------------------|
| A kanada-perspective-snap | perspective 300→1500px + rotate3d 58°→0 + scale 1.7→1 swung in over 18f, final 4f overshoot +5° snap flat, long slanted shadow settles to normal | Stylish debut for a single card; anime / snappy tone |
| B score-slam | Card slams down from scale 2.5/rotate 5° over 6f Easing.in(quad), landing frame triggers simultaneous ring expansion + dust particle scatter + screen shake | Heavyweight digital debuts for KPIs / sports scores |
| C impact-burst-kit | B's trio + shockwave front sweeps across adjacent cards calculated precisely by radius-distance, pushing adjacent cards out by 30px + rotate ±3° with damped spring back | "Full-scene shock" when neighbors already exist on the page |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Swung-in | 18f Easing.out(cubic), translateX -700→0 running concurrently with perspective distortion; blur 2px mid-flight, removed instantly upon settling | Faster than 12f loses the fisheye distortion readability, slower than 24f loses momentum |
| A Settling | rotateY overshoot +5° returning to 0 over 4f + 6px screen shake for 2f + long slanted shadow snapping to normal projection | The "clack" lives in the overshoot and rebound, not at the end of displacement |
| B Slam | 6f Easing.in(quad) (accelerating slam, not decelerating drop) | Ease-out landing is "setting down", ease-in is a "slam" |
| B Trio | Ring 80→860px/14f + dust particles 18–30px flying 160–320px + screen shake 18px exponential decay 4f | Original draft (720px/10px dust/8px shake) was imperceptible across all tiers; actual render multiplied by 1.5–2 |
| B Decoupling Pitfall | Ring/dust "expansion" uses out-cubic, "dissipation" uses linear frame timing | Using out-cubic for both makes the early phase run too fast, fading out right as it expands |
| C Affected Frames | Inverse solution from front edge passing adjacent card center distance (460px distance ≈ 3f post-landing); envelope cos(t/2)·e^(−t/8), hard-clamped to 0 at 40f | Adjacent cards moving on the exact same frame as the main card reads as whole-page jitter; a 3f delay achieves the "shockwave hit" feel |
| Outro | True static for ≥45f after all aftermath subsides | Double the usual heavy-hit hold duration (same as beat-cut B precedent) |

## Known Pitfalls
- The demo was tuned on grayscale/placeholder assets—parameters are tuning starting points, not finalized specs for actual production. First-time production must re-verify with real assets.
- All three styles feature screen shake. Within the same shot, only one source of screen shake is allowed across the screen shake family (Hit Feedback, Montage-Rhythm A/C); the three styles are also mutually exclusive within the same shot.
- Heavy audio dependency: A's "clack" and B/C's sonic booms must lock onto the exact same frame (Sound Design §4.5); silent versions of B/C's trio read as "cards convulsing".
- Style C adjacent cards must already be stationed and stable for ≥15f before being affected—if adjacent cards are still entering while being pushed away, the causal chain fails to read.
- Maintain the distinction from domino-cascade (Montage-Rhythm Style C): domino is a chain-reaction "relay entrance" (neighbors enter after being bumped), while Style C is "being shocked and shaken back to original position" (neighbors are already present)—do not mix them up on the same group of elements.
- Maximum of ≤2 slams per film; three or more times means every impact sounds as loud as none at all (P4).

## Reference Implementation
reference-implementations/effects/high-energy-slam-in/
(ImpactBurstKit.tsx / KanadaPerspectiveSnap.tsx / ScoreSlam.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
