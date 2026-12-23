---
name: omniailab-motion-paper-title-card
description: A sentence is printed word by word on paper, A word mark accent color italic, dash close
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# paper word cards

Use cases: Chapter transition/value proposition word card; Introductory card before important functions appear; Breathing position of the whole film
Duration: 1.7–1.8s(50–55f)
Energy: Low(breathing position, Separate two high-energy lenses)

## Intent
Give the audience a breather between two product images.: Make it clear"What to watch next, what is it worth".letterpress The embossed texture makes the word card and the paper-ink style product image belong to the same world..

## Core motion design
- Single-sentence copywriting word by word: scale From heavy pressure to 1 + blur→0 + opacity(letterpress imprinting formula)
- Each sentence has exactly one key word: italic + accent color(Template piece is amber)
- Accent color short underline scaleX 0→1 wrap up
- The whole card at the end fades out and passes the baton; Can be hung mono small print subline + DigitRoll numbers

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Admission word by word | No. i word delay = 4 + i·4, 9f, bezier(0.2,0.75,0.3,1); scale 1.28→1 + blur 7px→0 + opacity | scale starting point 1.28 Yes"imprint"Dessert for reading sense: Compare dark field version TitleCard use 40px move up+blur 10, Two versions of the same recipe, light and dark |
| key words | italic + accent color oklch(52% 0.115 65), Exactly one sentence accent | two accent Equivalent to no accent; Key word selection function name/revenue word(C2) |
| Underline | 16→34f scaleX 0→1, 220×6px accent color | The underline is the closing signal, Appears to indicate that the card is about to end |
| Duration | full movie 4 Zhang Zi Kajun 50–55f(≈1.8s) | Character card duration formatting: The time it takes for the audience to read a sentence, It's too long and too short to finish. |
| Layout | Font size 116/serif; Paper bottom oklch(97.5% 0.008 82) + Center warm light radial; tail 8f fade out | Paper bottom+Warm light is the same color as the product screen, Word cards are not like commercial breaks |
| Vice President | mono small print + DigitRoll(Such as "5 of 31 fetched today"); digit-roll See parameters list stacking Card counter row | The deputy banker's specific figures are most convincing.; The number roll must be settled before this card fades out(Lesson): Row beat backwards from this card's fade-out frame |

## sound
Character cards are uniformly nailed when they appear swoosh-quick(Template piece with four character cards nailed on f220/565/725/885 Homophone): Homophones for similar elements are vocabulary rules(S2); The word card itself has no accent., Energy is reserved for the front and rear lenses.

## Known pitfalls
- Copywriting should be specific: With product function name+Specific benefits, Abstract metaphorical words are literally changed by the user(C2: "one board"→"one place to go", add "Paper Radar"); The copy is rewritten according to the final shot after the screen is locked.(C1)
- There should be guidance cards before important functions appear.(C2 Jurisprudence: A guide should be added before the document lens, Such as "Every project, linked to your weekly report"): Word cards are not decoration, is a chapter signpost

## Reference implementation
reference-implementations/typography/paper-title-card/PaperTitleCard.tsx(original project/src/demo/PaperTitleCard.tsx, parameterization: words/sub/subDigits Replaceable copywriting)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
