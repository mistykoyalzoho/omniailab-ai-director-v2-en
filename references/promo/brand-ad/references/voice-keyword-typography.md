---
name: omniailab-promo-brand-ad-voice-keyword-typography
description: "Ad Copy & Artistic Typography Packaging Reference" — Brand Ad & TVC (Official) direction guidelines: read as needed when an ad requires the LLM to compile on-screen copy, CTAs, voiceover keywords, or artistic typography packaging.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Ad Copy & Artistic Typography Packaging Reference

Read as needed when an ad requires the LLM to compile on-screen copy, CTAs, voiceover keywords, or artistic typography packaging. This card supports the brand messaging layer and is not the same as verbatim subtitles: the voiceover carries the full message, while copy units become visual events at semantic stresses, selling-point proofs, or the brand close.

## Input Lock

Confirm the following before generating, and write only confirmed text into the final H3 prompt:

- The verbatim voiceover script, language, voice identity, tone, pace, and any necessary pauses.
- Brand name, product name, selling-point lines, keywords, CTA, and disclaimers provided by the user or officially confirmed, along with the product evidence / visual event each corresponds to.
- When the user hasn't provided exact copy, the LLM proposes a short `creative_proposal` based on verified facts; until the user confirms it, the proposal must not be treated as fact or written into the final H3 prompt.
- For each copy unit: font role, letterform skeleton / weight, material and color, spatial plane, contrast, readable safe area, appear / disappear behavior, and the source of logo / CTA assets.
- Whether user-requested subtitles, ad copy, voiceover, and keyword packaging coexist; without an explicit request, do not add full-sentence subtitles on your own, but product ads should by default propose a set of ad copy and a typography direction for confirmation.

Voiceover copy, keywords, logos, CTAs, and legal information may come only from user input, analyzed assets, or official sources. Unconfirmed selling points, numbers, promises, and brand taglines must not be invented just because the packaging needs them.

## Voiceover Execution

1. The voiceover is generated natively by MiniMax H3 together with the picture: the prompt specifies the exact copy, language, voice, tone, pace, pauses, and corresponding visual events. Do not build a separate TTS, and do not layer a second voiceover for the same content.
2. The H3 prompt must include the confirmed creative copy / keywords verbatim and require the picture to directly generate clear, stable, on-brand artistic typography on the corresponding beat; rewriting, translating, scrambling, omitting, garbling, or randomly substituting text is forbidden. Spell out composition, negative space, perspective, material, occlusion, and motion. Real logos, wordmarks, packaging text, and legal labels must not be redrawn; only the verified original content in the input assets may be kept. Ambient and action sounds synchronized with the audio may be retained.
3. The voiceover is the complete narrative; copy units carry only the current selling point or brand beat. Do not compress every sentence into large type, and do not let type cover the product's identity or the main action.

## Copy & Keyword Packaging Structure

Organize the information layer according to voiceover semantics and visual beats:

```text
Ad intent / voiceover segment -> copy role -> semantic stress -> typographic art behavior -> visual entrance action -> hold and exit -> corresponding product evidence
```

- Each visual event usually emphasizes only one short copy unit; prefer short, readable phrases that the picture can prove, and avoid subtitle-style full sentences or walls of information.
- Copy entrances should be driven by vocal stress, action triggers, product close-ups, material changes, spatial reveals, or the brand close; don't lay out type mechanically on a fixed stopwatch.
- For each unit, the LLM chooses a typographic art behavior that matches the current visual motif: text can become part of a plane, a volume, a projection, a reflection, a material surface, or the camera path; it can become part of a light band when the brand direction explicitly supports a linear sweep; and it relates to the product through occlusion, perspective, depth of field, shape matching, or material response.
- For entrance, hold, and exit, choose only the primary motion that serves the current event; make the copy fully readable first, then allow slight displacement, scaling, partial occlusion, or material change. Do not obscure the subject with continuous jitter, pointless bouncing, or excessive decoration.
- The text layer and voiceover share the same semantic beats but may be fine-tuned to the actual video and speech durations; the final runtime is still determined by the fully assembled video clips.

## Typography & Brand Packaging

- By default use user / officially confirmed typefaces and brand colors; when there are no font assets, use a neutral, readable substitute and note that it is conceptual.
- The LLM decides letterform skeleton, weight, material, color, spatial depth, and hierarchy based on the current brand direction and visual medium; the primary copy carries the memorable hook, and supporting words add only necessary meaning — do not turn the frame into an information poster.
- Reserve safe areas for the product, people, and logo; packaging must not cover the product's identifying face, people's faces, action paths, or key material evidence.
- When text sits on dark or highly textured materials, maintain a minimum local contrast for the whole line; prefer restrained edge highlights, lifted brightness, or clean negative space to keep it readable without breaking the material metaphor. Do not fall back on subtitle boxes or post-production text overlays.
- Copy packaging may carry over the brand direction's material, light color, shape, and motion grammar, but must not directly copy typefaces, logos, or complete layouts from reference images; exact CTAs and identity text are still governed by the `Copy Lock`.

## Typography Treatment Card

For each creative copy unit, write a typography treatment card that can be translated directly into the H3 prompt, containing at least:

```text
Typography Treatment Card
- exact_text: <verbatim text>
- role: <hook | benefit | proof | product | brand close | cta>
- brand_reason: <why this typographic character belongs to the current brand direction>
- letterform: <outline, width, weight, strokes, and tracking>
- material_edge: <type face, edges, highlight/reflection/transparency response>
- spatial_anchor: <plane/volume/surface/path in space>
- depth_order: <front-to-back relationship with product, environment, foreground>
- motion: <entrance trigger -> full-read hold -> exit trigger>
- product_trigger: <bound product action or selling-point evidence>
- safe_area: <readable area and objects that must not be covered>
- primary_mechanism: <choose only one primary physical mechanism>
- secondary_response: <at most one supporting material response>
```

- `primary_mechanism` must come from the current visual motif, e.g. projection, etching, transparent film, paper volume, refraction, structural unfolding, or restrained spatial type blocks; a light band may be used only when the brief or `Brand Direction Lock` explicitly calls for a linear sweep, and it cannot be the default mechanism. `secondary_response` may only enhance material or motion and must not become stacked decoration. Do not let H3 degrade the typography treatment into an ordinary flat title, a bottom subtitle box, or an irrelevant UI label.
- Before choosing a mechanism, compare at least three viable options and record the brand reason, product trigger, and the default templates ruled out; when a linear sweep has not been explicitly chosen, add to the final prompt: "No generic horizontal light sweeps, scanline reveals, lens-flare wipes, or light bands writing text." Multi-sequence tasks must also avoid repeating the same directional light sweep or wipe across multiple text events.
- When a linear sweep has not been explicitly chosen, light bands, light sweeps, scanlines, or lens-flare wipes cannot handle text entrances, transitions, or product triggers — not even as a supporting response. Controlled highlights may stay only on existing product surfaces and must not make text appear, write itself, wipe the frame, or sweep horizontally across it. Prefer material emergence, physical occlusion, focus / shape matching, projection, structural unfolding, refraction, shadow geometry, or a static reveal.
- First ensure the whole line is accurate and stably readable, then let the letterforms respond slightly to action, material, perspective, or depth of field. Type may be briefly occluded by the product or foreground, but only after a full-read hold, and it must not cover the product's identifying face, the main action, or protected identity assets.
- If a dark or textured background drops the whole line's contrast below the readability floor, the H3 prompt must specify a controlled edge highlight, brightness separation, or negative-space offset; do not switch to a subtitle box or leave it for post-production.
- The typography gate has three acceptance checks: verbatim accuracy, cross-frame stability during the hold, and a visible relationship between brand tone and product action. If any one fails, mark this H3 generation as failed and, based on the same complete prompt, prepare a fix that corrects only the typography treatment; submit only after obtaining new generation authorization. Covering up the failure with post-production compositing is strictly forbidden.

## Generation & Acceptance

1. Generate the video along the chosen route, keeping H3's native voiceover, ambient sound, and action sound effects; creative copy text is rendered directly by H3 at the generation stage using the `Copy Lock` and `Typography Lock`. Using `ffmpeg`, OmniAiLab canvas native compositing, or any other post-production step to add, supplement, swap, fix, or overlay text is forbidden.
2. Calibrate copy entrances and exits against the actual voiceover waveform / speech transcription and visual events; do not trim, interpolate frames, loop, or change speed just to hit a target duration.
3. Check that: the voiceover is clear; copy corresponds to stresses / selling-point evidence; verbatim content is correct; letterforms are stable across frames; artistic typography matches the brand direction; brand colors don't clash with the product; text has a visible causal link to product action; the full-read hold holds up; there is no unchosen horizontal light sweep / scanline / flare-wipe template; text does not embellish facts; and audio is not duplicated. If the H3 artistic typography fails, mark the current generation as failed, propose a fix or adjustment, and request generation authorization again — never cover the failure with post-production text overlays.
4. Whether a standalone BGM is generated is decided by the user-confirmed sound plan; voiceover, ambient sound, action sound, and artistic typography packaging may all be retained. The final delivery reports the actual final-cut duration and the sources of text / sound.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
