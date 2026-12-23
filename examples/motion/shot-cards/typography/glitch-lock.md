---
name: omniailab-motion-scramble
description: Monospace full-row characters rapidly jump into scrambled text every 2 frames, then lock into true characters one by one from left to right, with a blue-white highlight flash at the moment of locking—seed-driven, reproducible decryption feel
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Glitch Lock

Applicable: Technical opening titles; version number/codename reveals; machine-like beats such as "SYSTEM READY" or "DATA UNLOCKED"
Duration: Approx. 3.2s (96f @ 30fps)
Energy: Medium-high (continuous high-frequency character-jumping visual noise, no single-point impact)

## Intent
Among the three "character generation" methods for the same title, typewriter is written by human, flip-disc is broadcasted by machine,
and glitch lock is **calculated by machine**—full-screen noise first to indicate "not yet decrypted", then locking in true characters one by one from left to right. It naturally carries a hacker/decryption vibe, suitable for technical product openings; but it is also the most demanding on copywriting: characters are called out one by one, so character count equals the number of beats.

## Motion Core
- All characters jump into scramble simultaneously, character pool of 47 uppercase letters + numbers + symbols; **change characters every 2 frames**
  (`bucket = floor(frame/2)`, approx. 48 re-rolls across the 96f film)
- Lock points unfold linearly by character order: `lockAt = 0.25 + (i/n)·0.6 + rand(i·7)·0.06`
  —first character locks at frame 24, last character at frame 82, with each character overlapping $\le$ 6f of random jitter to break mechanical evenly-spaced division
- Flash at the moment of locking: `flash = 1 - seg(t, lockAt, lockAt+0.1)`. When flash > 0.4, character color rises from #e8eaf0 to #dff3ff, while casting a `0 0 flash·18px` blue-white glow that fades within approx. 3f
- First 6f completely empty (`t < 0.06` outputs space)—giving a beat of blank screen first so the noise reads as "starting computation" rather than "flashing all the time"
- Scrambled characters and flash jitter entirely follow seed hashing `rand(seed)`, **Math.random is strictly forbidden**, ensuring the exact same frame always yields the exact same image
- Unlocked character color suppressed to #3d4560 (near background), only brightened after locking—the brightness difference itself serves as a progress bar

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Placeholder Copy | `TEMPLATE MOTION DEMO`, 20 characters | Character count directly determines stagger density: < 10 characters locks too fast to read as "one by one", > 30 characters leaves the last character waiting until the end of the clip |
| Lock Window | Global 0.25 $\rightarrow$ 0.85 (24f $\rightarrow$ 82f) | Starting earlier than 0.2 makes the noise segment too short to build up the feel; ending later than 0.9 leaves no static settling at the end |
| Lock Jitter | `rand(i·7)·0.06` ($\le$ 6f) | Removing it results in a mechanical uniform division, reading as a progress bar rather than "biting into place one by one"; > 0.12 causes the sequence to scramble |
| Jump Frequency | Every 2 frames (15 fps) | 1 frame per change blurs into a gray band; > 4 frames reads as "slow flipping" instead of high-speed computation |
| Lock Flash | Window 0.1 (approx. 3f), glow 18px peak | This flash is the physical body of the "lock-in", removing it leaves only character switching; > 30px causes glows of adjacent characters to bleed together |
| Font & Tracking | SF Mono/Menlo 34px, `letter-spacing:2px`, slot width `min-width:0.62em` | Monospace + fixed slot width are absolute requirements; proportional fonts will cause the entire row to twitch horizontally due to varying scrambled character widths |
| Opening Blank Screen | `t < 0.06` (first 6f) | Opening directly with noise reads as an error glitch; > 12f of blank screen becomes dead air in editing |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not battle-tested final versions; initial real-world implementation must be verified against actual assets
- **Character count must be close to 20 when switching to project copy**: `lockAt` is normalized and spread out via `i/n`. If character count changes, the lock interval scales accordingly—an 8-character title will lock completely within half a second (ruining the decryption process), while a 40-character title makes the last character wait until frame 82 (the early-locked characters will have already gone "cold")
- Monospace font is mandatory: slot width hardcoded to `0.62em`. With proportional fonts, widths of `#`/`W`/`I` vary, causing the entire row to twitch left and right with every re-roll
- Space characters are explicitly skipped (never participate in scrambling), so word gaps are maintained throughout—space positions in the copy serve as rhythmic breathing points; breaking long titles into 3-4 words is much more readable than a single unbroken string
- Division of labor with Flip-Disc Title / Typewriter titles: those two are **mechanical/manual** character generation, whereas this card is **algorithmic** character decryption. Stick to only one instance of the same "character generation" style per film; repetition devalues it

## Reference Implementation
reference-implementations/typography/glitch-lock/
(Scramble.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
