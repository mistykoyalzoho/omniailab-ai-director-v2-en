// ---
// name: omniailab-motion-demo-strobe-black-frames
// description: Strobe black frames — rhythmic editing | VJ strobe / Jianying flash-to-black.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Strobe black frames — rhythmic editing | VJ strobe / Jianying flash-to-black.
// FakeDashboard A slowly zooms in throughout to build tension (scale 1.0→1.05, Easing.in(quad),
// accelerating towards the end). 40–80f strobe window: full-screen solid black #0c0c0c flashes according to the hardcoded frame table,
// each lasting 2f, with intervals converging from 8f to 3f, creating a closing sense of suffocation. The final flash covers 79–80,
// and when frame 81 opens, the composition hard-cuts to scale 1.35 aligned with the middle card in the 2nd row (one-frame jump with zero tween),
// overlaid with 2f brightness 0.88 darkening pulse acting as a hammer drop.
// Keyframes: 0–78 zoom in 1.0→~1.05 → black flashes [40,48,55,61,66,70,73,76,79] (2f each) →
// 79–80 total black → frame 81 hard cut scale 1.35 (81–82 darkening pulse) → 83–134 total static (52f ≥50f).
// Photosensitivity Warning: In-production usage with a crescendo soundtrack is recommended.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

// Punch-in landing point: center of the middle card in the 3x2 grid (same geometry as JumpCutPunchIn)
// Sidebar 220 + padding 36; card width (1920-220-72-56)/3 ≈ 524.67, card height (1080-72-72-28)/2 = 454
const CARD_L = 220 + 36 + 524.67 + 28; // ≈808.67
const CARD_T = 72 + 36 + 454 + 28; // 590
const CARD_W = 524.67;
const CARD_H = 454;
const ORIGIN_X = CARD_L + CARD_W / 2; // ≈1071
const ORIGIN_Y = CARD_T + CARD_H / 2; // 817

// Black flash frame number table (hardcoded): intervals 8→7→6→5→4→3→3→3, each lasting 2f (f0 and f0+1)
const FLASHES = [40, 48, 55, 61, 66, 70, 73, 76, 79];

const isBlack = (f: number): boolean =>
  FLASHES.some((f0) => f >= f0 && f <= f0 + 1);

// Slowly zoom in before frame 81 (Easing.in build-up), hard cut to 1.35 and hold with zero tween starting at 81
const scaleAt = (f: number): number =>
  f < 81
    ? interpolate(f, [0, 80], [1.0, 1.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.in(Easing.quad),
      })
    : 1.35;

// Hammer drop: darkening pulse across the entire frame for two frames from 81–82
const pulseAt = (f: number): number => (f >= 81 && f <= 82 ? 0.88 : 1);

export const StrobeBlackFrames: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scaleAt(frame);
  const b = pulseAt(frame);
  const black = isBlack(frame);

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
        {/* Landing card marker: scales with the composition, indicating the core card targeted by the hard cut */}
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
      {/* Label does not scale, fixed at the top bar position */}
      <div style={{ position: 'absolute', left: 260, top: 20 }}>
        <TitleBlock text="STROBE BLACK FRAMES" size={54} />
      </div>
      {/* Full-screen black flash layer: covers everything (including labels), 2f each */}
      {black && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#0c0c0c',
            zIndex: 10,
          }}
        />
      )}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary dissemination is strictly prohibited.
