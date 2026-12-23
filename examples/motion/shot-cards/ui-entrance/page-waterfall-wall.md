---
name: omniailab-motion-page-waterfall-wall
description: Page Waterfall Wall: Real page screenshot cut into 3–4 listed in 3D Differential reverse infinite scrolling on the back wall, parallax + The camera slowly moves"Too much content to flow through"List of
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Page Waterfall Wall

Use cases: "multiple pages/Multifunctional/Multiple templates"sense of volume passage; montage The middle section is laid out or intro The product breadth lens behind
Duration: 4–6s(infinite loop, The length is cut according to the paragraph needs)
Energy: Medium(Mobile display type)

## Intent
Mobile overview: Let the audience in seconds"Saw a lot of pages flowing by", The sense of reading is the volume rather than the details.
with All members take a group photo for release Division of labor: that is**Gathering style**at a glance(The elements flew around
Fixed-frame group photo with word mark, Semantics"Belong to the same product"), This card is**Mobile**at a glance(Content continues
flow through indefinite, Semantics"There's still a lot I haven't finished reading for you").with odometer scrolling Division of labor:
That's a mechanical roller with a final value(Read numbers digit by digit), This card has no final value and loops infinitely.
with Entire wall batch admission Division of labor: That's the whole wall**entry action**, This card is for the wall**persistent state**,
You can use that card to enter and then hand over the card to continue the flow..

## Core motion design
- lib components `components/VerticalTicker.tsx`: parent layer perspective(1000px)
  rotateX(20°) scale(1.2) Lean back into a wall; per column [...items,...items] Double +
  progress Take a mold translateY 0→-50% seamless loop; Up and down gradient mask edge
- Differential speed and reverse direction are the key to parallax: 3 Column loop Staggered duration(Such as 12/9/14s), middle column reverse:
  Constant speed and same direction is read as a big picture rolling, The differential speed can only be read in reverse direction."independent columns"
- Lens slow push is parasitic on the outer layer(scale 1→1.06 Linear coverage of the entire mirror), The wall circulates itself,
  One-way lens, Two motion sources with different directions do not fight.
- Material: Real page screenshot slices(Q1 After desensitization), Card-level tiles are better than full-page long images:
  When the whole page slice is scrolled, the audience has no time to read it., Card blocks have complete outlines and are identifiable

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Number of columns | 3(1080p)/ 4(Extra wide) | 2 Column cannot be read"wall", 5 Single column too narrow texture paste |
| loop Duration | Adjacent column difference ≥25%(12/9/14s) | The speed difference is too small and the parallax cannot be read.; Fastest column <7s Start reading as"Brush the screen" |
| direction | middle column reverse(-1,1,-1 or alternatively) | All in the same direction=a big picture; The reverse column is"independent column"the strongest evidence |
| inclination angle/perspective | rotateX 20° / perspective 1000px | >25° The top line of text is perspective blurred(Q2); <12° Can't read the wall and lean back |
| scale | 1.2 Basics + Push slowly to ~1.26 | 1.2 Is the bottom value to compensate for perspective shrinkage, Below it, the four corners are exposed |
| Mask height | 200px | Too short to force in and out; Too high, no visible area left 2 OK |
| cycle period | -50% The displacement must be exactly equal to the single copy period(High content+n·gap) | lib Used marginBottom guarantee; Self-written implementation flex gap Will be different gap/2 frame skipping |

## Known pitfalls
- **Parameters borrowed from external implementation(remotion-3d-ticker), Non-actual finalization;
  The first actual combat must be tested with real materials**
- per column items total height required ≥ Viewport effective height(Otherwise, the same slice will be seen twice on the same screen., wear gang);
  Do not reuse the same picture when slicing between columns, The same picture appearing in two columns at the same time is read as poor material.
- This card is the atmosphere/A narrative shot is not an information shot: The text on the slice only requires"It can be seen that it is a real page"
  No need to finish reading; Want the audience to read a certain section, Hand over the baton Spotlight Lock Card single protagonist treatment
- P4 Remove duplicates: with outro It's no problem to take a group photo and coexist in the same movie(One flow and one gathering), But the whole movie
  The waterfall wall only appears once, The second appearance is pronounced as the length of time

## Reference implementation
components/VerticalTicker.tsx(core components);
demo see reference-implementations/ui-entrance/page-waterfall-wall/(PageWaterfallWall.tsx / VerticalTicker.tsx).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
