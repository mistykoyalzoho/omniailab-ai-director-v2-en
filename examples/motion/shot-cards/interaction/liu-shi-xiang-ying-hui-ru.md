---
name: omniailab-motion-ai-stream-response
description: AI response panel first drops a readable summary, then streams in evidence rows with status icons one by one, and finally converges into a completed state
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Streaming Response Convergence

Applicable to: AI assistant / agent / search / copilot result generation shots; emphasizes "conclusion first, evidence follows, task completed"
Duration: approx. 4–5s (120–150f, including ≥15f completed-state hold)
Energy: Medium-high (information continuously increases, but reading takes precedence over speed flexing)

## Intent
Shoot "AI is working" as a readable causal chain rather than rolling log screens: the audience first understands the answer summary, then sees evidence/sub-tasks populated one by one, and finally a completed state confirms that this round of work has ended.

## Motion Core
- Use the target product's real response panel screenshot as backplate; hide the dynamic area screenshot before the shot, and overlap it back to the real slot according to layout coordinates (Q1/Q9)
- After the panel enters, the summary sentence first settles with a short wipe/fade-in, holding for at least 12f before starting the first evidence row
- 6–8 evidence rows converge line by line from 14–24px below + slight blur; intervals gradually tighten while retaining countable beats
- Row bodies stop first, status icons lag by 2–4f transitioning from pending to running/done, creating a primary-secondary dragging hierarchy
  (pattern has sunk into `components/helpers/motion.ts lagged`)
- After the last row completes, perform only a single panel-level completion pulse, followed by full-screen stillness for ≥15f; do not glint row by row

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Summary | cue 18, 10–14f reveal; hold ≥12f after summary settles, first row cue ≥42 | If the summary and the first row stick together, it loses the "conclusion first" narrative; normal speed must allow reading a complete conclusion first |
| Row Beats | `cue[i]=42+[0,11,21,30,38,45,51,56][i]`, 10–14f per row | Interval tightens gradually from 11→5f to express accelerated work; do not make it so dense that all rows blur together (R2) |
| Row Entrance | y 18px→0, blur 6px→0, opacity 0→1, bezier(0.2,0.75,0.25,1) | Displacement must exceed the normal-speed naked-eye threshold; massive horizontal flying looks like a notification list rather than evidence archiving |
| Status Icon | Lags row body cue by 3f; pending ring → running notch ring → done solid checkmark, 6–8f | Icons are status receipts and do not compete with row text; switching all icons on the same frame reads as fake loading |
| Completion Convergence | 6f after the last icon is done, panel border/summary background opacity 0.25→0.55→0.25 for 10f total | Done only once at the panel level, do not glow row by row (Q4); leave ≥15f of true stillness after the completion pulse (R1) |
| Camera | Information-dense defaults to head-on, zoom 1.04→1.0 slight pull back; dark-field angled shots only as emotional variants | Linear reference footage's angled shot is not a universal command; return to head-on immediately when text is hard to read (Q6) |

## Sound
Summary settlement accompanied by a `transition-soft`; first 3–4 rows use a short `pop` gently decreasing in volume
0.32→0.20, the second half's accelerated dense section merges into a low-volume `whoosh-fast` to avoid a machine-gun feel row by row;
final completed state uses a lightweight version of `click-camera` (approx. vol 0.3). Sound pins to the frame after the visual locks.

## Known Pitfalls
- Character-by-character streaming typing traps the gaze on the character layer; in promotional film durations, prioritize revealing summaries by "semantic blocks", and use `typing-filter-page-piercing` separately when actually showcasing input operations
- If row bodies and status icons settle on the same frame, it looks like a static list switching all at once; preserve a 2–4f dragging hierarchy
- Row endpoints must be the real list slots in the screenshot, not floating above the panel; dynamic content must also use fictional data
- This card references the Linear Agent release film t≈13–17s (Evolution Round #3 breakdown #6), not a user precedent; parameters have not been verified by real projects in this repository, so first-time use must view the footage at normal speed according to P1, and frame-by-frame diffs must not replace bodily sensation

## Reference Implementation
reference-implementations/interaction/liu-shi-xiang-ying-hui-ru/
(StreamResponse.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
