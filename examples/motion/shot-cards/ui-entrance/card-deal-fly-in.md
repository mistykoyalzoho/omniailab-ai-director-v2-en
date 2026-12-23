---
name: omniailab-motion-deck-deal-flyin
description: Close-up of physical deck of cards on dark metallic background surrounding opening, After zooming out and handing it over to the page, a stack of cards is accelerated and thrown into the grid like dealing cards., The camera follows and rolls, Stop for half a second when the board is full
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Card Deal Fly-In

Use cases: show"Large amount of content/A steady stream of inflows"List page and card wall; Create a first impression of information density
Duration: approx. 2.6s dealing section(36–113f), Appointment beforehand 2s(62f)Optional close-up of card pile
Energy: High(The main force in the rhythm climbing section, Don't show the first scene)

## Intent
Give suspense first(what is this pile?), Give me the answer again(It's dozens of projects, They fly into the page and take their places).The audience should feel"Things keep coming in", Each card is smashed into place with a sense of urgency.

## Core motion design
- first half(pile-orbit-open, Optional): All cards are stacked into a physical deck with physical height, Dark brushed metal background, Camera side angle close-up surrounding the pile, then zoom out, Metal background synchronously fades out to the next page: "Zoom out and appear at the same time dashboard"
- **Preparing to shoot(anticipation, Learn from the Disney Rules 2)**: Before the first card is played, give a shot of paragraph-level preparation: The overall deck of cards is slightly depressed + The top card is pulled back in the opposite direction of the card being played., The audience's eyes are led to the card pile first and then to the dealt cards..Preparation is only done once at the paragraph level, **Don't chase Kajia**(Card-by-card preparation will drag you down R2 hard acceleration beat)
- second half(deck-deal): 26 Cards are dealt from the deck to the grid target location in reading order, The interval between cards is hard to accelerate and shrink.; Single card flight belt z arc top, overshoot settle, landing press spring-back(settle/press That is the law 5 of follow-through: Quick stop buffering, Chop off reads as hard freeze)
- camera chasing down scroll(faster and faster), Stop in place after full board 0.5s, Again swoosh Return to the search box and hand over the baton to the next shot.; During the ending pause period, different frames of each layer are stabilized.: The card body is settled first, Shadow convergence lag 2–4f, The afterimage finally dissipates(drag level, Learn from the rules 5; All elements are frozen in the same frame and read as mechanical)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| orbit surround | frame 0→34, rotX 46/rotY −30/rotZ 9/zoom 1.95 Go around rotX 42/rotY 26/rotZ −7/zoom 1.85, persp 1100 | Close-up of the four-piece set, all of which are indispensable: Side tilt angle+Perceptible height+orbit+Contrast dark material(Q7, Users name items one by one) |
| stacking height | STACK_STEP=3px Physical layer height × 26 Zhang → top card z≈78px; Posture jitter px/py press `(((k*7)%9)−4)*2` deterministic formula ±8px, rotZ ±3° | Jitter must be deterministic and pseudo-random(hard rules: Rendering must be reproducible), Really random jitter between renderings |
| metal background | 4 layer overlay: warm key light radial + two floors repeating-linear-gradient Brushed pattern(1px white/2px black, 100deg)+ 115deg steel color gradient; Plane 9000×9000 | Sufficient plane size(9000²)This ensures that there will be no wear at any diagonal angle.; When zooming out, the metal layer 34–56f Fade out synchronized with camera movement |
| Preparing to shoot | starter cue before 10–14f: The deck is pushed down as a whole 40–50px(The pile is about 60% high)+ The top card is pulled back in the opposite direction of the card being played. ~30px, Ease easeOut, Instant release at first launch | **The amplitude must exceed the naked eye threshold**: 4px/2px Users of the first version were completely indifferent to the actual test., Zoom in 12 times(48/30px)Only then did the ruling pass(Jurisprudence 2026-07-09 evolution wheel #2): Self-check after rendering"Can you see the power accumulation without going frame by frame?", If you can't see it, it means you didn't do it.; frame budget from orbit Move the tail section, Do not occupy the dealing section |
| dealing rhythm | No. k Zhang cue = 36 + 4k − 0.0792·k(k−1), interval 4f shrink to 0.2f | Evenly spaced immediately looks mechanical; Even if the uniform acceleration is not strong enough, it will be rejected.: want"hard-accelerating"Level(R2/B3) |
| Card amount | 10 Real card + 16 extras = 26 Zhang; Grid expands downward 5 OK, Paper extension 2036px | There are not enough cards and the feeling of influx is not established.: It's better to have more than less; extras Fall into the true expansion grid, Not suspended(Q9) |
| Flying with a single card | deal 8f(bezier(0.3,0,0.2,1), z arc top +90px sin, scale peak 1.06)+ settle 4f(bezier(0.3,0,0.25,1.15) light overshoot)+ press 0.996→1 spring-back 2f | It is necessary to bounce when landing y1>1 of bezier; settle+press total 6f ≈ fly 8f of 30%: Quick stop with sufficient buffer(rules 5 Proportion); Forced after settlement identity transform Anti-slope sub-pixel drift |
| Final drag level | rest Stable layering within the segment: card body press Lock when rebound ends, floor shadow `0 32px→0 2px` Convergence lag card body 2–4f, flight afterimage opacity Drag the tail tip again 3–5f dissipate | Learn from the rules 5 of drag hierarchy(root→Lord→Secondary frame error 2–4f); 0.5s rest static precedent remains unchanged: Hierarchical frame errors occur in rest Section header, rest All ends locked(The mode has been reduced to components/helpers/motion.ts lagged) |
| motion blur(Single card) | in flight 5% path lag blur(6px) Afterimage, opacity 0.25·(1−t) | ghost Afterimage is more realistic motion blur Cheap and adequate: Maintain this solution at the single card level |
| motion blur(camera) | chase scroll Wait ≥30px/f for fast lens movement `@remotion/motion-blur` of `<CameraMotionBlur shutterAngle={180} samples={10}>` Mirror cover; use `<Sequence>` Cut the package range to the starting point of the fast segment, slow close-up(<10px/f)Not included | 30fps Next camera jumps every frame 50–70px Will flicker, Panning is a physical instinct of the movie camera; shutterAngle The bigger the shadow, the longer it is(>270 Foggy), samples Adjust according to rendering budget(every +1 approx. +1 times rendering time); The whole mirror package will reduce the slow speed orbit paragraph 1px fine texture(brushed metal)Sampling soft: Only fast segments are included; Learn from Remotion Official Ecological Non-User Jurisprudence(2026-07-11 evolution wheel #8) |
| chase scroll | 62→82f ~50px/f, 82→98f ~70px/f, 98→113f In situ rest 15f=0.5s, Again 11f swoosh Back to search box | After full board 0.5s Stillness is a literal request from the user(R2), If you cut it off, you will have to rework it. |

## sound
orbit Zoom out+The first batch of licensing nails whoosh-big(The template piece is nailed to f308), Dealing speed nail whoosh-fast(f340/356).Continuous firing, sound-based anti-machine gun-like three moves: two-sample alternation, Decreasing volume steps, Interval follows animation curve acceleration: When it becomes so dense that it becomes one piece, let the sound fade out into one line swoosh, No card-by-card dubbing(S2).

## Known pitfalls
- abstract flood The multi-round formula does not converge, Change"dealing cards"Physical metaphor passed in one round(R2/B3): For group sports, first find physical metaphors and then write code.
- Card texture must be real page element slicing(Q1), The fake card looks fake at first glance; extras Reused real card slices placed in misplaced positions
- All flying at the same time is read as an explosion, Off-peak acceleration is the soul; first half orbit If cut off, The starting point for licensing will be provided separately."Where did the deck come from?"explanation
- anticipation/follow-through Technique borrowed from Disney 12 rules(pixel2motion skill Built-in refined version); There are user precedents for the prepared shooting range.(2026-07-09: "OK Can see it", The previous two gears were not sensitive to small amplitudes.); Dragging and dropping layers to cause frame errors is still the default suggestion: with R2 When precedents conflict(If users require faster and harder)Precedence takes precedence
- textbook ratio(Prepare = active action 20–30%)The pixel displacement produced when the camera is zoomed out is too small: **Calculate the pixels first and then the ratio**, In the promotional video, what the audience sees is the panorama, not the close-up.
- `<Sequence>` Reset base frame number + CameraMotionBlur internal Freeze will let PageCam Sampling error(Horizontal misalignment): Absolute frame arranged shots give PageCam pass `frame` prop Restore absolute frames(lib The component already supports)

## Reference implementation
reference-implementations/ui-entrance/card-deal-fly-in/DeckDealFlyin.tsx(original project/src/demo/live/SceneFlyIn.tsx 0–113 segment)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
