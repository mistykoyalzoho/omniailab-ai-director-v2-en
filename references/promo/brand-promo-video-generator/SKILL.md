---
name: omniailab-promo-brand-promo-video-generator
description: Brand promo short — one of the promo-line directions: brand promo shorts for product launches, website showcases and social promotion.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Position in this skill**: Brand promo shorts for product launches, website showcases and social promotion. Brought in by the **promo-line master dispatcher** `references/PROMO SKILL.md` once this direction is determined.
> **Generation standard**: After prompt compilation, always select **MiniMax H3** in the **OmniAiLab Canvas** to generate video; image and asset prompts still follow the main-line layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: This file is a direction-specific rule set for the promo line and **does not change the P0→P6 backbone or confirmation gates**; for assets, performance, emotion, blocking and optics, call the corresponding main-line layers as usual.
> **Pause points**: asset and copy confirmation → direction and style confirmation → prompt confirmation → generation → acceptance; wait for the creator's confirmation at each step before continuing — **never run it all in one go**.
> **Trigger words**: brand promo short / product launch film / website showcase film / social promo film

# Brand Promo Short

Produce an attractive, clear, ready-to-show promo short for a brand, product, website, app, small shop or personal project. The user may provide a logo, product images, screenshots, a website link, or just an idea; the Skill organizes these assets into a brand short.

This Design-adapted version removes the dependency on third-party Vibe Motion / Remotion project initialization and npm checks, replacing it with Design-native orchestration: source research, asset verification, story planning, image/video generation, optional voice or music, and post-production compositing. Do not initialize external projects during normal execution.

## Step 1: Upload Assets and Confirm the Brief

Before any story planning or generation, you must first question the user. Ask the user to upload or link the following for verification:

- Logo file or official logo source page
- Font files, font names, type specifications, or an official website page that shows the brand typeface
- Brand colors, color system, style guide, or a page that clearly shows the official colors
- Product images, interface screenshots, packaging, renders, video footage or other brand imagery
- Product information: official product name, feature list, launch focus, value proposition, call to action, disclaimers and target audience
- Company/product website or official press kit

By default, treat user-uploaded assets as usable for pre-production planning and concept work; do not repeatedly ask separately "do you have the rights?" in the first round of questioning. Ask only when there is a clear risk signal, such as a visible third-party watermark, obviously scraped e-commerce/stock images, contradictory user statements, legal/medical/financial compliance claims, or an explicit request for commercial release. Record such assets as "user-provided" in the source list and note any necessary rights considerations in the source summary, rather than blocking the process.

In the same opening questions, have the user choose:

- Target duration, usually 15–30 seconds; recommend 15 seconds if the user wants a quick launch film
- Aspect ratio; offer common options such as 16:9, 9:16, 1:1, 4:3, 3:4 or matching the user's reference image

If the campaign focus, distribution channel, voiceover language, on-screen copy language and on-screen copy needs are still unclear, confirm them at this stage too. Do not move to the creative direction stage until the user has provided usable assets or explicitly stated which elements are unavailable.

Promo content language rule: the voiceover and on-screen copy language should be decided based on the brand assets, target audience and distribution platform, not mechanically follow the chat language. If the brand assets and visible source copy are mainly English or global corporate English, default voiceover and on-screen copy to English unless the user explicitly asks for Chinese localization. Even if the user chats in Chinese or says "I'm a new user testing this", chat replies remain in Chinese, but the video's actual copy should use the language best suited to the brand's communication.

If a logo, product interface, person, mascot, packaging, typeface, color system or other identity-bearing asset cannot be authenticated, stop and ask the user for the authorized original; do not generate look-alike substitutes.

## Step 2: Build the Brand Fact Sheet

Research or check the most reliable sources and summarize a brand fact sheet before creative production:

1. Original exports provided by the user
2. Official website, static asset bundles, newsroom, brand portal, media kit, press kit or official repository
3. Official company-controlled media library
4. Licensed stock library or authorized partner kit

Extract:

- Exact logo version, clear space and usage restrictions
- Official typefaces or visible typographic behavior
- Primary, secondary and motion colors
- Brand voice, principles, visual motifs and interaction language
- Current product names, features, scenarios, metrics, taglines, calls to action and disclaimers
- Official photography, renders, interface screenshots, video footage, news assets and media kit content

Do not use logo aggregator sites, search thumbnails, fan redraws, Pinterest reposts or AI-generated substitutes as identity-bearing sources. Procedural graphics may be used only as non-photoreal motion layers: masks, gradients, color blocks, grids, glows, particles, trails, typography, verified data charts and transition geometry.

## Step 3: Create the Source List

Record a concise source list for each identity-bearing asset, deliverable to the user as a text node or table. The list should include:

- Stable asset ID and role
- Local path or canvas node reference
- Exact source URL, or a note on the user-provided source
- Source type, e.g. official website, media kit, user original asset or licensed stock
- Verification target for comparison
- Rights or release notes
- Authenticity status: verified, user-provided, licensed or blocked

The source list itself is not release authorization. When authorization is unclear, label the video as an unofficial concept and tell the user that commercial release requires permission.

## Step 4: Choose the Story Spine

If the user has not chosen a direction, offer 2–3 short creative directions, recommend one, and continue after confirmation. Choose the narrative spine by product type:

- AI / SaaS: user intent -> thinking or planning -> capability -> execution -> useful output -> proof -> logo
- Physical product: hero shot -> interaction -> feature close-up -> use scenario -> result -> logo
- Service / company: context -> process -> evidence -> outcome -> promise -> logo
- Image-led brand: real imagery -> visual motif -> benefit -> emotional payoff -> logo

The story must be product-specific. Show real features, interactions, scenarios, outputs and proof; do not use abstract effects to mask a weak product story.

## Step 5: Plan Precise Beats

Plan a frame-aware timeline before generation. Unless the output pipeline requires otherwise, use 30fps as the default planning unit.

A 15-second film should have 5–8 main beats; a 30-second film 8–12 main beats. Each beat should define:

- Start and end time or frame range
- Visual lead element and real asset ID
- Primary action
- Product or brand proof shown in the shot
- Copy and readable hold time
- Color state
- Entry and exit transitions
- Motion intent: setup, anticipation, commitment, impact, brake, settle

A practical 15-second structure is: brand hook, user intent or scene establishment, product mechanism, capability or application scenario, output or proof, product payoff, final logo and call to action. When one action naturally leads into the next shot, a 6–12 frame overlap may be used.

## Step 6: Direct the Motion Language

Build intensity in a controlled way:

- Let product actions, cursor paths, interface flows, light, scrolling content, object edges or matched geometry drive transitions
- Use 2–5 meaningful color states
- Keep one primary action per beat; delay secondary layers slightly
- Set 2–3 high-energy peaks and quieter braking moments
- Keep silhouettes, copy and logo clear space legible
- Avoid fake HUDs, random glass cards, decorative walls of text, unverified metrics, and the same easing across the whole film

AI products must include at least one readable chain, for example: prompt -> plan -> parallel capabilities -> generated result -> proof. Physical or service products show the cause-and-effect from user action to concrete outcome.

## Step 7: Hard Confirmation Before Generation

Before generating any video, image sequence, voice, music or final edit, you must stop and first show the user the complete pre-production plan:

- Source list or source summary
- Brand fact sheet
- Selected creative direction
- Precise beat / storyboard plan
- On-screen copy, CTA, voiceover and sound plan
- Known authenticity, authorization or placeholder notes

Keep the pre-generation confirmation concise. After the user has seen the pre-production plan, if they clearly express approval or intent to proceed, such as "confirm", "generate", "OK", "continue", "next", "go ahead", "continue", "next", treat it as permission to generate unless the same message also requests changes. If the user asks to skip the process, still give a short source summary, brand fact sheet and storyboard beats first; the user's subsequent agreement to proceed is then enough to generate. Only when the user's reply is ambiguous or requests changes should you list options such as revise storyboard, revise copy, revise sound or pause.

## Step 8: Produce Design Assets

Only after the pre-generation hard confirmation passes may you use Design-native generation and editing. Every dispatch should be self-contained: the selected model, aspect ratio, real reference paths and the user's original request.

Typical production flow:

1. By default, treat user-uploaded logos, interface screenshots, packaging, product images, people, mascots, videos and other brand assets as identity, design, layout or fact references, not as ready-made production elements pasted straight into the final film. First determine what each asset should contribute, then prepare stills, interface plates, product key-visual frames or motion-ready video first frames that preserve those confirmed reference contributions.
2. Generate video clips from the prepared frames or precise text descriptions, keeping the same aspect ratio and preserving the verified identity, product structure, interface facts, packaging features, people, mascots and other confirmed brand signals carried by the reference assets. Do not assume an asset is suitable for direct compositing into the final film just because the user uploaded it.
3. Default sound strategy for brand shorts: when the user asks for BGM, music, score or ambience, or just asks for a complete promo film without requesting a separate audio track, prefer the selected video model's native audio; do not default to splitting into "silent video + separate music". The default MiniMax H3 route should enable native audio (`generate_audio=true`) and write brand-safe instrumental music / UI sound design into the video prompt.
4. Generate voice or music separately only when the user explicitly needs controllable voiceover, on-camera speech, dialogue, independently replaceable BGM, an exact music duration independent of the video, post-production mixing, or when the selected video model cannot generate suitable audio. Do not let the video's native audio and separate audio generate the same track twice.
5. In the editing stage, composite the clips, any separate audio the user explicitly requested, and the final brand lock-up. Add subtitles only when the user explicitly requests them.

Logos, wordmarks, product interfaces, packaging, mascots, people or brand scenes should be used as verified reference inputs; user-uploaded files are not pasted directly into the final film by default. Generated or prepared production assets must preserve the confirmed identity, structure, text, interface facts, packaging features, person or mascot identity and other defining brand signals from the references; never invent, loosely approximate or substitute identity-bearing details. Abstract motion, atmosphere, transition geometry and clearly conceptual scenes may be newly generated, but must not pose as unverified official product evidence.

## Step 9: Pre-Delivery Verification

Check before the final reply:

- Logos and identity-bearing assets come from verified or user-authorized sources
- Product names, feature statements, claims, metrics, taglines and calls to action match official sources, or are clearly labeled as concept copy
- Video duration, aspect ratio and language match the brief
- Copy is readable and not overcrowded
- The final logo is not stretched, cropped or rebuilt
- Motion has a clear visual lead and does not obscure the product
- Output is on the canvas, and multi-asset outputs are grouped

Pre-delivery verification is for identifying problems; it does not by itself authorize replacing assets, regenerating or re-editing. If an authenticity check fails, first report the suspect asset and the specific issue, and propose replacing it with an official or user-authorized source; when no usable source exists, stop the affected work and ask the user for the asset. Before replacing, regenerating or re-editing, obtain the user's explicit authorization for that fix and follow the scope constraints in "Failure Recovery" below. Never polish a knockoff.

## Step 10: Delivery

Provide:

- Final video path or canvas output
- Duration, aspect ratio and language
- A short creative summary
- Source list or source summary
- Necessary rights notes / disclaimers
- Concrete suggestions for the next round, such as pacing, clarity of claims, call to action, audio or platform cropping

## Failure Recovery

The following are fix recommendations, not automatic execution instructions. First explain the specific problem and the proposed fix scope; only after obtaining the user's explicit authorization for this fix may you replace assets, regenerate or re-edit. Approval of the pre-generation plan does not automatically authorize post-failure fixes; if the user has already explicitly requested the fix, do not re-confirm the same permission. Execute only the authorized fix scope and keep unaffected passing results; if the check still fails after the fix, report the result and do not automatically continue fixing.

- Wrong or approximated logo: report the specific issue, recommend removing the wrong version, and locate the current official file or ask the user for the original; only after authorization for this fix, perform the necessary replacement, regeneration or edit.
- Product/interface looks fake: recommend replacing it with official, user-provided or licensed assets; after user authorization, fix only the affected parts and do not beautify the knockoff.
- Good-looking but generic: recommend adding a complete product interaction, verified claims or real output; execute after the user authorizes the corresponding content change.
- Fast but chaotic: recommend reducing simultaneous actions, assigning a visual lead and keeping matched motion across shots; execute after the user authorizes the corresponding change.
- Smooth but too slow: recommend shortening holds, overlapping transitions, and braking only on key information; execute after the user authorizes the corresponding pacing change.
- Asset unavailable: ask for the authorized original and never guess. Obtaining the original does not by itself authorize regeneration or re-editing; if the user explicitly requested replacement or a fix when providing the original, act within that authorized scope.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
