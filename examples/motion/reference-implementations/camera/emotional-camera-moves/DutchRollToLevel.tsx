// ---
// name: omniailab-motion-demo-dutch-roll-to-level
// description: Reference implementation - reference-implementations/camera/emotional-camera-moves/DutchRollToLevel.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, Card, G } from '../../_fixtures/Fixtures';

// Dutch roll to level: When presenting a pain point, the entire frame hangs at a -10° Dutch angle 
// (layered with a very slow sinusoidal drift to prevent it from reading as a static tilted image).
// At frame 70, the solution hits on a single beat, rolling the frame back to level with a single overshoot 
// (-10° -> +1.2° -> 0), while simultaneously fading out the warning bar and fading in a clean card—
// "the world is righted" hits right on the beat.
// Frames 0–70: Tilted drift / 70–84: Roll-to-level overshoot / 84–94: Settle to 0 / 94–140: True static.

const ROLL = 70; // Roll-to-level start frame
const LEVEL = 94; // Fully leveled frame

export const DutchRollToLevel: React.FC = () => {
  const f = useCurrentFrame();

  // —— Slow drift during the tilt phase (before frame 70): ±0.8° long-period sine + 2px vertical drift ——
  const driftT = Math.min(f, ROLL);
  const driftRot = Math.sin(driftT * 0.035) * 0.8;
  const driftY = Math.sin(driftT * 0.05) * 2;
  // Fade out drift progressively during the roll-to-level phase
  const driftFade = interpolate(f, [ROLL, ROLL + 6], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // —— Roll-to-level: -10° overshoots past 0 to +1.2° in 14f, then settles back to 0 in 10f (single overshoot without oscillation) ——
  const baseRot =
    f < ROLL
      ? -10
      : f < ROLL + 14
        ? interpolate(f, [ROLL, ROLL + 14], [-10, 1.2], {
            easing: Easing.out(Easing.cubic),
          })
        : interpolate(f, [ROLL + 14, LEVEL], [1.2, 0], {
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.quad),
          });

  const rot = baseRot + driftRot * driftFade;
  const y = driftY * driftFade;

  // scale 1.15 (prevents edges from showing during rotation) -> smoothly scales down to 1.08 as it rolls to level
  const scale = interpolate(f, [ROLL, LEVEL], [1.15, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // —— Warning bar (pain point): hangs above during the tilt phase, fades out on the roll-to-level beat; clean card fades in inversely ——
  const alertOpacity = interpolate(f, [ROLL, ROLL + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cleanOpacity = interpolate(f, [ROLL + 8, ROLL + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${y}px) rotate(${rot}deg) scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        <FakeDashboard variant="B" />

        {/* Pain point warning bar: Dark banner pressing across the top of the page (tilting makes it look even more skewed) */}
        <div
          style={{
            position: 'absolute',
            left: 560,
            top: 120,
            width: 800,
            height: 88,
            background: G.ink,
            borderRadius: 14,
            opacity: alertOpacity * 0.92,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '0 28px',
            boxSizing: 'border-box',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          }}
        >
          {/* Warning triangle */}
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: '18px solid transparent',
              borderRight: '18px solid transparent',
              borderBottom: '32px solid #f7f7f6',
            }}
          />
          <div style={{ height: 16, width: 420, background: G.mid, borderRadius: 8 }} />
        </div>

        {/* Solution: Clean card emerges at the same position as the frame levels */}
        <div style={{ position: 'absolute', left: 560, top: 96, opacity: cleanOpacity }}>
          <Card w={800} h={140} seed={2} style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
