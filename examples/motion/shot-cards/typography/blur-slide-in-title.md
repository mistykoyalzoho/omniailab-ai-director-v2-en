---
name: omniailab-motion-blur-slide
description: Title entry word by word, y 40→0 + blur 10→0 + opacity 0→1 Take the same three lanes outCubic Synchronous convergence, word spacing approx. 3.5f; The subtitle is followed up at the wrong time before the title is collected.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Blur slide-in title

Use cases: almost all titles/When subtitles appear in pairs; Product page home screen copywriting, Chapter subtitle; need"Professional but not stealing the spotlight"the default text of reveal
Duration: approx. 3.8s(114f@30fps)
Energy: Low(One-time convergence, No peaks and no loops)

## Intent
This is text reveal of**Default solution**: no spectacle, No mechanical feel, Just put the words one by one
put it gently into place.Its sense of professionalism all comes from one thing: y, blur, opacity Shared by three channels
same progress `p`, The same ease, So the word is"Emerging from the void"instead of"slide in
By the way, lighten it up".When a film already contains other heavy techniques(Garbled characters/flop/roller), The title should be
use this card, Give way to the protagonist.

## Core motion design
- word progress `p = seg(t0, i·gap, i·gap+0.32, E.outCubic)`, All three channels are tied to the same one p:
  `opacity = p`, `translateY = lerp(p, dy, 0)`, `blur = (1-p)·10`px
- title window `seg(t, 0.06, 0.62)` Internal remapping(approx. 7f→71f, span 64f):
  between words `gap = 0.055`(≈3.5f), Word entry window `0.32`(≈20f), `dy = 40`px
- subtitle window `seg(t, 0.34, 0.9)`(approx. 39f→103f): `gap = 0.04`(≈2.5f),
  `dy = 26`px: more closely spaced, smaller displacement, **The level difference depends on the amplitude, not the duration.**
- Stagger the peak instead of queuing: The subtitle is in 39f Start, The title is coming 71f Just finished collecting, There are two sections 32f overlap:
  Queue will be read as two beats, Overlap is a word
- Split words but not words: `text.split(' ')` one for each word after span, `line` use `gap:0.32em`
  spacing(No spaces): Verbatim entry is too broken, only at word level"Read it out"sense of language
- Font size comparison 34px/800 Yes 14px/400, color #eef1fa Yes #7d86a3

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| between words stagger | Lord 0.055(≈3.5f)/ Deputy 0.04(≈2.5f) | 3–4f Yes"Word by word"dessert; <2f All in one line? stagger, >8f The audience starts counting words one by one |
| Word entry window | 0.32(≈20f), `E.outCubic` | <10f Read as hard bullet; >30f Every word floats slowly, whole sentence procrastination |
| y Displacement | Lord 40px / Deputy 26px | The main and auxiliary unequal amplitudes are the source of the hierarchy; <20px No sense of displacement, >60px Words fly in from outside the frame and slide in |
| blur channel | `(1-p)·10`px | This channel is"Professional sense", Deleted and reduced to normal fade-in and move up; >18px The middle frame is blurred into color blocks |
| Main and secondary staggered peaks | Lord 0.06–0.62 / Deputy 0.34–0.90 | overlap 32f Yes"a word"; The starting point of the subtitle is pushed to 0.62 Then read it as two beats |
| Font size and weight | 34px/800 Yes 14px/400 | Poor 2 Only if the relationship is more than 100 times, there is a primary-secondary relationship; on the subtitle 600+ Font weight will conflict with the main title |
| outro hold | subtitle 103f Finished, tail approx. 11f Let stand | Let stand <8f The audience cut it before they finished reading it.; This is the only static frame in the entire film |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- **Placeholder copywriting is the main 4 word / Deputy 5 word, When changing project copy, the number of words should be close to**: stagger total length
  = `gap × Number of words`, Double the number of words and move the starting point of the last word back twice as much, The entry of the last word will be squeezed into the window
  The edge even hits the finishing stand: exceed 8 Words should be synchronized gap pressed to 0.035
- The three channels must share the same `p`: Write three eases separately(Even if the curve is the same)will appear
  "The position is here but still blurry"dislocation, The softness dissipates immediately
- Word-level splitting requires manual cutting of Chinese copywriting: `split(' ')` Get a whole piece on Chinese,
  It must be divided into semantic segments by itself 3–5 a span, Don't degenerate into verbatim
- For positioning `flex` center column + `gap:16px`, Changes in the height of the main and auxiliary rows will lead to overall rearrangement:
  It's okay to be here(One time admission), But don't add elements that will make the structure wider.
- This is**Low energy default card**: and gibberish in this category/flop/Rollers belong to different functions, Same film is ok
  should also coexist(The protagonist uses heavy tactics, Use this card for all other titles)

## Reference implementation
reference-implementations/typography/blur-slide-in-title/
(BlurSlide.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
