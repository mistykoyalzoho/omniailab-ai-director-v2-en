---
name: omniailab-motion-document-typewriter-reveal
description: The whole page of the true typeset document itself after the cursor"write"come out, Sidebar follow up, Historical entries fall into orbit one by one
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Document self-writing

Use cases: Documentation/report/Note-taking functional lens; The shot with the highest information density
Duration: approx. 3.7s(110f, Contains history-list-stack tail section)
Energy: low middle(The highest information density, Keep the pace steady to allow the audience to read the words)

## Intent
Audiences will read every word on the screen: The whole power of this mirror lies in"Documentation is genuine".Typewriter style writing turns static pages into"document being written", Sidebar history entries fall into place"Continuous output"time depth.

## Core motion design
- Content blocks are written in pairs by beat: Page background color mask right anchor left→Narrow right, accent color caret Ride on the cutting edge of revelation
- name @-mention in wipe Finished with an accent color undertone.
- The left and right columns are on the background color patch→Admission at the next close, The thin line of accent color on the inner edge fades as the reveal grows
- tail section(history-list-stack): 6 History items fall into the sidebar track one by one from above, Each time a line is dropped, there is a sound pop
- Camera zooms from title close-up to full page(Both columns must be drawn), Then just take small breaths

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| write beat | 20 blocks two by two, No. g Yes cue = 6 + g·3.5, per block wipe 8f, last pair ~49f Complete(hurry up 64f full page settle before) | Writing block by block will exceed the budget: "Number of blocks×To adjust the rhythm, you must first adjust the budget"This is the core arithmetic of this card., Calculate first and then write |
| writing technique | Background mask width 100%→0, bezier(0.4,0,0.6,1); accent color caret 2px Only follow the latest block, Finished 2f fade out | caret Multiple occurrences at the same time and immediate help; There is always only one"nib" |
| li dots | Mask to cover more left 28px(::marker left of text ~22px) | If you don't cover too many polka dots, they will wear out in advance.: The layout details baked into the screenshot texture must be checked in this way. |
| @-mention | wipe After completion 4f from, 8f Grow out accent color undertones opacity 0.7; Skip non-name titles | Highlight read later than write"Key points are highlighted"; Appears in the same frame and reads it as a texture |
| Double column entry | left column cue 46 / right column cue 54, On the background patch→down 10f take away + inner edge 1.5px Accent color lines grow with reveal, 24f fade away | Double columns and main text staggered, Entering at the same time will steal each other's attention. |
| Historical entries fall into | 6 Article, cue = 58 + i·5(row in sidebar wipe Complete 56f after), each 8f fall; starting point −44px, bezier(0.2,1.15,0.3,1) light bounce, aerial shadow `0 10·air px 20·air px` | Item geometry is baked into the texture just below the existing item, line height alignment: DOM Redraw entries must be strictly aligned with live entries in the texture |
| camera | Title close-up zoom 1.25 → 64f full page zoom 0.997, 78/102f 1.003/0.995 microbreathing | When the page is full, both columns must be included in the picture.: Cutting off the sidebar of the document lens is equivalent to cutting off"Complete product"persuasiveness(Q10) |

## sound
write segment nail keyboard.mp3 trim to 44f cover writing section(Foley and action are strictly the same length, S4); Historical entries 6 even pop every 5f One shot, Volume 0.40→0.25 Step decreasing to do distance attenuation(S2).

## Known pitfalls
- mock Content must be publication grade: Product native layout, Covered with text, The sidebar is fully visible(Q10): "stickers+slogan"Level of perfunctory documentation can lead to the entire shot being redone
- Data compliance: mock Customers will never appear in the content/Member's real name(Q1)
- The material page is a live data source(Collaboration document class)time, Full re-mining will erase the finalized texture.: Use incremental script to refresh only single page and single button
- Accent color examples(caret/@-mention/inner edge line)Amber in template piece, When adapting to a new brand, change to the accent color of the target brand.

## Reference implementation
reference-implementations/ui-entrance/self-writing-document/DocumentTypewriterReveal.tsx(original project/src/demo/live/SceneWbr.tsx; See typing sound effects project/src/demo/Main.tsx SFX table; This mirror in the template film carries the weekly document document scene)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
