---
name: omniailab-promo-h3-visual-design-handdrawn-live-action
description: "Live Action × Hand-Drawn Fusion" — Motion visual design (typography packaging / tracked visuals / hand-drawn fusion) direction guide: turn a short creative brief into a prompt that can be copied straight into a video model, following the user's original style.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Live Action × Hand-Drawn Fusion

Turn a short creative brief into a prompt that can be copied straight into a video model, following the user's original style. Core style: real lived-in spaces, handheld phone follow shots, rough 2D hand-drawn animation, continuous morphing, and real physical contact. While keeping the hand-drawn/live-action fusion logic, actively increase camera displacement, spatial coverage and background change so the camera feels more agile, like a person improvising as they chase and observe a hand-drawn creature.

## Workflow

1. Parse and preserve the model, duration, aspect ratio, subject, setting and morph path the user specified; normalize notations such as `15s/15 seconds` and `16: 9` into standard format.
2. If no model is specified, use MiniMax H3. If duration or aspect ratio is missing and affects the result, use a single confirmation card; fill in everything else yourself. Never alter parameters the user stated explicitly (e.g. 16:9 must not become 9:16).
3. Before writing the prompt, read and follow these five sets of requirements:
   - Prompt structure: if the user has not given a complete morph path, plan a continuous transformation of the same hand-drawn creature; every morph needs an in-between state, with no teleporting or sudden character swaps. Split the duration into 4–5 continuous time segments, with only one main action or morph per segment; at least 2 segments must include curious interaction from the camera operator's real hand, and the ending should land on a natural resolution or a small gag. For 15 seconds use `0-3 / 3-6 / 6-10 / 10-13 / 13-15`; for 12 seconds use `0-3 / 3-6 / 6-9 / 9-12`.
   - Space: specify lighting/weather, spatial texture, at least 4 real props, surfaces the animation can touch, and ambient sound. Expand the spatial range from a local area to the whole location; keep natural clutter, signs of use, light stains, scratches, dust and water marks — no ad-style set dressing or excessive tidiness. The hand-drawn creature must obey contact, occlusion, reflection, refraction, collision, perspective and lighting relationships, never floating like a sticker.
   - Character: use a consistent rough 2D hand-drawn texture of crayon/chalk/colored pencil/pastel/coarse brush, keeping the frame-by-frame redrawn feel, slight boiling and a soft local glow; color, trails and direction of motion carry through each morph. The hand-drawn creature should move, jump, climb, glide, circle and hide throughout the whole space rather than only morphing on a single object. The real hand keeps an unretouched, natural look; every live interaction forms a continuous loop of "one side acts → the other reacts → the camera follows."
   - Camera: default to a continuous follow shot. If cuts or multiple shots are used, clearly state shot size, camera position, subject action, transition and time segment — never just write "cut between shots." Use a one-handed, in-the-moment phone follow shot rather than a stable presentation; you may add lateral sway, body movement, push-ins/pull-backs, sudden whip pans, half-orbits around objects, peeking out from behind objects, crane-ups and tilt-downs. The subject need not stay centered; it can sit at the frame edge, behind foreground objects or out of focus, and continually roam between foreground, midground and background. Keep hand shake, follow lag, autofocus hunting, white balance drift, exposure fluctuation, local blown highlights, motion blur, shadow noise and phone compression; no gimbal stabilization or studio fill light.
   - Sound: use real ambient sound, object friction/impact/vibration sounds, the camera operator's footsteps/clothing rustle/breathing, and subtle hand-drawn sound effects synced to the morphs. Sound should change with camera distance, occlusion and spatial zone. By default no background music, voice-over or dialogue.

## Output Format

First output one line: `Model, duration, aspect ratio.`
Then output only one complete, executable prompt, organized in this order:

```text
Overall look and setting → Phone-shot texture → Segmented actions/morphs (also covering camera displacement, spatial coverage, background change, occlusion, focus and orbit/tilt reactions) → Unified hand-drawn rules → Live-action physical relationships → Negative constraints → Sound design
```

## Must Avoid

3D cartoon look, toy/doll feel, smooth vector lines, uniform neon, polished commercial lighting, gimbal stabilization, hard cuts across locations, subtitles, logos, giant eyes, gaping mouths, fangs, horror menace, lunging attacks, sudden blackouts, jump scares, object clipping.

Do not explain the creative process and do not repeat the user's original text; unless there is a parameter conflict, deliver the final draft directly.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
