---
name: omniailab-motion-outro-group-photo-launch
description: Elements from the film fly in from all directions to surround the wordmark; a crane landing, stage lighting, and gold dust create a launch-event finale
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Group Photo Launch

Use cases: outro/brand ending; a full-lineup final composition for a multi-feature product
Duration: about 4.8s (145f)
Energy: Peak (highest point of the film)

## Intent
Recall one representative element from every demonstrated feature for a group composition, then introduce the wordmark last; the audience leaves remembering that these elements belong to one product. Stage it like a launch event, reaching the film's highest energy.

## Core Motion Design
- 9 page elements (nav/cards/content bars/search box/stats bar/document header) fly in from four directions with rotation; landing uses an accent-color glow (amber in the reference film)
- Introduce the wordmark letter by letter with a letterpress effect; all elements recede to support the hero; grow the rule and shoot extension lines outward
- crane move: the group composition rotates rotateX 4°→0 and scales down into position, followed by a slow push-in
- Three launch-event atmosphere elements: opening light sweep, stage light behind the wordmark, and rising gold dust
- Blur the background page into depth of field

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Element entrances | 9 elements cued every 3f from 4, each flying 12f; initial offset ±360–500px; render order=cue order, later arrivals on top | Represent every demonstrated feature (Q8 self-check); viewers notice missing elements |
| Entrance easing | bezier(0.34,1.4,0.44,1) | Code-comment lesson: old bezier(0.25,0.9,0.3,1) "never crossed 1", so it had no true overshoot; y1 must be >1 for a landing bounce |
| Flight pose | In flight rot×2→settled rot (within ±5°), scale ×1.12→1; ghost lags 8%, blur 8px; landing accent glow 6f (0.35→0), multiply | Settle within ±5°; the group composition should feel orderly without rigidity |
| Supporting elements recede | On wordmark entrance, 42–50f, all elements opacity −12%, saturate −8% | Supporting elements must yield when the hero enters; otherwise the wordmark cannot dominate 9 elements |
| crane move | `perspective(1400px) rotateX(4°→0) scale(1.06→1)` settles over the first 40f, then slowly pushes +0.035 | Even 4° is enough to convey a crane landing; a larger angle may cause dizziness (inference) |
| Atmosphere trio | Light sweep 2–14f (600px overlay, peak opacity 0.12); stage light 42→50→58f, 0→0.5→0.25; 20 gold particles, 2–3px, opacity 0.15–0.35, all parameters derived deterministically from index | Particle/light parameters must be deterministic (hard rule: reproducible renders); more than 30 gold particles starts to resemble snow (inference) |
| Wordmark | Letter delay=42+i·1.8, 8f; rule grows 58→70f, 190px extensions shoot outward over 8f and fade over 6f; tracking breathes 62–66f; background page blur 0→14 within 24f; sign-off hold 30f after settling | Hold the settled wordmark for a full 1 second (R1 decision); omit explanatory outro captions for a clean finish (C1 exception) |

## Sound
Fixed three-beat phrase: riser-cine builds into assembly (reference sync f945)→ impact-deep-whoosh hits the wordmark stamp (f980, vol 0.55, film-wide peak)→ sparkle accents the rule (f1005). This is the only segment phrase unchanged since the reference film's final cut (S2; see sound-design 4.3).

## Known Pitfalls
- Initial endings are almost always too restrained (Q8: quiet signature→group composition→launch-event escalation); design crane movement/stage lighting/particles at product-launch scale from the first draft
- Structure precedes effects: establish the four-direction group-composition entrance before adding atmosphere; effects alone provide no structure
- Check the outro tagline against the copy beneath the wordmark (P4 dedupe precedent); use each sentence only once per film

## Reference Implementation
reference-implementations/outro/group-photo-release/OutroGroupPhotoLaunch.tsx (formerly project/src/demo/live/SceneOutroLive.tsx; see the project/src/demo/Main.tsx timeline for the 30f sign-off hold)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
