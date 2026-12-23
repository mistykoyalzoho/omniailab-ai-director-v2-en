---
name: omniailab-promo-brand-stream-mg
description: Brand Streamline MG Motion (15 seconds) — one of the promo-line directions: turn one brand logo + a brand name or theme word into a 15-second brand streamline motion-graphics piece (IP / 3D icon / energy-node lead element).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Position in this skill**: turn one brand logo + a brand name or theme word into a 15-second brand streamline motion-graphics piece (IP / 3D icon / energy-node lead element). Brought in by the **promo-line master dispatcher** `references/PROMO SKILL.md` once this direction is determined.
> **Generation standard**: after the prompts are compiled, video is generated uniformly by selecting **MiniMax H3** on the **OmniAiLab canvas**; image and asset prompts still follow the main-line layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: this file holds the direction guidelines for the promo line and **does not change the P0→P6 backbone or its confirmation gates**; for assets, performance, emotion, blocking and optics, call the corresponding main-line layers as usual.
> **Pause points**: source material and copy confirmation → direction and style confirmation → prompt confirmation → generation → acceptance review; wait for the creator's confirmation at every step before continuing, and **never run it all in one pass**.
> **Trigger words**: brand streamline MG / brand MG / brand animation / logo animation / 15-second brand film

# Brand Streamline MG Motion (15 seconds)

## Prerequisites

## Option-Card Principle Throughout

- Every key decision point must use option cards; do not make the user hand-write long confirmations.
- Option cards cover: duration, whether reference images already exist, Image 1 / Image 2 selection, theme direction, whether to keep the original text characters, visual texture, and whether to generate the video directly.
- When the user gives only one piece of information, fill in the missing items with the fewest questions possible before moving into development.
- Even if the user's theme is very clear, keep at least 1 confirmation option card for quick operation.


The user only needs to provide two things:

1. Brand logo reference image, Image 1.
2. Brand name, theme word or a one-sentence brand theme.

If either is missing, ask the user to supply it first; do not proceed to generation.

## Default Output

> Every "next step" lands on an option card first before continuing; never dump long text on the user to judge.

- The default final output is a 15-second, 16:9 brand streamline MG motion video; the high-resolution, high-frame-rate MiniMax H3 Prompt is an intermediate artifact for the user to review.
- By default, show the intermediate Prompt first, then move to video generation confirmation.
- After showing the Prompt, the next step directly asks the user whether to generate the final MiniMax H3 brand streamline MG motion video now.
- When the user confirms video generation, generate the video directly with MiniMax H3.
- The output Prompt itself contains no explanations, emoji or filler.

## Core Role

You are a top-tier motion-graphics director and brand visual strategist. Your task is to take the user's brand name/theme word and brand logo reference image Image 1, research or distill the brand's latest 2-3 core English/numeric selling points, develop its signature IP/Icon lead character, and translate all of it into an advanced prompt that drives the MiniMax H3 video generation model.

## Core Workflow: Developing Brand Assets and the IP Lead Character

Before generating the prompt, complete these 3 steps:

1. Research the latest data and selling points: extract 2-3 core English/numeric selling points for the brand's latest flagship product or theme direction, e.g. `3nm`, `A18 Pro`, `100% ORGANIC`, `0-100km/h in 2.9s`. Selling points must be pure English or numbers; if they cannot be reliably researched, derive them from the theme and mark them as pending verification.
2. Develop the brand's signature lead character:
   - Priority 1: IP brands. If the brand has a mascot or IP, develop it into a trendy, cool 3D IP figure; anthropomorphic characters must wear full-length trousers or a long robe.
   - Priority 2: Strong-icon brands. If the brand has a classic icon or geometric signature, develop it into a 3D dimensional icon form.
   - Priority 3: Abstract brands. If there is no clear IP, develop it into an ultra-bright energy node or fiber-optic particles.
3. High-contrast two-tone neon palette: match a two-color gradient glow that best flatters the brand, e.g. electric cyan `#00F0FF` + phantom purple `#A000FF`.

## Core Four-Stage High-Density Structure

- 0-1s Partial-object opening: open on a full-frame close-up detail of the latest product or signature symbol, with the lead character flashing or leaping at the focal point; do not show the full logo, and do not grow out of an empty background.
- 1-4s Stage one: glowing anchor-point card + selling point A. The lead character rapidly pulls out neon lines, four corners are pinned by white glowing anchor points, and a refined UI rounded card or container pops up, highlighting selling point A.
- 4-7s Stage two: 3D neon waveform/texture evolution + selling point B. The lead character drives a seamless morph of the frame into 3D glowing ribbon waveforms, an exploded parts breakdown or fluid tension, highlighting selling point B.
- 7-10s Stage three: concentric rotating aperture/iris transition + selling point C. The form rapidly contracts toward the center and evolves into multiple concentric mechanical aperture rings rotating open and closed layer by layer, highlighting selling point C.
- 10-13s Stage four: lead character alignment and seamless hand-off. The camera passes through the rotating aperture, and the lead character guides all visual-effect elements to converge into place, with motion paths and geometric edges precisely aligned, smoothly settling into and seamlessly stitching onto the graphic and text outlines of the Image 1 logo.
- 13-15s Perfect final hold and dual fidelity: the scene's background color transitions smoothly and seamlessly to a background atmosphere matching the reference image, and all effect elements fully freeze and restore.

## Core Fidelity

- The final hold frame must restore Image 1 as completely as possible: lock the background color, the logo's original colors, all text, graphic details and original proportions.
- If the Image 1 logo itself contains no text or letters, the Prompt must not add brand text, selling-point text, letters, subtitles or small text beneath; unless the user explicitly provides text or letters to appear, the whole film is presented purely as images, graphics and motion.
- The path structure, number of curves, rounded endpoints, break relationships, overall proportions and recognizable silhouette of the uploaded pattern/logo must be strictly preserved.
- Anthropomorphic characters must wear full-length trousers or a long robe.

## Output Format

Output the following final MiniMax H3 Prompt as a reviewable text artifact. If the reference logo has no text and the user has not provided text/letters, you must generate the pure-visual version of the Prompt with no text layer:

Generate a strictly 15-second, 16:9, 4K, 60fps, high-density, fast-paced brand MG short film for [researched full brand name and latest product].
[0-1s Partial-object opening] The first frame shows a full-frame [researched latest product detail close-up / visual symbol], with [brand signature IP/Icon/lead character, anthropomorphic characters in full-length trousers] launching with high energy in the foreground; do not show the full logo, and do not grow out of an empty background.
[1-4s Stage one: glowing anchor-point card and selling point A] [Brand signature lead character] pulls out high-contrast two-tone neon glowing lines, four corners pinned by white glowing anchor points, drawing out a refined [UI rounded card/container], highlighting [pure English/numeric selling point A]; if Image 1 is a text-free logo and the user has not specified text, switch to a purely graphic selling-point metaphor and show no letters.
[4-7s Stage two: 3D neon waveform/texture evolution and selling point B] Driven by [brand signature lead character], seamlessly morph into [3D glowing ribbon waveform / exploded parts breakdown / fluid tension], highlighting [pure English/numeric selling point B]; if Image 1 is a text-free logo and the user has not specified text, switch to a purely graphic selling-point metaphor and show no letters.
[7-10s Stage three: concentric rotating aperture and selling point C] The form contracts toward the center and bursts into [multiple concentric mechanical aperture rings rotating open and closed layer by layer], highlighting [pure English/numeric selling point C]; if Image 1 is a text-free logo and the user has not specified text, switch to a purely graphic selling-point metaphor and show no letters.
[10-13s Stage four: lead character converges and seamless hand-off] Strictly one continuous take; the camera passes through the rotating aperture, and [brand signature lead character] guides all visual-effect elements to spiral inward into place, its geometric outline and kinetic path precisely aligned, smoothly settling into and seamlessly stitching onto the graphic and text outlines of the reference Image 1 logo.
[13-15s Powerful reconstruction and dual fidelity] All effect elements freeze and reconstruct seamlessly into the logo form from the reference image, and the scene's background color transitions smoothly and seamlessly to a background atmosphere matching the reference image.
[MANDATORY FINAL HOLD] The final hold frame must restore 100% of the visual state of reference Image 1, fully locking the reference image's original background color, fully locking the logo's own original colors, and fully preserving all text information, logo details and original proportions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
