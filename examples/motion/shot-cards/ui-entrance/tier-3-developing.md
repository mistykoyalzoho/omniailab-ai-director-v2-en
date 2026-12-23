---
name: omniailab-motion-skeleton-reveal
description: Draft → Skeleton → Content 3-tier developing: Hand-drawn doodle placeholder (boiling jitter) is replaced in one beat by a gray-bar skeleton window. After the skeleton list rolls in, the camera pushes in, and the gray bars develop line by line into avatars + word-by-word text, with the final word landing half a beat late.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Tier-3 Developing

Applicable to: "From scratch" debut narrative for product UI; the sequence revealing the product interface for the first time after the opening.
Duration: ~5.7s (172f: doodle 1s + reality switch 0.3s + skeleton roll-in 1.2s + push-in development 3s)
Energy: Medium (Narrative debut, where the focus is on the two "becoming real" transition beats)

## Intent
UI entrance libraries are usually "full page all at once" (fly-in/land/wipe). This card breaks down the entrance into
**Three-tier fidelity transitions**: Hand-drawn doodle (idea) → Gray-bar skeleton (structure) → Real content (product). Every transition is a satisfying "becoming real" beat, taking the audience through the narrative arc of "from sketch to product." The skeleton-to-content development borrows loading-state grammar—users see skeleton screens every day, so seeing gray bars instantly communicates "content is coming," reducing cognitive load. Division of labor with Document Self-Writing: That is **a single document** being written block by block (content is the protagonist, reading text is the goal); this card is **an interface** upgrading in fidelity step by step (structure is the protagonist, text is the final tier of texture). Division of labor with Streaming Response Flow-In: That is evidence rows "flowing in" one by one (the list is growing), while this card is placeholder "development" of already positioned items (layout is fixed early, fidelity is upgrading).

## Core Motion
- Doodle = Seed jittered polyline/blob path (mulberry32), SVG rounded thick stroke (11–14px); **switch seed set every 5f for "boiling"**—static hand-drawn reads as a static texture.
- Reality switch beat: Doodle layer 8f Easing.in accelerating shrink-back (scale -14%) + fade out; skeleton window simultaneously spring(damping 16, stiffness 160) pops in, overlapping with no empty gap.
- Skeleton rows translateY 520→0 staggered by 6f row by row rolling in (ease-out cubic).
- Development = Skeleton/content dual-layer stacking opacity swap + avatar scale 0.7→1 growing in, accompanied by camera 1→1.34 inOut push-in (76f)—the push-in provides a visual motivation of "leaning in to see clearly."
- Text word-by-word 2.5f stepping up float 14px entry; last row last word +14f half a beat late ("pink?" style concluding pause).

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Boiling Cycle | Change seed every 5f, jitter amplitude ±6–10px | <3f jitters into noise; >8f reads as stutter rather than hand-drawn liveliness |
| Reality Switch Beat | Doodle 8f accelerating shrink-back, skeleton spring pops in same frame | This beat must be fast and decisive—dragging it into a crossfade kills the "transition" |
| Skeleton Roll-In | Staggered 6f per row, 22f ease-out each | The skeleton phase needs a brief pause (for audience to register "structure") before developing, otherwise merging it reads as a blur instead of three tiers |
| Development Timing | Staggered 13f per row, 12f within row; camera push-in starts at same segment | Rows become real rhythmically; full-screen same-frame development reads as an image swap |
| Word-by-Word Entry | 2.5f/word, float up 14px + fade in | Word-level entry is the final tier of texture; whole-row fade-in drops one tier of quality |
| Half-Beat Delay | Last row, last word +14f | Concluding pause gives the "loading complete" a full stop; everything landing together feels flat |

## Known Pitfalls
- The demo is tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not battle-tested final specifications. First real production runs must re-verify against actual assets.
- The three-tier layout must be strictly isomorphic: the doodle's window/sidebar/message row positions must align with the skeleton, and the skeleton with the real content—misalignment turns "development" into "switching to a different page," breaking the narrative.
- When applying real product screenshots/layouts to the actual content layer, the row heights and slots of the skeleton gray bars must match the screenshot dimensions (same family of lessons as Document Self-Writing card's "bake-in texture alignment").
- Do not draw details in the doodle line art: thick rounded blob + wavy lines are enough; drawing it too detailed leaves no difference between the first and second tiers.
- Mock copy compliance: Do not use real names of clients/members (Q1 standard rule).
- Audio: Reality switch beat gets a pop/whoosh sound, each row developing gets a very light tick, and the half-beat delayed final word gets a light chime to wrap it up.

## Reference Implementation
reference-implementations/ui-entrance/tier-3-developing/
(SkeletonReveal.tsx)
Source Footage: slack-promo 4–4.5s + 10–15s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
