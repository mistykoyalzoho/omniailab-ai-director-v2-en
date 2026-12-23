---
name: omniailab-motion-typing-code-block
description: Side-by-side comparison of two reveals for the same syntax-highlighted code block—left uses line-level stagger 4f fade-in with an 8px upward float, right uses character-by-character typing while preserving original token colors, with the current character highlighted by a #3a4468 block cursor.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Code Block Reveal

Applicable to: Code/configuration reveal shots; developer product "just three lines" demonstrations; selection reference shots when comparing two reveal pacing styles.
Duration: Approx. 4.6s (138f@30fps)
Energy: Medium (continuous typing progress on the right, one-shot convergence on the left)

## Intent
There are only two true solutions for code reveals: **entire lines floating up** (reading structure) and **character-by-character typing** (reading process). This card places both side-by-side on the same piece of code as a selection reference comparison:
The left side finishes in 4 lines and 4 beats, ideal for "code isn't the point, the result is"; the right side takes 138 frames to type 59 characters, ideal for "watch me write." The key detail is that the right side **retains colors while typing**—a common mistake is typing white text first and coloring it later, which degrades into a terminal echo rather than a code editor.

## Motion Core
- Token model: Each line is `[[text, color], ...]`, 6-color palette (keyword #c792ea, identifier #e8eaf0, function #82aaff, string #c3e88d, punctuation #89ddff, comment #546e7a)
- **Left line-level stagger**: `seg(t, 0.08+i·0.14, +0.3, E.outCubic)`—inter-line interval 0.14 (≈19f), single-line window 0.3 (≈41f), `opacity = k`, `translateY = (1-k)·8`px
- **Right character-by-character**: `typed = floor(seg(t, 0.08, 0.9) · chars.length)` linear progression. Each character span is created with token color already applied, changing only opacity 0→1 when typed—**coloring is done during the setup phase, and colors are untouched during the render phase**, so characters appear in the correct color immediately.
- The cursor is a background block rather than a vertical line: characters where `i === typed` have `background:#3a4468` and forced `opacity:1`—the next pending character acts as a placeholder via the color block, and moving the block rightward simulates cursor movement.
- Both panels share identical specs (45% width, 72% height, #10121a background + #1c2030 border, 8px border-radius), with top 8px small labels `LINE FADE-IN` / `CHAR TYPING` tracking the technique with 2px letter-spacing.
- Right-hand lines use `min-height:1.9em` to hold empty lines—without this, un-typed line heights would be 0, causing panel content to expand downward as typing progresses (layout jumping).

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Code Volume | 4 lines / approx. 59 characters | Typing speed = character count / 113f; lines exceeding 6 require smaller font size, exceeding 100 characters cannot finish typing on the right |
| Line Stagger | 0.14 (≈19f), single-line window 0.3 (≈41f) | 19f is the legible lower limit for "line-by-line"; <8f makes all four lines pop simultaneously with no stagger, >28f makes the last line wait too long |
| Line Displacement | `(1-k)·8`px upward float | 8px is the restrained amplitude expected of a code block; >20px makes lines fly in like cards, stealing focus from the code itself |
| Typing Window | `seg(t, 0.08, 0.9)` (11f→124f) | Reserve 14f at the end for resting and reading the full text; pushing to 1.0 cuts off right as typing ends, leaving no time to read the final line |
| Cursor Block | `#3a4468` background, current character only | Block cursor conveys editor feel; replacing with a vertical line requires extra blinking, which looks more fragmented in a code block |
| Panel | 45%×72%, `#10121a` background, `#1c2030` border, 8px radius, 12px/1.9 line-height | 1.9 line-height is the lower readability limit for code; both sides must share specs, mismatched sizes turn it into two separate shots rather than a comparison |
| Empty Line Placeholder | Right-hand lines `min-height:1.9em` | Without this, the panel grows in height as typing progresses, causing the whole block to jump—this is the most easily missed detail in this card |

## Known Pitfalls
- The demo was calibrated and approved on grayscale/placeholder assets—parameters are a starting point for tuning, not final production specifications. Initial production runs must verify against real assets.
- **Total character count must remain close to 59 when changing project code**: Typing on the right distributes 113f evenly across all characters. Doubling the code results in less than 1 frame per character (bluring into a whole-line flash), while halving the code makes typing one beat per character, feeling sluggish like stuttering. Changing code volume requires synchronously adjusting the typing window; don't just swap the text.
- Coloring must be written into each span during the setup phase: changing colors during the render phase (white first, then colored) degrades the "code editor" into a "terminal echo," which is the most common failure mode for this type of effect.
- The left line-level fade-in and right character-by-character typing are **not synchronized** (the left 4 lines finish around ~68f, while the right continues typing to 124f); this is the intended design of a comparison shot. If only one side is kept in actual production, the time window for the remaining side must be redistributed across the entire clip.
- The token array is handwritten with no true lexical analysis—swapping code requires manual token splitting. Incorrectly colored tokens are worse than no coloring at all (keywords colored as strings immediately break immersion for coding-literate audiences).
- In actual production, usually **only one side is kept**: the comparison version is a selection shot, and having both panels active in the final cut will distract attention. Once a technique is selected, center a single panel and scale it up.

## Reference Implementation
reference-implementations/typography/code-block-reveal/
(TypingCodeBlock.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
