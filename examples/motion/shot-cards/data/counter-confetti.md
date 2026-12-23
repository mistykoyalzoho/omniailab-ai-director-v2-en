---
name: omniailab-motion-counter-confetti
description: big numbers easeOutQuart sprint count and bring scale overshoot, One shot before reaching the position 52 Pieces of confetti are blasted in parabola from both sides, impact ring diffusion, Tighten label spacing and end
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Counter Confetti

Use cases: milestone/Celebration shot of achievement numbers: Number of users, Revenue, Downloads etc."Worth popping the champagne"indicators reveal
Duration: approx. 4.6s(138f@30fps; count 0.3–2.6s · confetti 2.4s from · settling 3.3s)
Energy: High(Counting charge + explosive release, Standard emotional peak shot)

## Intent
Numbers are not"show"came out, Yes"Crossing the line"of: The counting curve goes fast before and then slowly, like a 100-meter sprint into slow motion, Confetti in place of numbers**before**Snap shot and explode: The celebration arrived half a beat before the result, Emotions overwhelm information, The audience gets excited first and then sees the numbers clearly.

## Core motion design
- Counting to go easeOutQuart(t=0.06–0.56): before 1/3 Time is running out 2/3 numerical value, conform to"sprint-slow down-Crimping line"somatosensory; `toLocaleString` thousandths format
- numbers scale two paragraphs: 0.2→1.3 rush in(outCubic), After counting is in place 1.3→1 fall back(outBack flick): Admission as a freshman, Settlement and correction
- **anticipation**: confetti BURST=0.52 in place earlier than count 0.56: Celebrate before results 0.04(approx. 5 frame), This half shot is the soul of this card
- 52 confetti real physics: from both sides of the screen ±250px set off, muzzle velocity vx 150–450 Rush towards the middle / vy −230~−450 Throw up, Gravity g 900–1420 pull back, rotation ±750°, Staggered peaks for each piece ≤0.06
- impact ring in place: 0.545 from scale 0.35→2.95 diffuse fade(outQuart); label 0.62 fade in and kerning 11px→5px tighten: "Fall out of chapter"sense

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| counting curve | easeOutQuart, 0.06–0.56 | Change outCubic Reduced sense of sprinting; Linear counting is the most common"no emotion"Writing method |
| Number of snaps | BURST in advance 0.04 | in advance 0–0.02 Read as same beat; >0.08 confetti image"someone else's celebration" |
| Quantity of paper scraps | 52 film(8 color palette) | <30 Sparse but not rainy; >80 cover numbers.PAL Yes"Performance confetti", Generally do not change colors according to the brand |
| Gravity/initial speed ratio | g≈2.5×|vy| | Determine the vertex of the parabola on the screen 1/3 at; g Too small paper scraps floated out of the top of the painting |
| scale overshoot | 1.3 peak + outBack fall back | Numbers are the protagonist, overshoot >1.5 Will hit label layout |
| future value | p*1000(Demo value) | Replace with real numbers: keep"from 0 roll to final value", Jump starting point will lose the sense of sprint |

## Known pitfalls
- Paper scraps for physics `life = u*1.1` normalized seconds of: change dur Postgravity body sensation will change(Same u Corresponds to different real durations), Need to be readjusted g/vy
- Poor shot 0.04 is hardcoded in BURST and the constant at both ends of the count, Synchronous panning when changing the counting window BURST maintain lead time
- confetti opacity tail section 0.74 decay to 0.05: Don't let the confetti survive t=1 Still flying, Final paragraph(label kerning)Need clean background
- Match SFX: counting section tick Gradually dense + BURST shoot pop/confetti + Shoot in place impact: If one of the three floors is missing, the emotions will collapse.(control sound-design.md counter class)

## Reference implementation
reference-implementations/data/counter-confetti/
(CounterConfetti.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
