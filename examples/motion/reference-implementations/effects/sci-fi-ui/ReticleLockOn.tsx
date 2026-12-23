// ---
// name: omniailab-motion-demo-reticle-lock-on
// description: reticle-lock-on —— Reticle Lock-On (Iron Man HUD / Ender's Game)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// reticle-lock-on —— Reticle Lock-On (Iron Man HUD / Ender's Game)
// FakeDashboard remains static. A framing box composed of four L-shaped corners flies in from off-screen (large box).
// After an overshoot and rebound, it shrinks to snap tightly onto the four corners of the target card with a "click" and locks in place.
// At the lock frame, the card briefly highlights + a small label pops up beside it.
// The scene does not freeze; this is a capture in motion.
// f0-14 panel static; f14-24 fly-in; f24-46 shrink (including overshoot rebound); f46 lock-on;
// label f46-56 pop-up; true stillness ≥84f after f56 (140f total duration).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';

// Target: variant A grid 2nd card (middle of the first row).
// Layout derivation: sidebar 220 + padding 36, grid 3 columns gap 28,
// Content area width 1700-72=1628 → card width (1628-56)/3 ≈ 524, card height (1080-72-72-28)/2 ≈ 454...
// Measured approximation: target frame takes the bounding rectangle of the middle card in the first row (with a small breathing margin).
const CARD_X = 220 + 36 + 524 + 28; // ≈ 808
const CARD_Y = 72 + 36; // 108
const CARD_W = 524;
const CARD_H = 425;
const PAD = 14; // Breathing margin between corners and card after lock-on

const TCX = CARD_X + CARD_W / 2;
const TCY = CARD_Y + CARD_H / 2;

const FLY_IN = 14; // Fly-in start
const FLY_END = 24; // Fly-in end (large box in position)
const LOCK_END = 46; // Lock-on frame
const LABEL_END = 56;

const ARM = 56; // L arm length
const THICK = 10; // L thickness

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const ReticleLockOn: React.FC = () => {
  const frame = useCurrentFrame();

  // Fly-in: The entire box rushes in from off-screen bottom-right, while being a large box scaled up by 2.2×
  const flyT = interpolate(frame, [FLY_IN, FLY_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    ...clamp,
  });
  const flyDX = (1 - flyT) * 1100;
  const flyDY = (1 - flyT) * 620;

  // Shrink lock-on: half-width/half-height shrinks from 2.2× to tight fit, with overshoot (overshoots by 6% then bounces back)
  const shrink = interpolate(
    frame,
    [FLY_END, LOCK_END - 8, LOCK_END - 3, LOCK_END],
    [2.2, 1.06, 0.94, 1],
    { easing: Easing.inOut(Easing.cubic), ...clamp },
  );
  const hw = (CARD_W / 2 + PAD) * shrink;
  const hh = (CARD_H / 2 + PAD) * shrink;

  // Lock-on frame: card highlights slightly (a layer of white overlay flashes and settles at 0.28)
  const glow = interpolate(frame, [LOCK_END, LOCK_END + 3, LOCK_END + 10], [0, 0.55, 0.28], clamp);

  // Label: pops out from the top-right of the corners after lock-on (scaleX expansion + fade-in)
  const labelT = interpolate(frame, [LOCK_END + 2, LABEL_END], [0, 1], {
    easing: Easing.out(Easing.back(1.8)),
    ...clamp,
  });

  const showReticle = frame >= FLY_IN;
  const locked = frame >= LOCK_END;

  // Four L corners: position = center ± (hw, hh), each mirrored accordingly
  const corners = [
    { x: TCX - hw, y: TCY - hh, sx: 1, sy: 1 },
    { x: TCX + hw, y: TCY - hh, sx: -1, sy: 1 },
    { x: TCX - hw, y: TCY + hh, sx: 1, sy: -1 },
    { x: TCX + hw, y: TCY + hh, sx: -1, sy: -1 },
  ];

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, overflow: 'hidden', position: 'relative' }}>
      <FakeDashboard variant="A" />
      {/* Lock-on highlight layer: conditional rendering, non-existent before lock */}
      {locked && (
        <div
          style={{
            position: 'absolute',
            left: CARD_X,
            top: CARD_Y,
            width: CARD_W,
            height: CARD_H,
            borderRadius: 14,
            background: '#ffffff',
            opacity: glow,
            pointerEvents: 'none',
          }}
        />
      )}
      {showReticle && (
        <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${flyDX}px, ${flyDY}px)` }}>
          {corners.map((c, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x,
                top: c.y,
                transform: `scale(${c.sx}, ${c.sy})`,
                transformOrigin: '0 0',
              }}
            >
              {/* L-shaped corner: horizontal arm + vertical arm */}
              <div style={{ position: 'absolute', left: 0, top: 0, width: ARM, height: THICK, background: G.ink }} />
              <div style={{ position: 'absolute', left: 0, top: 0, width: THICK, height: ARM, background: G.ink }} />
            </div>
          ))}
          {/* Small label: pops out outside the top-right corner */}
          {frame >= LOCK_END + 2 && (
            <div
              style={{
                position: 'absolute',
                left: TCX + hw + 18,
                top: TCY - hh - 6,
                transform: `scale(${labelT})`,
                transformOrigin: '0 50%',
                background: G.ink,
                color: '#fff',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontWeight: 700,
                fontSize: 26,
                padding: '10px 18px',
                borderRadius: 8,
                whiteSpace: 'nowrap',
                opacity: Math.min(1, labelT * 1.5),
              }}
            >
              TARGET · CARD_02
            </div>
          )}
        </div>
      )}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
