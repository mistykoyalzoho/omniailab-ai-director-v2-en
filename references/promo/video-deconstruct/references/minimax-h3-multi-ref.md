---
name: omniailab-promo-video-deconstruct-minimax-h3-multi-ref
description: "MiniMax H3 Multi-Ref — Conditional Multi-Reference Binding" — Video deconstruction and shot-by-shot recreation direction guide: only when runtime capability filtering or the user has already selected MiniMax H3, and the current video work item genuinely needs multiple image / video
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# MiniMax H3 Multi-Ref — Conditional Multi-Reference Binding

## Activate When

Read only when runtime capability filtering or the user has already selected MiniMax H3, and the current video work item genuinely needs multiple image / video / audio refs. This file is not responsible for selecting MiniMax H3.

## Decision Test

First distinguish what each reference is for:

- Ordinary ref: contributes identity, design, world, action, style, voice, etc.;
- Opening image reference: when the user explicitly designates an image as the opening of the video, still pass it as an ordinary image ref, and state in the prompt the composition, subject state and lighting the opening inherits;
- Runtime continuity ref: end-state evidence that only exists after the previous work item completes.

Ordinary image outputs are uniformly called storyboard frames; do not plan dedicated start/end image slots. Every ref must be able to state a contribution the current prompt cannot reliably replace; refs without a valid contribution do not go into the call.

Voice refs are used only when a valid voice anchor already exists, the user asks to reuse a voice, and the current video path supports it. Native dialogue does not automatically require a separate voice asset.

## Action

- Preserve the order of the user's attachments; in the prompt, declare each one's role and contribution with stable numbering such as image 1, video 1, audio 1.
- Bind identities one character at a time for multiple characters, avoiding anonymous refs and face blending; one clear relationship image may be kept as a call-level supporting ref, but it cannot replace required per-subject core anchors.
- Pass only the character, location, product and voice evidence that actually appears in the current clip / clip group.
- Keep dialogue and voice-over in the approved text and original language; write visual descriptions according to the language convention of the selected model.
- A work item's refs must resolve to sources, ref capsules, upstream runtime refs, or permitted earlier outputs from the same stage; do not scatter real paths through the prompt.
- When adjacent beats share location, characters, action flow and sound intent, prefer combining them into the longest feasible continuous clip group; split only for genuine scene changes, over-length, incompatible refs, or an explicit montage.
- Independent work items may run in parallel; run sequentially only when the next item consumes end-state evidence from the previous one, and bind the new output at runtime.
- The prompt should write the complete start state, continuous action, closing state and any necessary cut evidence; do not pass the full long script and let the executor discover the work itself.
- Validate generation route, reference count, duration, resolution and audio settings against the latest capability summary and the MiniMax H3 capability notes.

## Review

Check that each number matches the actual send order, that refs are minimal and complete, that characters / products are not confused, that dialogue language has not been rewritten, that continuous items are not wrongly parallelized, and that independent items are not serialized without reason.

## Boundary

Semantic Judgment governs contribution trade-offs, the run plan governs refs / work items / execution strategy, and the MiniMax H3 capability notes govern engineering facts. This file does not maintain fixed settings tables, fixed quality tiers, batch protocols, legacy agent divisions or hard gates.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
