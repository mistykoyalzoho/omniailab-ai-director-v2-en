---
name: omniailab-motion-word-relay-filmstrip
description: Left column features alternating black-and-white equal-height page cards with step-scrolling, right column features serif large-font words in-place relay (constant noun + rotating verbs) - scrolls exactly one card height on the exact frame of word-switching, with the vertical center of the word block precisely aligned to the midpoint of the current page card.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Word Relay Filmstrip

Applicable: Enumeration segments of "one subject × multiple capabilities" (Computer researches/builds/codes...); portfolio/case study reels; multi-scenario product tours
Duration: ~1.5–2s per word period × 3–4 words; 5–7s total segment
Energy: Medium-low (editorial aesthetic, rhythm driven by the "click" feel of word-switching)

## Intent
The left side is evidence (page screenshot filmstrip), and the right side is the argument (large-font words): whenever the verb changes, the filmstrip steps by one card to present new evidence—text and visuals act as mutual footnotes. The critical design principle is **stepped motion**: the left column remains completely static normally, scrolling by exactly one card height only at the exact moment of a word switch (scrolling = mechanical action of changing evidence). Continuous scrolling degrades the left column into mere background decoration and destroys the "click" feel of word switching. The second critical principle is **alignment**: the vertical center of the large word block must be precisely aligned with the midpoint of the current page card (pixel-level); any offset collapses the "editorial rigor" of the entire layout.

## Motion Core
- Left column: Equal-height page cards arranged vertically, with forced alternating black and white (light and dark) tones to reveal the scrolling steps; ease-in-out scroll within the word-switch window equals exactly one card height, zero displacement at all other times.
- Right side: Serif typeface (Didot class) in two lines—subject noun remains constant, verb performs in-place relay: old word grays out and fades out (first), new word settles into place (after), no overlapping shadows permitted between fade-out and settle (precedent: v2 shadow bug on "resebuilds" was caught).
- Alignment: Vertical center of total word block height = current card top + card height / 2 (measured y=540@1080p, precise to single-digit pixels).
- Synchronization of scroll and word-switch: Scroll start = old word begins to gray out, scroll end = new word settles stably.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Page Card | Equal height (530px@1080p), alternating black/white, approx. half-screen width | Unequal height / monochromatic fails to convey stepping; cards too narrow lose "evidence" weight |
| Word Period | ~45–60f/word | <40f makes words unreadable + filmstrip unclear; word periods do not need to be uniform |
| Scroll Window | ~12f ease-in-out, exactly one card height | Continuous scrolling = violation of core principle; over-scrolling or under-scrolling reads as a mechanical glitch |
| Word Relay | Old word 4–6f gray-out fade-out → new word 6–8f settle | Same-frame crossfade causes ghosting; gap >10f reads as an intermission/glitch |
| Vertical Alignment | Word block center = current card midpoint (pixel-level) | User feedback: "Text height must align with the midpoint of the middle page"; difference >8px is noticeable |
| Font | Serif Didot class, verb font weight lighter than or equal to noun | Sans-serif loses the "editorial" aesthetic |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points rather than finalized combat specs; initial production deployment requires re-verification with real assets.
- Division of labor with Two-Word Confrontation Convergence: That shot is a reveal sequence featuring left-right confrontation and convergence; this card is a vertical evidence flow + in-place relay, with no convergence and no reveal.
- Division of labor with End-of-Sentence Word Slot Rotation: That shot is a capsule slot rotation UI element; this card is a layout-level text-visual alignment system.
- Production Assets: Page cards must use real screenshots (demo uses gray bars, residual gaps are known); screenshot brightness must be manually graded to ensure alternating readability.

## Reference Implementation
reference-implementations/typography/term-relay-filmstrip/
(WordRelayFilmstrip.tsx)
Original film source: perplexity-promo.mp4 ≈76–90s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
