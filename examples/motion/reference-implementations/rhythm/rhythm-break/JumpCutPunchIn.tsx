// ---
// name: omniailab-motion-demo-jump-cut-punch-in
// description: Three-stage jump-cut punch-in – rhythmic editing | Godard jump cut / documentary punch-in.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Three-stage jump-cut punch-in – rhythmic editing | Godard jump cut / documentary punch-in.
// FakeDashboard A fixed composition, transform-origin pinned to the center of the middle card in row 2
// (1070px, 817px). Three un-interpolated hard cuts scaling up step by step: intentionally zero interpolation,
// switching frames snap in place instantly. Each jump cut frame overlays a 2f full-frame brightness 0.92 darkening pulse as a tick.
// Keyframes: 0–34 scale 1.0 hold -> frame 35 direct jump to 1.6 (35–36 darkening pulse) -> hold ->
// frame 70 direct jump to 2.6 (70–71 darkening pulse) -> 72–134 completely static (63f >= 45f).
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

// Target card (middle card in row 2 of the 3x2 grid) geometry:
// Sidebar 220 + padding 36; card width (1920-220-72-56)/3 = 524.67, card height (1080-72-72-28)/2 = 454
const CARD_L = 220 + 36 + 524.67 + 28; // ~808.67
const CARD_T = 72 + 36 + 454 + 28; // 590
const CARD_W = 524.67;
const CARD_H = 454;
const ORIGIN_X = CARD_L + CARD_W / 2; // ~1071
const ORIGIN_Y = CARD_T + CARD_H / 2; // 817

// Three-stage hard cut: zero interpolation, frame 35 / frame 70 snaps in place instantly
const scaleAt = (f: number): number => (f < 35 ? 1.0 : f < 70 ? 1.6 : 2.6);

// Jump-cut frame 2f darkening pulse (full-frame brightness 0.92)
const pulseAt = (f: number): number =>
  (f >= 35 && f <= 36) || (f >= 70 && f <= 71) ? 0.92 : 1;

export const JumpCutPunchIn: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scaleAt(frame);
  const b = pulseAt(frame);

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
        filter: `brightness(${b})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${s})`,
          transformOrigin: `${ORIGIN_X}px ${ORIGIN_Y}px`,
        }}
      >
        <FakeDashboard variant="A" />
        {/* Target card marker: scales with the composition, indicating the punch-in landing point */}
        <div
          style={{
            position: 'absolute',
            left: CARD_L - 10,
            top: CARD_T - 10,
            width: CARD_W + 20,
            height: CARD_H + 20,
            border: `3px dashed ${G.mid}`,
            borderRadius: 20,
            boxSizing: 'border-box',
          }}
        />
      </div>
      {/* Label does not scale, fixed to top-left */}
      <div style={{ position: 'absolute', left: 260, top: 20 }}>
        <TitleBlock text="JUMP CUT PUNCH-IN" size={54} />
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
