---
name: omniailab-motion-neon-triple-marquee
description: Three-line opposing neon marquee recap—BETTER/FASTER/STRONGER hollow outlined giant words filling the top, middle, and bottom of the screen, with odd and even rows scrolling infinitely in reverse at a uniform speed, the three lines lighting up in turn with a 1/3 phase, and the whole group fading out at the end
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Three-Line Neon Marquee

Applicable to: Ending theme-word recap segments; the "lingering resonance" style of three-consecutive-word slogans (flashing giant words smashing down, followed by a lower-intensity wind-down after the smash); music segments without voiceover exposition.
Duration: 4–5s (demo 150f: 10f fade-in + loop body + 20f fade-out).
Energy: Medium-high (continuous flow + row-by-row pulse, no instantaneous impact).

## Intent
A single marquee is merely webpage decoration; stacking three lines, making odd and even rows move in reverse, and having the brightness light up sequentially by phase turns it into "theme words parading in front of the audience's eyes." The crucial mechanism is **call-and-response brightness**: at any given moment, only one line is the neon protagonist, while the rest are dimmed into fine-outlined backgrounds—having all three lines lit up is a lighting accident; lighting up in turns is what makes it a recap. Opposing reverse scrolls create a "surround" feel: top and bottom rows move right, middle row moves left, trapping the line of sight in the middle with words continuously streaming from both sides, read as "these three words are inexhaustible."

## Core Motion Design
- Seamless looping: Copies are absolutely positioned at fixed intervals using `unitW`, modulo translated via `(frame*speed) % unitW`—constant linear speed (marquee classes are a linear exemption in the library).
- Hollow outlined text: `-webkit-text-stroke`, `color: transparent`; the brightness pulse drives three things simultaneously—stroke width 5→8px, opacity 0.35→1, and dual-layer drop-shadow glow (8→30px + 20→70px)—adjusting only opacity without the glow fails to convey the feel of "neon powered on."
- Call-and-response phase: 45f period, 15f phase difference between rows (period/3), with a cosine soft envelope where each line is lit only in the first 1/3 of the period and zeroed out in the remaining 2/3—guaranteeing that the "one bright, two dark" rule always holds true.
- Three-line color scheme in blue/pink/amber (#4d9fff/#ff4dd2/#ffb347), dark background #050308; middle row is reversed and slightly faster (14/17/14 px/f)—scrolling at the same speed in opposite directions reads like a mirror image, which is avoided here.
- Add separator dots (•) at the end of words to prop up inter-word spacing, `unitW` = estimated width + 1.3x font size gap.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Font Size / Line Height | 300px, line height 350px filling 1080 | Inter-line blank space >80px reads as three horizontal banner ads rather than a wall of words |
| Scroll Speed | 14/17/14 px/f, middle row reversed | >25 makes words unreadable, appearing only as light bands; three lines at the same speed and direction read as a full-page pan |
| Pulse Period | 45f, phase difference 15f | Period <30f causes three lines to flash competing for attention, reading as a glitch; >70f breaks the call-and-response feel |
| Brightness Range | opacity 0.35→1 + stroke 5→8px | Dark state <0.25 causes dark lines to disappear, losing the "three-line" structure |
| Glow | Dual-layer drop-shadow, active state 30/70px | Single-layer or <20px reads as ordinary outlined text rather than neon |
| Fade In/Out | In 10f / Out 20f whole-group opacity | Loop body has no beginning or end; cutting and trimming entirely rely on these two ends; hard cuts in and out read as unpadded footage |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder footage—parameters are tuning starting points, not final production specifications; first-time practical applications must be re-verified with real footage.
- Division of labor with Page Waterfall Wall: That card uses vertical waterfalls of page screenshots to create a sense of "content volume," whereas this card uses horizontal opposing scrolls of text lines to create "theme-word lingering resonance"—the asset consists of words, not pages, and its position is at the end, not the middle.
- Division of labor with Full Cast Group Photo: The family portrait is the peak final shot (element group photo + press conference wrap-up), while this card is the recap prelude before the final shot or a low-cost alternative final shot; the two can be chained (this card → fade out → group photo) but not stacked.
- Shares the "three-consecutive-word slogan" copywriting with Flash Smash Giant Words: That card smashes word by word (high-energy declaration), while this card scrolls as a whole group (lingering resonance recap)—the same set of words can be used at most once per film, smash first and scroll second, the order cannot be reversed.
- Number of copies uses `ceil(1920/unitW)+3` for redundancy—short words (≤4 characters) have a small `unitW`, and an insufficient number of copies will expose a gap on the right side during looping.
- Production brand color palette: The three lines can unify brand colors distinguished by light and shadow, but the glow contrast must be ≥ the 0.35→1 magnitude of the demo, otherwise the call-and-response cannot be perceived.

## Reference Implementation
reference-implementations/outro/three-line-neon-marquee/
(NeonTripleMarquee.tsx)
Original film source: clickup-30 61–64.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, propagation, or secondary distribution is prohibited.
